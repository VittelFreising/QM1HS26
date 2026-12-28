// Run with Node, no npm dependencies. Use the same vendored KaTeX as the site.
const fs = require("node:fs"), vm = require("node:vm"), path = require("node:path");
const assert = require("node:assert/strict");
const source = path.resolve(__dirname,"../docs");
const env = vm.createContext({
  katex: require(path.join(source,"vendor/katex/katex.min.js")),
  console, assert, localStorage:{getItem:()=>null}
});
function load(file) {
  const s=fs.readFileSync(path.join(source,file+".js"),"utf8");
  vm.runInContext(s,env,{filename:file+".js"});
}
["content","lessons","common","labs"].forEach(load);
assert.equal(vm.runInContext("LOCAL_TEX",env),
  fs.readFileSync(path.join(source,"material/QM1_Serien_0-12_ZH.tex"),"utf8").replace(/\r\n/g,"\n"),
  "Rebuild the site data after editing the exercise book.");
vm.runInContext(`
let rendered = 0;
function read(value) {
  if (typeof value === 'string') {
    const html=rich(value);
    assert(!html.includes('math-error'),value);
    rendered+=html.split('class="math-').length-1;
  } else if (value && typeof value === "object") Object.values(value).forEach(read);
}
read(COURSE);
read(QUESTION_NOTES);
for (const chapter of CHAPTERS) {
  assert.deepEqual(byChapter(chapter.id).map(q=>q.id),Array.from({length:chapter.range[1]-chapter.range[0]+1},(_,i)=>i+chapter.range[0]));
  for(const [zh,de,body,equation,hint] of chapter.sections) {
    read([body,hint]);
    assert(!math(equation,true).includes("math-error"));
    rendered++;
  }
  read(chapter.example);
  assert(LABS[chapter.lab]);
}
assert.equal(questions.length,86);
assert.equal(questions.filter(q=>q.choices).length,43);
assert.equal(questions.filter(q=>q.choices).map(q=>"abcd"[q.key]).join(""),"bcbbadbbcadbadabcdbbdcbcbdabcabbcbadbcdcbca");
assert.equal(sheets.length,13);
assert.equal(sheets.flatMap(s=>s.tasks).length,21);
assert.equal(sheets.reduce((n,s)=>n+s.count,0),116);
assert.equal(terms.length,193);
console.log(rendered, 'math expressions,', mathCache.size,'distinct. 86 questions and 116 exercise items.');
function value(name,input,stat=0) {
  const [graph,answers]=LABS[name].run(input);
  assert(!/NaN|Infinity|undefined/.test(graph+JSON.stringify(answers)),name);
  return answers[stat][1];
}
assert.equal(value('photo',{wave:250},1),'0.859 eV');
assert.equal(value('photo',{wave:303},1),'无逸出');
assert.equal(value('gauss',{a:1},2),'84.3%');
assert.equal(value('well',{mode:0,phase:0,n:1}),'92.4%');
assert.equal(value('well',{mode:0,phase:1,n:1}),'7.6%');
assert.equal(value('well',{mode:1,phase:0,n:3}),'50.0%');
assert.equal(value('polar',{angle:45},1),'25.0%');
assert.equal(value('angular',{l:2,m:1},2),5);
assert.equal(value('angular',{l:0,m:0}),'0');
assert.equal(value('radial',{radius:1},1),'32.3%');
assert.equal(value('spin',{mode:0,phase:1,theta:90}),'100.0%');
assert.equal(value('spin',{mode:1,phase:1,theta:30}),'75.0%');
assert.equal(value('exchange',{first:.32},1),'0');
for(const [name,lab] of Object.entries(LABS)) {
  for(const mode of [0,1]) for(const j of [2,3,5]) {
    const args=Object.fromEntries(lab.controls.filter(c=>c[0]!=='mode').map(c=>[c[0],c[j]]));
    if('m' in args && !args.l) args.m=0;
    value(name,{...args,mode});
  }
}
console.log("All 8 labs passed, including upper and lower limits.");
`,env);
