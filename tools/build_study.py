"""Build the offline data and diagrams in docs from the course TeX sources.

Requires Python 3.10+, XeLaTeX (TeX Live with preview) and PyMuPDF.
The standalone exercise TeX file in docs/material is the master source.
"""
from pathlib import Path
import argparse
import json
import re
import shutil
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "docs"
MATERIAL = SITE / "material"
BOOK = MATERIAL / "QM1_Serien_0-12_ZH.tex"
CATALOGUE = ROOT / "Pruefung_HS26/Fragenkatalog_Antworten_ZH.tex"
GLOSSARY = ROOT / "Skript_ZH/glossar.tex"


def groups(text, n, pos=0):
    """Read mandatory arguments while preserving nested TeX groups."""
    result = []
    for _ in range(n):
        while pos < len(text) and text[pos].isspace():
            pos += 1
        if text[pos] != "{":
            raise ValueError(text[pos:pos+45])
        start = pos + 1
        depth = 1
        while depth:
            pos += 1
            c = text[pos]
            if c == "\\":
                pos += 1
            elif c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
        result.append(text[start:pos].strip())
        pos += 1
    return result, pos


def clean(text):
    return re.sub(r"\s+", " ", text).strip().replace(r"\wellsketch", "").replace(r"\textbf{错误}", "错误")


def collect_questions():
    src = CATALOGUE.read_text("utf8")
    result = []
    chapters = re.findall(r"\\chapterhead\{(\d+)\}\{([^}]+)\}\{([^}]+)\}", src)
    ends = [4, 15, 34, 47, 54, 65, 76, 86]
    for num, body in re.findall(r"\\begin\{question\}\{(\d+)\}(.*?)\\end\{question\}", src, re.S):
        prompt, ans = body.split(r"\sol")
        (label, solution), end = groups(ans, 2)
        assert not ans[end:].strip()
        entry = {"id": int(num), "chapter": next(i+1 for i, k in enumerate(ends) if int(num) <= k)}
        if r"\opts" in prompt:
            prompt, opts = prompt.split(r"\opts")
            options, end = groups(opts, 4)
            assert not opts[end:].strip()
            entry.update(choices=list(map(clean, options)), key="abcd".index(re.search("[abcd]", label)[0]))
        entry.update(prompt=clean(prompt), answer=clean(solution))
        result.append(entry)
    assert len(chapters) == 8 and [q["id"] for q in result] == list(range(1, 87))
    assert sum("choices" in q for q in result) == 43
    return result


def collect_glossary():
    src = GLOSSARY.read_text("utf8")
    terms = re.findall(r"^([^&\n]+) & ([^&\n]+) & \\hyperlink\{source-(\d+)\}", src, re.M)
    assert len(terms) == src.count(r"\hyperlink{source-")
    return terms


def render_figures(figures, preamble, work):
    import pymupdf
    prefix = preamble.split(r"\begin{document}")[0]
    prefix += r"""
\usepackage[active,tightpage]{preview}
\setlength{\PreviewBorder}{3pt}
\begin{document}
"""
    code = prefix + "\n".join(r"\begin{preview}\small " + diagram + r"\end{preview}" for _, diagram in figures)
    (work / "diagrams.tex").write_text(code + "\n\\end{document}\n", "utf8")
    latex(work, "diagrams.tex")
    output = SITE / "figures"
    output.mkdir(exist_ok=True)
    with pymupdf.open(work / "diagrams.pdf") as document:
        assert len(document) == len(figures)
        for (name, _), page in zip(figures, document):
            (output / (name + ".svg")).write_text(page.get_svg_image(text_as_path=True), "utf8", newline="\n")


def collect_sheets(work, make_figures):
    source = BOOK.read_text("utf8")
    figures = []
    sheets = []
    page = 1
    active = None
    q = None
    # Each heading and each continuation starts a new PDF page.
    arity = {"serie": 5, "aufgabe": 3, "frage": 3, "kontext": 1, "loesung": 0,
             "pruefen": 1, "anmerkung": 1, "blatt": 1, "par": 0, "begin{schema}": 2}
    tokens = re.compile(r"\\(" + "|".join(re.escape(k) for k in arity) + r")(?![A-Za-z])")
    body = source[source.index(r"\serie{"):source.index(r"\end{document}")]
    pos = 0

    def add_text(s):
        s = clean(s)
        if s:
            assert active is not None, s
            active.append(s.replace("上页", "前面").replace("上一页", "前面").replace("下一页", "下一问"))

    while match := tokens.search(body, pos):
        add_text(body[pos:match.start()])
        key = match[1]
        args, pos = groups(body, arity[key], match.end())
        if key == "serie":
            page += 1
            no, zh, de, date, note = args
            sheet = dict(id=int(no), title=zh, de=de, date=date, note=note, page=page, tasks=[])
            sheets.append(sheet)
            active = None
        elif key == "blatt":
            page += 1
            active = None
        elif key == "aufgabe":
            no, zh, de = args
            task = dict(id=int(no), title=zh, de=de, page=page, items=[])
            sheet["tasks"].append(task)
            active = task["items"]
        elif key == "frage":
            no, title, prompt = args
            q = dict(no=no, title=title, prompt=[clean(prompt)], solution=[], page=page)
            task["items"].append(q)
            active = q["prompt"]
        elif key == "loesung":
            active = q["solution"]
        elif key == "kontext":
            # New conditions can precede a group of subproblems.
            if not q or active is not q["prompt"]:
                active = task["items"]
            add_text(args[0])
        elif key in ("pruefen", "anmerkung"):
            active.append({"type": key, "text": clean(args[0])})
        elif key == "begin{schema}":
            name, caption = args
            end = body.index(r"\end{schema}", pos)
            diagram = body[pos:end].strip()
            assert diagram.startswith(r"\begin{tikzpicture}")
            figures.append((name, diagram))
            active.append({"type": "figure", "name": name, "text": clean(caption)})
            pos = end + len(r"\end{schema}")

    add_text(body[pos:])
    assert [s["id"] for s in sheets] == list(range(13))
    assert sum(len(s["tasks"]) for s in sheets) == 21
    for sheet, total in zip(sheets, [5, 9, 10, 7, 10, 6, 17, 12, 12, 8, 6, 7, 7]):
        problems = [q for t in sheet["tasks"] for q in t["items"] if isinstance(q, dict)]
        assert len(problems) == total, sheet["id"]
        assert all(p["prompt"] and p["solution"] for p in problems)
        sheet["count"] = total
    assert len(figures) == 17 and page == 44
    if make_figures:
        render_figures(figures, source, work)
    return sheets


def latex(work, filename):
    cmd = ["xelatex", "-interaction=nonstopmode", "-halt-on-error", "-no-shell-escape", filename]
    result = subprocess.run(cmd, cwd=work, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    if result.returncode:
        raise RuntimeError(result.stdout.decode("utf8", "replace")[-2200:])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-only", action="store_true", help="skip PDF and diagram rebuild")
    parser.add_argument("--zip", action="store_true", help="bundle the self-contained site for offline use")
    args = parser.parse_args()
    MATERIAL.mkdir(exist_ok=True, parents=True)
    for file in ("QM1_Zusammenfassung.pdf", "Pruefung_HS26/QM1_Pruefungstraining.pdf", "QM_Formelblatt_HS26.pdf"):
        shutil.copyfile(ROOT / file, MATERIAL / Path(file).name)
    work = ROOT / "tmp" / "qm1-study"
    work.mkdir(exist_ok=True, parents=True)
    if not args.data_only:
        import pymupdf
        shutil.copyfile(BOOK, work / BOOK.name)
        for _ in range(2):
            latex(work, BOOK.name)
        log = (work / BOOK.with_suffix(".log").name).read_text("utf8", errors="replace")
        assert not re.search(r"Overfull|Missing character:|undefined references|multiply defined", log)
        pdf = BOOK.with_suffix(".pdf")
        with pymupdf.open(work / pdf.name) as doc:
            assert len(doc) == 44 and len(doc.get_toc()) == 35
            assert all(0 <= link["page"] < len(doc) for pg in doc for link in pg.get_links())
        shutil.copyfile(work / pdf.name, pdf)
    data = {"questions": collect_questions(), "terms": collect_glossary(),
            "sheets": collect_sheets(work, not args.data_only)}
    js = "// Generated by tools/build_study.py. Edit the source TeX files.\n"
    js += "const COURSE = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n"
    # file:// origins cannot rely on either fetch() or an anchor's download
    # attribute. Keep a generated UTF-8 snapshot for offline Blob downloads.
    js += "const LOCAL_TEX = " + json.dumps(BOOK.read_text("utf8"), ensure_ascii=False) + ";\n"
    (SITE / "content.js").write_text(js, "utf8", newline="\n")
    print(len(data["questions"]), "questions,", len(data["terms"]), "terms,", len(data["sheets"]), "sheets")
    if args.zip:
        package = ROOT / "QM1_Lernseite_HS26.zip"
        assets = [f for f in sorted(SITE.rglob("*")) if f.is_file()
                  and not any(p.startswith(".") for p in f.relative_to(SITE).parts)]
        with zipfile.ZipFile(package, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as z:
            for file in assets:
                z.write(file, "QM1-HS26/" + file.relative_to(SITE).as_posix())
        with zipfile.ZipFile(package) as z:
            assert z.testzip() is None and len(z.namelist()) == len(assets)
            assert z.read("QM1-HS26/index.html") == (SITE / "index.html").read_bytes()
            assert z.read("QM1-HS26/material/" + BOOK.name) == BOOK.read_bytes()
        print(package.name, len(assets), "files,", package.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
