"use strict";
// All curves are evaluated from the expressions in the reading notes, with dimensionless axes where indicated.
const PI = Math.PI;
const pct = p => (100*p).toFixed(1)+"%";
const nfmt = (x, digits=2) => String(+x.toFixed(digits));
const RED = "#d82418", BLUE = "#006984", GRAY = "#a2adb4";
function plot({label, x, y, xmarks, ymarks, lines, marker, shade, alt}) {
  const [x0,x1] = x, [y0,y1] = y;
  const X = u => 48+490*(u-x0)/(x1-x0);
  const Y = v => 216-182*(v-y0)/(y1-y0);
  const path = (fn,a=x0,b=x1) => Array.from({length:241},(_,i)=>{
    const t=a+(b-a)*i/240;
    return `${i?"L":"M"}${nfmt(X(t))},${nfmt(Y(fn(t)))}`;
  }).join(" ");
  const text = (x,y,t,align="middle")=>`<text x="${x}" y="${y}" text-anchor="${align}">${esc(t)}</text>`;
  const grid = (a,b,c,d,color=GRAY,extra="")=>`<path d="M${a} ${b} L${c} ${d}" fill="none" stroke="${color}" ${extra}/>`;
  return `<svg class="physics-plot" viewBox="0 0 574 264" role="img" aria-label="${esc(alt||label[1])}">
    ${ymarks.map(v => grid(48,Y(v),538,Y(v),v===0?GRAY:"#dfe7ea")+text(38,Y(v)+5,nfmt(v,3),"end")).join("")}
    ${grid(48,34,48,216)}${grid(48,216,538,216)}
    ${xmarks.map(m=>{ const [u,t]=Array.isArray(m)?m:[m,m];return grid(X(u),216,X(u),221)+text(X(u),239,t); }).join("")}
    ${text(48,19,label[1],"start")}${text(543,260,label[0],"end")}
    ${shade ? `<path d="${path(shade[0],shade[1],shade[2])} L${X(shade[2])} ${Y(0)} L${X(shade[1])} ${Y(0)}Z" fill="${BLUE}" opacity=".13"/>` : ""}
    ${lines.map(([f,color,dash])=>`<path d="${path(f)}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linejoin="round" ${dash?'stroke-dasharray="8 5"':""}/>`).join("")}
    ${marker==null?"":grid(X(marker),34,X(marker),216,GRAY,'stroke-dasharray="5 4"')+lines.map(([fn,color])=>`<circle cx="${X(marker)}" cy="${Y(fn(marker))}" r="5" fill="${color}" stroke="white" stroke-width="2"/>`).join("")}
  </svg>`;
}
const phaseTicks = [[0,"0"],[.5,"π/2"],[1,"π"],[1.5,"3π/2"],[2,"2π"]];
function spinPlot(f,g,position) {
  return plot({label:["ω_L t","P"],x:[0,2],y:[0,1],xmarks:phaseTicks,ymarks:[0,.25,.5,.75,1],
    lines:[[g,BLUE,true],[f,RED]], marker:position, alt:"沿测量轴得到负、正两种读数的概率随转角变化"});
}
function spinPreview() {
  return `<div class="preview-key"><span class="legend">P(z−)</span><span class="legend dashed">P(z+)</span>${icon("link",20)}</div>`+
    spinPlot(x=>Math.sin(PI*x/2)**2,x=>Math.cos(PI*x/2)**2,.72);
}
const LABS = {
  photo: {
    title:"铝片在什么波长下发射电子？", de:"Photoeffekt",
    lead:"固定铝的逸出功为 4.10 eV，移动波长，找出光电子停止逸出的临界点。",
    controls:[["wave","入射波长",150,600,1,250," nm"]],
    run({wave}) {
      const energy = w=>1239.84/w;
      const ek = w=>Math.max(0,energy(w)-4.1);
      return [plot({label:["λ / nm","E / eV"],x:[150,600],y:[0,9],xmarks:[150,250,350,450,550,600],ymarks:[0,3,6,9],
        lines:[[energy,BLUE],[()=>4.1,RED,true]],marker:wave,alt:"光子能量随波长增大而下降，与铝的逸出功线相交"}),
        [["光子能量",nfmt(energy(wave),3)+" eV"],["最大动能",energy(wave)<4.1?"无逸出":nfmt(ek(wave),3)+" eV"]],
        "蓝线是光子能量，红色虚线是逸出功。交点约在 302.4 nm。超过这一波长后，增加光子数也无法使单个光子跨过能量阈值。"];
    }
  },
  gauss: {
    title:"把波包压窄，动量怎样变化？",de:"Gaußsches Wellenpaket",
    lead:"取 ℏ = 1。图中画的是归一化位置密度，阴影表示在 −1 与 1 之间发现粒子的概率。",
    controls:[["a","波包参数 a",.4,2,.02,1,""]],
    run({a}) {
      const f=x=>Math.exp(-((x/a)**2))/(Math.sqrt(PI)*a);
      const prob=Array.from({length:500},(_,i)=>f(-1+(i+.5)/250)/250).reduce((u,v)=>u+v,0);
      return [plot({label:["x","|ψ(x)|²"],x:[-5,5],y:[0,1.5],xmarks:[-5,-3,-1,0,1,3,5],ymarks:[0,.5,1,1.5],lines:[[f,BLUE]],shade:[f,-1,1]}),
        [["位置 Δx",nfmt(a/Math.SQRT2,3)],["动量 Δp",nfmt(1/(Math.SQRT2*a),3)],["区间概率",pct(prob)]],
        "无论参数 a 如何变化，两个标准差的乘积都等于 0.5。曲线会变高或变矮，但全空间的总面积始终为 1。"];
    }
  },
  well: {
    title:"从驻波到随时间变化的密度",de:"Potentialtopf",
    lead:"横轴是位置与阱宽之比。蓝色阴影的面积等于左半阱概率。比较单个能量本征态与两态等权叠加。",
    controls:[["mode","初态",["两个能级等权叠加","单个能级"]],["phase","相位差 Ωt",0,2,.01,0,"π",0],["n","量子数 n",1,5,1,2,"",1]],
    run({mode,phase,n}) {
      const f=x=>Math.SQRT2*Math.sin(PI*x), g=x=>Math.SQRT2*Math.sin(2*PI*x);
      const h=x=>mode ? 2*Math.sin(n*PI*x)**2 : (f(x)**2+g(x)**2)/2+f(x)*g(x)*Math.cos(PI*phase);
      const left=mode ? .5 : .5+4/(3*PI)*Math.cos(PI*phase);
      return [plot({label:["x / L","L |ψ|²"],x:[0,1],y:[0,3.5],xmarks:[0,.25,.5,.75,1],ymarks:[0,1,2,3],lines:[[h,BLUE]],shade:[h,0,.5]}),
        [["左半阱",pct(left)],["右半阱",pct(1-left)],["测得基态",mode?n===1?"100%":"0%":"50%"]],
        mode?`第 ${n} 个能级有 ${n-1} 个内部节点。定态的整体相位不改变密度，任意时刻左右各半。`:
          "相位差 Ωt 从 0 变到 π 时，左半阱的概率由 92.4% 降到 7.6%。能量概率没有变，位置测量却看到了干涉。"];
    }
  },
  polar: {
    title:"第三片偏振片放在哪里？",de:"Polarisatoren",
    lead:"水平偏振的入射光经过角度为 θ 的中间片，最后经过竖直片。图中显示两片之后相对于入射光的总透射率。",
    controls:[["angle","中间片的角度 θ",0,90,1,45,"°"]],
    run({angle}) {
      const f=x=>Math.pow(Math.sin(x*PI/90),2)/4;
      return [plot({label:["θ / °","P"],x:[0,90],y:[0,.3],xmarks:[0,15,30,45,60,75,90],ymarks:[0,.1,.2,.3],lines:[[f,RED]],marker:angle}),
        [["通过中间片",pct(Math.cos(angle*PI/180)**2)],["最终透射率",pct(f(angle))]],
        "角度为 45° 时，两次投影的概率都为 1/2。若角度为 0° 或 90°，总有相邻两片正交，透射率降到零。"];
    }
  },
  angular: {
    title:"沿 z 轴能读出多少种投影？",de:"Richtungsquantelung",
    lead:"每一条横线代表一个允许的投影。虚线弧的半径是角动量大小，箭头只表示大小和投影的几何关系。",
    controls:[["l","轨道量子数 l",0,5,1,2,""],["m","磁量子数 m",-2,2,1,1,""]],
    run({l,m}) {
      const mag=Math.sqrt(l*(l+1)), unit=103/Math.max(1,mag), radius=mag*unit;
      const rows=Array.from({length:2*l+1},(_,i)=>i-l);
      const width=k=>unit*Math.sqrt(mag**2-k*k);
      return [`<svg class="physics-plot" viewBox="0 0 490 264" role="img" aria-label="角动量大小和 ${2*l+1} 种允许的投影">
        <path d="M160 14V250 M160 132H356" stroke="${GRAY}"/>
        <text x="125" y="18" text-anchor="end">Lz / ℏ</text>
        ${l?`<path d="M160 ${132-radius}a${radius} ${radius} 0 0 1 0 ${2*radius}" fill="none" stroke="${GRAY}" stroke-dasharray="4 3"/>`:""}
        ${rows.map(k=>`<g transform="translate(160,${132-k*unit})"><path d="M-7 0H${width(k)}" stroke="${k===m?RED:GRAY}" stroke-width="${k===m?2:1}"/><text x="-15" y="5" text-anchor="end">${k}</text></g>`).join("")}
        <path d="M160 132l${width(m)} ${-unit*m}" stroke="${BLUE}" stroke-width="3"/>
        <circle cx="${160+width(m)}" cy="${132-unit*m}" r="5" fill="${RED}"/>
        <text x="306" y="${122-unit*m}">m = ${m}</text>
        </svg>`,
        [["大小 |L| / ℏ",nfmt(mag,3)],["投影 Lz / ℏ",m],["允许读数",2*l+1]],
        l?"固定 l 后，改变 m 只改变投影。图上横向长度对应横向平方和的平方根，不能把它解释成确定的 Lx。":"l = 0 时只有 m = 0，角动量的三个分量都为零。"];
    }
  },
  radial: {
    title:"电子最可能离原子核多远？",de:"1s-Orbital",
    lead:"取 ρ = r/a_B。这里画氢原子 1s 的径向密度，移动半径，比较球壳密度和球内累计概率。",
    controls:[["radius","球半径 r / a_B",0,6,.05,1,""]],
    run({radius:r}) {
      const f=x=>4*x*x*Math.exp(-2*x);
      return [plot({label:["r / a_B","a_B P(r)"],x:[0,6],y:[0,.6],xmarks:[0,1,2,3,4,5,6],ymarks:[0,.2,.4,.6],lines:[[f,BLUE]],shade:[f,0,r],marker:r}),
        [["径向密度 a_B P(r)",nfmt(f(r),4)],["球内概率",pct(1-(1+2*r+2*r*r)*Math.exp(-2*r))]],
        "在一个玻尔半径处，球壳的概率密度达到峰值，球内累计概率却只有约 32.3%。曲线右侧的长尾把平均半径推到 1.5 个玻尔半径。"];
    }
  },
  spin: {
    title:"自旋进动与测量方向",de:"Spinpräzession",
    lead:"红色实线是测得负投影的概率，蓝色虚线是正投影。改变磁场方向，比较两种不同初态与测量基。",
    controls:[["mode","场与测量轴",["场沿 x，测 z","场沿 z，测 x"]],["phase","进动角 ω_L t",0,2,.01,.5,"π"],["theta","初始极角 θ",0,180,1,90,"°",1]],
    run({mode,phase,theta}) {
      const f=x=>(1-(mode?Math.sin(theta*PI/180):1)*Math.cos(PI*x))/2;
      const axis=mode?"x":"z";
      return [spinPlot(f,x=>1-f(x),phase),
        [[`P(${axis}−)`,pct(f(phase))],[`P(${axis}+)`,pct(1-f(phase))],[`⟨S${axis}⟩ / ℏ`,nfmt(.5-f(phase),3)]],
        mode?"初态的两个 z 分量振幅为 cos(θ/2) 和 sin(θ/2)。场沿 z 时，z 的概率保持不变。初始极角决定测 x 时的振荡幅度。":"初态沿 +z，场沿 +x。转过 π 时完全翻转。转过 2π 时旋量多一个负号，但两种测量概率都回到初值。"];
    }
  },
  exchange: {
    title:"两电子在同一点的概率密度",de:"Austauschsymmetrie",
    lead:"取单位长势阱的前两个轨道，各占据一个。固定测得的第一个位置，比较另一个位置的条件概率密度。",
    controls:[["first","第一个位置 x₁ / L",.1,.9,.01,.32,""]],
    run({first:r}) {
      const u=x=>Math.SQRT2*Math.sin(PI*x), v=x=>Math.SQRT2*Math.sin(2*PI*x);
      const density=sign=>x=>(u(r)*v(x)+sign*v(r)*u(x))**2/(u(r)**2+v(r)**2);
      const a=density(-1), s=density(1);
      return [plot({label:["x₂ / L","L P(x₂ | x₁)"],x:[0,1],y:[0,4],xmarks:[0,.25,.5,.75,1],ymarks:[0,1,2,3,4],lines:[[s,BLUE,true],[a,RED]],marker:r}),
        [["同点 · 单重态",nfmt(s(r),3)],["同点 · 三重态","0"]],
        "红色实线为空间反对称的三重态分布，两个位置重合时恒为零。蓝色虚线为空间对称的单重态分布，可以非零。标记读出的是密度，有限区间的概率还需积分。"];
    }
  }
};

let playback = null;
function stopLab() {
  if (playback!==null) cancelAnimationFrame(playback);
  playback=null;
  const btn=$("#lab-play");
  if(btn) btn.innerHTML=icon("play",15)+" 播放";
}
function labPanel(id) {
  const lab=LABS[id];
  return `<div class="lab" data-lab="${id}">
    <p class="mini-label">交互实验 &nbsp; / &nbsp; ${lab.de}</p>
    <h2>${lab.title}</h2><p>${lab.lead}</p>
    <div class="lab-chart"></div>
    <div class="lab-results" aria-live="off"></div>
    <div class="lab-inputs">${lab.controls.map(([k,label,min,max,step,init])=>{
      if (Array.isArray(min)) return `<div class="mode-switch" role="group" aria-label="${label}">${min.map((s,i)=>`<button type="button" data-mode="${i}" aria-pressed="${i===0}">${s}</button>`).join("")}</div>`;
      return `<div id="lab-${k}" class="lab-slider"><label for="param-${k}">${label} <output for="param-${k}"></output></label>
        <input type="range" id="param-${k}" min="${min}" max="${max}" step="${step}" value="${init}"></div>`;
    }).join("")}</div>
    <div class="lab-footer">
      ${lab.controls.some(c=>c[0]==="phase")?`<button type="button" id="lab-play" class="text-link">${icon("play",15)} 播放</button>`:""}
      <button type="button" id="lab-reset" class="text-link">${icon("reset",16)} 重置参数</button>
    </div>
    <p class="lab-tip"></p>
  </div>`;
}
function initLab() {
  const panel=$(".lab");
  if (!panel) return;
  const lab=LABS[panel.dataset.lab], play=$("#lab-play");
  let mode=0;
  function update() {
    const args={mode};
    for(const [key,,,,,,unit,when] of lab.controls) {
      if(key==="mode") continue;
      const range=$("#param-"+key), group=$("#lab-"+key);
      if(key==="m") {
        range.min=-args.l;
        range.max=args.l;
      }
      args[key]=Number(range.value);
      group.hidden=when!=null && mode!==when;
      $("output",group).textContent=range.value+unit;
      if(key==="phase") play.hidden=group.hidden;
    }
    $$("[data-mode]",panel).forEach(btn=>btn.setAttribute("aria-pressed",Number(btn.dataset.mode)===mode));
    const [graph,stats,hint]=lab.run(args);
    $(".lab-chart",panel).innerHTML=graph;
    $(".lab-results",panel).innerHTML=stats.map(([name,value])=>`<div><small>${name}</small><strong>${value}</strong></div>`).join("");
    $(".lab-tip",panel).textContent=hint;
  }
  panel.addEventListener("input",()=>{stopLab();update();});
  for(const btn of $$("[data-mode]",panel)) btn.onclick=()=>{stopLab();mode=Number(btn.dataset.mode);update();};
  $("#lab-reset").onclick=()=>{
    stopLab();
    mode=0;
    if($("#param-l")) {$("#param-l").value=$("#param-l").defaultValue;update();}
    $$("input",panel).forEach(el=>el.value=el.defaultValue);
    update();
  };
  if(play) play.onclick=()=>{
    if(playback!==null){stopLab();return;}
    const range=$("#param-phase");
    const start=performance.now(), phase=Number(range.value);
    play.innerHTML=icon("pause",15)+" 暂停";
    const tick=t=>{
      const next=((phase+(t-start)/4000)%2).toFixed(2);
      if(Number(range.value)!==Number(next)) {range.value=next;update();}
      playback=requestAnimationFrame(tick);
    };
    playback=requestAnimationFrame(tick);
  };
  update();
}
