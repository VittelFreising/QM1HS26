"use strict";
const VIEWS = [
  ["matterhorn", "马特洪峰的雪壁与晴空", "Matterhorn, Wallis", "Peter Bromley"],
  ["bahn", "瑞士红色列车沿高山湖泊行驶", "Berninabahn, Graubünden", "Alessandro Prato"],
  ["lauterbrunnen", "劳特布龙嫩山谷与瀑布", "Lauterbrunnen, Bern", "Tim Trad"]
];
let viewIndex = 0;
function landscape(index) {
  const [src,alt] = VIEWS[index];
  return `<picture class="landscape ${src}"><source media="(max-width: 640px)" srcset="images/${src}-small.webp"><img src="images/${src}.webp" fetchpriority="high" alt="${alt}"></picture>`;
}
function changeSlide(index) {
  viewIndex = (index + VIEWS.length) % VIEWS.length;
  $(".mountains").innerHTML = landscape(viewIndex);
  $(".location span").textContent = VIEWS[viewIndex][2];
  $(".location").title = "© " + VIEWS[viewIndex][3] + " / Unsplash";
  $$(".dots button").forEach((el,i)=>el.setAttribute("aria-pressed", i===viewIndex));
}
function home() {
  const resume = CHAPTERS.find(c=>!state.read.includes(c.id));
  const current = state.last && !state.read.includes(state.last) ? state.last : resume?.id;
  const studying = state.last || state.read.length;
  return `<section class="hero" aria-label="瑞士山景">
    <div class="mountains">${landscape(viewIndex)}</div>
    <div class="wrap hero-body">
      <div class="hero-copy">
        <div class="semester">ETH ZÜRICH <span></span> HS 2026</div>
        <h1>量子力学 <span>I</span></h1>
        <p lang="de">Quantenmechanik I</p>
        <div class="hero-actions">
          <a class="btn primary" href="${current ? '#chapter/'+current : '#me'}">${current ? (studying?"继续学习":"开始学习") : "复习进度"} ${icon("arrow",21)}</a>
          <a class="btn ghost" href="#questions">${icon("note",19)} 题库练习</a>
        </div>
      </div>
      <div class="hero-foot">
        <div class="dots" role="group" aria-label="选择山景">${VIEWS.map((v,i)=>`<button type="button" data-slide="${i}" aria-label="${v[2]}" aria-pressed="${i===viewIndex}"><span></span></button>`).join("")}</div>
        <div class="hero-controls">
          <div class="location" title="© ${VIEWS[viewIndex][3]} / Unsplash">${icon("pin",17)}<span lang="de" aria-live="polite">${VIEWS[viewIndex][2]}</span></div>
          <button class="icon-btn" data-slide="prev" aria-label="上一张山景">${icon("left",19)}</button>
          <button class="icon-btn" data-slide="next" aria-label="下一张山景">${icon("right",19)}</button>
        </div>
      </div>
    </div>
  </section>
  <section class="wrap chapter-area" id="chapters">
    <div class="section-head">
      ${sectionTitle("章节学习","Kapitel")}
      <div class="chapter-controls"><span class="chapter-count">${state.read.length ? `已读 ${state.read.length} / 8 章` : "8 章 · 86 道题"}</span>
        <div class="segmented" role="group" aria-label="章节视图">
          ${["grid","list"].map((k,i)=>`<button data-layout="${k}" aria-pressed="${state.layout===k}" title="${i?'列表':'网格'}" aria-label="${i?'列表':'网格'}视图">${icon(k,18)}</button>`).join("")}
        </div>
      </div>
    </div>
    <div id="chapter-grid" class="chapter-grid ${state.layout==="list"?"is-list":""}">
      ${CHAPTERS.map(chapterTile).join("")}
    </div>
  </section>
  <section class="focus-area">
    <div class="wrap focus-grid">
      <div class="focus-copy">
        <p class="eyebrow">TEIL B &nbsp; / &nbsp; ZEITENTWICKLUNG</p>
        <h2>时间演化（笔试必考大题）</h2>
        <p>同样一个电子自旋，顺着磁场方向测，概率一动不动；横过来垂直于磁场测，概率却随着时间来回翻转。动手拖一下初态角度和演化时间，一眼看懂拉莫尔进动是怎么算出来的。</p>
        <a href="#chapter/7/lab" class="btn primary">打开交互实验 ${icon("arrow",19)}</a>
      </div>
      <a href="#chapter/7/lab" class="feature-plot" aria-label="查看自旋测量概率随时间的变化">${spinPreview()}</a>
    </div>
  </section>
  <section class="wrap download-section">
    <div class="section-head">${sectionTitle("复习资料","Materialien")}</div>
    <div class="resources">${resources()}</div>
  </section>`;
}
function chapterTile(c) {
  const done = state.read.includes(c.id), level = numGood(byChapter(c.id)), n = c.range[1]-c.range[0]+1;
  return `<a class="chapter-tile" href="#chapter/${c.id}">
    <div class="chapter-image">
      <img src="images/chapter-${c.id}.webp" width="1080" height="720" alt="" loading="lazy">
      <span class="tile-kicker" lang="de">Kapitel ${pad(c.id)}</span>
      ${done ? `<span class="read-flag" aria-label="已读">${icon("check",16)}</span>` : ""}
    </div>
    <div class="tile-caption">
      <div><h3>${c.title}</h3><p lang="de">${c.de}</p></div>
      <div class="tile-meta">${level ? `已掌握 ${level} / ${n} 题` : `题库 ${pad(c.range[0])}–${pad(c.range[1])}`}</div>
      <span class="tile-arrow">${icon("arrow",22)}</span>
    </div>
  </a>`;
}
function resources() {
  const links = [
    [SUMMARY,"备考总结","58 页 · Kapitel 1–8"],
    [EXAM,"考试专项与模拟题","20 页 · Prüfungstraining"],
    [FORMULAS,"考试公式表","HS26 · Formelblatt"],
    [BOOK+".pdf","习题全解","44 页 · Serie 0–12"]
  ];
  return links.map(([url,title,note])=>`<a href="${url}" target="_blank" rel="noopener" class="resource">
    ${icon("file",27)}<div><strong>${title}</strong><small>${note}</small></div>${icon("link",18)}</a>`).join("");
}
function localNav(c) {
  const links = [["notes","章节笔记"],["lab","交互实验"],["example","例题拆解"],["practice","本章练习"]];
  return `<aside class="local-nav">
    <div class="current-chapter">
      <span>Kapitel ${pad(c.id)}</span>
      <select aria-label="切换章节" id="chapter-switch">${CHAPTERS.map(ch=>`<option value="${ch.id}" ${ch.id===c.id?"selected":""}>${pad(ch.id)}　${ch.title}</option>`).join("")}</select>
    </div>
    <nav aria-label="章内导航">${links.map(([key,label])=>`<a href="#chapter/${c.id}/${key}" data-anchor="${key}">${label}</a>`).join("")}</nav>
    <div class="local-files">
      ${pdf(SUMMARY,`总结第 ${c.pages.join("–")} 页`,c.pages[0])}
      ${pdf(EXAM,`专项第 ${c.training} 页`,c.training)}
      ${c.id===7||c.id===6||c.id===3 ? pdf(EXAM,"时间演化专项",12):""}
    </div>
  </aside>`;
}
function chapterPage(c) {
  const done = state.read.includes(c.id), next = CHAPTERS[c.id], qs = byChapter(c.id);
  state.last = c.id;
  save();
  return `<div class="wrap reader">
    ${crumbs([["章节学习","#chapters"],[c.title]])}
    <div class="read-layout">
      ${localNav(c)}
      <article class="paper">
        <div id="notes">
          ${heading(c.title,c.de,c.intro)}
          ${c.sections.map(([title,de,body,eq,hint],i)=>`<section class="concept">
            <p class="mini-label" lang="de">${pad(i+1)} &nbsp; / &nbsp; ${de}</p>
            <h2>${title}</h2>
            <p>${rich(body)}</p>
            <div class="formula-band">${math(eq,true)}</div>
            <p>${rich(hint)}</p>
          </section>`).join("")}
        </div>
        <section id="lab" class="chapter-lab">${labPanel(c.lab)}</section>
        <section id="example" class="example">
          <p class="mini-label">例题拆解 &nbsp; / &nbsp; ${c.example[1]}</p>
          <h2>${c.example[0]}</h2>
          ${c.example.slice(2).map((t,i)=>`<div class="step"><b>${i+1}</b><p>${rich(t)}</p></div>`).join("")}
        </section>
        <section id="practice" class="practice">
          <h2>本章练习</h2>
          <p>题库 ${c.range.join("–")}　·　已掌握 ${numGood(qs)} / ${qs.length} 题</p>
          <div class="question-strip">${qs.map(q=>questionNumber(q,"chapter-"+c.id)).join("")}</div>
          <div class="actions">
            <a class="btn primary" href="#q/${(qs.find(q=>state.grades[q.id]!=="yes")||qs[0]).id}/chapter-${c.id}">练习本章 ${icon("arrow",18)}</a>
            <button type="button" class="btn outline" id="read-toggle" data-read="${c.id}" aria-pressed="${done}">${done ? icon("check",18)+" 已读完本章" : "标记为已读"}</button>
          </div>
          <div class="sheet-links">${c.sheets.map(n=>`<a href="#series/${n}"><b>Serie ${n}</b> ${sheets[n].title} ${icon("arrow",17)}</a>`).join("")}</div>
        </section>
        <nav class="pageturn">${c.id>1?`<a href="#chapter/${c.id-1}">${icon("back",18)} 上一章</a>`:'<a href="#chapters">全部章节</a>'}
          <a href="${next?'#chapter/'+next.id:'#me'}">${next?'下一章 · '+next.title:'查看学习进度'} ${icon("arrow",18)}</a></nav>
      </article>
    </div>
  </div>`;
}
