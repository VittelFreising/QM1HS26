# QM1 备考总结

主文件：`QM1_Kapitel1-3_Zusammenfassung.tex`，使用 UTF-8 和 XeLaTeX。

内容依据当前文件夹的 Kapitel 1–3 课件、Skript 的 Kapitel 0–3、Serie 0–4 Lösung、Formelblatt 和 Vorbesprechung。练习题干已包含在 Lösung 中。

## 编译

在本文件夹运行 `./build_summary.ps1`。需要含 `ctex`、Fandol 字体、`tcolorbox`、`pgfplots` 的 TeX Live / XeLaTeX。脚本编译两次更新目录，将可阅读 PDF 放在主文件旁，将中间文件放在 `tmp/latex`。

也可以直接使用编辑器的 XeLaTeX 连续编译两次。当前所有正文均包含在主文件里，不依赖任何外部图片、网络文献或额外章节。

## 后续接入

将 `kapitel4.tex.example` 复制为 `kapitel4.tex` 后补充真实内容。主文件结尾的 `\IfFileExists` 会自动载入。Kapitel 5 和 6 也预留了相同接口。当前缺少这些文件不影响编译。

新增章节后，同步更新主文件中的版本日期、材料索引和页眉范围。原始课程 PDF 未修改。
