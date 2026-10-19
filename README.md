# QM1 HS26

Quantenmechanik für Materialwissenschaftler*innen：课程资料与中文备考总结，专有名词保留德语。

## 备考总结

- [阅读 PDF（33 页）](QM1_Kapitel1-3_Zusammenfassung.pdf)
- [编辑 LaTeX 源文件](QM1_Kapitel1-3_Zusammenfassung.tex)
- [编译与扩展说明](README_备考总结.md)
- [后续章节模板](kapitel4.tex.example)

总结覆盖 Kapitel 1–3，含必要的 Kapitel 0 工具、Serie 0–4 解题方法、公式索引、20 道自测与答案。文末已预留 Kapitel 4–6 的扩展接口。

## 编译

使用 **XeLaTeX**。本地 PowerShell 执行：

```powershell
./build_summary.ps1
```

在 Overleaf 中将编译器设为 **XeLaTeX**，主文件使用 `main.tex`。该入口会载入完整总结源文件；连续编译两次可更新目录。

## 课程原始材料

仓库包含 Kapitel 1–3 的课件 PDF、`Skript_QM_20261009.pdf`、Serie 0–4 的 Lösung、`Formelblatt_HS26.pdf` 和 Vorbesprechung。总结中的材料索引给出具体页码与题号。

`tmp/` 内的提取文本、预览图片和编译中间文件不纳入版本控制。课程原始 PDF 保留原样。
