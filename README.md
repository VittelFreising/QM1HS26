# QM1 HS26 · 量子力学课程资料与中文复习指南

[阅读备考总结（51 页）](QM1_Zusammenfassung.pdf) · [编辑 LaTeX 正文](QM1_Zusammenfassung.tex) · [编译和续写说明](README_备考总结.md)

本版依据文件夹中的 HS26 课件、Recap、Fragenkatalog、新版公式表及 Serie 0–12 整理。读过上一版的同学可直接从 PDF 第 38 页接着读。

## 考试专项与题库

| 文档 | 建议用法 |
| --- | --- |
| [考试专项复习（20 页）](Pruefung_HS26/QM1_Pruefungstraining.pdf) | 第 1 页按题号跳转，第 12–14 页集中练时间演化，第 15 页对照公式表。第 16–17 页为自编模拟题，第 18–20 页为解析。 |
| [Fragenkatalog 题目版（17 页）](Pruefung_HS26/Fragenkatalog_ZH.pdf) | 先独立作答。保留 A 部分全部 86 道题和 B 部分的考试要求。 |
| [Fragenkatalog 题目与答案版（18 页）](Pruefung_HS26/Fragenkatalog_Antworten_ZH.pdf) | 按原编号核对答案、选择项与解题理由。两版末页均附德语题干对照。 |
| [Skript 中文译稿（183 页）](Skript_ZH/Skript_ZH.pdf) | 第 0–9 章沿用 11 月 27 日版译稿。第 178 页补译 12 月 16 日版重点修订并对照两版页码。旧正文尚未逐句校订。 |

题纲明确列出 Zeitentwicklung 大题。第 9 章、推导、Serie 5 从 (ii) 起、Termsymbole 和 Hundsche Regeln 不考。给定 S、L、J 计算 Zeeman 分裂仍在范围内。原题库和 Übung 文件均保留原样。

## 备考总结页码

| PDF 页码 | 内容 |
| --- | --- |
| 28–29 | Serie 5，势垒宽度对 Transmission 的影响 |
| 30–31 | Kapitel 4，Formalismus 与 Messprozess · Serie 6 |
| 32–33 | Kapitel 5，Zentralfeld 与 Drehimpuls · Serie 7 |
| 34–35 | Kapitel 6，Wasserstoffatom 与 Atomorbitale · Serie 8 |
| 36–37 | Kapitel 7，Elektron im Magnetfeld · Serie 9 |
| 38–39 | Kapitel 7 续篇，钠 D 线、共振和自旋的时间演化 · Serie 10–11 |
| 40–42 | Kapitel 8，Mehrelektronensysteme、交换、磁矩与谱学 · Serie 12 |
| 43–48 | Formelübersicht、Übung 索引与三组 Selbsttest |
| 49–51 | 原始文件定位、易错点和后续接口 |

## 原始资料

根目录收录 Vorbesprechung、Kapitel 1–8 课件、Recap、三版 Skript、两版 Fragenkatalog、Formelblatt，以及 Serie 0–12 的题面和 Lösung。备考使用 [QM_Formelblatt_HS26.pdf](QM_Formelblatt_HS26.pdf)。[助教笔记 Woche 01–11](Moodle/Notizen)、[七个随课动画](Moodle/Animationen)和 [Serie 8 的 Orbitale 程序](Moodle/Serie8/orbitale.py) 单独归档。ATR 补充资源以外链发布。[Moodle 课程](https://moodle-app2.let.ethz.ch/course/view.php?id=29245) · [ATR 视频](https://youtu.be/q0evGXCK-sY)

## 文件与源码导航

| 文件或目录 | 用途 |
| --- | --- |
| [总结与考试资料源码包](QM1_HS26_LaTeX.zip) | 包含备考总结、考试专项、题目版和带答案版四份可编辑文档。解压后保留目录结构。 |
| [讲义翻译源码包](Skript_ZH_LaTeX.zip) | 包含完整中文讲义源码及公式、插图分册，可独立编译。 |
| [kapitel](kapitel) | 第 4–8 章、Serie 10–11 和综合自测。前几章在根目录主源文件内。 |
| [Pruefung_HS26](Pruefung_HS26) | 考试专项与两份题库的 PDF 和 LaTeX。共用版式在 `qm-layout.tex`，专项分节在 `training-*.tex`。 |
| [Skript_ZH](Skript_ZH) | 当前讲义译稿。入口为 `Skript_ZH.tex`，新版补译在 `nachtrag-1216.tex`。编译时保留 `mathematik`。 |
| [QM1_Skript_CN](QM1_Skript_CN) | 首次发布的独立讲义译稿，保留供旧链接和版本对照使用。日常阅读请选择上面的 Skript_ZH。 |
| [最新版德文讲义](Skript_QM_20261216.pdf) · [期末回顾](Recap-%20HS26.pdf) | 原讲义按日期命名。核对术语和新版页码时使用 12 月版。 |
| [德文题库](QM_Katalog_HS26_ohne_Lösungen.pdf) · [德文原解](QM_Katalog_HS26_Lösungen.pdf) | 与中文译本题号一致。先练 A 部分短题，再按 B 部分索引回到对应 Serie。 |
| `QM_Serie_N.pdf` 与带 Lösung 的同号文件 | N 为 0–12。每套分别保留题面和解答。 |
| [复习与自测](wiederholung.tex) · [旧预习稿](skript_ausblick.tex) | 前者编入总结，后者留作历史对照。根目录的 `.tex.example` 为续写模板。 |

## 编译

所有文档均使用 XeLaTeX 连续编译两次。考试专项和题库应在各自入口所在目录编译，详见[各文档入口与续写方法](README_备考总结.md)。

Overleaf 以 main.tex 为主文件，编译器选 XeLaTeX。在本地 PowerShell 运行 ./build_summary.ps1。原来的 [Kapitel 1–3 版本（33 页）](QM1_Kapitel1-3_Zusammenfassung.pdf) 与配套源文件仍可查阅。
