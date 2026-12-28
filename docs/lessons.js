// Reading notes from QM1_Zusammenfassung and Prüfungstraining, grouped by the HS26 catalogue.
// Each section holds a learning question, a short reading, a working formula and its conditions.
const tex = String.raw;
const CHAPTERS = [
  {
    id: 1, title: "量子力学的起源", de: "Anfänge der Quantenmechanik", range: [1, 4],
    pages: [8, 12], training: 2, sheets: [0, 1], lab: "photo",
    intro: "为什么把光调得更亮只能打出更多电子，却不能让打出来的电子飞得更快？关键在于先分清“单个光子带多少能量”和“一秒钟打过来多少个光子”。",
    sections: [
      ["为什么原子光谱是一条条细线？", "Lichtquant",
        tex`按经典电磁学，电子绕原子核转圈有加速度，应该一边辐射电磁波一边掉进原子核，原子根本稳不住，发出的光也该是连续一片。但实验看到的却是一条条分立的谱线（Spektrallinien）。原因在于原子只能待在一系列固定的能级上：电子从高能级跳到低能级时，吐出的那一个光子刚好带走两级之间的能量差。`,
        tex`E_\gamma=hf=\frac{hc}{\lambda},\qquad E_\gamma=|E_i-E_f|`,
        tex`波长 $\lambda$ 用 $\mathrm{nm}$ 作单位时，直接背 $hc\simeq 1239.84\,\mathrm{eV\,nm}$ 最快。原子束缚态能级本身常写成负数，但光子能量永远取正值。`],
      ["调亮光强和提高频率，到底谁决定能不能打出电子？", "Photoeffekt",
        tex`电子想从金属里跑出来，得先交一笔“买路钱”——逸出功（Austrittsarbeit）$W_A$。光电效应里一个电子一次只吞一个光子：光子能量 $hf$ 扣掉 $W_A$，剩下的才变成电子飞出来的最大动能。频率不够高（$hf<W_A$），单个光子连买路钱都不够，把光调得再亮也打不出电子；只有频率跨过门槛后，调亮光强（Intensität）才会让每秒入射的光子变多，打出的光电流跟着成倍增加。`,
        tex`E_{\mathrm{kin,max}}=hf-W_A,\qquad f_0=\frac{W_A}{h}`,
        tex`公式只在 $f\ge f_0$ 时能算出正动能；要是右边算出来是负数，千万别写负动能，直接答“没有光电子逸出”。光强为 $I$、照射面积为 $A$ 时，每秒打上来的光子数是 $IA/(hf)$。`],
      ["电子、质子和光子，谁的波长更短？", "de-Broglie-Wellenlänge",
        tex`不管是哪种粒子，德布罗意波长一律先找动量（Impuls）$p$：动量一样，波长就一样。如果题目给的是“动能相同”的电子和质子，因为 $p=\sqrt{2mE_{\mathrm{kin}}}$，质子重得多，动量就大得多，波长自然短得多，双缝干涉条纹也会挤成密密麻麻一片。光子没有静质量，不能套平方根公式，必须用 $E=pc$。`,
        tex`\lambda=\frac hp,\qquad p=\sqrt{2mE_{\mathrm{kin}}}`,
        tex`右边带根号的式子只适用于非相对论的有质量粒子。电子从静止经过加速电压 $U$ 时，获得的动能就是 $E_{\mathrm{kin}}=e|U|$。`],
      ["黑体辐射在高频端为什么不会爆表？", "Plancksches Strahlungsgesetz",
        tex`在空腔辐射（Hohlraumstrahlung）里，频率越高，能装下的驻波模式数按 $f^2$ 越长越快。经典物理以为每个模式都能平均分到 $k_BT$ 的热能，结果高频一积分直接发散到无穷大（紫外灾难）。普朗克指出：频率为 $f$ 的模式要激发，起步价就是一份 $hf$；高频模式的“起步价”远高于热能 $k_BT$，根本激不动，平均占据数被指数压死，总能量这才收敛。`,
        tex`u_f(T)=\frac{8\pi h f^3}{c^3}\frac1{\exp(hf/k_BT)-1}`,
        tex`$u_f(T)$ 是单位体积、单位频率间隔内的能量密度。低频极限 $hf\ll k_BT$ 下，$\exp(hf/k_BT)-1\approx hf/k_BT$，自动退回经典的瑞利–金斯公式 $8\pi f^2 k_BT/c^3$。`]
    ],
    example: ["紫外光能不能从铝片里打出电子？", "Serie 1 · 2 (i–iii)",
      tex`铝的逸出功 $W_A=4.1\,\mathrm{eV}$。拿波长 $250\,\mathrm{nm}$ 的紫外光去照，单个光子能量是 $1239.84/250\simeq4.96\,\mathrm{eV}$，扣掉 $4.1\,\mathrm{eV}$ 后，飞出来的电子最大动能是 $0.86\,\mathrm{eV}$。`,
      tex`反过来算临界波长：$\lambda_{\max}=hc/W_A\simeq302.4\,\mathrm{nm}$。要是换成 $500\,\mathrm{nm}$ 的可见光，单个光子只有 $2.48\,\mathrm{eV}$，哪怕把光强翻倍，也一个电子都打不出来。`,
      tex`算光电流时注意单位：先把总光功率 $P=IA$（瓦特，即 $\mathrm{J/s}$）算出来，再除以化成焦耳的单光子能量，得到的才是每秒光子数。`]
  },
  {
    id: 2, title: "波动力学", de: "Wellenmechanik", range: [5, 15],
    pages: [13, 19], training: 3, sheets: [0, 1, 2], lab: "gauss",
    intro: "每次只发射一个电子，屏幕上每次只多一个亮点；可攒够成千上万个电子后，亮点却排成了明暗相间的干涉条纹。波函数是怎么把“单次落点随机”和“整体条纹确定”统一起来的？",
    sections: [
      ["干涉的铁律：先加波函数，最后才取模平方", "Doppelspaltversuch",
        tex`双缝实验里，只要你没去偷看电子到底走了哪条缝，两条路径就是不可区分的，到达屏幕同一点的概率幅（Wahrscheinlichkeitsamplituden）必须先相加，再取模平方算概率。这样一展开就多出交叉干涉项，有的地方相长变亮，有的地方相消变暗。反过来，一旦你在缝旁装了探测器查清了路径，干涉项立刻消失，屏幕上只剩两堆普通概率直接相加。`,
        tex`|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\operatorname{Re}(\psi_1^*\psi_2)`,
        tex`暗纹位置原本是两路波函数刚好正负抵消；这时候如果堵死其中一条缝，没人跟另一路抵消了，原来的暗纹位置反而会变亮！`],
      ["波函数本身测不到，怎么算出落在某段区间的概率？", "Wellenfunktion & Normierung",
        tex`波函数 $\psi(x,t)$ 可以是复数，本身没法拿仪器直接读出来。玻恩（Born）规则告诉我们：它的模平方 $|\psi(x,t)|^2=\psi^*\psi$ 才是位置概率密度（Wahrscheinlichkeitsdichte）。一维情况下，概率密度的单位是 $1/\text{长度}$，只有对一段区间 $[a,b]$ 积分之后，算出来的面积才是无量纲的概率。`,
        tex`\int_{\mathbb R}|\psi|^2 dx=1,\qquad P_{[a,b]}=\int_a^b|\psi|^2 dx`,
        tex`如果一次理想位置测量只告诉你“粒子落在 $[a,b]$ 里”，测完瞬间波函数就坍缩：区间外直接归零，区间内保留原波形并除以 $\sqrt{P_{[a,b]}}$ 重新归一化。`],
      ["定态既然叫“定”态，为什么公式里还挂着时间 $t$？", "Schrödinger-Gleichung",
        tex`只要给定初态 $\psi(0)$ 和哈密顿算符（Hamilton-Operator）$\hat H$，在下次测量打断它之前，波函数怎么随时间演化是由薛定谔方程百分之百确定的。当势能 $V$ 不随时间变化时，单个能量本征态演化只会乘上一个整体相位（globale Phase）$e^{-iE_nt/\hbar}$——取模平方时它和共轭一乘恒等于 $1$，所以概率密度一动不动，这才叫“定态”。`,
        tex`i\hbar\partial_t\psi=\hat H\psi,\qquad \hat H=-\frac{\hbar^2}{2m}\nabla^2+V`,
        tex`只要 $\hat H\phi_n=E_n\phi_n$，就有 $\psi_n(t)=\phi_ne^{-iE_nt/\hbar}$。只有把不同能量的本征态叠在一起，它们之间的相位差随时间转动，位置分布才会真的来回晃动。`],
      ["把粒子位置卡得越死，动量为什么就越散？", "Unbestimmtheitsrelation",
        tex`平面波（ebene Welle）$Ae^{ikx}$ 的动量无比确定，就是 $\hbar k$，可它的模平方在全空间到处一样高，根本没法归一化成单个局域粒子。想把粒子收拢成一个局部的波包（Wellenpaket），就得把许多不同波数 $k$ 的平面波叠起来：位置压得越窄，掺进来的动量成分就越宽，绝不可能同时把位置和动量都测准。`,
        tex`\Delta A=\sqrt{\langle A^2\rangle-\langle A\rangle^2},\quad \Delta x\,\Delta p\geq\frac{\hbar}{2}`,
        tex`$\Delta x$ 和 $\Delta p$ 是用同一种方法准备大批粒子反复测量得到的标准差。就算平均动量 $\langle p\rangle=0$（左右对称抵消），只要 $\Delta p>0$，平均动能 $\langle p^2\rangle/(2m)$ 就大于零。`]
    ],
    example: ["高斯波包：千万看清参数 $a$ 写在哪儿", "Serie 2 · 2",
      tex`题给波函数 $\psi=N e^{-x^2/(2a^2)}$（$a>0$）。注意取模平方后，指数分母里的 $2$ 没了，变成 $|\psi|^2=|N|^2 e^{-x^2/a^2}$！套高斯积分 $\int_{\mathbb R} e^{-x^2/a^2}dx=\sqrt\pi a$，立刻算出正实数归一化系数 $N=(\pi a^2)^{-1/4}$。`,
      tex`因为波形左右对称，$\langle x\rangle$ 和 $\langle p\rangle$ 被奇偶性直接杀成 $0$。接着算二阶矩可得 $\Delta x=a/\sqrt2$、$\Delta p=\hbar/(\sqrt2 a)$，一乘刚好卡在海森堡下界 $\hbar/2$ 上。`,
      tex`考场防坑：先盯紧题目给的是 $\psi(x)$ 还是 $|\psi(x)|^2$，指数上有没有那个分母 $2$，差个 $\sqrt2$ 后面全错。`]
  },
  {
    id: 3, title: "简单势能模型", de: "Einfache Potentiale", range: [16, 34],
    pages: [20, 33], training: 4, sheets: [3, 4, 5], lab: "well",
    intro: "势阱、势阶和势垒其实都在解同一个二阶微分方程。下笔前先画一张图对比总能量 $E$ 和势能 $V$：高过势能写振荡波，低于势能写指数项，再看右边是不是延伸到无穷远来决定删不删发散项。",
    sections: [
      ["两堵无限高的墙，是怎么把连续能量筛成分立能级的？", "Unendlich tiefer Potentialtopf",
        tex`在 $0<x<L$ 的盒子里 $V=0$，墙外势能无穷大，波函数只能在墙根处乖乖归零。左墙 $\psi(0)=0$ 直接干掉了 $\cos(kx)$ 项；右墙 $\psi(L)=0$ 逼着 $\sin(kL)=0$，也就是盒子里必须刚好塞下整数个半波长（$kL=n\pi$）。不能取 $n=0$，因为那样整个波函数恒等于零，盒子里根本没粒子，所以最低的基态也有非零的零点能。`,
        tex`\psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}`,
        tex`$n=1,2,\ldots$，第 $n$ 个态在阱内（不算两头墙根）有 $n-1$ 个节点（Knoten）。如果换成有限深势阱，波函数能往墙里渗入一段指数尾巴，相当于活动空间变宽了，同一序号的束缚态能量就比无限深势阱更低。`],
      ["算透射率，为什么不能直接拿振幅平方相除？", "Potentialstufe & Wahrscheinlichkeitsstrom",
        tex`势能发生有限跳变时，交界处必须满足波函数 $\psi$ 和导数 $\psi'$ 同时连续的衔接条件（Anschlussbedingungen）。当粒子能量 $E$ 高于台阶两侧势能时，左边的入射波 $Ae^{ik_1x}$ 和透射到右边的 $Ce^{ik_2x}$ 跑得不一样快！右边要是上台阶减速了，粒子容易在那边“堵车”，导致位置密度 $|C|^2$ 甚至比入射密度 $|A|^2$ 还高——所以算透射率 $T$ 必须看每秒流过去的概率流（Wahrscheinlichkeitsstrom）之比，得把速度比 $k_2/k_1$ 乘上去。`,
        tex`j=\frac{\hbar}{m}\operatorname{Im}(\psi^*\psi'),\quad R=\left|\frac BA\right|^2,\quad T=\frac{k_2}{k_1}\left|\frac CA\right|^2`,
        tex`只要势能是实数且不随时间变，单侧入射永远满足概率守恒 $R+T=1$。哪怕遇到“下台阶”（势能突然降低），只要两边波数 $k_1\ne k_2$，交界处照样会发生反射！`],
      ["钻进禁区的指数尾巴，什么时候有流，什么时候全反射？", "Tunneleffekt",
        tex`当 $E<V_0$ 时，如果右边的高台一直延伸到无穷远，为了不发散只能留衰减项 $Ce^{-\kappa x}$：虽然禁区里能找到粒子（密度非零），但单个实指数函数的概率流严格为零，入射粒子最终 $100\%$ 被弹回来（$R=1$）。反过来，如果高台只是一道有限厚度的墙（势垒），墙里就得同时留 $e^{-\kappa x}$ 和 $e^{+\kappa x}$ 两项，只要尾巴还没衰减完就穿出右墙，右边就能接上透射波，形成真正的隧穿电流！`,
        tex`\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar},\qquad T\sim e^{-2\kappa d}`,
        tex`厚势垒（$\kappa d\gg1$）下透射率主要由指数 $e^{-2\kappa d}$ 决定：墙厚 $d$ 直接写在指数一次方上，而势垒高度差 $V_0-E$ 藏在根号里，所以把墙削薄 $10\%$ 比把墙削低 $10\%$ 管用得多。穿墙后粒子的总能量不变！`],
      ["两个定态叠在一起，为什么粒子会在势阱左右两半来回跑？", "Zeitentwicklung",
        tex`把初态设成基态和第一激发态的等权叠加 $\psi(0)=(\psi_1+\psi_2)/\sqrt2$。如果你去测能量，什么时候测都是 $E_1$、$E_2$ 各占 $50\%$，一点不变；可如果你看位置密度，$|\psi(x,t)|^2$ 里两个态的交叉项带着 $\cos[(E_2-E_1)t/\hbar]$。在整口阱上积分，正交性会把交叉项积成零（总概率守恒为 1）；但只积左半边势阱时，$\psi_1$ 和 $\psi_2$ 同号相加，概率就会在 $92.4\%$ 和 $7.6\%$ 之间来回晃荡！`,
        tex`P_\mathrm{links}(t)=\frac12+\frac4{3\pi}\cos\frac{(E_2-E_1)t}{\hbar}`,
        tex`这个现成结论只适用于初态 $(\psi_1+\psi_2)/\sqrt2$ 积左半阱 $[0,L/2]$。要是初态写成 $(\psi_1+i\psi_2)/\sqrt2$，后面的 $\cos$ 就会变成 $\sin$。`]
    ],
    example: ["量子点发光波长想减半，盒子得缩到多窄？", "Serie 3 · 1 (i) 与专项第 4 页",
      tex`电子关在宽 $L=1\,\mathrm{nm}$ 的一维无限深势阱里，基态能量 $E_1\simeq0.376\,\mathrm{eV}$，第一激发态 $E_2=4E_1$。最低跃迁能级差 $\Delta E=3E_1\simeq1.128\,\mathrm{eV}$，发出的红外光波长约 $1100\,\mathrm{nm}$。`,
      tex`因为能级差 $\Delta E\propto 1/L^2$，发光波长就和阱宽平方成正比：$\lambda\propto L^2$。想让波长减半变成 $550\,\mathrm{nm}$ 的绿光，新宽度只需乘上 $\sqrt{1/2}$，即 $L'=1\times\sqrt{550/1100}\simeq0.707\,\mathrm{nm}$。`,
      tex`记住直觉结论：盒子越窄，限制越狠，能级间隔拉得越开，发出的光就往短波方向偏蓝（蓝移）。`]
  },
  {
    id: 4, title: "形式体系与测量", de: "Formalismus und Messprozess", range: [35, 47],
    pages: [34, 35], training: 6, sheets: [6, 9], lab: "polar",
    intro: "所有量子测量题都按固定三步走：① 算符有哪些本征值（仪器上只可能跳出这几个读数）；② 往对应本征态上做投影，模平方就是测出它的概率；③ 测完瞬间把状态更新成归一化后的投影向量。",
    sections: [
      ["狄拉克符号怎么看：左矢、右矢、内积和外积", "Dirac-Notation",
        tex`把量子态想象成列向量，记作右矢（Ket）$|\psi\rangle$；把它转置再把里面的复数全取共轭，就变成行向量——左矢（Bra）$\langle\psi|$。行乘列 $\langle a|b\rangle$ 是内积，算出来是一个复数（用来读展开系数和投影振幅）；反过来列乘行 $|u\rangle\langle v|$ 是外积，算出来是一个矩阵（算符），作用在别的态 $|w\rangle$ 上时，会先拿 $\langle v|w\rangle$ 算出个数，再把结果指到 $|u\rangle$ 方向上。`,
        tex`c_n=\langle a_n|\psi\rangle,\quad (|u\rangle\langle v|)|w\rangle=|u\rangle\langle v|w\rangle`,
        tex`当 $|u\rangle$ 已归一化时，$P_u=|u\rangle\langle u|$ 就是往 $|u\rangle$ 方向投影的投影算符，连投两次跟投一次一样（$P_u^2=P_u$），而且本身是厄米的（$P_u^\dagger=P_u$）。`],
      ["单次测量的读数 vs 测一万次的平均值", "Observable & Erwartungswert",
        tex`能测出来的物理量（可观测量 Observable）都用厄米算符 $A^\dagger=A$ 表示，这样才能保证算出来的本征值全是实数。单次测量绝不可能蹦出本征值以外的数！如果某个本征值 $a$ 有好几个简并本征态，就把初态往这整个简并子空间做投影 $P_a|\psi\rangle$：它的长度平方就是概率 $p_a$，测完留下的新状态就是把这段投影除以 $\sqrt{p_a}$ 归一化。`,
        tex`p_a=\langle\psi|P_a|\psi\rangle,\quad |\psi_a\rangle=\frac{P_a|\psi\rangle}{\sqrt{p_a}},\quad \langle A\rangle=\sum_a a p_a`,
        tex`期望值 $\langle A\rangle$ 是对大批同样初态各测一次算出的加权平均，它自己往往根本不是任何一次测量能读出来的数（比如自旋只可能测出 $\pm\hbar/2$，但平均值可以是 $0$）。遇到简并测量时，子空间内部原本的各项系数比和相对相位都要原封不动保留！`],
      ["连测两次什么时候保证读数不变？对易子说了算", "Kommutator & Erhaltungsgrösse",
        tex`如果两个可观测量对易（$[A,B]=0$），就能找到一套共同本征基，同时把两个量都测准。如果不对易（比如 $S_z$ 和 $S_x$），你刚测完 $S_z$ 得到 $+\hbar/2$，中途只要插进去测了一下 $S_x$，状态就被强行掰成了 $S_x$ 的本征态，这时候再回头测 $S_z$，原来的确定结果就被打乱了！另外，只要算符 $A$ 自己不含时间，并且跟哈密顿量对易 $[H,A]=0$，那它就是守恒量，自由演化过程中它的概率分布和期望值永远不变。`,
        tex`[A,B]=AB-BA,\qquad \frac{d\langle A\rangle}{dt}=\frac{i}{\hbar}\langle[H,A]\rangle+\langle\partial_t A\rangle`,
        tex`细节防坑：$[A,B]\ne0$ 只说明“找不到一套覆盖全空间的共同本征基”，但个别特殊态（比如角动量 $l=0$ 态）仍然可以碰巧同时是两者的本征态。`]
    ],
    example: ["两片正交偏振片本来一丝光不透，中间多插一片为什么反而亮了？", "Serie 6 · 2 (ii–iv)",
      tex`水平偏振光 $|H\rangle$ 直接撞上竖直偏振片 $|V\rangle$，因为 $\langle V|H\rangle=0$，通过概率是 $0$。现在往中间斜插一片夹角为 $\theta$ 的偏振片：光子先过中间片，通过概率是 $|\langle\theta|H\rangle|^2=\cos^2\theta$。`,
      tex`关键来了：凡是成功穿出中间片的光子，状态已经被刷新（坍缩）成了 $|\theta\rangle$，不再记着自己原来是 $|H\rangle$！它再去撞竖直片时，条件通过率变成 $|\langle V|\theta\rangle|^2=\sin^2\theta$。两步概率一乘，总透射率 $P=\cos^2\theta\sin^2\theta=\tfrac14\sin^2(2\theta)$，$\theta=45^\circ$ 时高达 $1/4$。`,
      tex`审题留心：这里入射光已经是水平偏振态 $|H\rangle$；如果题目说入射的是“自然光/非偏振光”，过第一片起偏器时还得先乘一个 $1/2$。`]
  },
  {
    id: 5, title: "角动量", de: "Drehimpuls", range: [48, 54],
    pages: [36, 37], training: 8, sheets: [7], lab: "angular",
    intro: "做角动量题，脑子里先把三个量分清楚：角动量长度 $|\bm L|=\hbar\sqrt{l(l+1)}$、平方 $L^2=\hbar^2l(l+1)$、以及沿选定轴的投影 $L_z=\hbar m$。掌握这套量子数，圆环、刚性转子和对称陀螺能用同一套办法通杀。",
    sections: [
      ["为什么能同时测准角动量的“总大小”和“一个方向的分量”？", "Drehimpulsoperator",
        tex`角动量的三个分量彼此不对易（$[L_x,L_y]=i\hbar L_z$ 循环轮换），所以只要 $l>0$，绝不可能同时把 $L_x,L_y,L_z$ 三个分量全测准。好在总平方 $L^2$ 跟任何一个分量都对易（$[L^2,L_z]=0$），所以我们可以挑球谐函数（Kugelflächenfunktionen）$Y_{lm}$ 作为 $L^2$ 和 $L_z$ 的共同本征态。`,
        tex`L^2Y_{lm}=\hbar^2l(l+1)Y_{lm},\qquad L_zY_{lm}=\hbar mY_{lm}`,
        tex`轨道量子数 $l=0,1,2,\ldots$，磁量子数 $m=-l,\ldots,+l$ 共 $2l+1$ 个取值。注意只要 $l>0$，哪怕投影取到最大值 $m=l$，$L_z=l\hbar$ 也比总长度 $\hbar\sqrt{l(l+1)}$ 短一截——因为横向的 $L_x,L_y$ 还在那儿涨落，没法彻底清零！`],
      ["圆环上的粒子，基态能量为什么可以是零？", "Teilchen auf dem Ring",
        tex`无限深势阱里有两堵硬墙逼着波函数归零，所以基态能量非零；但圆环没有墙，只有一个要求：绕环转一圈回到原点时波函数必须接回原值，即周期条件 $\psi(\varphi+2\pi)=\psi(\varphi)$，这就要求相位绕一圈增加 $2\pi m$（$m\in\mathbb Z$）。常数函数 $\psi_0=1/\sqrt{2\pi}$（即 $m=0$）完全合法也能归一化，所以圆环的基态动能就是 $0$！`,
        tex`\psi_m=\frac{e^{im\varphi}}{\sqrt{2\pi}},\quad E_m=\frac{\hbar^2m^2}{2I},\quad I=MR^2`,
        tex`这里按角度 $\int_0^{2\pi}|\psi|^2 d\varphi=1$ 归一化，$M$ 是粒子质量。$m=0$ 基态不简并；任何 $|m|\ge1$ 的能级都包含顺时针和逆时针（$+m$ 与 $-m$）两个态，能量一模一样，全部是二重简并（Entartung）。`],
      ["从球形转子到对称陀螺：一个代数替换直接读出能级", "Rotor & symmetrischer Kreisel",
        tex`对称陀螺绕 $x,y$ 轴的转动惯量都是 $I_1$，绕对称轴 $z$ 的转动惯量是 $I_2$。哈密顿量里原本有讨厌的 $L_x^2+L_y^2$，别去分别算它们——直接利用恒等式 $L_x^2+L_y^2=L^2-L_z^2$ 换掉！这样整个 $\hat H$ 就只剩互相通勤的 $L^2$ 和 $L_z^2$，把球谐函数的本征值往里一代就完事了。`,
        tex`E_{lm}=\frac{\hbar^2l(l+1)}{2I_1}+\frac{\hbar^2m^2}{2}\left(\frac1{I_2}-\frac1{I_1}\right)`,
        tex`当 $I_1=I_2$（刚性转子/球陀螺）时，后面括号归零，能量只看 $l$，每个能级 $(2l+1)$ 重简并；一旦 $I_1\ne I_2$，原本挤在一起的 $2l+1$ 个态就按 $|m|$ 劈裂开来：$m=0$ 单独一层，其余每对 $\pm m$ 还是二重简并。`]
    ],
    example: ["刚测出 $L_z=2\hbar$，接着测 $L_x$ 再测回 $L_z$ 会发生什么？", "Serie 7 · 1 (vi–vii)",
      tex`初态准备好在 $|l=2,m_z=2\rangle$，总角动量大小确定为 $\sqrt{2\times3}\hbar=\sqrt6\hbar$。因为旋转轴不会改变总角动量量子数 $l$，改测 $L_x$ 时 $l$ 依然等于 $2$，仪器上可能蹦出的读数是 $-2\hbar,-\hbar,0,+\hbar,+2\hbar$ 五种之一。`,
      tex`一旦 $L_x$ 测出了某个具体值，粒子的态就坍缩成了那个 $L_x$ 本征态（它是好几个不同 $m_z$ 态的混合）。紧接着再去测 $L_z$，就再也没法保证必得原来的 $+2\hbar$ 了，五个投影值都有可能出来！`,
      tex`答题技巧：题目只问“可能测出哪些值”时，直接按 $-l,\ldots,+l$ 列本征值即可；要是问“测出某值的概率”，才需要算两个方向本征态内积的模平方。`]
  },
  {
    id: 6, title: "氢原子", de: "Wasserstoffatom", range: [55, 65],
    pages: [38, 39], training: 9, sheets: [8], lab: "radial",
    intro: "拿到一长串氢原子轨道叠加态 $\\sum c_{nlm}\\psi_{nlm}$，千万别慌：测能量就按主量子数 $n$ 合并同类项，测 $L^2$ 就按 $l$ 合并，测 $L_z$ 就按 $m$ 合并——先看仪器测谁，再决定把哪几项的概率加到一块儿。",
    sections: [
      ["$n, l, m$ 三个量子数各管哪一摊？", "Quantenzahlen",
        tex`不考虑自旋、相对论微细结构和外场时，氢原子的 $\hat H,\hat L^2,\hat L_z$ 两两对易，共同把轨道态标定为 $\psi_{nlm}$。任何中心势场都会拆出球谐函数 $Y_{lm}$；而氢原子纯 $1/r$ 库仑势还有一个特殊福利——能量只跟主量子数 $n$ 有关，跟角动量 $l$ 和 $m$ 都没关系！`,
        tex`E_n=-\frac{13.6\,\mathrm{eV}}{n^2},\qquad d_n=\sum_{l=0}^{n-1}(2l+1)=n^2`,
        tex`取值范围必须背熟：$n=1,2,\ldots$；对固定的 $n$，$l$ 只能取 $0,1,\ldots,n-1$（依次叫 $s,p,d,f$）；对固定的 $l$，$m$ 取 $-l,\ldots,+l$。不算自旋时第 $n$ 层有 $n^2$ 个简并轨道，算上电子自旋翻倍成 $2n^2$ 个态。`],
      ["$1s$ 轨道在原子核处波函数最大，为什么径向概率密度反而是零？", "Radiale Wahrscheinlichkeitsdichte",
        tex`把氢原子轨道写成 $\psi_{nlm}=R_{nl}(r)Y_{lm}(\theta,\varphi)$。要分清两个完全不同的问题：问“空间某一个小方块周围谁最密”，看的是三维体密度 $|\psi|^2$，$1s$ 态确实在核处（$r=0$）最高；但问“离核距离为 $r$ 的一层薄球壳里找到电子的概率”，球壳面积是 $4\pi r^2$，在 $r\to0$ 时球壳缩成一个点，体积直接归零，所以必须乘上 $r^2$ 看径向概率密度 $P_{nl}(r)$！`,
        tex`P_{nl}(r)=r^2|R_{nl}(r)|^2,\quad P_{1s}(r)=\frac{4r^2}{a_B^3}e^{-2r/a_B}`,
        tex`氢原子 $1s$ 基态的三个高频考点数字必须分清：体密度 $|\psi|^2$ 峰值在 $r=0$；最可能找到电子的半径（$P_{1s}(r)$ 峰值）在 $r=a_B$；而平均半径因为右边拖着长尾巴，被拉到了 $\langle r\rangle=1.5a_B$！`],
      ["一堆简并轨道叠在一起，随时间怎么演化？", "Superposition & Zeitentwicklung",
        tex`哈密顿量不含时间时，时间演化超级简单：先按能量（也就是按 $n$）把初态里的各项分好组，给整组统一挂上同一个时间相位 $e^{-iE_nt/\hbar}$ 就行！同一层（同一个 $n$）里的不同轨道能量一样，相位转得一模一样快，彼此之间永远不会产生新的相位差；只有不同 $n$ 之间才会因为能级差产生随时间振荡的干涉项。`,
        tex`|\psi(t)\rangle=\sum_n e^{-iE_nt/\hbar}P_n|\psi(0)\rangle`,
        tex`$P_n$ 是投向第 $n$ 能级整个简并子空间的投影算符。不管过了多久，去测能量得到 $E_n$ 的概率永远是初态那一组系数的模平方和 $\|P_n\psi(0)\|^2$，绝不随时间变化。`]
    ],
    example: ["五个轨道叠在一起，测能量、算期望值、写测后态一气呵成", "Serie 8 · 1 (i–iii)",
      tex`初态 $\psi=(2\psi_{100}-\psi_{210}+\sqrt2\psi_{211}+\sqrt3\psi_{21{-1}}+\sqrt2\psi_{321})/\sqrt{12}$。先求五项系数的模平方：依次是 $4/12,\,1/12,\,2/12,\,3/12,\,2/12$（加起来正好是 $12/12=1$，已归一化）。`,
      tex`测能量只看第一个下标 $n$：$n=1$ 概率 $4/12=1/3$；$n=2$ 把中间三项合起来，$(1+2+3)/12=1/2$；$n=3$ 概率 $2/12=1/6$。平均能量 $\langle H\rangle=\tfrac13 E_1+\tfrac12(E_1/4)+\tfrac16(E_1/9)=\tfrac{103}{216}E_1\simeq-6.49\,\mathrm{eV}$（注意束缚态 $E_1=-13.6\,\mathrm{eV}<0$，算出来必须是负值！）。`,
      tex`假如一次能量测量真的测出了 $E_2$：把不属于 $n=2$ 的头尾两项删掉，中间三项连同正负号原样保留，分母改成 $\sqrt{1+2+3}=\sqrt6$，测后态就是 $(-\psi_{210}+\sqrt2\psi_{211}+\sqrt3\psi_{21{-1}})/\sqrt6$。之后它们三个挂的是同一个相位 $e^{-iE_2t/\hbar}$，位置密度再也不会随时间晃动了。`]
  },
  {
    id: 7, title: "磁场中的电子", de: "Elektron im Magnetfeld", range: [66, 76],
    pages: [40, 43], training: 10, sheets: [9, 10, 11], lab: "spin",
    intro: "做自旋和磁场题，最核心的一句话是：“外磁场沿哪个轴，哈密顿量里就写哪个轴的泡利矩阵；探测器朝哪个轴，最后就把旋量往哪个轴的本征态上做内积。”把这两件事拆开，含时演化大题就是送分题。",
    sections: [
      ["为什么均匀磁场只能让自旋转圈，非均匀磁场才能把原子束劈成两股？", "Stern-Gerlach-Versuch",
        tex`电子是自旋 $s=1/2$ 的粒子，不管你选空间哪个方向去测自旋分量，读数永远只有 $+\hbar/2$ 和 $-\hbar/2$ 两种（绝不会像经典小磁针那样扫出连续一片）。但要注意：均匀磁场只能给磁矩施加力矩让它绕场进动（Präzession），拉不动质心；只有斯特恩–盖拉赫实验里的非均匀磁场（有梯度 $\partial B_z/\partial z\ne0$），才会对上下两种自旋施加相反的净磁力，把一束银原子劈成上下两束。`,
        tex`\hat S_i=\frac{\hbar}{2}\sigma_i,\qquad F_z\simeq\mu_z\,\frac{\partial B_z}{\partial z}`,
        tex`在常用的 $S_z$ 表象下，$|z,+\rangle=(1,0)^T$，$|z,-\rangle=(0,1)^T$；$|x,\pm\rangle=(1,\pm1)^T/\sqrt2$；$|y,\pm\rangle=(1,\pm i)^T/\sqrt2$。算 $\langle y,+|\chi\rangle$ 写成行向量时，千万别忘了把 $+i$ 取共轭变成 $-i$！`],
      ["电子磁矩为什么要多带一个负号？拉莫尔频率怎么算？", "Magnetisches Moment & Resonanz",
        tex`约定元电荷 $e>0$。电子带负电 $-e$，所以它的磁矩方向跟自旋角动量方向正好相反：$\bm\mu_s=-g_s\mu_B\bm S/\hbar$。放进外磁场后，势能公式 $H=-\bm\mu\cdot\bm B$ 又带一个负号，负负得正！所以当静磁场沿 $+z$ 方向时，$H=+\omega_L S_z$：自旋朝上 $|z,+\rangle$ 能量反而更高（$+\hbar\omega_L/2$），朝下 $|z,-\rangle$ 能量更低（$-\hbar\omega_L/2$）。`,
        tex`\omega_L=\frac{g_s\mu_B B}{\hbar},\qquad \Delta E=\hbar\omega_L=hf_L`,
        tex`课程近似取 $g_s\simeq2$。在 $1\,\mathrm T$ 磁场下，电子自旋共振频率 $f_L$ 约 $28.0\,\mathrm{GHz}$，而质子因为重了近两千倍，核磁共振频率只有约 $42.6\,\mathrm{MHz}$。答题时一定看清题目要的是角频率 $\omega_L$ 还是频率 $f_L=\omega_L/(2\pi)$！`],
      ["必考模板：磁场沿 $x$ 轴，初态沿 $+z$，自旋怎么翻转？", "Zeitentwicklung im Magnetfeld",
        tex`设静磁场沿 $+x$，我们在 $z$ 基下把旋量写成 $\chi(t)=(\alpha(t),\beta(t))^T$，初态 $|z,+\rangle$ 即 $\alpha(0)=1,\beta(0)=0$。因为场沿 $x$，哈密顿量是 $H=\omega_L S_x=\tfrac12\hbar\omega_L\sigma_x$。代进 $i\hbar\dot\chi=H\chi$ 立刻拆出两条耦合一阶方程：$\dot\alpha=-i\tfrac{\omega_L}{2}\beta$，$\dot\beta=-i\tfrac{\omega_L}{2}\alpha$。对第一式再求一次导消去 $\beta$，就是最熟悉的简谐振动方程 $\ddot\alpha=-(\omega_L/2)^2\alpha$！`,
        tex`\chi(t)=\begin{pmatrix}\cos(\omega_Lt/2)\\-i\sin(\omega_Lt/2)\end{pmatrix},\quad p_{z-}=\sin^2\frac{\omega_Lt}{2}`,
        tex`等到 $t_\pi=\pi/\omega_L$ 时，$p_{z-}=1$，自旋第一次完全翻到 $-z$。由于 $[H,S_x]=0$，$\langle S_x\rangle$ 全程守恒（一直为 $0$），而自旋期望值在 $yz$ 平面里绕着 $x$ 轴匀速转圈。算完记得代回 $t=0$ 的一阶导数，检查 $\beta(t)$ 前面是 $-i$ 还是 $+i$！`],
      ["题目给了 $S, L, J$，怎么三步画出塞曼分裂图？", "Zeeman-Effekt & Landé-Faktor",
        tex`在弱磁场（塞曼位移远小于自旋–轨道耦合能级差）下，第一步先把题目给的 $S,L,J$ 代进公式表算出朗德因子 $g_J$；第二步把磁量子数 $m_J=-J,-J+1,\ldots,+J$ 共 $2J+1$ 个值排出来，每个子能级的能量偏移就是 $\Delta E=g_J\mu_B B m_J$；第三步如果问光谱线裂成几条，就用上能级偏移减去下能级偏移，并且只保留满足偶极选择定则 $\Delta m_J=0,\pm1$ 的跃迁！`,
        tex`g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}`,
        tex`注意 $J=0$ 时不能硬套上面的分母：此时只有 $m_J=0$ 一个态，弱场下不发生一阶塞曼分裂。上下能级的 $g_J$ 不相等时（反常塞曼效应），谱线数往往多于经典的三条！`]
    ],
    example: ["倒推题：给你含时旋量，怎么一眼看出磁场朝哪边？", "Serie 11 · 1 (iv–vii)",
      tex`已知旋量演化为 $\alpha(t)=\cos(\theta/2)e^{-i\omega_Lt/2}$、$\beta(t)=\sin(\theta/2)e^{+i\omega_Lt/2}$。直接对时间求导代进 $i\hbar\dot\chi=H\chi$，看到上分量出 $+\hbar\omega_L/2$、下分量出 $-\hbar\omega_L/2$，也就是 $H=\tfrac12\hbar\omega_L\sigma_z$——说明外磁场沿着 $+z$ 方向！`,
      tex`这时候如果顺着磁场测 $S_z$，$P(z-)=|\beta|^2=\sin^2(\theta/2)$，时间相位被模平方消掉，概率恒定不变；但如果横过来测 $S_x$，投影到 $|x,-\rangle=(1,-1)^T/\sqrt2$ 上得 $P(x-)=\tfrac12|\alpha-\beta|^2=\tfrac12(1-\sin\theta\cos\omega_Lt)$，就能清楚看到频率为 $\omega_L$ 的余弦振荡！`,
      tex`做完用极限自检：令 $\theta=0$，初态本来就顺着 $+z$ 磁场方向（是能量本征态），代入得 $P(x-)=1/2$ 不再随时间晃动，完全吻合！`]
  },
  {
    id: 8, title: "多电子体系", de: "Mehrelektronensysteme", range: [77, 86],
    pages: [44, 46], training: 11, sheets: [12], lab: "exchange",
    intro: "两个电子一模一样，偷偷把它们的编号 1 和 2 对调，任何实验结果都绝不能变。量子力学规定：电子（费米子）交换全部坐标后总波函数必须变负号——泡利不相容原理、单重态与三重态的能量差，全都从这一个负号里长出来。",
    sections: [
      ["为什么从氦原子开始，氢原子的精确公式就不管用了？", "Elektron-Elektron-Wechselwirkung",
        tex`只要原子里有两个以上电子，电子之间就会互相排斥，而库仑排斥能同时卡着两个电子的位置 $|\bm r_1-\bm r_2|$，没法拆成两个互不相干的单电子方程求精确解。工程和化学上常用中心场近似（Zentralfeldnäherung）：先把其余电子的排斥平均成一团球对称的屏蔽云（Abschirmung）。角动量 $l$ 越小的轨道（比如 $s$ 轨道）越能钻进靠近原子核的内层，被挡住的核电荷越少，能量就比同层高 $l$ 的轨道（$p,d$）拉得更低！`,
        tex`V_{12}=\frac{e^2}{4\pi\varepsilon_0|\bm r_1-\bm r_2|}`,
        tex`这就解释了为什么多电子原子里同一层 $n$ 的 $s,p,d$ 能级不再简并（$E_{ns}<E_{np}<E_{nd}$）。注意区分“按周期表填电子的顺序”和“给现成原子拔电子（电离）的顺序”！`],
      ["泡利不相容原理，怎么从“交换变号”推出来？", "Pauli-Prinzip & Slater-Determinante",
        tex`用标签 $1$ 和 $2$ 同时代表每个电子的“空间位置 + 自旋”。因为电子是费米子，总波函数必须满足交换反对称：$\Psi(2,1)=-\Psi(1,2)$。拿两个单电子自旋轨道 $a$ 和 $b$ 拼双电子态时，不能简单写 $a(1)b(2)$，必须把对调前后的两项相减（写成斯莱特行列式 Slater-Determinante）。`,
        tex`\Psi(1,2)=\frac{a(1)b(2)-a(2)b(1)}{\sqrt2}`,
        tex`一眼就能看出：如果两个电子挤进完全相同的自旋轨道（$a=b$），分子直接相减得零，这个态根本不存在！反过来，两个电子能不能待在同一个空间轨道（比如都待在 $1s$）？能，只要一个自旋朝上、一个自旋朝下，把自旋部分配成反对称就行。`],
      ["哈密顿量里明明没有自旋，为什么单重态和三重态能量不一样？", "Singulett, Triplett & Austausch",
        tex`总波函数 = 空间部分 $\times$ 自旋部分，总乘积必须反对称，所以两部分必须“一正一反”：单重态（Singulett，$S=0$）自旋反对称，空间部分就得对称；三重态（Triplett，$S=1$）自旋对称，空间部分就得反对称。空间反对称意味着当两个电子跑到同一点（$\bm r_1=\bm r_2$）时，空间波函数必定为零！也就是说三重态的两个电子天然互相躲着走，平均距离更远，库仑排斥能更低——这就是交换相互作用（Austauschwechselwirkung）。`,
        tex`\chi_{0,0}=\frac{|\uparrow\downarrow\rangle-|\downarrow\uparrow\rangle}{\sqrt2},\quad \chi_{1,0}=\frac{|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle}{\sqrt2}`,
        tex`别把“总自旋投影 $M_S=0$”和“单重态 $S=0$”搞混！三重态除了 $|\uparrow\uparrow\rangle$ 和 $|\downarrow\downarrow\rangle$，还有一个 $M_S=0$ 的成员 $(|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle)/\sqrt2$，跟单重态只差中间一个正负号。`],
      ["XPS 光电子能谱是怎么看穿原子周围成键环境的？", "Chemische Verschiebung",
        tex`用已知能量的 X 射线光子 $hf$ 把原子的内层芯电子（比如碳的 $1s$ 电子）打出来，测出光电子动能就能反推它的结合能 $E_{\mathrm B}$。如果碳旁边连了氟、氧这种抢电子很凶的原子，碳外围的价电子云被吸走一截，对内层核电荷的屏蔽变弱，剩下的 $1s$ 电子就被原子核抓得更紧，结合能 $E_{\mathrm B}$ 升高——看这条峰往哪边移（化学位移），就知道它跟谁成键了。`,
        tex`E_\mathrm B=hf-E_\mathrm{kin}-\Phi_\mathrm{Analysator}`,
        tex`固体谱学里结合能以费米能级为零点，并扣掉谱仪分析器功函数 $\Phi_\mathrm{Analysator}$。记住反比关系：入射光子能量 $hf$ 固定时，结合能 $E_\mathrm B$ 越高，打出来的光电子动能 $E_\mathrm{kin}$ 就越低！`]
    ],
    example: ["铁原子电离变离子时，为什么先丢 $4s$ 电子而不是 $3d$？", "Fragenkatalog · 81、84、85",
      tex`中性铁原子（26 号元素）的基态电子排布是 $[\mathrm{Ar}]\,4s^2\,3d^6$。在这个已经填好电子的铁原子里，$4s$ 轨道延伸得更靠外、束缚得最松（轨道能量最高），所以电离拔电子时最先被拔走的是 $4s$ 电子！`,
      tex`拔掉两个电子变成 $\mathrm{Fe}^{2+}$，排布是 $[\mathrm{Ar}]\,3d^6$（两个 $4s$ 全没了）；再拔第三个电子变成 $\mathrm{Fe}^{3+}$，才轮到从 $3d$ 里拿，得到半满稳定的 $[\mathrm{Ar}]\,3d^5$。`,
      tex`避坑口诀：画周期表“往里填电子”时因为 $3d$ 轨道很挤、多塞电子排斥太强，常先填 $4s$；但“从填好的过渡金属原子往外拔电子”时，一律先拔最外层的 $4s$！`]
  }
];

const QUESTION_NOTES = {
  3: "默认按单光子光电效应讨论：入射频率高于阈值、量子产率不变，且收集电压足够高（光电流未饱和）。",
  33: "这里比较的是同一入射能量下、实的一维静态势垒中的弹性散射，透射率按概率流之比定义。",
  39: "默认前提：该可观测量算符本身不显含时间，且两次测量之间系统自由演化、没有穿插其他测量干扰。",
  40: "注意区分“能张满全空间的共同本征基”和“个别碰巧共用的特殊本征态”（比如 $l=0$ 态）。",
  45: tex`本题紧接第 44 题的设定：初态 $|\psi\rangle=0.6|a_1\rangle+0.8|a_2\rangle$，算符 $\hat A$ 的两个本征值依次为 $a_1=2,\,a_2=7$。`,
  48: tex`这里讨论非零角动量（$l>0$）的一般情形；$l=0$ 时三个分量全是零，属于平凡特例。`,
  63: "这里按无外场、忽略电子自旋与相对论微细结构修正的纯库仑氢原子模型作答。",
  72: tex`按本课程约定，电子自旋朗德因子取近似值 $g_s=2$。`
};
const PART_B = [
  ["时间演化（必考）", "Zeitentwicklung", "两类标准套路：① 定态叠加（势阱/氢原子）先按能量分组，每组乘 $e^{-iE_nt/\\hbar}$；② 磁场中的自旋写出 $2\\times2$ 矩阵含时方程求解。做完必查归一化、$t=0$ 初值和守恒量。", [[8, 1, "iii"], [11]], 12],
  ["简单势中的粒子", "Einfache Potentiale", "先画势能分区图对比 $E$ 和 $V$，写出每区的试探解（振荡波或指数项）并说明删留理由，列边界/衔接条件。掌握阱内区间概率、势垒衰减常数 $\\kappa$ 与宽势垒隧穿估算。", [[3], [4, 1, "i", "iv"], [5, 1, "i"]], 4],
  ["态与测量", "Zustände und Messungen", "先归一化，再列可能读数（本征值）、各自概率（投影模平方）和归一化测后态。遇到偏振片或斯特恩–盖拉赫连续测量，每一步都要从上一步刚坍缩出来的新状态接着算。", [[6, 1], [6, 2], [9]], 6],
  ["角动量", "Drehimpuls", "把圆环、刚性转子与对称陀螺的哈密顿量改写成 $\\hat L^2$ 和 $\\hat L_z$ 的组合（善用 $L_x^2+L_y^2=L^2-L_z^2$），直接读出能级、数清简并度并画能级填充图。", [[7]], 8],
  ["氢原子", "Wasserstoffatom", "看清测的是能量 $\\hat H$（按 $n$ 合并）、$\\hat L^2$（按 $l$ 合并）还是 $\\hat L_z$（按 $m$ 合并）。简并测量的测后态要把属于该本征值的所有分量连同原相位一起保留并重新归一化。", [[8, 1]], 9],
  ["磁场中的原子", "Atome im Magnetfeld", "根据题给 $S,L,J$ 算朗德因子 $g_J$，按 $\\Delta E=g_J\\mu_B B m_J$ 画出能级塞曼分裂图，结合 $\\Delta m_J=0,\\pm1$ 数跃迁谱线，并能对比电子与质子的自旋共振频率。", [[10]], 10]
];
