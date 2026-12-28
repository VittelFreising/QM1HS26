// Reading notes from QM1_Zusammenfassung and Prüfungstraining, grouped by the HS26 catalogue.
// Each section holds a learning question, a short reading, a working formula and its conditions.
const tex = String.raw;
const CHAPTERS = [
  {
    id: 1, title: "量子力学的起源", de: "Anfänge der Quantenmechanik", range: [1, 4],
    pages: [8, 11], training: 2, sheets: [0, 1], lab: "photo",
    intro: "为什么增强光照能打出更多电子，却不能让最快的电子飞得更快？先把一次能量交换和一秒内的交换次数分开。",
    sections: [
      ["从连续辐射到一份能量", "Lichtquant",
        tex`经典模型中，绕核运动的带电粒子应当不停辐射，原子就无法稳定存在。原子实际发出的是一条条分立的谱线（Spektrallinien）。若原子只能在若干能量之间跃迁，光子的频率就记录了这两个能级之间的差。`,
        tex`E_\gamma=hf=\frac{hc}{\lambda},\qquad E_\gamma=|E_i-E_f|`,
        tex`真空波长用 $\mathrm{nm}$ 时，取 $hc\simeq 1239.84\,\mathrm{eV\,nm}$。能级可为负，光子能量取正。`],
      ["光强和频率分别改变什么？", "Photoeffekt",
        tex`金属中的电子需要克服逸出功（Austrittsarbeit）$W_A$。在单光子模型中，一个电子一次吸收一个光子的能量，剩余部分给出最大动能。固定频率时，增大光强（Intensität）会增大光子通量。只有频率达到阈值才有光电子发射。`,
        tex`E_{\mathrm{kin,max}}=hf-W_A,\qquad f_0=\frac{W_A}{h}`,
        tex`式中要求 $f\ge f_0$。若计算右边为负，应答“无光电子逸出”。强度为 $I$、面积为 $A$ 时每秒入射 $IA/(hf)$ 个光子。`],
      ["怎样比较电子、质子和光子？", "de-Broglie-Wellenlänge",
        tex`先由题给的条件确定动量（Impuls）。相同动量意味着相同波长。动能相同的非相对论粒子中，质量大的动量更大，条纹也更密集。光子没有静质量，用 $E=pc$。`,
        tex`\lambda=\frac hp,\qquad p=\sqrt{2mE_{\mathrm{kin}}}`,
        tex`平方根公式仅用于非相对论有质量粒子。由静止经电压 $U$ 加速的电子有 $E_{\mathrm{kin}}=e|U|$。`],
      ["黑体光谱为何有高频截止趋势？", "Plancksches Strahlungsgesetz",
        tex`空腔辐射（Hohlraumstrahlung）中，单位频率内的模式数随 $f^2$ 增加。若每个模式平均都有 $k_BT$，高频端能量积分发散。量子化使得高频模式所需的最小激发能 $hf$ 过大，平均占据数被指数压低。`,
        tex`u_f(T)=\frac{8\pi h f^3}{c^3}\frac1{\exp(hf/k_BT)-1}`,
        tex`这是每单位频率的能量密度。低频 $hf\ll k_BT$ 时，分母近似 $hf/k_BT$，得到经典的 $8\pi f^2 k_BT/c^3$。`]
    ],
    example: ["铝片能否被紫外光打出电子？", "Serie 1 · 2 (i–iii)",
      tex`取 $W_A=4.1\,\mathrm{eV}$。波长 $250\,\mathrm{nm}$ 的单个光子能量为 $1239.84/250\simeq4.96\,\mathrm{eV}$，电子最大动能为 $0.86\,\mathrm{eV}$。`,
      tex`反过来求阈值，$\lambda_{\max}=hc/W_A\simeq302.4\,\mathrm{nm}$。换成 $500\,\mathrm{nm}$ 的光，即使把光强加倍，单个光子也只有 $2.48\,\mathrm{eV}$。`,
      tex`检验量纲时区分光功率 $P$ 和单光子能量。前者除以后者才是每秒光子数。`]
  },
  {
    id: 2, title: "波动力学", de: "Wellenmechanik", range: [5, 15],
    pages: [12, 17], training: 3, sheets: [0, 1, 2], lab: "gauss",
    intro: "单个电子在屏上只留下一个点。重复相同的实验，落点却排成条纹。波函数如何把一次测量与整个分布联系起来？",
    sections: [
      ["先加振幅，再算概率", "Doppelspaltversuch",
        tex`双缝实验中，若两条路径无法区分且保持相干，到达同一点的概率幅（Wahrscheinlichkeitsamplituden）先相加。模平方多出交叉项，使某些位置变亮，某些变暗。若取得了路径信息，完全可区分的两路不再形成原有干涉条纹。`,
        tex`|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\operatorname{Re}(\psi_1^*\psi_2)`,
        tex`暗纹处两振幅相消。遮住一条缝会使原来的暗纹处变亮，前提是剩余那一路振幅非零。`],
      ["密度怎么变成概率？", "Wellenfunktion & Normierung",
        tex`波函数 $\psi$ 可为复数。玻恩规则把其模平方解释为位置概率密度（Wahrscheinlichkeitsdichte）。在一维，密度的量纲是长度的倒数。求某一段内的概率，需要对这一段积分。`,
        tex`\int_{\mathbb R}|\psi|^2 dx=1,\qquad P_{[a,b]}=\int_a^b|\psi|^2 dx`,
        tex`只分辨区间的理想位置测量若得到 $[a,b]$，保留其中的波函数并除以 $\sqrt{P_{[a,b]}}$，区间外置零。`],
      ["定态为什么还有时间因子？", "Schrödinger-Gleichung",
        tex`初始态和哈密顿算符（Hamilton-Operator）给定后，两次测量之间的演化是确定的。方程的线性允许解的叠加。若势能不显含时间，能量本征态只积累整体相位（globale Phase），模平方不变。`,
        tex`i\hbar\partial_t\psi=\hat H\psi,\qquad \hat H=-\frac{\hbar^2}{2m}\nabla^2+V`,
        tex`若 $\hat H\phi_n=E_n\phi_n$，则 $\psi_n(t)=\phi_ne^{-iE_nt/\hbar}$。不同能量之间的相对相位才可能令密度振荡。`],
      ["位置越集中，动量会怎样？", "Unbestimmtheitsrelation",
        tex`平面波（ebene Welle）$Ae^{ikx}$ 是动量算符 $\hat p_x=-i\hbar\partial_x$ 的本征函数，本征值为 $\hbar k$。但它在整条实轴上无法归一化。要制备局域波包（Wellenpaket）需要叠加不同波数。位置分布越窄，动量分布就越难同时变窄。`,
        tex`\Delta A=\sqrt{\langle A^2\rangle-\langle A\rangle^2},\quad \Delta x\,\Delta p\geq\frac{\hbar}{2}`,
        tex`标准差描述同样制备的系综。动量均值为零也可能有非零的动量标准差和动能。`]
    ],
    example: ["高斯波包的两个宽度", "Serie 2 · 2",
      tex`设 $\psi=N e^{-x^2/(2a^2)}$，$a>0$。取模平方后指数变成 $-x^2/a^2$。用 $\int_{\mathbb R} e^{-x^2/a^2}dx=\sqrt\pi a$ 得到实正的 $N=(\pi a^2)^{-1/4}$。`,
      tex`奇偶性给出 $\langle x\rangle=\langle p\rangle=0$。二阶矩给出 $\Delta x=a/\sqrt2$，$\Delta p=\hbar/(\sqrt2 a)$。两者乘积恰好等于下界 $\hbar/2$。`,
      tex`先看清题目给的是波函数还是密度。同样写成 $a$ 的宽度参数，在两种指数写法中含义不同。`]
  },
  {
    id: 3, title: "简单势能模型", de: "Einfache Potentiale", range: [16, 34],
    pages: [18, 29], training: 4, sheets: [3, 4, 5], lab: "well",
    intro: "势阱、势阶和势垒都从同一个方程出发。画出势能和总能量，区分区域是否有限，才知道应该保留哪几项解。",
    sections: [
      ["两面墙怎样选出能级？", "Unendlich tiefer Potentialtopf",
        tex`在 $0<x<L$ 内设 $V=0$。左壁 $\psi(0)=0$ 去掉余弦项，右壁 $\psi(L)=0$ 要求 $kL=n\pi$。只有整数个半波长恰好放进阱中。$n=0$ 给出零函数，无法归一化，基态能量因此非零。`,
        tex`\psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}`,
        tex`$n=1,2,\ldots$。内部有 $n-1$ 个节点（Knoten）。有限深势阱允许波函数伸入阱壁，相同宽度和阱底下同序束缚能级更低。`],
      ["透射为什么看流而非振幅？", "Potentialstufe & Wahrscheinlichkeitsstrom",
        tex`等质量、有限突变势下，在界面连续拼接 $\psi$ 与 $\psi'$（Anschlussbedingungen）。当两侧均可传播，入射波 $Ae^{ik_1x}$、反射波 $Be^{-ik_1x}$ 与透射波 $Ce^{ik_2x}$ 的速度一般不同。透射密度可以高于入射密度，而透射流仍较小。`,
        tex`j=\frac{\hbar}{m}\operatorname{Im}(\psi^*\psi'),\quad R=\left|\frac BA\right|^2,\quad T=\frac{k_2}{k_1}\left|\frac CA\right|^2`,
        tex`对于实的静态势，定态单侧入射满足 $R+T=1$。下降势阶也会反射，因为两侧波数不同。`],
      ["指数尾部能不能输运概率？", "Tunneleffekt",
        tex`当 $E<V_0$，若右侧高势一直延伸到无穷远，舍去发散解，仅余 $Ce^{-\kappa x}$，密度非零而净流为零。若高势只有有限宽度，内部需保留两个指数项，与右侧传播区连接，可能有透射流。`,
        tex`\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar},\qquad T\sim e^{-2\kappa d}`,
        tex`指数项给出厚势垒 $\kappa d\gg1$ 的主导依赖，忽略前因子。$d$ 在指数内一次出现，能量差只以平方根出现。静态弹性隧穿保持总能量。`],
      ["测左半阱为什么能看到时间演化？", "Zeitentwicklung",
        tex`将初态取为前两个定态等权同相叠加。测能量时两个正交分量的概率始终各半。测位置却要在同一位置把两个振幅相加，交叉项含 $\cos[(E_2-E_1)t/\hbar]$。在全区间交叉项的积分为零，在半个势阱内却不为零。`,
        tex`P_\mathrm{links}(t)=\frac12+\frac4{3\pi}\cos\frac{(E_2-E_1)t}{\hbar}`,
        tex`此式限于 $\psi(0)=(\psi_1+\psi_2)/\sqrt2$ 和左半阱。若初始第二项多一个 $i$，余弦改为正弦。`]
    ],
    example: ["把发光波长减半，需要多宽的阱？", "Serie 3 · 1 (i) 与专项第 4 页",
      tex`电子在 $L=1\,\mathrm{nm}$ 的阱内，$E_1\simeq0.376\,\mathrm{eV}$，$E_2=4E_1$。最低跃迁能量 $\Delta E=3E_1\simeq1.128\,\mathrm{eV}$，对应光子波长约 $1100\,\mathrm{nm}$。`,
      tex`同一跃迁满足 $\Delta E\propto L^{-2}$，所以 $\lambda\propto L^2$。要把波长改为 $550\,\mathrm{nm}$，新宽度为 $1\times\sqrt{550/1100}\simeq0.707\,\mathrm{nm}$。`,
      tex`尺寸缩小，能级差增大，谱线蓝移。这里采用一维无限深势阱近似，实际量子点还受材料能带等因素影响。`]
  },
  {
    id: 4, title: "形式体系与测量", de: "Formalismus und Messprozess", range: [35, 47],
    pages: [30, 31], training: 6, sheets: [6, 9], lab: "polar",
    intro: "测量题分三步。先列出仪器可能读到的数，再计算各自概率，最后写出这次读数所制备的状态。",
    sections: [
      ["内积是数，外积如何作用？", "Dirac-Notation",
        tex`态矢量写成列向量 $|\psi\rangle$。取厄米共轭（adjungieren）得到行向量 $\langle\psi|$，复系数随之共轭。正交归一基中，对基矢做内积即可读出振幅。外积则把任意向量映射到指定方向。`,
        tex`c_n=\langle a_n|\psi\rangle,\quad (|u\rangle\langle v|)|w\rangle=|u\rangle\langle v|w\rangle`,
        tex`归一化的 $|u\rangle$ 给出投影算符 $P_u=|u\rangle\langle u|$，满足 $P_u^2=P_u=P_u^\dagger$。`],
      ["一次读数与平均值如何区分？", "Observable & Erwartungswert",
        tex`有限维中，可观测量由厄米矩阵 $A^\dagger=A$ 表示，测量值是实本征值。将归一化态投影到本征值 $a$ 对应的整个子空间。投影长度的平方是测得它的概率，除以该长度便得到理想测量后的状态。`,
        tex`p_a=\langle\psi|P_a|\psi\rangle,\quad |\psi_a\rangle=\frac{P_a|\psi\rangle}{\sqrt{p_a}},\quad \langle A\rangle=\sum_a a p_a`,
        tex`写出测后态要求 $p_a>0$。本征值简并时保留该子空间内的相对相位。期望值本身未必是任何一次可能的读数。`],
      ["什么时候能重复得到相同读数？", "Kommutator & Erhaltungsgrösse",
        tex`若两个厄米矩阵对易，可选共同本征基。若不对易，中间插入一次另一物理量的测量，一般会改变第一次测量确定的性质。若可观测量不显含时间，并与哈密顿量对易，它的测量分布在自由演化中保持不变。`,
        tex`[A,B]=AB-BA,\qquad \frac{d\langle A\rangle}{dt}=\frac{i}{\hbar}\langle[H,A]\rangle+\langle\partial_t A\rangle`,
        tex`不对易排除完整的共同本征基，仍可能有特殊的共同本征态。推断两次读数相同还要确认中间没有干预。`]
    ],
    example: ["插入偏振片，为什么反而透光？", "Serie 6 · 2 (ii–iv)",
      tex`水平偏振光直接入射竖直偏振片，$\langle V|H\rangle=0$。在两者之间加入与水平方向夹角为 $\theta$ 的偏振片，首先通过的概率为 $\cos^2\theta$。`,
      tex`通过者已被制备成 $|\theta\rangle$，再通过竖直片的条件概率为 $\sin^2\theta$。两步相乘得到 $P=\tfrac14\sin^2(2\theta)$，在 $45^\circ$ 达到 $1/4$。`,
      tex`这里的输入已经是水平偏振。如果从未偏振光开始，在第一片水平偏振片处还要乘 $1/2$。`]
  },
  {
    id: 5, title: "角动量", de: "Drehimpuls", range: [48, 54],
    pages: [32, 33], training: 8, sheets: [7], lab: "angular",
    intro: "把角动量的大小、大小的平方和沿一条轴的投影分开。用同一组量子数，就可以读懂球谐函数、转子和对称陀螺。",
    sections: [
      ["为什么可以同时确定大小和投影？", "Drehimpulsoperator",
        tex`角动量分量满足 $[L_x,L_y]=i\hbar L_z$ 及循环置换。不同方向分量通常不可同时确定，但 $L^2$ 与任一分量都对易。球谐函数（Kugelflächenfunktionen）$Y_{lm}$ 是 $L^2$ 和 $L_z$ 的共同本征函数。`,
        tex`L^2Y_{lm}=\hbar^2l(l+1)Y_{lm},\qquad L_zY_{lm}=\hbar mY_{lm}`,
        tex`轨道量子数 $l=0,1,\ldots$ 且 $m=-l,\ldots,l$。当 $l>0$，最大投影 $l\hbar$ 仍小于大小 $\hbar\sqrt{l(l+1)}$。`],
      ["环上的基态可以没有动能吗？", "Teilchen auf dem Ring",
        tex`圆环只有周期条件 $\psi(\varphi+2\pi)=\psi(\varphi)$。绕一圈相位应增加 $2\pi$ 的整数倍。非零常函数满足条件，所以 $m=0$ 合法。正负 $m$ 对应相反的环流和相同的能量。`,
        tex`\psi_m=\frac{e^{im\varphi}}{\sqrt{2\pi}},\quad E_m=\frac{\hbar^2m^2}{2I},\quad I=MR^2`,
        tex`这里按 $d\varphi$ 归一化，$M$ 表示质量。零能量非简并，其余能级各二重简并（Entartung）。`],
      ["转子和陀螺的简并度相同吗？", "Rotor & symmetrischer Kreisel",
        tex`在本题采用的角变量模型中，$x,y$ 的转动惯量为 $I_1$，$z$ 的为 $I_2$。用 $L_x^2+L_y^2=L^2-L_z^2$ 消去两个难以同时对角化的分量，便可直接代入已知的本征值。`,
        tex`E_{lm}=\frac{\hbar^2l(l+1)}{2I_1}+\frac{\hbar^2m^2}{2}\left(\frac1{I_2}-\frac1{I_1}\right)`,
        tex`$I_1=I_2$ 时同一 $l$ 有 $2l+1$ 个态。惯量不同时固定 $l$ 按 $|m|$ 分裂，$\pm m$ 仍简并。特殊参数还可能出现不同 $l$ 的偶然简并。`]
    ],
    example: ["第一次沿 z 得到最大值，接下来呢？", "Serie 7 · 1 (vi–vii)",
      tex`设制备态为 $|l=2,m_z=2\rangle$。角动量大小为 $\sqrt6\hbar$。测 $L_x$ 时 $l$ 仍为 2，允许读数为 $-2,-1,0,1,2$ 分别乘 $\hbar$。`,
      tex`一旦沿 $x$ 的读数被分辨，态被投影到相应的 $L_x$ 本征态。再测 $L_z$ 不再保证得到 $2\hbar$。`,
      tex`列出允许的读数尚未给出各读数的概率。所需概率是两个方向本征态之间的重叠模平方。`]
  },
  {
    id: 6, title: "氢原子", de: "Wasserstoffatom", range: [55, 65],
    pages: [34, 35], training: 9, sheets: [8], lab: "radial",
    intro: "同一个波函数可以按能量、角动量或空间位置来读。先确定所测物理量，再决定哪些分量需要放在一起。",
    sections: [
      ["三个量子数分别决定什么？", "Quantenzahlen",
        tex`不计自旋、微细结构和外场时，氢原子的 $\hat H,\hat L^2,\hat L_z$ 组成完备对易算符组。中心势给出共同的球谐角向部分。纯库仑势使相同 $n$、不同 $l$ 的状态也有相同能量。`,
        tex`E_n=-\frac{13.6\,\mathrm{eV}}{n^2},\qquad d_n=\sum_{l=0}^{n-1}(2l+1)=n^2`,
        tex`$n\ge1$，$0\le l\le n-1$，$-l\le m\le l$。$l$ 决定角动量大小，$m$ 决定沿 $z$ 的投影。忽略自旋时才是上述简并度。`],
      ["最高密度为何对应零径向概率密度？", "Radiale Wahrscheinlichkeitsdichte",
        tex`将轨道写成 $\psi=R_{nl}(r)Y_{lm}$。在球坐标中，半径为 $r$、厚度为 $dr$ 的薄壳体积随 $r^2$ 增长。角向积分等于一，因此球壳内的概率是 $r^2|R|^2dr$。`,
        tex`P_{nl}(r)=r^2|R_{nl}(r)|^2,\quad P_{1s}(r)=\frac{4r^2}{a_B^3}e^{-2r/a_B}`,
        tex`$1s$ 的单位体积密度在核处最大，径向密度在 $a_B$ 最大，平均半径为 $1.5a_B$。三个结论对应三个不同的问题。`],
      ["简并叠加怎样演化？", "Superposition & Zeitentwicklung",
        tex`在静态哈密顿量下，将初始态按能量分组。同一能量的各分量得到相同相位，整个简并子空间中的相对系数不变。不同能量间的相对相位会影响那些能把它们连接起来的观测量。`,
        tex`|\psi(t)\rangle=\sum_n e^{-iE_nt/\hbar}P_n|\psi(0)\rangle`,
        tex`$P_n$ 是对应能量的投影算符。测得该能量的概率是 $\|P_n\psi(0)\|^2$，并不会随时间改变。`]
    ],
    example: ["五个分量，只需三个时间因子", "Serie 8 · 1 (i–iii)",
      tex`给定 $\psi=(2\psi_{100}-\psi_{210}+\sqrt2\psi_{211}+\sqrt3\psi_{21{-1}}+\sqrt2\psi_{321})/\sqrt{12}$。系数模平方的分子依次为 $4,1,2,3,2$。`,
      tex`把相同 $n$ 的正交分量归组，得到能量概率 $1/3,1/2,1/6$。故 $\langle H\rangle=E_1(1/3+1/8+1/54)=103E_1/216$。$E_1<0$，平均值也必须为负。`,
      tex`若测得 $E_2$，保留第二至第四项，公因子改为 $1/\sqrt6$。此后它们只共同乘一个相位，位置密度也不再振荡。`]
  },
  {
    id: 7, title: "磁场中的电子", de: "Elektron im Magnetfeld", range: [66, 76],
    pages: [36, 39], training: 10, sheets: [9, 10, 11], lab: "spin",
    intro: "磁场方向决定哈密顿量，仪器方向决定测量基。把这两件事分开，就能从同一个旋量读出不同的实验结果。",
    sections: [
      ["银原子束为何分成两束？", "Stern-Gerlach-Versuch",
        tex`电子自旋有 $s=1/2$，沿任意方向只有 $\pm\hbar/2$ 两种投影。非均匀场的梯度使磁矩受到不同的力。均匀场可以产生力矩和进动（Präzession），不能产生这种空间分束。`,
        tex`\hat S_i=\frac{\hbar}{2}\sigma_i,\qquad F_z\simeq\mu_z\,\frac{\partial B_z}{\partial z}`,
        tex`在 $z$ 基下，$|x,\pm\rangle=(1,\pm1)^T/\sqrt2$，$|y,\pm\rangle=(1,\pm i)^T/\sqrt2$。做投影时行向量要共轭。`],
      ["电子磁矩为什么带负号？", "Magnetisches Moment & Resonanz",
        tex`令 $e>0$。电子电荷为 $-e$，自旋磁矩与自旋方向相反。相互作用能 $-\bm\mu\cdot\bm B$ 又带来一次负号。若静磁场沿 $z$，仅自旋项给出 $H=\omega_L S_z$，测得 $S_z$ 的概率不变。`,
        tex`\omega_L=\frac{g_s\mu_B B}{\hbar},\qquad \Delta E=\hbar\omega_L=hf_L`,
        tex`$g_s\simeq2$。电子约为 $28.0\,\mathrm{GHz/T}$，质子约为 $42.6\,\mathrm{MHz/T}$。共振驱动还需横向交变磁场，注意区分 $f$ 和 $\omega=2\pi f$。`],
      ["场沿 x，沿 z 能看到翻转吗？", "Zeitentwicklung im Magnetfeld",
        tex`设 $B$ 沿 $+x$，初态 $|z,+\rangle$。在 $z$ 基下 $H=(\hbar\omega_L/2)\sigma_x$。读出 $\dot\alpha=-i\omega_L\beta/2$ 与 $\dot\beta=-i\omega_L\alpha/2$，初值 $(1,0)^T$，再对第一式求导得简谐方程。`,
        tex`\chi(t)=\begin{pmatrix}\cos(\omega_Lt/2)\\-i\sin(\omega_Lt/2)\end{pmatrix},\quad p_{z-}=\sin^2\frac{\omega_Lt}{2}`,
        tex`$t_\pi=\pi/\omega_L$ 时首次全翻转。$\langle S_x\rangle$ 守恒，$\langle S_y\rangle=-\hbar\sin(\omega_Lt)/2$。虚数符号可用初始导数核对。`],
      ["如何从给定的 S、L、J 画分裂图？", "Zeeman-Effekt & Landé-Faktor",
        tex`在弱场且 $LS$ 耦合适用时，先由题给量子数算朗德因子，再列 $m_J=-J,\ldots,J$。每个子能级移动 $\Delta E=g_J\mu_B Bm_J$。求光谱线要算上下能级的移动量之差，并按选择定则筛选。`,
        tex`g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}`,
        tex`上式要求 $J\ne0$。$J=0$ 只有 $m_J=0$，无一阶塞曼分裂。电偶极跃迁须满足 $\Delta m_J=0,\pm1$ 等选择定则。`]
    ],
    example: ["已知旋量，反推场方向", "Serie 11 · 1 (iv–vii)",
      tex`若 $\alpha=\cos(\theta/2)e^{-i\omega_Lt/2}$，$\beta=\sin(\theta/2)e^{i\omega_Lt/2}$，逐项求导得到哈密顿量 $\hbar\omega_L\,\mathrm{diag}(1,-1)/2$。因此磁场沿 $+z$。`,
      tex`测 $z-$ 得 $|\beta|^2=\sin^2(\theta/2)$。测 $x-$ 则是 $|\alpha-\beta|^2/2=(1-\sin\theta\cos\omega_Lt)/2$。前者不随时间变，后者能读出相对相位。`,
      tex`令 $\theta=0$，初态与磁场平行。这时 $P(x-)=1/2$，不应出现任何振荡。`]
  },
  {
    id: 8, title: "多电子体系", de: "Mehrelektronensysteme", range: [77, 86],
    pages: [40, 42], training: 11, sheets: [12], lab: "exchange",
    intro: "两个电子交换标签后，实验结果不能改变。费米子总波函数的反对称性，把空间分布、自旋和能量联系在了一起。",
    sections: [
      ["为什么氦原子不能照搬氢原子？", "Elektron-Elektron-Wechselwirkung",
        tex`电子之间的排斥同时依赖两个位置，阻止了两个独立单电子方程的精确分离。中心场近似（Zentralfeldnäherung）用其他电子造成的平均场来处理一部分排斥。不同轨道进入内层区域的程度不同，感受到的屏蔽（Abschirmung）也不同。`,
        tex`V_{12}=\frac{e^2}{4\pi\varepsilon_0|\bm r_1-\bm r_2|}`,
        tex`一般多电子原子中，同一 $n$ 的不同 $l$ 可能具有不同能量。填入电子的顺序和已占据轨道的能量排序要分别判断。`],
      ["泡利原理怎样从交换得出？", "Pauli-Prinzip & Slater-Determinante",
        tex`令 $1,2$ 各包含位置和自旋。电子是费米子，交换两个标签使总波函数变号。从正交归一的单电子自旋轨道 $a,b$ 构造两电子态，必须将交换前后的两个乘积相减。`,
        tex`\Psi(1,2)=\frac{a(1)b(2)-a(2)b(1)}{\sqrt2}`,
        tex`若 $a=b$，行列式为零。两个电子可以占据同一空间轨道，但此时自旋部分必须反对称。`],
      ["哈密顿量没有自旋项，为何能量仍不同？", "Singulett, Triplett & Austausch",
        tex`单重态的自旋部分反对称，空间部分对称。三重态的自旋部分对称，空间部分反对称，因此在两个位置重合处空间振幅为零。不同的空间关联使库仑排斥的平均值不同，产生交换能差。`,
        tex`\chi_{0,0}=\frac{|\uparrow\downarrow\rangle-|\downarrow\uparrow\rangle}{\sqrt2},\quad \chi_{1,0}=\frac{|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle}{\sqrt2}`,
        tex`三重态还包括 $|\uparrow\uparrow\rangle$ 和 $|\downarrow\downarrow\rangle$。自旋投影之和为零时，仍需看相对符号才能区分两种总自旋。`],
      ["从芯能级看成键环境", "Chemische Verschiebung",
        tex`邻近原子吸走部分价电子电荷，内层电子感受到的核吸引增强，结合能可能增大。X 射线光电子能谱（Röntgenphotoelektronenspektroskopie）正是通过比较这些能量差异识别化学环境。`,
        tex`E_\mathrm B=hf-E_\mathrm{kin}-\Phi_\mathrm{Analysator}`,
        tex`以费米能级为参照并校准分析器。固定光子能量时，结合能升高对应测得的动能降低。`]
    ],
    example: ["铁离子为什么先失去 4s 电子？", "Fragenkatalog · 81、84、85",
      tex`中性铁的组态为 $[\mathrm{Ar}]\,4s^2\,3d^6$。在本题讨论的占据状态下，$4s$ 比 $3d$ 能量高，电离优先从 $4s$ 移走电子。`,
      tex`去掉两个电子得到 $\mathrm{Fe}^{2+}$ 的 $[\mathrm{Ar}]\,3d^6$。继续移走一个得到 $\mathrm{Fe}^{3+}$ 的 $[\mathrm{Ar}]\,3d^5$。`,
      tex`用总能量讨论逐个填入时会涉及电子间排斥。不能把中性原子构建时的顺序直接倒过来当成电离顺序。`]
  }
];

const QUESTION_NOTES = {
  3: "按单光子模型，假定频率超过阈值，发射效率不变，光电流未饱和。",
  33: "比较同一能量、实的一维静态势中的弹性散射，透射率按概率流之比定义。",
  39: "假设该算符不显含时间，两次测量之间没有其他干预。",
  40: "区分一组完备的共同本征基和个别共同本征态。",
  45: tex`第 44 题的条件为 $|\psi\rangle=0.6|a_1\rangle+0.8|a_2\rangle$，两个本征值依次为 $2,7$。`,
  48: tex`这里讨论非零轨道角动量。$l=0$ 时是平凡的例外。`,
  63: "按无外场、忽略自旋及相对论修正的氢原子模型讨论。",
  72: tex`按课程近似取电子自旋的 $g_s=2$。`
};
const PART_B = [
  ["时间演化", "Zeitentwicklung", "从初态写出含时方程，在能量基中演化，再投影到仪器方向。检查归一化、初值和守恒量。", [[8, 1, "iii"], [11]], 12],
  ["简单势中的粒子", "Einfache Potentiale", "画出分区、写出各区试探解与衔接条件。能算阱内区间概率、衰减常数及宽势垒透射率。", [[3], [4, 1, "i", "iv"], [5, 1, "i"]], 4],
  ["态与测量", "Zustände und Messungen", "归一化后列出可能读数、概率和测后态。连续测量要从上一步保留下来的状态开始。", [[6, 1], [6, 2], [9]], 6],
  ["角动量", "Drehimpuls", "把圆环、转子与陀螺的哈密顿量写成可共同对角化的算符。画能级，数简并度，求投影概率。", [[7]], 8],
  ["氢原子", "Wasserstoffatom", "按测量量把相同本征值的概率合并。测后态要保留简并子空间中原有各项的相位。", [[8, 1]], 9],
  ["磁场中的原子", "Atome im Magnetfeld", "给定 S、L、J 后求朗德因子，画出塞曼分裂，并比较电子和质子的共振频率。", [[10]], 10]
];
