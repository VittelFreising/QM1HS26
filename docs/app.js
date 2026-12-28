"use strict";
const NAV = [["home","首页"],["chapters","章节学习"],["questions","题库练习"],["series","习题详解"],["reference","公式与术语"]];
const scrollMotion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
const brand = `<a class="brand" href="#home" aria-label="QM1 学习首页"><img src="mark.svg" width="36" height="36" alt="">QM1</a>`;
function shell() {
  $("#site-header").innerHTML=`<div class="wrap header-body">
    ${brand}
    <nav class="main-nav" id="navigation" aria-label="主导航">
      ${NAV.map(([id,label])=>`<a data-nav="${id}" href="#${id}">${label}</a>`).join("")}
    </nav>
    <div class="header-tools">
      <button type="button" class="icon-btn" id="open-search" title="搜索 (Ctrl K)" aria-label="站内搜索">${icon("search",23)}</button>
      <span class="divider"></span>
      <a data-nav="me" href="#me" class="profile" aria-label="我的学习">${icon("bookmark",21)}<span>我的学习</span></a>
      <button type="button" class="icon-btn" id="menu" aria-expanded="false" aria-controls="navigation" aria-label="菜单">${icon("menu",23)}</button>
    </div>
  </div>`;
  $("#site-footer").innerHTML=`<div class="wrap">
    <div class="foot-top">${brand}<div class="foot-links"><a href="#series/exam">考试范围</a><a href="#reference/terms">德中术语</a>
    <a href="${BOOK}.tex" download>习题 TeX ${icon("download",14)}</a><a href="${PROJECT}" target="_blank" rel="noopener">GitHub ${icon("link",14)}</a></div>
    <button type="button" id="top" class="icon-btn" aria-label="回到顶部" title="回到顶部">${icon("up",20)}</button></div>
    <div class="foot-bottom"><span>ETH Zürich · QM1 HS26　个人学习笔记，依据课程题库与习题整理。</span><a href="CREDITS.md" target="_blank" rel="noopener">摄影与组件来源 ${icon("link",13)}</a></div>
  </div>`;
  $("#top").onclick=()=>window.scrollTo({top:0,behavior:scrollMotion()});
  $("#menu").onclick=()=>toggleMenu($("#menu").getAttribute("aria-expanded")!=="true");
  $("#open-search").onclick=()=>openSearch();
}
function toggleMenu(open) {
  const b=$("#menu");
  if(b.getAttribute("aria-expanded")===String(open))return;
  b.setAttribute("aria-expanded",open);
  b.innerHTML=icon(open?"close":"menu",23);
  $("#navigation").classList.toggle("is-open",open);
}
function searchResults(term) {
  const q=term.trim();
  if(!q) return `<p class="results-label">常用入口</p>
    ${[["#series/exam","考试范围","Teil B"],["#chapter/7/lab","自旋进动与测量","Spinpräzession"],["#chapter/3/lab","势阱中的叠加态","Zeitentwicklung"],["#questions/review","待复习题目","Wiederholen"],["#reference/terms","德中术语","Fachbegriffe"]].map(([href,title,de])=>searchResult(href,"",title,de)).join("")}`;
  const rows=[];
  function add(name,results) {
    if(results.length)rows.push(`<p class="results-label">${name} · ${results.length}</p>`+results.join(""));
  }
  add("章节与实验",CHAPTERS.filter(c=>matches([c.title,c.de,c.intro,...c.sections.flat(),...c.example,LABS[c.lab].title].join(" "),q)).map(c=>searchResult("#chapter/"+c.id,pad(c.id),c.title,c.de)));
  add("题库",questions.filter(item=>questionMatches(item,q)).map(item=>searchResult("#q/"+item.id+"/all",pad(item.id),item.prompt,"",true)));
  const exercises=[];
  for(const s of sheets) {
    if(matches([s.title,s.de,"Serie "+s.id].join(" "),q)) exercises.push(searchResult("#series/"+s.id,"S"+s.id,s.title,s.de));
    for(const t of s.tasks) {
      if(matches([t.title,t.de,...t.items.filter(i=>typeof i==="string")].join(" "),q)) exercises.push(searchResult("#series/"+s.id+"/"+t.id,"S"+s.id,t.title,t.de));
      for(const item of itemList(t)) {
        if(matches([item.title,...item.prompt].join(" "),q)) exercises.push(searchResult(`#series/${s.id}/${t.id}/${item.no.replace("*","")}`,"S"+s.id,item.title,`Aufgabe ${t.id} (${item.no})`));
      }
    }
  }
  add("习题",exercises);
  add("术语",terms.flatMap(([de,zh],i)=>matches(de+" "+zh,q)?[searchResult("#reference/terms/"+i,"",zh,de)]:[]));
  return rows.join("")||`<p class="no-result">没有找到“${esc(q)}”。试试中文关键词、德语词干或题号。</p>`;
}
function searchResult(url,prefix,title,de,question=false) {
  return `<a class="search-result" href="${url}">${prefix?`<small>${prefix}</small>`:""}<div><div>${question?rich(title):esc(title)}</div>${de?`<span lang="de">${esc(de)}</span>`:""}</div>${icon("right",17)}</a>`;
}
function openSearch(value="") {
  toggleMenu(false);
  const dialog=$("#search-panel");
  dialog.innerHTML=`<div class="search-head"><h2 class="sr" id="search-title">站内搜索</h2>
    ${searchBox("global-query","搜索章节、题号、习题和德语术语",value)}
    <button type="button" class="icon-btn" aria-label="关闭搜索" id="close-search">${icon("close",21)}</button></div>
    <div class="search-results">${searchResults(value)}</div>`;
  if(!dialog.open)dialog.showModal();
  dialog.onkeydown=e=>{
    if(e.key==="Escape"&&!e.isComposing) {
      e.preventDefault();
      e.stopPropagation();
      dialog.close();
    }
  };
  const input=$("#global-query"), results=$(".search-results");
  input.focus();
  input.oninput=()=>{results.innerHTML=searchResults(input.value);results.scrollTop=0;};
  input.onkeydown=e=>{
    if(e.isComposing) return;
    if(e.key==="Enter")$("a",results)?.click();
    if(e.key==="ArrowDown"){e.preventDefault();$("a",results)?.focus();}
  };
  results.onkeydown=e=>{
    const links=$$("a",results), i=links.indexOf(document.activeElement);
    if(e.key==="ArrowDown"){e.preventDefault();links[i+1]?.focus();}
    if(e.key==="ArrowUp"){e.preventDefault();(links[i-1]||input).focus();}
  };
  $("#close-search").onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog||e.target.closest("a"))dialog.close();};
}
function confirmAction(title,message,action,callback) {
  const dialog=$("#confirm-panel");
  dialog.innerHTML=`<h2 id="confirm-title">${title}</h2><p>${message}</p>
    <div class="actions"><button class="btn outline" id="cancel" type="button">取消</button><button class="btn primary" id="confirm" type="button">${action}</button></div>`;
  $("#confirm").onclick=()=>{dialog.close();callback();};
  $("#cancel").onclick=()=>dialog.close();
  dialog.showModal();
}
function parseProgress(text) {
  const data=JSON.parse(text);
  if(data.format!=="qm1-hs26-v1"||!data.progress) throw Error("Invalid progress");
  const s=data.progress, clean=blankState();
  const allowed=new Set(sheets.flatMap(sheet=>sheet.tasks.flatMap(t=>itemList(t).map(q=>subId(sheet.id,t.id,q)))));
  clean.read=CHAPTERS.map(c=>c.id).filter(id=>s.read.includes(id));
  clean.exercises=Array.from(new Set(s.exercises.filter(id=>allowed.has(id))));
  for (const {id} of questions) {
    if(s.bookmarks.includes(id))clean.bookmarks.push(id);
    if(["yes","no"].includes(s.grades[id]))clean.grades[id]=s.grades[id];
    if(typeof s.drafts[id]==="string")clean.drafts[id]=s.drafts[id].slice(0,5000);
    if(Number.isSafeInteger(s.attempts[id])&&s.attempts[id]>0)clean.attempts[id]=s.attempts[id];
  }
  if(CHAPTERS.some(c=>c.id===s.last)) clean.last=s.last;
  if(s.layout==="list")clean.layout="list";
  return clean;
}
function setProgress(nextState, message) {
  state=nextState;
  quizSession=null;
  save();
  route(true);
  notify(message);
}
function initProgress() {
  $("#progress-export").onclick=()=>{
    const file=new Blob([JSON.stringify({format:"qm1-hs26-v1",progress:state},null,2)],{type:"application/json"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(file);
    a.download="QM1-HS26-progress.json";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
  };
  const file=$("#progress-file");
  $("#progress-import").onclick=()=>file.click();
  file.onchange=async()=>{
    if(!file.files.length)return;
    try{
      if(file.files[0].size>5000000) throw Error("File too large");
      const clean=parseProgress(await file.files[0].text());
      confirmAction("导入学习记录？",`文件中有 ${clean.read.length} 章阅读记录、${Object.keys(clean.grades).length} 道题的作答记录和 ${clean.exercises.length} 个已练小问。导入会替换当前记录和草稿。`,"确认导入",()=>setProgress(clean,"已导入学习记录"));
    } catch {notify("无法读取文件，请选择由本网站导出的 JSON 记录。");}
    file.value="";
  };
  $("#progress-reset").onclick=()=>confirmAction("清空学习记录？","当前浏览器里的作答记录、收藏、草稿和阅读进度都会被清除。清空前可先导出备份。","清空记录",()=>setProgress(blankState(),"记录已清空"));
}
let currentPage="", observer;
function jump(node, smooth=false) {
  if(node)node.scrollIntoView({block:"start",behavior:smooth?scrollMotion():"instant"});
  else window.scrollTo({top:0,behavior:"instant"});
}
function initReading() {
  const c=Number($("#chapter-switch").value);
  $("#chapter-switch").onchange=e=>location.hash="chapter/"+e.target.value;
  $("#read-toggle").onclick=e=>{
    toggleItem(state.read,c);
    const done=state.read.includes(c);
    e.currentTarget.setAttribute("aria-pressed",done);
    e.currentTarget.innerHTML=done?icon("check",17)+" 已读完本章":"标记为已读";
    notify(done?"本章已标记为已读":"已取消已读标记");
  };
  const links=$$("[data-anchor]");
  function setActive(key){
    links.forEach(a=>a.dataset.anchor===key?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
  }
  setActive("notes");
  observer=new IntersectionObserver(entries=>{
    const visible=entries.find(e=>e.isIntersecting);
    if(visible)setActive(visible.target.id);
  },{rootMargin:"-16% 0px -53% 0px"});
  links.forEach(a=>observer.observe(document.getElementById(a.dataset.anchor)));
  initLab();
}
function route(force=false) {
  const [part,arg,sub,partId]=location.hash.substring(1).split("/");
  $$("dialog[open]").forEach(d=>d.close());
  toggleMenu(false);
  const main=$("#main");
  if(part==="main"){main.focus();return;}
  let nav="home", content, title="量子力学 I", anchor="", init=()=>{};
  const id=Number(arg);
  let key=part;
  if(part==="chapter" && Number.isInteger(id)&&CHAPTERS[id-1]) {
    nav="chapters";
    key="chapter/"+id;
    title=chapterName(id);
    if(["lab","notes","practice","example"].includes(sub)) anchor=sub;
    content=()=>chapterPage(CHAPTERS[id-1]);
    init=initReading;
  } else if(part==="questions"){
    key="questions/"+arg;
    title="题库练习";
    nav="questions"; content=()=>quizPage(arg||"all");init=initQuiz;
  } else if(part==="q" && Number.isInteger(id)&&questions[id-1]){
    key=location.hash;
    title="题库 · 第 "+id+" 题";
    nav="questions";content=()=>questionPage(questions[id-1],sub||"all");init=initQuiz;
  } else if(part==="series"){
    nav="series";
    key="series/"+arg;
    title="习题详解";
    init=initLibrary;
    if(arg!==undefined && arg!=="" && Number.isInteger(id)&&sheets[id]){
      title="Serie "+id+" · "+sheets[id].title;
      content=()=>sheetPage(sheets[id]);
      if(sub)anchor=partId?`ex-${id}-${sub}-${partId}`:"task-"+sub;
    } else content=()=>seriesIndex(arg);
  } else if(part==="reference"){
    nav="reference";key=location.hash;
    title="公式与术语";content=()=>referencePage(arg,sub);init=initLibrary;
  } else if(part==="me"){
    nav="me";title="我的学习";content=dashboard;init=initProgress;
  } else {
    if(part==="chapters"){nav="chapters";anchor="chapters";}
    key="home";content=home;
  }
  if(part!=="q")quizSession=null;
  if(part!=="questions"&&part!=="q")quizDraftQuery="";
  const same=key===currentPage&&!force;
  if(!same){
    if(observer)observer.disconnect();
    stopLab();
    main.innerHTML=content();
    init();
    currentPage=key;
    main.focus({preventScroll:true});
  }
  $$("[data-nav]").forEach(a=>a.dataset.nav===nav?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  document.title=title+" · QM1 HS26";
  if (part==="series" && sheets[id] && $(".sheet")) focusExercise(anchor,sheets[id]);
  fitMath(main);
  const go=()=>jump(anchor?document.getElementById(anchor):null,same);
  go();
  if(!same) document.fonts.ready.then(()=>{
    if(currentPage===key){
      fitMath(main);
      if(anchor)go();
    }
  });
}

document.addEventListener("click", e=>{
  if (location.protocol==="file:" && e.target.closest('a[download][href$=".tex"]')) {
    e.preventDefault();
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([LOCAL_TEX],{type:"application/x-tex;charset=utf-8"}));
    a.download="QM1_Serien_0-12_ZH.tex";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
    return;
  }
  const btn=e.target.closest("button");
  if(!e.composedPath().includes($("#menu")))toggleMenu(false);
  const a=e.target.closest('a[href^="#"]');
  if(a&&a.getAttribute("href")==="#main") {e.preventDefault();$("#main").focus();return;}
  if(a&&a.hasAttribute("data-nav")&&a.dataset.nav==="questions") quizDraftQuery="";
  if(a&&a.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
    e.preventDefault();
    if(a.hasAttribute("data-nav")&&a.dataset.nav==="questions")route(true);
    else route();
  }
  if(!btn)return;
  const d=btn.dataset;
  if(d.slide){
    changeSlide(d.slide==="prev"?viewIndex-1:d.slide==="next"?viewIndex+1:Number(d.slide));
  }
  if(d.layout) {
    state.layout=d.layout;
    $("#chapter-grid").classList.toggle("is-list",d.layout==="list");
    $$("[data-layout]").forEach(b=>b.setAttribute("aria-pressed",d.layout===b.dataset.layout));
    save();
  }
  if(d.shuffle) {
    newSession(d.shuffle,true);
    if(quizSession.ids.length)location.hash=`q/${quizSession.ids[0]}/${d.shuffle}`;
  }
  if(d.bookmark){
    const id=Number(d.bookmark);
    toggleItem(state.bookmarks,id);
    btn.outerHTML=markButton(id);
    $("[data-bookmark]").focus({preventScroll:true});
    notify(state.bookmarks.includes(id)?"已收藏到“我的学习”":"已取消收藏");
  }
  if(d.lookup)openSearch(d.lookup);
});
document.addEventListener("keydown",e=>{
  if(e.isComposing||$("dialog[open]"))return;
  if(e.key==="Escape") {toggleMenu(false);return;}
  if((e.key.toLowerCase()==="k" && (e.ctrlKey||e.metaKey)) || (e.key==="/"&&!e.target.closest("input,textarea,select"))){
    e.preventDefault();openSearch();return;
  }
  if(e.target.closest("input,textarea,select")||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  if($("#active-quiz")&&/^[a-d1-4]$/i.test(e.key)){
    const i="abcd".indexOf(e.key.toLowerCase());
    const b=$(`[data-pick="${i<0?Number(e.key)-1:i}"]`);
    if(b&&!b.disabled) {e.preventDefault();b.click();}
  }
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopLab();});
window.addEventListener("hashchange",()=>route());
let resizeJob;
window.addEventListener("resize",()=>{
  cancelAnimationFrame(resizeJob);
  resizeJob=requestAnimationFrame(()=>fitMath($("#main")));
});
document.addEventListener("toggle",event=>{
  if(event.target.matches("details[open]"))fitMath(event.target);
},true);
window.addEventListener("storage",e=>{if(e.key===STORAGE)state=readState();});
if("scrollRestoration" in history)history.scrollRestoration="manual";
shell();
route();
