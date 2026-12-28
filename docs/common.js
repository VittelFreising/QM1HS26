"use strict";
const PROJECT = "https://github.com/VittelFreising/QM1HS26";
const BOOK = "material/QM1_Serien_0-12_ZH";
const SUMMARY = "material/QM1_Zusammenfassung.pdf";
const EXAM = "material/QM1_Pruefungstraining.pdf";
const FORMULAS = "material/QM_Formelblatt_HS26.pdf";
const STORAGE = "qm1-hs26:learning:v1";
const {questions, sheets, terms} = COURSE;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const pad = n => String(n).padStart(2, "0");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const normal = s => String(s).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").replaceAll("ß","ss").replace(/[\s·.,，。、—()（）\-_]/g,"");
function matches(value, query) {
  const literal = normal(query);
  const german = normal(query.toLowerCase().replaceAll("ae","ä").replaceAll("oe","ö").replaceAll("ue","ü"));
  const v = normal(value);
  return v.includes(literal) || v.includes(german);
}

const paths = {
  arrow: '<path d="M3 12h17M13 5l7 7-7 7"/>',
  back: '<path d="M21 12H4m7-7-7 7 7 7"/>',
  up: '<path d="M12 21V4M5 11l7-7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>', left: '<path d="m15 5-7 7 7 7"/>', down: '<path d="m5 9 7 7 7-7"/>',
  link: '<path d="M5 19 19 5M6 5h13v13"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  bookmark: '<path d="M5 4q0-1.5 1.5-1.5h11Q19 2.5 19 4v17l-7-4.6L5 21Z"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  pin: '<path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 6Q7 2 2 4v15q6-2 10 1 4-3 10-1V4q-5-2-10 2Zm0 0v14"/>',
  file: '<path d="M5 2h9l5 5v15H5ZM14 2v6h5M8.5 12h7m-7 4h6"/>',
  note: '<path d="M20 12v8q0 1-1 1H4q-1 0-1-1V5q0-1 1-1h8M9 15l1-4 9-9 3 3-9 9z"/>',
  play: '<path d="m6 4 14 8-14 8Z" fill="currentColor"/>',
  pause: '<path d="M7.5 4v16M16.5 4v16" stroke-width="4"/>',
  reset: '<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l4 2"/>',
  chart: '<path d="M4 20v-6m8 6V4m8 16V9" stroke-width="2.5"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.3"/>',
  stack: '<path d="m2 7 10-5 10 5-10 5-10-5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  shuffle: '<path d="M3 6h3q2 0 6 6t6 6h3m-3-3 3 3-3 3M3 18h3q2 0 3.5-2.4M14.3 8.5Q16 6 18 6h3m-3-3 3 3-3 3"/>',
  wave: '<path d="M2 12h2c3 0 2-9 5-9s3 18 6 18 2-9 5-9h2"/>',
  flag: '<path d="M5 22V4c4-5 9 4 15-1v11c-6 5-11-4-15 1"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  minus: '<path d="M4 12h16"/>'
};
function icon(key, size=20) {
  return `<svg class="ico ico-${key}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`;
}

const macros = {
  "\\ket":"\\lvert #1\\rangle", "\\bra":"\\langle #1\\rvert", "\\braket":"\\langle #1\\vert #2\\rangle",
  "\\av":"\\langle #1\\rangle", "\\ii":"\\mathrm{i}", "\\ee":"\\mathrm{e}",
  "\\bm":"\\boldsymbol{#1}", "\\dd":"\\mathop{}\\!\\mathrm{d}",
  "\\ev":"\\,\\mathrm{eV}", "\\nm":"\\,\\mathrm{nm}",
  "\\colv":"\\begin{pmatrix}#1\\\\#2\\end{pmatrix}","\\mat":"\\begin{pmatrix}#1&#2\\\\#3&#4\\end{pmatrix}"
};
const mathCache = new Map();
function math(s, block=false) {
  const key = (block ? "b" : "i") + s;
  if (mathCache.has(key)) return mathCache.get(key);
  try {
    const html = katex.renderToString(s.trim(), {displayMode:block, macros, trust:false, throwOnError:true, strict:"ignore"});
    const result = `<span class="${block ? 'math-block' : 'math-inline'}">${html}</span>`;
    mathCache.set(key, result);
    return result;
  } catch (e) {
    console.error("Formula:", s, e.message);
    return `<code class="math-error">${esc(s)}</code>`;
  }
}
function rich(s) {
  return String(s).split(/(\$[^$]*\$|\\\[[\s\S]*?\\\])/g).map((part, i) => {
    if (i%2) return part[0]==="$" ? math(part.slice(1,-1)) : math(part.slice(2,-2),true);
    return esc(part).replaceAll("\\%","%").replace(/\\textbf\{([^}]*)\}/g,"<strong>$1</strong>")
      .replace(/\\texttt\{([^}]*)\}/g,"<code>$1</code>");
  }).join("");
}

// Preserve KaTeX's indivisible bases. Wrap only between operands, never
// in a fraction, matrix or a pair of delimiters.
function fitMath(root) {
  const expressions=$$(".math-block,.math-inline",root);
  for(const el of expressions) {
    el.classList.remove("math-wrap","math-pan");
    el.style.removeProperty("--math-fit");
    el.removeAttribute("tabindex");
    el.removeAttribute("title");
  }
  const changes=[];
  for(const el of expressions) {
    const width=el.clientWidth;
    if(!width || el.scrollWidth<=width+1) continue;
    const bases=$$(".katex>.katex-html>.base",el);
    const longest=Math.max(...bases.map(b=>b.getBoundingClientRect().width));
    const ratio=(width-8)/el.scrollWidth;
    const wrap=ratio<.84 && bases.length>1 && longest<width*1.13;
    const scale=wrap?Math.min(1,(width-9)/longest):Math.max(.84,ratio);
    changes.push([el,wrap,scale]);
  }
  for(const [el,wrap,scale] of changes) {
    el.classList.toggle("math-wrap",wrap);
    el.style.setProperty("--math-fit",scale.toFixed(3));
  }
  const overflow=changes.filter(([el])=>el.scrollWidth>el.clientWidth+2);
  for(const [el] of overflow){
    el.classList.add("math-pan");
    el.tabIndex=0;
    el.title="可左右滑动或用方向键查看完整公式";
  }
}

function blankState() {
  return {grades:{}, attempts:{}, drafts:{}, bookmarks:[], read:[], exercises:[], last:"", layout:"grid"};
}
let savedLocally = true;
function readState() {
  try {
    const record = JSON.parse(localStorage.getItem(STORAGE) || "{}");
    return {...blankState(), ...record};
  } catch { savedLocally = false; return blankState(); }
}
let state = readState();
function save() {
  try { localStorage.setItem(STORAGE, JSON.stringify(state)); }
  catch {
    if (savedLocally) notify("浏览器限制了存储，记录仅在本次打开期间有效。");
    savedLocally = false;
  }
}
function toggleItem(list, value) {
  const i = list.indexOf(value);
  if (i < 0) list.push(value);
  else list.splice(i,1);
  save();
}
const numGood = (ids=questions) => ids.filter(q => state.grades[q.id] === "yes").length;
const numReview = () => questions.filter(q => state.grades[q.id] === "no").length;
const byChapter = k => questions.filter(q => q.chapter === k);
const chapterName = k => CHAPTERS[k-1].title;
let toastTimer;
function notify(s) {
  const el = $("#toast");
  el.textContent = s;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove("show"), 2600);
}
function markButton(id, label="收藏题目") {
  const active = state.bookmarks.includes(id);
  const text = active ? "取消收藏" : label;
  return `<button type="button" class="icon-btn mark" data-bookmark="${id}" title="${text}" aria-label="${text}" aria-pressed="${active}">${icon("bookmark",21)}</button>`;
}
function pdf(path, label, page, style="text-link") {
  return `<a class="${style}" href="${path}${page ? '#page='+page : ''}" target="_blank" rel="noopener">${label} ${icon("link",16)}</a>`;
}
function crumbs(steps) {
  return `<nav class="crumbs" aria-label="当前位置"><a href="#home">首页</a>${steps.map(([text,url]) => icon("right",14)+(url?`<a href="${url}">${esc(text)}</a>`:`<span aria-current="page">${esc(text)}</span>`)).join("")}</nav>`;
}
function heading(zh, de, lead="") {
  return `<div class="page-title"><p class="eyebrow" lang="de">${de}</p><h1>${zh}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
}
function sectionTitle(zh,de) {
  return `<h2 class="section-title">${zh}<small lang="de">${de}</small></h2>`;
}
function meter(done, total, label) {
  return `<progress max="${total}" value="${done}" aria-label="${label}">${done} / ${total}</progress>`;
}
function chip(href, label, active=false) {
  return `<a href="${href}" class="chip${active?' active':''}" ${active?'aria-current="page"':''}>${label}</a>`;
}
function searchBox(id, placeholder, value="") {
  return `<label class="searchbox">${icon("search",21)}<input type="search" id="${id}" placeholder="${placeholder}" aria-label="${placeholder}" autocomplete="off" value="${esc(value)}"></label>`;
}
function emptyState(title, text, url="#questions", action="浏览题库") {
  return `<div class="empty"><h3>${title}</h3><p>${text}</p><a class="text-link" href="${url}">${action} ${icon("arrow",17)}</a></div>`;
}
