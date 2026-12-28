"use strict";
const subId=(s,t,q)=>s+"-"+t+"-"+q.no.replace("*","");
const itemList=t=>t.items.filter(item=>typeof item==="object");
const sheetCount=s=>s.tasks.flatMap(t=>itemList(t).filter(q=>state.exercises.includes(subId(s.id,t.id,q)))).length;
function agenda() {
  return `<section class="exam-info">
    <div class="section-head">${sectionTitle("大题范围","Teil B")}</div>
    <p>HS26 期末笔试 150 分钟，可带计算器，考卷附带官方公式表（Formelblatt）。试卷分两部分：Teil A 是理解与概念短题（不少原题或改编题直接出自题库）；Teil B 共三道计算与解释大题——其中<strong>必有一道考时间演化</strong>，另外两道从其余五个专题里抽考。</p>
    <p>各道大题的小问里还常顺带考光子能量、德布罗意波长、对波函数求导作用算符、或套已知积分算期望值，先把 Serie 1 和 Serie 2 的基本功练熟最稳妥。</p>
    <div class="topic-list">${PART_B.map(([title,de,hint,refs,page],i)=>`<section>
      <h3>${title}<small lang="de">${de}</small></h3>
      <p>${hint}</p>
      <div class="actions">${refs.map(([n,t,f,end])=>`<a href="#series/${n}${t?"/"+t:""}${f?"/"+f:""}" class="text-link">Serie ${n}${t?" · "+t:""}${f?" ("+f+(end?"–"+end:"")+")":""} ${icon("arrow",16)}</a>`).join("")}
      ${pdf(EXAM,"专项第 "+page+" 页",page)}</div></section>`).join("")}</div>
    <p class="notice">明确不考范围：第 9 章微扰论（Störungstheorie）、纯公式推导（Herleitungen）、Serie 5 从第 (ii) 问起的内容、自己推光谱项符号（Termsymbole）以及洪特规则（Hundsche Regeln）。注意：题目直接给出 S、L、J 让你算朗德因子并画塞曼分裂图仍在必考范围内！本站习题全解保留了全部原题与选做题供查阅。</p>
  </section>`;
}
function seriesIndex(tab) {
  const exam=tab==="exam";
  return `<div class="wrap page directory">
    ${crumbs([["习题详解"]])}
    <div class="title-row">
      ${heading("习题详解","Übungen und Lösungen","完整覆盖 Serie 0–12 共 13 套、21 道大题、116 个小问。建议先看题面自己列第一行式子，再点开看一步步的中文推导和防坑提示。")}
      <div class="actions">${pdf(BOOK+".pdf",icon("file",19)+" 合订本 PDF",null,"btn primary")}
        <a class="btn outline" href="${BOOK}.tex" download>${icon("download",18)} TeX 源码</a></div>
    </div>
    <nav class="chips" aria-label="习题目录">${chip("#series","全部习题",!exam)}${chip("#series/exam","考试大题范围",exam)}</nav>
    ${exam ? agenda() : `<div class="series-list">${sheets.map(s=>`<a href="#series/${s.id}">
      <span class="serie-id">Serie ${pad(s.id)}</span>
      <div><h2>${s.title}</h2><span lang="de">${s.de}</span></div>
      <div class="sheet-progress"><small>已练 ${sheetCount(s)} / ${s.count} 问</small>${meter(sheetCount(s),s.count,"练习进度")}</div>
      ${icon("arrow",22)}
    </a>`).join("")}</div>`}
  </div>`;
}
function blocks(parts) {
  return parts.map(item=>{
    if (typeof item==="string")return `<p>${rich(item)}</p>`;
    if (item.type==="figure") return `<figure class="detail-figure">
      <a href="figures/${item.name}.svg" target="_blank" rel="noopener" title="单独打开插图">
        <img src="figures/${item.name}.svg" alt="${esc(item.text.replaceAll('$',''))}" loading="lazy"></a>
      <figcaption>${rich(item.text)}</figcaption>
    </figure>`;
    return `<p class="solution-note"><b>${item.type==="pruefen"?"核对":"说明"}</b>${rich(item.text)}</p>`;
  }).join("");
}
function problemBlock(sheet,task,q) {
  const key=subId(sheet.id,task.id,q), done=state.exercises.includes(key);
  const part=q.no.replace("*","");
  return `<section class="exercise" id="ex-${key}">
      <div class="exercise-title">
        <h3><a href="#series/${sheet.id}/${task.id}/${part}"><span>(${part})</span> ${rich(q.title)} ${q.no.endsWith("*")?'<small>选做</small>':""}</a></h3>
        ${pdf(BOOK+".pdf","第 "+q.page+" 页",q.page)}
      </div>
      ${blocks(q.prompt)}
      <details class="answer-panel">
        <summary><span>${icon("book",18)} <span class="show-label">查看中文解析</span><span class="hide-label">收起解析</span></span>${icon("down",17)}</summary>
        <div class="worked">${blocks(q.solution)}</div>
      </details>
      <button type="button" class="ex-check" data-ex="${key}" aria-pressed="${done}">${icon("check",17)} <span>${done?"已练习":"标记已练习"}</span></button>
    </section>`;
}
function sheetNav(s) {
  return `<aside class="local-nav sheet-nav">
    <div class="current-chapter"><span id="sheet-count">已练 ${sheetCount(s)} / ${s.count} 问</span>
      <select aria-label="切换习题" id="sheet-switch"><option selected disabled hidden value="">Serie ${pad(s.id)}　切换习题</option>${sheets.map(other=>`<option value="${other.id}">Serie ${other.id}　${other.title}</option>`).join("")}</select></div>
    ${s.tasks.map(t=>`<div class="task-links"><a href="#series/${s.id}/${t.id}">${t.id}. ${t.title}</a><div>${itemList(t).map(q=>{
      const key=subId(s.id,t.id,q);
      return `<a data-ex-link="${key}" href="#series/${s.id}/${t.id}/${q.no.replace("*","")}" class="${state.exercises.includes(key)?"practiced":""}">(${q.no})</a>`;
    }).join("")}</div></div>`).join("")}
    <div class="local-files">
      ${pdf(BOOK+".pdf","合订本第 "+s.page+" 页",s.page)}
      <a href="${BOOK}.tex" download class="text-link">下载完整 TeX ${icon("download",15)}</a>
      ${pdf(PROJECT+"/blob/main/QM_Serie_"+s.id+".pdf","德文题面")}
      ${pdf(PROJECT+"/blob/main/QM_Serie_"+s.id+"_Lo%CC%88sung.pdf","德文原解")}
      ${s.id===8?pdf(PROJECT+"/blob/main/Moodle/Serie8/orbitale.py","轨道程序"):""}
    </div>
  </aside>`;
}
function sheetPage(s) {
  const chs=CHAPTERS.filter(c=>c.sheets.includes(s.id));
  return `<div class="wrap reader">
    ${crumbs([["习题详解","#series"],["Serie "+s.id]])}
    <div class="read-layout">${sheetNav(s)}
      <article class="paper sheet" data-sheet="${s.id}">
        ${heading(s.title,`Serie ${pad(s.id)} &nbsp; / &nbsp; ${s.de}`,rich(s.note))}
        <div class="sheet-actions">
          <button id="expand-all" type="button" class="text-link">${icon("plus",17)} 展开本套解析</button>
          ${chs.map(c=>`<a class="text-link" href="#chapter/${c.id}">${icon("book",16)} ${c.title}</a>`).join("")}
        </div>
        ${s.tasks.map(t=>`<section id="task-${t.id}" class="exercise-set">
          <p class="mini-label" lang="de">Aufgabe ${t.id} &nbsp; / &nbsp; ${t.de}</p><h2>${t.title}</h2>
          ${t.items.map(item=>typeof item==="string"?blocks([item]):problemBlock(s,t,item)).join("")}
        </section>`).join("")}
        <nav class="pageturn"><a href="${s.id>0?'#series/'+(s.id-1):'#series'}">${icon("back",17)} ${s.id>0?"Serie "+(s.id-1):"全部习题"}</a>
          <a href="${s.id<12?'#series/'+(s.id+1):'#series/exam'}">${s.id<12?"Serie "+(s.id+1):"考试大题范围"} ${icon("arrow",17)}</a></nav>
      </article>
    </div>
  </div>`;
}
function formulaDirectory(query,chapter) {
  const lists=CHAPTERS.filter(c=>!chapter||c.id===chapter).map(c=>{
    const filtered=c.sections.filter(row=>matches([c.title,c.de,...row].join(" "),query));
    if(!filtered.length) return "";
    return `<section class="formula-list">
      <h2><a href="#chapter/${c.id}" class="chapter-link"><small>${pad(c.id)}</small>${c.title} ${icon("link",17)}</a></h2>
      ${filtered.map(([title,de,,eq,note])=>`<article class="formula-entry">
        <h3>${title}</h3><p class="muted" lang="de">${de}</p>
        <div class="formula-band">${math(eq,true)}</div>
        <p>${rich(note)}</p>
      </article>`).join("")}
    </section>`;
  }).join("");
  return lists || emptyState("没有匹配的公式","试试关键词或其他章节。","#reference/terms","查找术语");
}
function termDirectory(query) {
  const filtered=terms.filter(([de,zh])=>matches(de+" "+zh,query));
  if(!filtered.length) return emptyState("没有找到相关术语","尝试中文关键词、德语词干或题库搜索。");
  return `<div class="term-counter">共 ${filtered.length} 条 · 页码取自 11 月 27 日版德文 Skript 的印刷页码，原版 PDF 页码需加 5。</div>
    <div class="terms-table"><table><thead><tr><th lang="de">Fachbegriff</th><th>中文</th><th>原书</th></tr></thead>
    <tbody>${filtered.map(([de,zh,page])=>`<tr><td lang="de"><button data-lookup="${esc(zh)}" title="在本站搜索${esc(zh)}">${esc(de)} ${icon("search",13)}</button></td><td>${esc(zh)}</td><td>${page}</td></tr>`).join("")}</tbody></table></div>`;
}
function referencePage(tab,termId) {
  const glossary=tab==="terms";
  const initial=glossary && terms[Number(termId)] ? terms[Number(termId)][0] : "";
  const formulaCount=CHAPTERS.reduce((sum,c)=>sum+c.sections.length,0);
  return `<div class="wrap page directory reference">
    ${crumbs([["公式与术语"]])}
    <div class="title-row">
      ${heading("公式与术语","Formeln und Fachbegriffe",glossary?"遇到不眼熟的德语词直接搜，点一下词条还能反查站内所有相关的章节、题库和习题。":"记公式一定要连着下面的“适用条件和防坑提示”一起记，点章节标题可跳回正文。")}
      ${glossary ? pdf(PROJECT+"/blob/main/Skript_QM_20261127.pdf","德文讲义",null,"btn outline") :pdf(FORMULAS,"打开考试公式表",null,"btn outline")}
    </div>
    <nav class="chips" aria-label="资料类别">${chip("#reference",`常用公式 <small>${formulaCount}</small>`,!glossary)}${chip("#reference/terms",`德中术语 <small>${terms.length}</small>`,glossary)}</nav>
    <div class="directory-filters">${searchBox("reference-search",glossary?"输入中文或德语，如 概率、Welle":"按概念搜索，如 动量、Spin",initial)}
      ${glossary?"":`<select id="reference-chapter" aria-label="筛选章节"><option value="0">全部章节</option>${CHAPTERS.map(c=>`<option value="${c.id}">${pad(c.id)}　${c.title}</option>`).join("")}</select>`}</div>
    <div id="reference-results">${glossary?termDirectory(initial):formulaDirectory("",0)}</div>
  </div>`;
}
function focusExercise(anchor, sheet) {
  const old=$(".focus-conditions");
  if (old && old.parentElement.id!==anchor) old.remove();
  $$("[data-ex-link]").forEach(a=>{
    const active="ex-"+a.dataset.exLink===anchor;
    a.classList.toggle("active",active);
    if(active)a.setAttribute("aria-current","step");
    else a.removeAttribute("aria-current");
  });
  const node=document.getElementById(anchor);
  if(!node||!node.classList.contains("exercise")||$(".focus-conditions",node)) return;
  const [, , taskId, part]=anchor.split("-");
  const task=sheet.tasks.find(t=>t.id===Number(taskId));
  const at=task.items.findIndex(item=>item.no?.replace("*","")===part);
  const conditions=task.items.slice(0,at).filter(item=>typeof item==="string");
  if(!conditions.length)return;
  const info=document.createElement("details");
  info.className="focus-conditions";
  info.innerHTML='<summary>查看本题条件 · Aufgabe '+task.id+'</summary>'+blocks(conditions);
  $(".exercise-title",node).after(info);
}
function initLibrary() {
  if($("#reference-search")){
    const update=()=>{
      const q=$("#reference-search").value, chapter=$("#reference-chapter");
      $("#reference-results").innerHTML=chapter?formulaDirectory(q,Number(chapter.value)):termDirectory(q);
      fitMath($("#reference-results"));
    };
    $("#reference-search").oninput=update;
    if($("#reference-chapter")) $("#reference-chapter").onchange=update;
  }
  if(!$(".sheet"))return;
  const s=sheets[Number($(".sheet").dataset.sheet)], details=$$(".answer-panel"), btn=$("#expand-all");
  $("#sheet-switch").onchange=e=>{const id=e.target.value;e.target.selectedIndex=0;location.hash="series/"+id;};
  const allOpen=()=>details.every(d=>d.open);
  const update=()=>{
    btn.innerHTML=allOpen()?icon("minus",17)+" 收起本套解析":icon("plus",17)+" 展开本套解析";
    btn.setAttribute("aria-expanded",allOpen());
  };
  btn.onclick=()=>{const next=!allOpen();details.forEach(panel=>panel.open=next);update();};
  for(const panel of details)panel.addEventListener("toggle",update);
  $$("[data-ex]").forEach(b=>b.onclick=()=>{
    const key=b.dataset.ex;
    toggleItem(state.exercises,key);
    const done=state.exercises.includes(key);
    b.setAttribute("aria-pressed",done);
    $("span",b).textContent=done?"已练习":"标记已练习";
    $(`[data-ex-link="${key}"]`).classList.toggle("practiced",done);
    $("#sheet-count").textContent=`已练 ${sheetCount(s)} / ${s.count} 问`;
  });
}

function dashboard() {
  const good=numGood(), review=selectQuestions("review"), bookmarks=selectQuestions("saved");
  const reading=CHAPTERS.find(c=>c.id===state.last)||CHAPTERS[0];
  const groups=[["已读章节",state.read.length,8,"#chapters"],["题库已掌握",good,86,"#questions"],["待复习",review.length,86,"#questions/review"],["习题已练",state.exercises.length,116,"#series"]];
  return `<div class="wrap page directory dashboard">
    ${crumbs([["我的学习"]])}
    <div class="title-row">
      ${heading("我的学习","Lernfortschritt",savedLocally?"学习记录和答题草稿保存在当前浏览器。在线版和本地版各自记录。":"本浏览器限制了本地存储，记录只在当前页面有效。")}
      <a class="btn primary" href="#chapter/${reading.id}">${state.last?"继续":"开始"}第 ${reading.id} 章 ${icon("arrow",17)}</a>
    </div>
    <div class="stats">${groups.map(([label,n,total,href])=>`<a href="${href}"><span>${label} ${icon("arrow",17)}</span><strong>${n}<small> / ${total}</small></strong>${meter(n,total,label)}</a>`).join("")}</div>
    <section class="me-section"><div class="section-head">${sectionTitle("待复习","Wiederholen")}${review.length?`<a class="text-link" href="#q/${review[0].id}/review">开始重练 ${icon("arrow",17)}</a>`:""}</div>
      ${review.length?review.map(q=>questionRow(q,"review")).join(""):`<p class="muted">做错的选择题和自评“需要重练”的问答题会出现在这里。</p>`}
    </section>
    <section class="me-section"><div class="section-head">${sectionTitle("收藏题目","Lesezeichen")}</div>
      ${bookmarks.length?bookmarks.map(q=>questionRow(q,"saved")).join(""):`<p class="muted">点答题页右上角的书签图标，收藏想再看的题目。</p>`}
    </section>
    <div class="data-controls"><button class="btn outline" id="progress-export">${icon("download",16)} 导出记录</button><button class="btn outline" id="progress-import">${icon("up",16)} 导入记录</button><input hidden type="file" id="progress-file" accept="application/json,.json"><button class="text-link reset-action" id="progress-reset">清空学习记录</button></div>
    <p class="muted small-note">导出文件包含本机保存的练习记录和问答草稿。可在另一台设备或离线版中导入。</p>
  </div>`;
}
