"use strict";
const QUIZ_GROUPS = {
  all:"全部题目", choice:"选择题", open:"问答题", fresh:"未作答", review:"待复习", saved:"已收藏"
};
let quizSession = null;
let quizDraftQuery = "";
function chapterOfGroup(group) {
  return Number(/^chapter-([1-8])$/.exec(group)?.[1]) || 0;
}
function groupName(group) {
  const c=chapterOfGroup(group);
  return c?chapterName(c):QUIZ_GROUPS[group] || "全部题目";
}
function selectQuestions(group) {
  switch(group) {
    case "choice": return questions.filter(q=>q.choices);
    case "open": return questions.filter(q=>!q.choices);
    case "review": return questions.filter(q=>state.grades[q.id]==="no");
    case "fresh": return questions.filter(q=>!state.grades[q.id]);
    case "saved": return questions.filter(q=>state.bookmarks.includes(q.id));
    default: return chapterOfGroup(group)?byChapter(chapterOfGroup(group)):questions;
  }
}
function questionNumber(q,group,current=0) {
  const status=state.grades[q.id], label=status==="yes"?"已掌握":status==="no"?"待复习":"未作答";
  const desc=`第 ${q.id} 题，${q.choices?"选择题":"问答题"}，${label}`;
  return `<a class="qnum ${status||""}" href="#q/${q.id}/${group}" title="${desc}" aria-label="${desc}" ${current===q.id?'aria-current="step"':""}>${pad(q.id)}</a>`;
}
function groupFilters(group) {
  return Object.entries(QUIZ_GROUPS).map(([k,name])=>chip("#questions/"+k,`${name} <small>${selectQuestions(k).length}</small>`,group===k)).join("");
}
function questionMatches(q,term) {
  return !term.trim() || String(q.id)===term.trim().replace(/^0/,"") || matches([q.prompt,q.answer,...q.choices||[],chapterName(q.chapter),CHAPTERS[q.chapter-1].de].join(" "),term);
}
function questionRow(q,group) {
  const status=state.grades[q.id];
  return `<a class="result-row" href="#q/${q.id}/${group}">
    <span class="number-tag ${status||""}">${pad(q.id)}</span>
    <div><small>Kapitel ${pad(q.chapter)}　·　${q.choices?"选择题":"问答题"}</small><div>${rich(q.prompt)}</div></div>${icon("right",18)}</a>`;
}
function questionDirectory(group, term="") {
  const all=selectQuestions(group).filter(q=>questionMatches(q,term));
  if (!all.length) {
    if(term) return emptyState("没有匹配的题目","可以换用题号、中文关键词或德语术语。","#questions","返回全部题目");
    if(group==="saved") return emptyState("还没有收藏题目","在答题页点书签图标，就能在这里集中练习。");
    if(group==="fresh") return emptyState("已作答全部题目","可以回到待复习题目，再独立完成一次。","#questions/review","查看待复习");
    return emptyState("目前没有待复习的题目","做错的选择题和自评为需要重练的问答题会出现在这里。");
  }
  if(term.trim() || ["review","saved"].includes(group)) return `<p class="muted">${all.length} 道题</p>${all.map(q=>questionRow(q,group)).join("")}`;
  return `<div class="qlegend"><span>未作答</span><span>已掌握</span><span>待复习</span></div>`+
  CHAPTERS.map(c=>{
    const subset=all.filter(q=>q.chapter===c.id);
    if(!subset.length)return "";
    return `<section class="quiz-block">
      <div class="block-head">
        <a href="#chapter/${c.id}" class="chapter-link"><small>${pad(c.id)}</small>${c.title} ${icon("link",15)}</a>
        <span>已掌握 ${numGood(subset)} / ${subset.length}</span>
      </div>
      <div class="question-strip">${subset.map(q=>questionNumber(q,group)).join("")}</div>
    </section>`;
  }).join("");
}
function quizPage(group) {
  quizSession=null;
  if(!Object.hasOwn(QUIZ_GROUPS,group)&&!chapterOfGroup(group)) group="all";
  const pool=selectQuestions(group);
  const q=pool.find(q=>!state.grades[q.id])||pool.find(q=>state.grades[q.id]!=="yes")||pool[0];
  return `<div class="wrap page directory">
    ${crumbs([["题库练习"]])}
    <div class="title-row">
      ${heading("题库练习","Fragenkatalog · Teil A","收录官方题库全部 86 道题：43 道课堂选择题点选即判分，43 道概念问答题可先写思路再翻答案自评。")}
      ${q?`<div class="actions"><a class="btn primary" href="#q/${q.id}/${group}">${group==="review"?"重练错题":"开始练习"} ${icon("arrow",19)}</a>
        <button class="btn outline" type="button" data-shuffle="${group}">${icon("shuffle",18)} 随机练习</button></div>`:""}
    </div>
    <nav class="chips" aria-label="题库筛选">${groupFilters(group)}</nav>
    <div class="directory-filters">${searchBox("quiz-search","搜索题号、知识点或德语术语",quizDraftQuery)}
      <select id="quiz-chapter" aria-label="按章节选题"><option value="all">全部章节</option>${CHAPTERS.map(c=>`<option value="chapter-${c.id}" ${chapterOfGroup(group)===c.id?"selected":""}>${pad(c.id)}　${c.title}</option>`).join("")}</select></div>
    <div id="question-directory" data-pool="${group}">${questionDirectory(group,quizDraftQuery)}</div>
  </div>`;
}
function newSession(group, shuffled=false, start=0) {
  const ids=selectQuestions(group).map(q=>q.id);
  if(start && !ids.includes(start)) ids.push(start);
  if(shuffled) {
    for(let i=ids.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
  }
  quizSession={group,ids,shuffled,done:new Set()};
}
function quizNavigation(id,group) {
  const {ids,shuffled}=quizSession;
  const i=ids.indexOf(id), next=ids[i+1], prev=ids[i-1];
  const again=ids.find(n=>!quizSession.done.has(n) && n!==id);
  const nextUrl=next ? `#q/${next}/${group}` : again ? `#q/${again}/${group}` : "#me";
  return `<div class="pageturn quiz-turn">
    ${prev?`<a href="#q/${prev}/${group}" accesskey="p">${icon("back",17)} 上一题</a>`:`<a href="#questions/${group}">${icon("list",18)} 题目列表</a>`}
    <span class="turn-count">${shuffled?"随机 · ":""}${i+1} / ${ids.length}</span>
    <a class="btn dark" id="next-question" href="${nextUrl}">${next?"下一题":again?"继续本组":"学习进度"} ${icon("arrow",17)}</a>
  </div>`;
}
function quizSidebar(id,group) {
  const {ids}=quizSession;
  return `<div class="quiz-small-title"><strong>${groupName(group)}</strong><a class="text-link" href="#questions/${group}">选题</a></div>
    <div class="question-strip tight">${ids.map(n=>questionNumber(questions[n-1],group,id)).join("")}</div>
    <div class="qlegend"><span>未作答</span><span>已掌握</span><span>待复习</span></div>`;
}
function questionPage(q,group) {
  if(!Object.hasOwn(QUIZ_GROUPS,group)&&!chapterOfGroup(group)) group="all";
  if(!quizSession||quizSession.group!==group||!quizSession.ids.includes(q.id)) newSession(group,false,q.id);
  const id=q.id, c=CHAPTERS[q.chapter-1];
  return `<div class="wrap page quiz">
    ${crumbs([["题库练习","#questions/"+group],[`第 ${id} 题`]])}
    <div class="quiz-layout">
      <article id="active-quiz" data-quiz="${id}" data-group="${group}">
        <div class="quiz-header"><span class="mini-label">FRAGENKATALOG &nbsp; / &nbsp; ${pad(id)}</span>${markButton(id)}</div>
        <h1>${q.choices?"选择题":"问答题"} <small lang="de">${q.choices?"Kurzfrage":"Verständnisfrage"}</small></h1>
        <div class="prompt">${rich(q.prompt)}</div>
        ${QUESTION_NOTES[id]?`<p class="q-note">${rich(QUESTION_NOTES[id])}</p>`:""}
        ${q.choices?`<div class="options" role="group" aria-label="选择答案">${q.choices.map((choice,i)=>`<button data-pick="${i}" type="button">
          <b>${"ABCD"[i]}</b><span>${rich(choice)}</span></button>`).join("")}</div>`:`<label class="draft-label" for="draft">我的思路 <small>可选</small></label>
          <textarea id="draft" placeholder="先尝试独立解释，也可以在纸上完成…" rows="4" maxlength="5000">${esc(state.drafts[id]||"")}</textarea>
          <button type="button" id="show-answer" class="btn primary">核对答案 ${icon("down",17)}</button>`}
        <div id="feedback" aria-live="polite"></div>
        <div id="q-navigation">${quizNavigation(id,group)}</div>
        <div class="quiz-reference"><a class="text-link" href="#chapter/${q.chapter}">${icon("book",18)} ${c.title}</a>
          ${pdf(SUMMARY,`总结第 ${c.pages[0]} 页`,c.pages[0])}</div>
      </article>
      <aside class="quiz-side">${quizSidebar(id,group)}</aside>
    </div>
  </div>`;
}
function finiteWell() {
  // Choose the exterior decay so the logarithmic derivative joins the cosine at x=±1.
  const k=1.1, tail=k*Math.tan(k);
  const wave=x=>Math.abs(x)<1?Math.cos(k*x):Math.cos(k)*Math.exp(-tail*(Math.abs(x)-1));
  return `<figure class="well-figure">${plot({
    label:["x","ψ₁, V"],x:[-2.6,2.6],y:[0,1.3],xmarks:[-2,-1,0,1,2],ymarks:[0,.5,1],
    lines:[[x=>Math.abs(x)>1?1.2:0,GRAY],[wave,BLUE]],
    alt:"实线为有限深势阱的基态波函数：阱内像拱起的余弦曲线、无节点，穿过两侧阱壁后平滑接上指数衰减尾巴"
  })}<figcaption>灰线是势阱轮廓，蓝线是无节点的基态波函数（纵轴各自按比例缩放）：注意波函数在墙根处不为零，而是平滑渗入两侧墙内按指数衰减。</figcaption></figure>`;
}
function gradeQuestion(q,good) {
  state.grades[q.id]=good?"yes":"no";
  state.attempts[q.id]=(state.attempts[q.id]||0)+1;
  quizSession.done.add(q.id);
  save();
  $(".quiz-side").innerHTML=quizSidebar(q.id,quizSession.group);
  $("#q-navigation").innerHTML=quizNavigation(q.id,quizSession.group);
}
function ratingText(good) {
  return `<strong class="verdict ${good?"correct":"wrong"}">${icon(good?"check":"reset",18)} ${good?"已掌握":"已加入待复习"}</strong>`;
}
function answerQuestion(pick) {
  const panel=$("#active-quiz");
  if(!panel||$("#feedback").children.length)return;
  const q=questions[Number(panel.dataset.quiz)-1], choice=Boolean(q.choices), good=q.key===pick;
  if(choice) {
    if(!Number.isInteger(pick)||pick<0||pick>=q.choices.length) return;
    for(const btn of $$("[data-pick]",panel)){
      const k=Number(btn.dataset.pick);
      btn.disabled=true;
      if(k===q.key||k===pick) {
        btn.classList.add(k===q.key?"correct":"wrong");
        btn.innerHTML+=icon(k===q.key?"check":"close",20);
      }
    }
    gradeQuestion(q,good);
  } else {
    $("#show-answer").hidden=true;
  }
  const feedback=$("#feedback");
  feedback.innerHTML=`<section class="solution ${choice&&!good?"missed":""}">
    <div class="block-head"><h2>${choice ? (good?"回答正确":"正确答案为 "+"ABCD"[q.key]) : "参考答案"}</h2>
    <button type="button" class="text-link" id="retry">${icon("reset",16)} 重新作答</button></div>
    <p>${rich(q.answer)}</p>
    ${q.id===23?finiteWell():""}
    <div class="rating">${choice?ratingText(good):`<span>对照答案自评</span>
      <div class="actions"><button type="button" data-rate="no" class="btn outline">需要重练</button><button type="button" data-rate="yes" class="btn dark">${icon("check",17)} 已掌握</button></div>`}</div>
  </section>`;
  fitMath(feedback);
  if(feedback.getBoundingClientRect().bottom>window.innerHeight-24) feedback.scrollIntoView({block:"nearest",behavior:scrollMotion()});
}
function initQuiz() {
  const catalog=$("#question-directory");
  if(catalog) {
    const search=$("#quiz-search");
    search.oninput=()=>{
      quizDraftQuery=search.value;
      catalog.innerHTML=questionDirectory(catalog.dataset.pool,search.value);
      fitMath(catalog);
    };
    $("#quiz-chapter").onchange=e=>{quizDraftQuery="";location.hash="questions/"+e.target.value;};
  }
  const active=$("#active-quiz");
  if(!active)return;
  const id=Number(active.dataset.quiz), group=active.dataset.group;
  const draft=$("#draft");
  if(draft) draft.oninput=()=>{
    const value=draft.value;
    if(value.trim()) state.drafts[id]=value;
    else delete state.drafts[id];
    save();
  };
  active.addEventListener("click",event=>{
    const b=event.target.closest("button");
    if(!b)return;
    if(b.hasAttribute("data-pick")) answerQuestion(Number(b.dataset.pick));
    if(b.id==="show-answer") answerQuestion();
    if(b.id==="retry") {
      $("#main").innerHTML=questionPage(questions[id-1],group);
      fitMath($("#main"));
      initQuiz();
      $("#active-quiz").scrollIntoView({block:"start",behavior:scrollMotion()});
      ($("#draft")||$("[data-pick]")).focus({preventScroll:true});
    }
    if(b.dataset.rate){
      const good=b.dataset.rate==="yes";
      gradeQuestion(questions[id-1],good);
      $(".rating").innerHTML=ratingText(good);
      $("#next-question").focus({preventScroll:true});
    }
  });
}
