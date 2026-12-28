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
    lines:[[g,BLUE,true],[f,RED]], marker:position, alt:"沿测量轴测出负值与正值两种读数的概率随转角变化"});
}
function spinPreview() {
  return `<div class="preview-key"><span class="legend">P(z−)</span><span class="legend dashed">P(z+)</span>${icon("link",20)}</div>`+
    spinPlot(x=>Math.sin(PI*x/2)**2,x=>Math.cos(PI*x/2)**2,.72);
}
const LABS = {
  photo: {
    title:"铝片在什么波长下能打出电子？", de:"Photoeffekt",
    lead:"铝的逸出功为 4.10 eV。拖动滑块改变入射波长，观察光子能量何时低于逸出功。",
    controls:[["wave","入射波长",150,600,1,250," nm"]],
    run({wave}) {
      const energy = w=>1239.84/w;
      const ek = w=>Math.max(0,energy(wave)-4.1);
      return [plot({label:["λ / nm","E / eV"],x:[150,600],y:[0,9],xmarks:[150,250,350,450,550,600],ymarks:[0,3,6,9],
        lines:[[energy,BLUE],[()=>4.1,RED,true]],marker:wave,alt:"光子能量随波长增大而下降，与铝的逸出功线相交"}),
        [["光子能量",nfmt(energy(wave),3)+" eV"],["最大动能",energy(wave)<4.1?"无逸出":nfmt(ek(wave),3)+" eV"]],
        "蓝线是单个光子的能量，红虚线是 4.10 eV 的逸出功，两线相交在约 302.4 nm。波长超过 302.4 nm 后，单个光子能量低于逸出功，再提高光强也打不出电子。"];
    }
  },
  gauss: {
    title:"把波包压窄，动量宽度怎么变？",de:"Gaußsches Wellenpaket",
    lead:"取 ℏ = 1。蓝线是归一化后的位置概率密度 |ψ(x)|²，阴影面积是粒子落在 [−1, 1] 区间内的概率。",
    controls:[["a","波包宽度参数 a",.4,2,.02,1,""]],
    run({a}) {
      const f=x=>Math.exp(-((x/a)**2))/(Math.sqrt(PI)*a);
      const prob=Array.from({length:500},(_,i)=>f(-1+(i+.5)/250)/250).reduce((u,v)=>u+v,0);
      return [plot({label:["x","|ψ(x)|²"],x:[-5,5],y:[0,1.5],xmarks:[-5,-3,-1,0,1,3,5],ymarks:[0,.5,1,1.5],lines:[[f,BLUE]],shade:[f,-1,1]}),
        [["位置 Δx",nfmt(a/Math.SQRT2,3)],["动量 Δp",nfmt(1/(Math.SQRT2*a),3)],["区间概率",pct(prob)]],
        "减小 a 时，位置分布变窄变高（总面积始终为 1），动量标准差 Δp 按反比增大。无论 a 取多少，Δx 与 Δp 的乘积都保持在 0.5。"];
    }
  },
  well: {
    title:"单个定态与两态叠加的对比",de:"Potentialtopf",
    lead:"横轴是相对位置 x/L，蓝色阴影面积是粒子落在左半势阱的概率。切换两种初态，对比概率密度是否随时间变化。",
    controls:[["mode","初态",["两个能级等权叠加","单个能级"]],["phase","相位差 Ωt",0,2,.01,0,"π",0],["n","量子数 n",1,5,1,2,"",1]],
    run({mode,phase,n}) {
      const f=x=>Math.SQRT2*Math.sin(PI*x), g=x=>Math.SQRT2*Math.sin(2*PI*x);
      const h=x=>mode ? 2*Math.sin(n*PI*x)**2 : (f(x)**2+g(x)**2)/2+f(x)*g(x)*Math.cos(PI*phase);
      const left=mode ? .5 : .5+4/(3*PI)*Math.cos(PI*phase);
      return [plot({label:["x / L","L |ψ|²"],x:[0,1],y:[0,3.5],xmarks:[0,.25,.5,.75,1],ymarks:[0,1,2,3],lines:[[h,BLUE]],shade:[h,0,.5]}),
        [["左半阱",pct(left)],["右半阱",pct(1-left)],["测得基态",mode?n===1?"100%":"0%":"50%"]],
        mode?`第 ${n} 能级在阱内有 ${n-1} 个节点。单个定态只随时间乘一个整体相位，概率密度保持不变，左右两半始终各占 50%。`:
          "相位差 Ωt 从 0 变到 π 时，左半阱概率从 92.4% 降到 7.6%。测能量的概率一直各占 50%，但两个能级的相对相位让位置分布随时间左右摆动。"];
    }
  },
  polar: {
    title:"两片垂直偏振片之间插入第三片",de:"Polarisatoren",
    lead:"水平偏振光先经过角度为 θ 的中间片，再经过竖直片。红线给出穿出两片后的总透射率。",
    controls:[["angle","中间片的角度 θ",0,90,1,45,"°"]],
    run({angle}) {
      const f=x=>Math.pow(Math.sin(x*PI/90),2)/4;
      return [plot({label:["θ / °","P"],x:[0,90],y:[0,.3],xmarks:[0,15,30,45,60,75,90],ymarks:[0,.1,.2,.3],lines:[[f,RED]],marker:angle}),
        [["通过中间片",pct(Math.cos(angle*PI/180)**2)],["最终透射率",pct(f(angle))]],
        "通过中间片后，光子的偏振态变为 θ。角度为 45° 时两步通过率都是 50%，总透射率最大为 25%；角度为 0° 或 90° 时总有相邻两片垂直，透射率为 0。"];
    }
  },
  angular: {
    title:"角动量大小与 z 轴投影",de:"Richtungsquantelung",
    lead:"每条横线代表一个允许的 z 轴投影 mℏ，虚线圆弧的半径是角动量总大小 √(l(l+1)) ℏ。",
    controls:[["l","轨道量子数 l",0,5,1,2,""],["m","磁量子数 m",-2,2,1,1,""]],
    run({l,m}) {
      const mag=Math.sqrt(l*(l+1)), unit=103/Math.max(1,mag), radius=mag*unit;
      const rows=Array.from({length:2*l+1},(_,i)=>i-l);
      const width=k=>unit*Math.sqrt(mag**2-k*k);
      return [`<svg class="physics-plot" viewBox="0 0 490 264" role="img" aria-label="角动量总大小和 ${2*l+1} 种允许的 z 轴投影">
        <path d="M160 14V250 M160 132H356" stroke="${GRAY}"/>
        <text x="125" y="18" text-anchor="end">Lz / ℏ</text>
        ${l?`<path d="M160 ${132-radius}a${radius} ${radius} 0 0 1 0 ${2*radius}" fill="none" stroke="${GRAY}" stroke-dasharray="4 3"/>`:""}
        ${rows.map(k=>`<g transform="translate(160,${132-k*unit})"><path d="M-7 0H${width(k)}" stroke="${k===m?RED:GRAY}" stroke-width="${k===m?2:1}"/><text x="-15" y="5" text-anchor="end">${k}</text></g>`).join("")}
        <path d="M160 132l${width(m)} ${-unit*m}" stroke="${BLUE}" stroke-width="3"/>
        <circle cx="${160+width(m)}" cy="${132-unit*m}" r="5" fill="${RED}"/>
        <text x="306" y="${122-unit*m}">m = ${m}</text>
        </svg>`,
        [["大小 |L| / ℏ",nfmt(mag,3)],["投影 Lz / ℏ",m],["允许读数",2*l+1]],
        l?"即使 m 取到最大值 l，箭头也不与 z 轴重合，因为总长度 √(l(l+1)) ℏ 大于最大投影 lℏ，说明横向分量存在涨落。图中水平长度表示 √(⟨Lx²+Ly²⟩)，不是确定的 Lx。":"l = 0 时只有 m = 0，角动量的大小和三个分量都为零。"];
    }
  },
  radial: {
    title:"氢原子 1s 轨道的径向分布",de:"1s-Orbital",
    lead:"横轴是以玻尔半径 a_B 为单位的离核距离 r/a_B。蓝线是径向概率密度 P(r) = r²|R(r)|²，阴影面积是半径 r 以内找到电子的累计概率。",
    controls:[["radius","球半径 r / a_B",0,6,.05,1,""]],
    run({radius:r}) {
      const f=x=>4*x*x*Math.exp(-2*x);
      return [plot({label:["r / a_B","a_B P(r)"],x:[0,6],y:[0,.6],xmarks:[0,1,2,3,4,5,6],ymarks:[0,.2,.4,.6],lines:[[f,BLUE]],shade:[f,0,r],marker:r}),
        [["径向密度 a_B P(r)",nfmt(f(r),4)],["球内概率",pct(1-(1+2*r+2*r*r)*Math.exp(-2*r))]],
        "径向概率密度在 r = 1 a_B 处达到峰值，此时半径 1 a_B 球内的累计概率约 32.3%。由于右侧长尾的贡献，电子离核的平均距离是 1.5 a_B。"];
    }
  },
  spin: {
    title:"磁场中的自旋进动与测量概率",de:"Spinpräzession",
    lead:"红实线是测出负投影（−ℏ/2）的概率，蓝虚线是测出正投影（+ℏ/2）的概率。可切换“场沿 x、测 z”和“场沿 z、测 x”两种情况。",
    controls:[["mode","场与测量轴",["场沿 x，测 z","场沿 z，测 x"]],["phase","进动角 ω_L t",0,2,.01,.5,"π"],["theta","初始极角 θ",0,180,1,90,"°",1]],
    run({mode,phase,theta}) {
      const f=x=>(1-(mode?Math.sin(theta*PI/180):1)*Math.cos(PI*x))/2;
      const axis=mode?"x":"z";
      return [spinPlot(f,x=>1-f(x),phase),
        [[`P(${axis}−)`,pct(f(phase))],[`P(${axis}+)`,pct(1-f(phase))],[`⟨S${axis}⟩ / ℏ`,nfmt(.5-f(phase),3)]],
        mode?"磁场沿 z 轴时，测 z 的概率不变，但上下分量积累了相对相位，因此改测 x 时概率随时间振荡。初始极角 θ 越接近 90° 振幅越大，θ 为 0° 或 180° 时不振荡。":"初态沿 +z、磁场沿 +x 时，自旋绕 x 轴进动。转过 π 时完全翻转到 −z；转过 2π 时旋量多一个负号，但测量概率回到初值。"];
    }
  },
  exchange: {
    title:"单重态与三重态：两个电子在同一点的概率密度",de:"Austauschsymmetrie",
    lead:"两个电子分别占据势阱的 n=1 和 n=2 轨道。固定第一个电子的位置 x₁（竖虚线），观察第二个电子出现在各处 x₂ 的条件概率密度。",
    controls:[["first","第一个电子位置 x₁ / L",.1,.9,.01,.32,""]],
    run({first:r}) {
      const u=x=>Math.SQRT2*Math.sin(PI*x), v=x=>Math.SQRT2*Math.sin(2*PI*x);
      const density=sign=>x=>(u(r)*v(x)+sign*v(r)*u(x))**2/(u(r)**2+v(r)**2);
      const a=density(-1), s=density(1);
      return [plot({label:["x₂ / L","L P(x₂ | x₁)"],x:[0,1],y:[0,4],xmarks:[0,.25,.5,.75,1],ymarks:[0,1,2,3,4],lines:[[s,BLUE,true],[a,RED]],marker:r}),
        [["同点 · 单重态",nfmt(s(r),3)],["同点 · 三重态","0"]],
        "在重合点 x₂ = x₁（竖虚线处），空间反对称的三重态（红实线）概率密度恒为 0，两个电子不会出现在同一点，库仑排斥更小；空间对称的单重态（蓝虚线）在同一点可以非零。"];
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
