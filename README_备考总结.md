# 编译与续写

从 [main.tex](main.tex) 编译，或直接编辑 [QM1_Zusammenfassung.tex](QM1_Zusammenfassung.tex)。本地运行 ./build_summary.ps1，会用 XeLaTeX 编译两次并将最新版 QM1_Zusammenfassung.pdf 放在项目根目录。需要 ctex、Fandol、tcolorbox、pgfplots。中间文件存于 tmp/latex。

Kapitel 0–3 和 Serie 5 的补充在主源文件中。[kapitel](kapitel) 目录包含 Kapitel 4–8，每章可单独编辑。[第七章补充](kapitel/serie10-11.tex) 对应 Serie 10–11，[第八章](kapitel/kapitel8.tex) 对应 Serie 12。Übung 索引及自测在 [wiederholung.tex](wiederholung.tex) 与 [abschluss.tex](kapitel/abschluss.tex)。旧预习稿 [skript_ausblick.tex](skript_ausblick.tex) 留存查阅，已从考试版移出。

第八章之后会自动载入根目录下的 kapitel9.tex 与 ergaenzung.tex，文件不存在时跳过。题纲排除第九章。若需补充例题，可直接新建 ergaenzung.tex。

## 考试专项与两份题库

在 Pruefung_HS26 文件夹中各用 XeLaTeX 编译两遍，保留同目录的所有 .tex 文件。若上传至 Overleaf，建议将该文件夹的内容作为一个独立项目，切换主文件编译不同版本。

| 入口 | 对应内容 |
| --- | --- |
| [QM1_Pruefungstraining.tex](Pruefung_HS26/QM1_Pruefungstraining.tex) | 专项复习。按题型编辑 training-*.tex。在同目录新建 training-zusatz.tex 可追加练习。 |
| [Fragenkatalog_ZH.tex](Pruefung_HS26/Fragenkatalog_ZH.tex) | 仅题目。不含答案正文。 |
| [Fragenkatalog_Antworten_ZH.tex](Pruefung_HS26/Fragenkatalog_Antworten_ZH.tex) | 题目与答案。两份题库共用 katalog-start.tex 和 katalog-ende.tex，修改题干时应同步两个入口。 |

qm-layout.tex 是三份文档的共用版式。示意图均在源码内用 TikZ 绘制。附加的自编模拟题及时间分配仅用于练习。

## 讲义译稿

在 Skript_ZH 文件夹内编译两遍 Skript_ZH.tex。保留 mathematik 目录的公式和插图分册。12 月版重点修订选译在 nachtrag-1216.tex，旧章保留原来的页标记。讲义译稿单独打包为 Skript_ZH_LaTeX.zip。

10 月版的源文件、PDF 和当时的接口模板留作查阅。日常更新使用不带章节编号的 QM1_Zusammenfassung.tex。
