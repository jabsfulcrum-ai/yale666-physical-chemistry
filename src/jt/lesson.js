(()=>{'use strict';
const DATA={"gases":{"T1_K":273.15,"p1_kPa":100,"p2_kPa_default":90,"mu_K_per_MPa":{"He":-0.62,"Ar":4.31,"N2":2.67,"CO":2.95,"CO2":12.9,"air":2.75}},"air":{"p_bar":[0,25,50,75,100,125,150,175,200,225,250,275,300,325,350,375,400,425,432],"T_lower_K":[112,114,117,120,124,128,132,137,143,149,156,164,173,184,197,212,230,265,300],"T_upper_K":[653,641,629,617,606,594,582,568,555,541,526,509,491,470,445,417,386,345,300]},"edition":"public"};
const ASSETS={"base":"assets/base.49a92331dff8a8a6.png","left":"assets/left.6c82d719998d6e13.png","right":"assets/right.d88abb21fd5240f0.png","front":"assets/front.cf4898a1c5b85fe6.png","cover":"assets/cover.0f5cc2fe50371ee9.png","macro":"assets/macro.81030223a60804d9.png","inspect":"assets/inspect.2e5a5764de3147a0.png","scan1":"assets/figure-1.f8d6a70b2fbdf30c.svg","scan2":"assets/figure-2.20f71d742cafcc58.svg","scan3":"assets/figure-3.a3226bc264b74660.svg","scan4":"assets/figure-4.d60589fd1dabf1c8.svg"};
const TEXT=[null,["先观察筒壁、活塞和固定的多孔塞。","筒壁做过绝热处理，左右各有一只活塞，中间隔着多孔塞。先别翻公式，只凭这个构造判断一下，气体经过中间降压 10 kPa 后，另一侧会出现什么变化？"],["三种气体都从 0 °C、100 kPa 节流到 90 kPa。压力均为绝压，先猜各自的温变方向和变化幅度。","现在依次装入 N₂、He 和 CO₂，都在 0 °C 进气，绝对压力都降低 10 kPa。先别急着看答案，在心里记下判断，哪些会变冷，有没有反而变热的，谁的变化幅度最大？"],["气体与环境之间还有能量交换吗？","我们盯住这一小份固定质量的气体，看它在两侧恒压条件下慢慢挤过多孔塞。筒壁虽然隔绝了传热，但你仔细想想，热量进不来出不去，气体和外界之间就彻底没有能量来往了吗？"],["拖动活塞或时间尺。多孔塞固定不动，看左右两腔的气体加起来有多少。","动手拖一拖传递比例，看清中间多孔塞不动，左右活塞同步右移。左边气体不断挤过去，右边腾出新空间，你数一数两边合在一起的气体总量变了没有。"],["分别点击两只活塞，比较外界对气体的力与活塞位移的方向。","先点左活塞再点右活塞，对照外界施力和活塞位移的方向。入口处两者同向，外界对系统做正功。出口处外界施力向左，活塞却向右移，外界对系统做负功。"],["按空格逐步展开第一定律，把两端的功分别归到对应的状态。","沿途没有热量穿过筒壁，能量仍能通过两只活塞传递。忽略整体动能和势能变化，把两端体积功移到等号两侧。现在，两边各是哪一个状态的焓？"],["对比绝热自由膨胀与节流，先选出两种过程各自保持不变的量。","这两种膨胀都在绝热条件下进行，看起来挺接近，其实外界做功的情况大不一样。你先别急着核对答案，分别回想一下两端有没有体积功，再把各自保持不变的量填进格子里。"],["同样从高压移向低压，三条线的末端会落在哪里？","很多同学一听前后焓相等，下意识就觉得温度也不会变。现在把图上三条切线都沿降压方向走一遍，盯着纵轴上的温度读数，看看降压之后它会往哪边偏。"],["把出口游标往左拖。温差窗暂时遮住，先看斜率，判断温度升降。","慢慢把出口游标往左拉。先读出入口斜率的正负，再估一估温度会升还是降。等焓线连接可比较的平衡态，孔道里各处的温度分布要另作研究。"],["把焦耳–汤姆孙系数拖过零点，留意温差的竖向投影如何改变方向。","拖着系数跨过零点，先看清正负号。压差规定出口减入口，降压时为负，因此温度变化方向和系数正负正好相反。还要留心，系数为零只说明局部一阶斜率为零。"],["先锁定氮气，再切换到氦气和二氧化碳。滚动数字窗改变出口压力，比较温差。","把入口定在 0 °C、100 kPa，先锁住氮气，再换氦气和二氧化碳来比。读数从 K 换成 mK，小数点移动了几位？这里用的是入口系数，算出的是小压降下的近似温差。"],["取 1 mol 固定组成的气体。按住偏导数，看看哪个量保持不变。","组成固定时，把摩尔焓全微分拆成温度和压力两项。你按住偏导看清谁保持不变，再令摩尔焓的微分为零，整理出斜率。注意看等号右边那一项偏导，它是在温度固定时求出来的。"],["把理想气体的两个关系式代入焓的定义，再切换到氦气作对照。","套进理想气体模型，焓只跟温度有关，定温下对压力求导正好为零，焦耳–汤姆孙系数也就归零。现在你切到氦气看看，哪怕它很稀薄、接近理想，此时氦气的系数依然不等于零。"],["逐步缩短压降，看两点间的割线怎样靠近入口切线。","把压降一点点缩窄，盯着进出口两点连成的割线，看它怎样慢慢贴近入口切线。压降很小时可以用入口斜率估算。压降增大后，系数可能沿途改变，需要沿等焓线积分。"],["换掉入口温度，不换气体，也不换节流装置。","我们不换气体也不改装置，还是同一种空气做节流，只把入口温度调高或者调低。你先停下来猜一猜，同一种气体降压时，会不会只因为进气温度不同，降温就变成升温？"],["压力降低时，焓的两项贡献需要怎样配合？点“动手调平”试一次。","回到上一章的等焓条件。先假想温度固定，只算降压的影响。例子中，两个斜率是 −60 和 +30，合起来是 −30。乘上压差 −0.010 MPa，压力项就是正的 0.30 J/mol。总焓要保持不变，温度项只能是负的 0.30。除以定压摩尔热容 30，就得到 −0.010 K，也就是降温 10 mK。公式前的负号就来自这两项相互抵消。"],["沿 0 °C 等温线移动切点。到甲烷曲线最低处时，能确定哪一项为零？","先看纵轴。我们画的是压力乘摩尔体积，所以这条等温线只能告诉我们 B。到最低点，B 等于零。回想刚才的算例，如果 A 仍然是负的 60，A 加 B 也还是负的 60。要找转换条件，必须看两项之和。"],["拖动空气的入口状态点，锁定一处作比较，再揭晓微小降压时的温变方向。","先锁定 10 MPa、550 K。再把圆点向上拖到 650 K，揭晓后比较两次的结果。现在的纵轴是温度。橙线量的是入口距转换上支有多远。这个差值和节流后的温差是两个不同的量。"],["固定入口压力，依次选择三个温度。每个入口状态各做一次微小降压。","固定入口压力为 10 MPa。依次选择 550、606 和 650 K。大图上的竖直移动只表示换一次入口。看右边小图，同样向左降压，等焓线切线分别指向下方、水平方向和上方。606 K 是手册插值得到的近似分界，表示一阶温变约为零。"],["先逐条判断，再回到前面的实验里找证据。返回时保留你的选择。","先按自己的理解判断这三句话，再去前面的实验里找依据。最后核对清楚，绝热照样可能改变内能，正系数降压对应局部降温，而转换条件只管起点，并不保证全程等温。"],["核对开场的预测。先看升降，再比较温差的绝对值和出口温度。","拿出开场预测来对答案。按入口系数估算，氮气约 −26.7 mK，氦气是 +6.2 mK，二氧化碳为 −129 mK。因此氦气出口温度最高，变化幅度最大的是二氧化碳。"]];
const webEdition=DATA.edition==='public'
const titles=['','节流膨胀','同样的压降，温度如何变化？','隔热筒里的气体','跟随同一份气体','谁在对谁做功？','从热力学第一定律到等焓条件','绝热、等内能和等焓','等焓就会等温吗？','沿等焓线向左走','为什么正系数对应降温？','把温度计放大一千倍','从焓的全微分求 μJT','理想气体的温度窗为什么不动？','系数能直接乘任意压降吗？','同一种气体会改变方向吗？','等焓时，温度为什么会变？','等温线最低点就是转换点吗？','空气的转换曲线','只升高入口温度','判断三句话','揭开三支温度计']
const notes=[null,
[30,'让听众看两端的压力，先问温度会怎么变。点击或按空格进入实验。等筒壁升起，沿推杆指向中央多孔塞。','此时不公布温变方向。','先把三份气体的入口和出口压力调成相同。'],
[60,'各选一次升降，再选绝对温变最大的样品。','比较温差大小时要取绝对值。','先看绝热筒里的能量怎样进出。'],
[35,'让学生指出系统的边界，再指一指活塞。','两侧各自恒压，两侧压力并不相等。','我们用一把时间尺跟住这份气体。'],
[75,'按三次空格停在始态、中途和末态，再慢慢拖回。','拖回只为回看，不能据此说过程可逆。忽略塞内滞留与死体积。','活塞同向移动，它们受到的外力也同向吗？'],
[80,'依次点击左右活塞，看实线力与虚线位移，再打开观察窗。','功的正负按外界对气体做功约定。图中没有给出焦耳数。','把两项带着符号放进第一定律。'],
[85,'停在第三步，请同学先说哪一项移到哪一侧。','能量式比较两端平衡态，孔内没有假定准静态。','还记得另一种常见的绝热膨胀吗？'],
[65,'选出两个不变量，展开稳流阀小图，再记录第一章。','控制体里的焓已含流动功，不应再加一次。','焓守住了，温度呢？请下一位接着看斜率。'],
[30,'手指从右端出发，依次沿三条切线向左。','三条线代表三种可能的局部斜率。','把出口压力交给大家调。'],
[70,'选正斜率，把游标拉到 90 kPa，再选负斜率。','不同线条是示例参数，不能当作三种气体的实测曲线。','把斜率和负的压差写在同一行。'],
[55,'依次显示符号和方向，把系数从正值拖到负值。','在入口处斜率为零，有限压降仍可能产生温差。','真正的温差有多大？来看表里的数。'],
[80,'锁定 N₂，比较 He 和 CO₂，最后把出口压力调回 100 kPa。','K 和 mK 都是温差单位，绝对温度需要加入口温度。','现在把表中这个系数写成可求的偏导。'],
[100,'在第二步按住两个偏导，最后一步再按住左边的偏导。','等焓约束只加在总变化上，不能令两个偏导各自为零。','哪个模型能让右边的压力偏导消失？'],
[50,'向左拖低压力，交换理想气体和 He 的读数。','理想气体焓只依赖温度，讨论范围内定压热容为正。','如果开始的斜率很小，降压很远又会怎样？'],
[65,'把压降调小再放大，展开积分式并记录第二章。','由高压积到低压，积分上下限不能颠倒。','下面换一个入口状态，请下一位看看系数会不会变号。'],
[30,'先比较两点的横坐标，再猜降压时各自的温变方向。','竖直换点只是在选取入口状态。','先回到焓的定义找变号条件。'],
[65,'点“动手调平”。选 B = +30，降压 10 kPa，再让学生调温使合计为零。换 B = +60，最后试 B = 0。','A、B 是定温偏导。分项是计算方法，节流时总焓不变。算例系数用来练习，不对应某种气体。','图上能直接读到其中哪一项？'],
[65,'找到甲烷极小点，暂停，再切换到 H₂。','H₂ 是氢气，He 是氦气。此页没有氦气数据。','把真正满足转换条件的点连起来。'],
[85,'锁定 10 MPa、550 K，再把入口点拖过上支并揭晓。',webEdition?'总图和交互图都采用 MPa。下支涉及相态，数值操作限在下支以上。':'原图横轴和手册压力量级不同。下支涉及相态，数值操作限在下支以上。','留下同一台装置，只调入口温度。'],
[65,'在 10 MPa 下依次点三个温度，再换到 20 和 40 MPa。','手册给的是近似转换条件，无法据此给出温差大小。','有了这三次判断，再检查三个常见说法。'],
[60,'先判断，再点回看实验。返回本题，记录第三章结论。','要指出每句话缺少什么条件。','回到开场，先看你当时选了什么。'],
[50,'分三步显示方向、数值和排序，必要时重做预测。','氦气出口最高，二氧化碳温变绝对值最大，两个排序不同。','留给大家一个问题。若要算更大压降，还应补充哪些物性数据？']]
const questions=[
['边界功',3,'绝热筒里，气体还有能量交换吗？','绝热排除了热交换。两端活塞仍可通过力和位移传递能量。'],
['边界功',4,'为什么两只活塞都向右走？','入口腔缩小，出口腔扩大。塞面固定，这两种体积变化恰好都要求活塞向右。'],
['边界功',4,'两只活塞为什么走得不一样远？','同一物质的量在两端所占的体积通常不同。截面积相同，行程分别为 V₁/A 和 V₂/A。'],
['边界功',5,'出口的功为何有负号？','出口处外界给气体的力向左，右活塞向右移动，外界对系统做负功。'],
['边界功',5,'压强较高，正功就一定比较大吗？','还要比较两端体积。净功是 p₁V₁ − p₂V₂，仅凭压强大小不能断定符号。'],
['边界功',4,'倒拖活塞表示真实气体自动回流吗？','拖回是回放机制。有限压差驱动的节流是不可逆过程。'],
['焓',6,'为什么把 pV 和 U 放在一起？','移项后每一端都出现 U + pV。这个状态函数定义为焓。'],
['焓',7,'节流与真空自由膨胀一定不同温吗？','仅凭 ΔH = 0 与 ΔU = 0 不能比较温度。对理想气体，两种情形都可以等温。'],
['焓',7,'等焓为什么不等熵？','有限压差下的绝热节流有熵产生。对固定组成简单可压缩物质，沿平衡态等焓线有 T dS = −V dp，降压时熵增加。'],
['焓',7,'为什么稳流方程不用再加两端的功？','流体进出控制体的流动功已计入比焓 h = u + pv。再加一次会重复。'],
['焓',6,'多孔塞里每一点的焓都相同吗？','推导约束的是两端平衡态。孔内可能有很大的速度和压力梯度，不能从端点关系推出局部状态。'],
['JT 系数',9,'横轴为什么要向左走？','压力沿横轴向右递增。出口压力较低，出口点应在入口左侧。'],
['JT 系数',10,'正系数为什么对应降温？','出口减入口的压差为负。小压降下温差约等于系数与压差的乘积。'],
['JT 系数',11,'表头 10⁻⁶ 怎样换成 K/MPa？','1 MPa = 10⁶ Pa，因此 10⁻⁶ K/Pa 恰等于 1 K/MPa，表内数字不变。'],
['JT 系数',11,'用 mK 显示，测量精度提高了吗？','单位换算只改变数字的写法。要测出毫开尔文级差异，还需要相应的分辨率、校准和隔热条件。'],
['JT 系数',13,'氦气很稀，为什么还会升温？','该状态下氦气的入口系数为负，负压差给出正温差。接近理想气体的状态方程，并不保证焓的压力导数为零。'],
['微分',12,'为什么可以写成温度和压力的函数？','固定组成、稳定单相的平衡态可用温度和压力两个独立变量描述。摩尔焓是状态函数。'],
['微分',12,'式子里的三个下标分别固定什么？','定压求摩尔焓对温度的导数得到定压摩尔热容。定温求焓的压力导数。等焓求温度的压力导数得到节流系数。'],
['微分',14,'为什么积分要沿等焓线？','从入口到出口的可比平衡态满足同一焓值。每个压力处须使用这条线上相应温度的系数。'],
['微分',16,'能用体膨胀系数判断方向吗？','对固定组成的简单可压缩物质，由热力学关系可得 μJT = Vₘ(Tα − 1)/Cₚ,ₘ。这里 α 是定压体膨胀系数，T 用 K。'],
['微分',17,'甲烷等温线极小点能说明什么？','只能说明 B 为零。转换还要求 A + B = 0，需另查内能的等温压力导数。'],
['转换曲线',18,'为什么空气会有两个分支？','固定某些压力时，转换条件有两个温度解。下支附近可能涉及相态，图中只保留其形状与手册值供参考。'],
['转换曲线',18,'0 bar 的 112 K 可以用来做实验吗？','手册将该点标为假想的低压极限，只用于封闭绘图边界。'],
['转换曲线',19,'为什么 606 K 不能给出温差大小？','这是约 10 MPa 时上支的入口温度，只定位局部系数变号的位置。还需沿等焓线的物性和实际压降。'],
['转换曲线',19,'竖向拖点时空气经历节流了吗？','竖向移动比较不同的入口温度。实际节流从选中的入口向更低的压力进行。'],
['转换曲线',20,'在转换线上能保持全程等温吗？','入口斜率为零只消掉局部一阶温变。降压后系数可能改变，不能推出全程等温。'],
['延伸应用',7,'节流阀和透平做功有什么区别？','节流阀通常无轴功。透平可以对外输出轴功，在绝热且动能、势能变化可忽略时，比焓相应降低。'],
['延伸应用',5,'气体速度变快是否就会降温？','局部喷流的加速会改变能量分配。要比较两端温度，须核对两端宏观动能和气体物性，不能直接用孔内速度判断。'],
['延伸应用',19,'氦气能否通过预冷改变节流方向？','可以。对合适的压力，预冷到氦气自身的正系数区后，再微小降压可以致冷。空气的转换曲线不能用于氦气。'],
['延伸应用',21,'为什么温差最大的不一定出口最热？','温差绝对值只说明变化幅度。入口温度相同时，出口高低取决于带正负号的温差。']]
const topics=['当前内容','全部',...new Set(questions.map(q=>q[0]))]
const sourceNotes=[null,'教材图 2.11.1，第 78 页。绝热刚性筒与固定多孔塞，内侧两活塞夹住同一份气体。','教材表 2.11.1，第 79 页。入口 0 °C，绝压 100 kPa。开场三种样品按题目顺序排列。','教材第 78 页。左右分别维持 p₁、p₂，且 p₁ > p₂。','图 2.11.1。s 是已通过塞体的物质的量占比，截面积 A 相同。塞宽 b，左内面为 −b/2 − (1−s)V₁/A，右内面为 b/2 + sV₂/A。','教材第 78 页。外界对系统的功取正。分区等压模型下累计功为 s p₁V₁ 和 −s p₂V₂。','教材第 78 页。U 表示热力学能，H 表示焓。只计两端边界功。','第 78 页定量气体模型。稳流阀为延伸说明，h 表示单位质量流体的焓。','第 78 页式 (2.11.1)。三条线给出可能的局部斜率，未指定具体物质。','第 78 页式 (2.11.1)。μJT 是等焓线的局部斜率。示范参数以 K/MPa 表示。','第 79 页。Δp = p₂ − p₁。压降大小 p₁ − p₂ 取正，二者要区分。','第 79 页表 2.11.1。1 K/MPa = 10⁻⁶ K/Pa。入口系数乘以带符号的压差给出局部一阶估算。','第 79 页全微分。m 为摩尔量下标，Cₚ,ₘ 是定压摩尔热容，d 表示全微分，∂ 表示偏导。','第 79 页。严格理想气体满足 pVₘ = RT，Uₘ 只依赖 T。氦气取表 2.11.1 同一状态。','式 (2.11.1) 沿给定焓的平衡态曲线积分。示意线没有物性标尺。','图 2.11.3 与工程手册表 2-152。两点是不同的空气入口状态。','第 79 页式 (2.11.2)。本幕 A、B 表示两个等温偏导，这里的 A 与第 4 幕的活塞截面积无关。“动手调平”采用自设斜率和热容，在入口做一阶近似。','第 80 页图 2.11.2。H₂ 为氢气，CH₄ 为甲烷。曲线定性重绘，切点位置不代表特定压力。','教材图 2.11.3 横轴原印 kPa。工程手册表 2-152 原单位为 bar，除以 10 后得 MPa。分支分别线性插值，止于 43.2 MPa、300 K。0 bar 的 112 K 是假想低压极限。','工程手册表 2-152。100、200、400 bar 分别为 10、20、40 MPa。上支近似温度为 606、555、386 K。','回看第 5、9、14 幕。注意绝热条件、压差符号和局部近似的范围。','第 79 页表 2.11.1。统一代入 Δp = −0.010 MPa。T₂ ≈ 273.15 K + ΔT，排序采用带符号的温差。']

const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)], page=$('#page'),stage=$('#stage'),layer=$('#layer'),hud=$('#hud'),foot=$('#foot')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),pad=n=>String(n).padStart(2,'0'),clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const signs=['升温','不变','降温'], names={He:'He',Ar:'Ar',N2:'N₂',CO:'CO',CO2:'CO₂',air:'空气'}, opening=['N2','He','CO2'], gas=DATA.gases.mu_K_per_MPa
const chapters=['两端的功','等焓线的斜率','升温与降温的分界'],ends=[7,14,20],starts=[3,8,15],chapter=p=>p<8?0:p<15?1:2
const results=['隔热排除了热交换，两端的功决定了等焓条件。','降压时温差的符号与局部系数相反，有限压降要沿等焓线累计。','同一种气体的节流方向随入口状态而变，转换线给出局部符号分界。']
const init=()=>({p:1,frozen:false,guess:{},most:'',done:[false,false,false],show:[false,false,false],step:{},s:.5,forces:0,entered4:false,check7:{},m9:3,p9:96,pick9:-1,m10:3,p10:90,g:'N2',lock:'',p11:90,unit:'mK',ideal:true,p13:90,span:75,sum:-1,x17:18,chem:'CH4',airP:10,airT:550,compare:null,book:false,air19:10,t19:550,quiz:{},revealed:{},back:0,vector:false})
let S=init(), scale=1, mobile=false, overlay='',filter='当前内容', timer=0,playing=false,raf=0, dragObj=null,edit='',lastP=0,airUndo=[]
const st=(p=S.p)=>S.step[p]||0,steps={5:2,6:5,7:2,9:1,10:2,12:4,13:2,14:1,16:2,17:2,18:1,19:1,20:3,21:3}
const dt=(k,p)=>gas[k]*(p-DATA.gases.p1_kPa),fmt=(x,d=1,plus=true)=>{let a=Number(Math.abs(x).toFixed(d));return a===0?'0':(x<0?'−':plus?'+':'')+a.toFixed(d)}
const btn=(label,a,on=false,c='',attr='')=>`<button type="button" data-a="${a}" class="${on?'sel ':''}${c}" ${attr}>${label}</button>`
const choice=(list,key,current)=>`<div class="group">${list.map(([v,l])=>btn(l,`set:${key}:${v}`,v===current)).join('')}</div>`
const slider=(key,min,max,step=1,label='')=>`<input type="range" aria-label="${label||key}" data-slider="${key}" min="${min}" max="${max}" step="${step}" value="${S[key]}">`
const hint=t=>`<div class="hint">${t}</div>`,math=t=>`<span class="math">${t}</span>`,mu='<i>μ</i><sub>JT</sub>',cp='<i>C</i><sub><i>p</i>,m</sub>',Hm='<i>H</i><sub>m</sub>',Vm='<i>V</i><sub>m</sub>',Um='<i>U</i><sub>m</sub>'
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`
const pd=(a,b,f,tip='')=>`<span class="partial" ${tip?'tabindex="0" data-tip="'+tip+'" title="'+tip+'"':''}><span>(</span>${frac('∂'+a,'∂<i>'+b+'</i>')}<span>)</span><sub>${f}</sub></span>`
const blank='<span class="obscure"> — — — </span>'
const frame=(p,body,lead=TEXT[p][0],corner='')=>headings(p,body,lead,corner)
const svg=(w,h,s,a='')=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" ${a}>${s}</svg>`
const line=(x,y,X,Y,w=1,d='',col='currentColor',attr='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${d||'none'}" ${attr}/>`
const arrow=(x,y,X,Y,w=2,d='')=>line(x,y,X,Y,w,d,'currentColor','marker-end="url(#end)"')
const txt=(x,y,t,c='',a='middle',other='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" ${other}>${t}</text>`
const dot=(x,y,r=6,fill='currentColor',w=1.8,d='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="currentColor" stroke-width="${w}" stroke-dasharray="${d||'none'}" fill="${fill}"/>`
const rect=(x,y,w,h,fill='none',l=1,c='currentColor')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${c}" stroke-width="${l}"/>`
const path=(d,w=2,c='currentColor',fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-dasharray="${dash||'none'}"/>`
const tag=(x,y,t,w=74)=>rect(x-w/2,y-16,w,26,'var(--ink)',0)+txt(x,y+2,t,'tag')
const target=(x,y)=>`<g style="color:var(--signal)">${dot(x,y,14,'none',1.8,'3 3')+dot(x,y,8,'var(--signal)')+dot(x,y,3,'var(--white)',0)}</g>`
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const plot=(s,cap='')=>`<figure class="panel plot">${s}${cap?'<figcaption>'+cap+'</figcaption>':''}</figure>`
const grid=(a,b)=>`<div class="two">${a}<section class="panel padded spread">${b}</section></div>`
const group=(lab,val)=>`<div class="between"><span class="label">${lab}</span>${val}</div>`
const limits={p11:[90,100,2,'kPa',3],airP:[.1,43.1,1,'MPa',2],airT:[250,750,0,'K',3],t19:[250,750,0,'K',3]}
function drum(k){
 let [lo,hi,d,u,width]=limits[k],s=S[k].toFixed(d).padStart(width+(d?1+d:0),'0')
 if(edit===k)return `<div class="drum"><input type="number" min="${lo}" max="${hi}" step="${10**(-d)}" aria-label="输入${u}" value="${S[k]}" id="num">${u}${btn('确定','commit',false,'edit')}</div>`
 return `<div class="drum">${[...s].map((v,i)=>v==='.'?'.':`<button class="digit" data-digit="${k}" data-inc="${10**(width-i-1+(i>width?1:0))}" aria-label="${u} 第${i+1}位" title="滚轮或上下拖动这一位，单击可输入">${v}</button>`).join('')}<small>${u}</small>${btn('输入','edit:'+k,false,'edit')}</div>`
}
function branch(p,upper=true){
 const {p_bar,T_upper_K,T_lower_K}=DATA.air,y=upper?T_upper_K:T_lower_K,x=p*10
 if(x<0||x>432)return NaN
 const i=Math.max(1,p_bar.findIndex(v=>v>=x))
 return y[i-1]+(x-p_bar[i-1])/(p_bar[i]-p_bar[i-1])*(y[i]-y[i-1])
}
function airDir(p,t){let b=branch(p);return Math.abs(t-b)<1e-7?0:t>b?1:-1}
function setVal(k,v,remember=false){
 if(limits[k]){
  if(!isFinite(v))return
  let [lo,hi,d]=limits[k];v=+clamp(v,lo,hi).toFixed(d)
 }
 if(remember&&['airP','airT'].includes(k))memAir()
 S[k]=v
 if(k==='airP'||k==='airT')S.airT=Math.max(S.airT,Math.floor(branch(S.airP,false))+1)
 if(k==='m9'){S.step[9]=0;S.pick9=-1}
 if(k==='x17'||k==='chem')S.step[17]=(S.x17===40&&S.chem==='CH4')?1:0
 if(k==='air19'){S.t19=({10:550,20:500,40:330})[v];S.step[19]=0}
}
function memAir(){airUndo.push([S.airP,S.airT,S.compare,st(18),S.book]);if(airUndo.length>60)airUndo.shift()}
function undoAir(){if(airUndo.length)[S.airP,S.airT,S.compare,S.step[18],S.book]=airUndo.pop()}
function answerBox(label,value,show,act='reveal'){
 return `<div class="window" data-double="${act}">${group(label,btn(show?'遮住':'揭晓',act,false,show?'':'major'))}<div class="readout">${show?value:blank}</div></div>`
}

// The two rigid bodies are registered to the plug's left and right faces.
let waitingForRig=false
/* NATIVE_FIGURES */
function section(s){
 let l=570-(1-s)*248,r=630+304*s
 return rect(199,110,802,252,'var(--white)',2.4)+[110,331].map(y=>rect(199,y,802,31,'url(#hatch)')).join('')+
 rect(570,141,60,190,'var(--fill)',2)+seq(11,i=>line(570,156+i*16,630,156+i*16,3))+
 rect(l-52,141,52,190,'var(--soft)')+rect(r,141,52,190,'var(--soft)')+rect(0,224,l-52,24,'var(--fill)')+rect(r+52,224,1200-r-52,24,'var(--fill)')+
 [445,755].map((x,i)=>line(x,98,x,110,6)+dot(x,57,41,'var(--white)',2)+seq(25,j=>{let a=(j-12)*Math.PI/16;return line(x+31*Math.sin(a),57-31*Math.cos(a),x+37*Math.sin(a),57-37*Math.cos(a),1.5)})+arrow(x,57,x+(i?-21:21),38,3)).join('')
}
function particles(s){
 return seq(19,i=>{
  let d=s-(i+.5)/19, x=d<-.013?570+248*(d+.013):d>.013?630+304*(d-.013):600+30*d/.013
  return `<circle cx="${x}" cy="${236-[2,-4,3,-1,1,4,-3,2,-2,0,3,-4,2,-1,4,-3,1,-2,3][i]*16}" r="2.9" fill="#141414" stroke="white" stroke-width="1"/>`
 })
}
function rig(s,mode='small',force=0){
 let l=570-248*(1-s),r=630+304*s,A=mode==='cover',big=mode==='lab',isLab=big||mode==='work'
 let symbol=S.vector?section(s):`<use href="#img-base"/><use href="#img-left" x="${l-570}"/><use href="#img-right" x="${r-630}"/><use href="#img-front"/>`
 // On an early skip keep a complete line drawing until the whole rig is decoded.
 if(waitingForRig&&!S.vector)symbol='<g class="draftRig">'+section(s)+'</g><g class="readyRig">'+symbol+'</g>'
 let scene=symbol+particles(s)
 if(A)scene+=`<g class="jacket">${S.vector?rect(200,126,800,220,'var(--dim)',2):'<use href="#img-cover"/>'}</g><g class="blueprint">${section(s)}</g>`
 if(isLab){
  scene+=txt(347,68,'p₁','var')+txt(850,68,'p₂','var')+txt(600,64,'p₁ > p₂','var')
  for(let [x,b,dir] of [[l-26,1,1],[r+26,2,-1]]){
   let hot=force&b,show=hot||big
   scene+=`<g data-drag="piston${b}" tabindex="0" role="button" aria-label="${b===1?'左':'右'}活塞" class="piston">${rect(x-35,139,70,194,'transparent',0)}${rect(x-28,141,56,190,'none',hot?3:0,'#101010')}</g>`
   if(show){
    let X=b===1?109:1091
    scene+=arrow(X-dir*59,161,X+dir*48,161,3)+txt(X,141,b===1?'外力 F₁':'外力 F₂','lab')+
     arrow(X-52,306,X+55,306,2.8,'8 5')+txt(X,337,'位移','lab')
   }
  }
 }
 return svg(1200,400,scene,`class="rig" style="overflow:hidden" aria-label="绝热筒轴向剖视，传递 ${Math.round(s*100)}%"`)
}
function plate(s,cover=false){
 const guides=`<g opacity=".54">${dot(600,432,350,'none',1.5,'11 8')}${dot(600,432,299,'none',1,'5 6')}${line(600,30,600,840,1.4,'18 6 3 6')}${line(0,432,1200,432,1.6,'18 6 3 6')}${[200,1000].map(x=>line(x,566,x,724,1.2)+line(x-21,703,x+21,703,1.5)+line(x,685,x,720,1.5)).join('')}${line(200,703,1000,703,1.2)}${[445,755].map(x=>dot(x,253,57,'none',1.4,'8 6')+line(x,167,x,323)+line(x-72,253,x+72,253)).join('')}</g>`
 let labels=path('M445 196V141H330 M755 196V141H870',2)+txt(304,151,'p₁','','middle','style="font:italic 42px var(--math)"')+txt(899,151,'p₂','','middle','style="font:italic 42px var(--math)"')+path('M600 517V642H703',2)+dot(600,517,4)+txt(724,653,'多孔塞','lab','start','style="font-size:30px"')+arrow(497,757,703,757,3.5)
 return svg(1200,868,guides+rig(s,cover?'cover':'small').replace('<svg ','<svg y="196" width="1200" height="400" ')+labels)
}
function miniState(v){
 const l=40-(1-v)*25,r=45+31*v
 return svg(87,32,rect(2,4,83,24,'var(--white)',1.5)+rect(l,5,r-l,22,'var(--fill)',0)+rect(40,4,5,24,'url(#hatch)')+rect(l-4,4,4,24,'currentColor')+rect(r,4,4,24,'currentColor')+line(0,16,l,16,2)+line(r,16,87,16,2))
}
function lab(p){
 const s=S.s,big=p===4,f=S.forces
 let top=`<div class="between labtop"><span class="label">图 2.11.1　/　轴向剖视　<span class="small">腔长示意</span></span><div class="group">${btn(S.vector?'三维剖面':'线图','vector')}${big?btn(webEdition?'装置三阶段':'教材原图','scan:1'):btn('观察多孔塞 ↗','macro',false,'major')}</div></div>`
 let info=big?`<div class="shares between"><div><small>上游　/　高压</small><div class="big math"><i>n</i>₁ / <i>n</i> = 1 − <i>s</i> = <b class="mono">${100-Math.round(s*100)}%</b></div></div><div style="text-align:center"><div class="math"><i>n</i>₁ + <i>n</i>₂ = <i>n</i></div><small>${s===0?'出口腔为空':s===1?'入口腔为空　·　出口温度待测':'出口温度待测'}</small></div><div style="text-align:right"><small>下游　/　低压</small><div class="big math"><i>n</i>₂ / <i>n</i> = <i>s</i> = <b class="mono">${Math.round(s*100)}%</b></div></div></div>`:workBar(f,s)
 return frame(p,`<section class="panel station">${top}${rig(s,big?'lab':'work',f)}<div class="timeline row">${btn(playing?'Ⅱ 暂停':s===1?'↻ 重播':'▷ 播放','play',false,'major')}${slider('s',0,1,.001,'传递比例')}<output>${Math.round(100*s)}%</output>${[0,.5,1].map((v,i)=>btn(miniState(v)+['(a) 始态','(b) 传递中','(c) 末态'][i],'stop:'+v,s===v)).join('')}</div></section>${info}`)
}
function workBar(f,s){
 let eq=[`<i>W</i>₁ = −<i>p</i>₁(0 − <i>V</i>₁) = +<i>p</i>₁<i>V</i>₁`,`<i>W</i>₂ = −<i>p</i>₂(<i>V</i>₂ − 0) = −<i>p</i>₂<i>V</i>₂`]
 return `<div class="panel works"><div class="between">${[1,2].map((b,i)=>`<div class="row">${btn(i?'右活塞':'左活塞','force:'+b,!!(b&f))}<span class="math">${f&b?eq[i]:' ?'}</span></div>`).join('')}</div><div class="between bars"><span>${f&2?math('−<i>s p</i>₂<i>V</i>₂'):'负功'}</span><div class="baraxis"><b style="right:50%;width:${f&2?s*48:0}%"></b><b style="left:50%;width:${f&1?s*48:0}%"></b></div><span>${f&1?math('+<i>s p</i>₁<i>V</i>₁'):'正功'}</span></div><div class="between small"><span>外界对气体做功为正　·　上式为全程功</span><span>0</span><span>条长表示各自完成比例，不比较大小</span></div></div>`
}
function playTo(to=1){
 stopPlay();if(S.s===1&&to===1)S.s=0
 const start=S.s,t0=performance.now(),duration=(reduce.matches?1:7000)*Math.abs(to-start)
 playing=true;draw()
 function tick(t){
  const k=duration?clamp((t-t0)/duration,0,1):1
  S.s=k===1?to:start+(to-start)*k
  if(k===1)playing=false
  if(playing){
   const live=$('.station>.rig',page)
   live.outerHTML=rig(S.s,S.p===4?'lab':'work',S.forces)
   const percent=Math.round(S.s*100)
   $('.timeline output',page).textContent=percent+'%'
   $('.timeline input',page).value=S.s
   $$('.timeline button.sel',page).forEach(b=>b.classList.remove('sel'))
   if(S.p===4){
    let bs=$$('.shares b',page);bs[0].textContent=(100-percent)+'%';bs[1].textContent=percent+'%'
    $('.shares>div:nth-child(2) small',page).textContent='出口温度待测'
   }else{
    $$('.baraxis b',page).forEach((b,i)=>b.style.width=((S.forces&(2-i))?S.s*48:0)+'%')
   }
   raf=requestAnimationFrame(tick)
  }else draw()
 }
 raf=requestAnimationFrame(tick)
}
function stopPlay(){cancelAnimationFrame(raf);playing=false}
function macro(){
 return `<div class="macro panel"><div class="between"><h2>多孔塞的连通孔喉</h2>${btn('返回装置　Esc','close')}</div><div class="microbody"><div class="origin">${rig(S.s)}${svg(550,210,dot(275,121,32,'none',2)+path('M296 97L398 16H550',1.3),'class="callout"')}<p>传递比例　<span class="mono">${Math.round(S.s*100)}%</span></p></div><div class="lens">${svg(600,600,`<g class="zoom"><use href="#img-macro"/>${seq(5,i=>`<circle class="tracer" cy="${140+i*80}" r="8" fill="#101010" stroke="white" stroke-width="2" style="animation-delay:-${[2.8,.5,1.7,3.3,1.1][i]}s" cx="0"/>`)}</g>`)}</div></div><div class="between"><span>孔道与示踪轨迹为结构示意</span><span class="small">上游　⟶　下游　　独立观察，筒内进度暂停</span></div></div>`
}

// Stable term names let the same DOM nodes travel between lines, including a fraction.
function term(key,html,hot=false){return `<span data-id="${key}" class="${hot?'hot':''}">${html}</span>`}
const dHT=pd(Hm,'T','<i>p</i>','压力不变，改变温度，读摩尔焓随温度的变化率。')
const dHp=pd(Hm,'p','<i>T</i>','温度不变，改变压力，读摩尔焓随压力的变化率。')
const dTp=pd('<i>T</i>','p',Hm,'摩尔焓不变，改变压力，读温度随压力的变化率。')
const neg='−', eq=term('eq','='), plus=term('plus','+'), jt=term('jt',mu)
const defA=pd(Um,'p','<i>T</i>','温度不变，观察摩尔内能随压力的变化。'),defB=pd('(<i>p</i>'+Vm+')','p','<i>T</i>','温度不变，观察压力与摩尔体积的乘积随压力的变化。')
const hints={
 6:['先选定系统。两只活塞之间，始终跟随同一份气体。','筒壁绝热，去掉热项。把两端的功分开写。','代入两笔功，按末态减始态展开内能变化。','把同一端的量移到一起。留意移项时的符号。','用焓的定义收起两组能量项。','交换等式左右两边，得到等焓条件。'],
 12:['组成固定，以温度和压力为两个独立变量。','分别改变温度和压力，把两项贡献相加。','等焓线上全微分为零。第一项的系数就是定压摩尔热容。','将压力项移到等号右侧，保留负号。','两边同除以定压摩尔热容和压力微分，读出等焓线斜率。'],
 13:['同时写出焓的定义、理想气体的内能和状态方程。','把两项代入。右边只剩温度这一个变量。','温度固定时，改变压力不会改变理想气体的摩尔焓。'],
 16:['把焓拆成两项。在同一温度下，分别读它们随压力变化的斜率。','把第 12 幕的压力偏导展开，再用总焓不变解释负号。','改变 A + B 的符号，看看压力项和温度项如何抵消。']
}
let intermediate=false,settle=0
function formulaPage(p){
 const k=st(p),t=term
 let expr='',lower='',tail='',size=46
 if(p===6){
  const a=t('a','<i>U</i>₂'),b=t('b','<i>U</i>₁'),q=t('q','<i>Q</i>'),w=t('w','<i>W</i>'),du=t('du','Δ<i>U</i>')
  const v=t('v','<i>p</i>₁<i>V</i>₁',k===3),z=t('z','<i>p</i>₂<i>V</i>₂',k===3),sa=t(k===2?'sa':'sv',k===2?'−':'+'),sz=t('sz',k===2?'−':'+')
  expr=[du+eq+q+plus+w,q+t('zero','= 0')+t('gap','　')+w+eq+t('w1','<i>W</i>₁')+plus+t('w2','<i>W</i>₂'),a+sa+b+eq+v+sz+z,a+sz+z+eq+b+sa+v,
    t('left','(')+a+sz+z+t('leftEnd',')')+eq+t('right','(')+b+sa+v+t('rightEnd',')'),t('h1','<i>H</i>₁',true)+eq+t('h2','<i>H</i>₂',true)][k]
  if(intermediate){
   expr=a+t('sa','−')+b+t('sv','−')+v+t('sz','+')+z+eq+t('zero','0')
  }
  lower=`<div class="proof">${k===4?math('<i>H</i> ≡ <i>U</i> + <i>pV</i>'):math('<i>W</i>₁ = +<i>p</i>₁<i>V</i>₁')}${rig(.5)}${k===4?'左右两组分别是末态焓和始态焓。':math('<i>W</i>₂ = −<i>p</i>₂<i>V</i>₂')}</div>`
  tail='讨论固定量气体的两端平衡态，忽略整体动能与势能变化，无其他功。'
 }else if(p===12){
  const diff=t('dh','d'+Hm),T=t('dT','d<i>T</i>'),P=t('dp','d<i>p</i>'),Cp=t('cp',cp,k===2),hp=t('hp',dHp),minus=t('minus','−')
  expr=[t('dh',Hm)+eq+t('fun',Hm+'(<i>T</i>, <i>p</i>)'),diff+eq+t('ht',dHT)+T+plus+hp+P,t('zero','0')+eq+Cp+T+plus+hp+P,Cp+T+eq+minus+hp+P,jt+t('def','=')+t('slope',dTp)+eq+minus+frac(hp,Cp)][k]
  lower=`<div class="proof">${['取 1 mol 气体，以下统一使用摩尔量。','下标标出求偏导时保持不变的量。',math('d'+Hm+' = 0　　'+cp+' = '+dHT),'沿等焓线比较相邻平衡态。','左边保持摩尔焓不变，右边的压力偏导保持温度不变。'][k]}</div>`
  tail='按住偏导数查看含义。注意分母中的定压摩尔热容和偏导右下角的定值下标。'
 }else if(p===13){
  const u=t('u',Um),pv=t('pv','<i>p</i>'+Vm),h=t('h',Hm),ut=t('ut',Um+'(<i>T</i>)'),rt=t('rt','<i>RT</i>')
  size=k===0?34:41
  expr=[h+eq+u+plus+pv+t('q1','　　'+Um+' =')+ut+t('q2','　　<i>p</i>'+Vm+' =')+rt,
    h+eq+ut+plus+rt+t('only',' = '+Hm+'(<i>T</i>)',true),t('hp',dHp)+eq+t('zero','0')+t('imply','　⇒　')+jt+t('ideal','= 0',true)][k]
  let val=S.ideal?0:dt('He',S.p13)
  lower=`<div class="auxbox"><div class="vbox"><span class="label">入口　273.15 K，100 kPa</span>${choice([[true,'理想气体'],[false,'He']], 'ideal',S.ideal)}</div><div style="flex:1">${group('出口压力',`<output>${S.p13.toFixed(1)} kPa</output>`)}${slider('p13',90,100,.1,'出口压力')}</div><div><div class="small" style="text-align:right">${S.ideal?'理想气体':'He · 局部估算'}　ΔT</div><div class="readout">${fmt(val,2)} mK</div></div></div>`
  tail='气体很稀薄，就能把它的节流系数看作零吗？切换到氦气检验。'
 }else{
  size=39
  const sum=t('A','<i>A</i>',k===1)+plus+t('B','<i>B</i>',k===1),minus=t('minus','−',k===2)
  expr=k===0?t('h',Hm)+eq+t('u',Um)+plus+t('pv','<i>p</i>'+Vm):jt+eq+minus+frac(k===1?t('AA',defA,true)+plus+t('BB',defB,true):sum,t('cp',cp))
  if(k===1)expr=expr.replace('data-id="AA"','data-id="A"').replace('data-id="BB"','data-id="B"')
  lower=shortLab(k)
  tail='稳定单相中定压热容为正。若不确定负号从哪来，点“动手调平”，亲手把总焓变化调回零。'

 }
 let top=`<div class="boardhead between"><div class="segments group">${seq(steps[p]+1,i=>btn('','step:'+i,k===i,k>i?'past':'',`aria-label="第 ${i+1} 步" title="${hints[p][i]}"`))}</div><div class="group">${p===16||p===12?btn('动手调平 ↗','coach',false,'coach-invite'):''}${btn('← 上一步','minus',false,'',k?'':'disabled')}${btn(k===steps[p]?'下一幕 →':'推导 →','plus',false,'major')}</div></div>`
 return frame(p,`<section class="panel board">${top}<div class="row"><span class="chip">STEP ${k+1} / ${steps[p]+1}</span><span class="exprnote">${intermediate?'先将两笔功移到左边，再按末态和始态分组。':hints[p][k]}</span></div><div class="expression" style="font-size:${size}px">${expr}</div>${lower}<div id="tip" hidden></div></section>${hint(tail)}`)
}
function capture(){
 const nodes=$$('[data-id]',page)
 const last=Object.fromEntries(nodes.map(el=>[el.dataset.id,{el,r:el.getBoundingClientRect()}]))
 // A quick reversal starts at the visible position. Discard any temporary sign
 // and previous transform before measuring each term's new resting position.
 for(const el of nodes){
  for(const anim of el.getAnimations())anim.cancel()
  for(const ghost of $$('[data-ghost]',el))ghost.remove()
 }
 return last
}
function morph(old){
 if(!old||reduce.matches)return
 const items=$$('[data-id]',page),passing=S.p===6&&(intermediate||!!(old.zero&&old.v))
 for(let el of items){
  let k=el.dataset.id,src=old[k]
  if(!src)continue
  if(el.innerHTML===src.el.innerHTML){src.el.className=el.className;el.replaceWith(src.el)}
 }
 for(let el of $$('[data-id]',page)){
  let k=el.dataset.id,src=old[k],r=el.getBoundingClientRect(),change=src&&src.el!==el
  if(!src&&k==='h1')src=old.b
  if(!src&&k==='h2')src=old.a
  if(!src&&k==='cp')src=old.ht
  if(!src){el.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{delay:145,duration:395,fill:'backwards'});continue}
  if(S.p===6&&st()===5&&old.left&&['h1','h2'].includes(k)){
   const ids=k==='h1'?['right','b','sv','v','rightEnd']:['left','a','sz','z','leftEnd']
   const base=page.getBoundingClientRect(), start=old[ids[0]].r,end=old[ids[4]].r
   const cx=(start.x+end.right)/2
   for(let id of ids){
    const item=old[id],g=item.el.cloneNode(true)
    g.removeAttribute('data-id')
    g.style.cssText='position:absolute;font:46px/1.36 var(--math);pointer-events:none;left:'+((item.r.x-base.x)/scale)+'px;top:'+((item.r.y-base.y)/scale)+'px'
    page.append(g)
    g.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+((cx-item.r.x-item.r.width/2)/scale)+'px) scale(.35)'}],{duration:260,fill:'forwards'}).onfinish=()=>g.remove()
   }
   const offset=(cx-r.x-r.width/2)/scale
   el.animate([{opacity:0,transform:'translateX('+offset+'px) scale(.5)'},{opacity:1,transform:'translateX('+offset+'px)',offset:.31},{opacity:1,transform:'translate('+(offset/2)+'px,'+(k==='h1'?56:-56)+'px)',offset:.65},{opacity:1,transform:'none'}],{duration:640,easing:'ease-in-out'})
   continue
  }
  let dx=(src.r.x+src.r.width/2-r.x-r.width/2)/scale,dy=(src.r.y+src.r.height/2-r.y-r.height/2)/scale
  let arc=Math.abs(dx)>115?(['sa','b','h1','v','sv'].includes(k)?66:-66):0
  if(passing){
   // Move p1V1 first to the left with a minus, then to the right with U1.
   const regroup=intermediate?!old.sa:st()===3
   if(k==='z'||k==='sz')arc=-64
   if(k==='v'||k==='sv')arc=64
   if(k==='b'||k==='sa')arc=regroup?64:0
   if(k==='eq')arc=0
  }
  if(change&&['sa','sz','sv'].includes(k)){
   let sign=src.el.cloneNode(true);sign.removeAttribute('data-id');sign.dataset.ghost='';sign.setAttribute('aria-hidden','true');sign.style.cssText='position:absolute;inset:0;background:var(--white)';el.append(sign);sign.animate([{opacity:1,offset:0},{opacity:1,offset:.4},{opacity:0,offset:.65},{opacity:0}],550).onfinish=()=>sign.remove()
  }
  el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx/2}px,${dy/2+arc}px)`},{transform:'none'}],{duration:passing?500:560,easing:'cubic-bezier(.35,.04,.24,1)'})
 }
}

// All plot geometry uses the same 680 by 450 coordinate system as pointer input.
const graph=(inside,drag='',extra='')=>svg(680,450,inside,`${drag?'data-drag="'+drag+'"':''} ${extra}`)
const gx=p=>72+548*(p-90)/10,gy=t=>215-t*3.4,ax=p=>65+p*12.35,ay=t=>393-.445*t
function axes(xs,ys,X,Y,xTitle,yTitle,L=72,R=620,T=37,B=393){
 let v=rect(L,T,R-L,B-T,'none',1,'var(--line)')
 for(let x of xs)v+=line(X(x),T,X(x),B,1,'','var(--fill)')+line(X(x),B,X(x),B+6)+txt(X(x),B+24,x,'tick')
 for(let y of ys)v+=line(L,Y(y),R,Y(y),1,'','var(--line)')+line(L-5,Y(y),L,Y(y))+txt(L-12,Y(y)+5,y,'tick','end')
 return v+line(L,T,L,B,1.6)+line(L,B,R,B,1.6)+txt(L,T-13,yTitle,'lab','start')+txt((R+L)/2,443,xTitle,'lab')
}
function slopeGraph(p,m){
 let x=gx(p),v=(p-100)*m,y=gy(v),z=gy(0)
 let s=axes([90,92,94,96,98,100],[-50,-25,0,25,50],gx,gy,'压力 p / kPa','温差 ΔT / mK')
 s+=line(72,z,620,z,1.6,'6 5')+line(72,gy(-10*m),620,z,3.2,'','var(--signal)')+line(x,y,x,393,1.2,'5 4')+dot(620,z,7,'var(--white)',2.3)+txt(620,z-22,'入口','lab outline')
 if(p<99.75)s+=arrow(620,63,x,63,1.8)+txt(Math.min((x+620)/2,548),53,'Δp','lab outline')
 if(Math.abs(v)>3)s+=arrow(x,z,x,y,2.5)+txt(x+(x>480?-28:28),(z+y)/2+6,'ΔT','lab outline')
 s+=target(x,y)+tag(x,411,p.toFixed(1),65)
 return graph(s,'p')
}
function anglePage(p){
 const m=S['m'+p],pv=S['p'+p],k=st(p),d=m*(pv-100),ans=pv===100?'无压差':m===0?'一阶温变为零':d>0?'升温':'降温'
 let sign=n=>n>0?'+':n<0?'−':'0'
 let common=`<div>${group('出口压力',`<output>${pv.toFixed(1)} kPa</output>`)}${slider('p'+p,90,100,.1,'出口压力')}</div>`
 let controls=p===9?`<div class="row angleIntro"><div class="miniFlow">${rig(.5)}<div class="between mono small"><span>100</span><span>kPa</span><span>${pv.toFixed(1)}</span></div></div><div class="formula">${math(mu)} = ${pd('<i>T</i>','p','<i>H</i>','保持这份气体的焓不变，读温度随压力的变化率。')}</div></div><div class="vbox">${group('入口切线的斜率',`<output>${fmt(m,0)} K/MPa</output>`)}${choice([[3,'正斜率'],[0,'零斜率'],[-3,'负斜率']],'m9',m)}</div>${common}<div class="rule"></div>${group('预测方向',choice(signs.map((n,i)=>[i,n]),'pick9',S.pick9))}${answerBox('局部温差　ΔT',`${fmt(d)} mK　<span class="label">${ans}</span>`,k)}<small>${k&&S.pick9>=0?(S.pick9===(d>0?0:d<0?2:1)?'与预测相符。':'再看一次横轴上的负压差。'):'先选方向，再揭晓。也可双击温差窗。'}</small>`:
 `<div class="formula"><span>Δ<i>p</i> = <i>p</i>₂ − <i>p</i>₁</span> ${pv===100?'=':'<'} 0</div><div class="tri">${[[mu,'K/MPa',m],['Δ<i>p</i>','kPa',pv-100],['Δ<i>T</i>','mK',d]].map(([l,u,v],i)=>`<div><div class="math">${l}</div><output>${i===2&&!k?'?':i===2&&k===1?sign(v):fmt(v,i===2&&Math.abs(v*10-Math.round(v*10))>1e-6?2:1)}</output><small>${u}</small></div>`).join('')}</div><div>${group('连续改变系数',`<output>${fmt(m,1)} K/MPa</output>`)}${slider('m10',-5,5,.1,'焦耳–汤姆孙系数')}${choice([[-3,'负'],[0,'过零点'],[3,'正']],'m10',m)}</div>${common}${group(k===2?`<strong>${ans}</strong>`:k?'看乘积的符号':'出口压力不高于入口',btn(['显示符号','显示方向','重新判断'][k],k===2?'step:0':'plus',false,'major'))}`
 return frame(p,grid(plot(slopeGraph(pv,m),p===9?'局部切线示意。等焓线连接平衡态，横轴表示压力，不能当作孔内的位置。':'ΔT ≈ μ<sub>JT</sub> Δp　·　温差轴已放大。系数为零时，只能判断一阶项消失。'),controls)+'<div id="tip" hidden></div>')
}
function thermoPage(){
 const p=S.p11,unit=S.unit,mk=unit==='mK',digits=p%1===0?1:Math.abs(p*10-Math.round(p*10))<1e-6?3:4, value=k=>fmt(dt(k,p)/(mk?1:1000),digits+(mk?0:3))
 let rows=Object.keys(gas).map(k=>{
  let n=dt(k,p),sel=k===S.g
  return `<button data-a="set:g:${k}" class="gasrow ${sel?'chosen':''} ${S.lock===k?'locked':''}"><b>${names[k]}</b><span class="mono">${fmt(gas[k],2)}</span><span class="signed"><b style="${n<0?'right':'left'}:50%;width:${Math.abs(n)/2.7}%"></b></span><output>${value(k)}</output></button>`
 }).join('')
 let bars=`<div class="panel padded spread barsbox"><div class="between"><b>表 2.11.1　/　六种气体</b><small>入口　273.15 K，100 kPa</small></div><div><div class="gasrow headrow"><span>气体</span><span>${mu} / (K/MPa)</span><span class="between"><span>−</span>0<span>+</span></span><span>ΔT / ${unit}</span></div>${rows}</div><small>用入口处系数估算小压降下的温差。斜线标出锁定行，橙色竖线标出当前行。</small></div>`
 let side=`<div class="vbox">${group('出口压力　/　90–100 kPa',btn(webEdition?'入口系数表':'教材原表','scan:2'))}${drum('p11')}${slider('p11',90,100,.01,'出口压力')}</div><div class="rule"></div>${group(names[S.g]+'　温差',choice([['K','K'],['mK','mK']],'unit',unit))}<div class="thermo inverse"><div class="readout">${value(S.g)} <small>${unit}</small></div><div>出口温度约为　<span class="mono">${(273.15+dt(S.g,p)/1000).toFixed(5)} K</span></div></div>${group('比较样品',btn(S.lock?'解除锁定':'锁定 '+names[S.g],'lock'))}<div class="hint">${S.lock?`${names[S.lock]}　<output>${value(S.lock)} ${unit}</output>　${S.lock===S.g?'再选一行':'已锁定'}`:'选中一行锁定，再点击其他气体。'}</div>`
 return frame(11,grid(bars,side))
}
function finite(){
 const k=st(14),x=615-5.15*S.span,y=t=>136+.48*(615-t)+.00081*(615-t)**2-.00000255*(615-t)**3
 const curve=`M${seq(101,i=>`${100+i*5.15},${y(100+i*5.15)} `)}`
 let a=arrow(67,386,642,386)+arrow(67,386,67,33)+txt(649,411,'p','var')+txt(47,46,'T','var')+path(curve,3.3,'var(--signal)')+line(100,136+515*.48,615,136,2,'9 6')+line(x,y(x),615,136,1.8,'3 4')+dot(615,136)+target(x,y(x))+line(x,y(x),x,386,1,'5 5')+arrow(615,365,x,365,1.5)+txt(615,409,'p₁','var')+txt(x,409,'p₂','var')+txt(578,104,'入口','lab')+txt(155,211,'等焓线','lab')+txt(135,64,'定性示意','tick')
 let b=`<div class="between"><b>割线与入口切线</b><small>示意图</small></div>${svg(350,47,line(3,23,65,23,2,'9 6')+txt(78,29,'入口切线','','start')+line(195,23,250,23,2,'3 4')+txt(269,29,'割线','','start'))}<div>${group('压降范围','小　⟷　大')}${slider('span',5,100,1,'示意压降')}</div><div class="rule"></div><div class="formula" style="font-size:27px"><span>${k?`Δ<i>T</i> = <span class="integral">∫<span><i>p</i>₂</span><span><i>p</i>₁</span></span>${mu}(<i>T</i>(<i>p</i>), <i>p</i>) d<i>p</i>`:`Δ<i>T</i> ≈ <i>μ</i><sub>JT,1</sub> Δ<i>p</i>`}</span></div>${btn(k?'回到入口近似':'沿等焓线累计 →','reveal',false,'major')}${hint(k?'沿线的系数可能改变，只有入口值还不够。':'缩短压降，观察割线如何靠近入口切线。')}`
 return frame(14,grid(plot(graph(a,'span'),'两点间画割线。图中没有指定真实气体或物性方程，不给积分数值。'),b))
}
// The orange needle follows the selected state. Hollow markers are references.
// P17 is pVm versus p at fixed T. P18/19 are T versus p, with a separate
// local, fixed-H tangent in P19. Do not infer the tangent of H from P17.
const c3mark=(x,y)=>`<g class="c3-cursor">${dot(x,y,13,'none',1.8,'3 3')}${dot(x,y,7,'var(--signal)',2)}${dot(x,y,2.4,'var(--white)',0)}</g>`
function isotherms(){
 const k=st(17),m=S.chem==='CH4',v=S.x17,x=i=>75+5.4*i,y=i=>m?312-.0675*(i-40)**2:204-i*1.56,dy=(m?-.135*(v-40):-1.56)/5.4
 const X=x(v),Y=y(v),l=Math.max(75,X-93),r=Math.min(615,X+93),yl=Y+dy*(l-X),yr=Y+dy*(r-X)
 // Screen y grows downward. Reverse its sign to read the physical slope.
 const sign=dy===0?0:dy>0?-1:1,relation=['<','=', '>'][sign+1],meaning=['向下','水平','向上'][sign+1]
 let a=seq(5,i=>line(75+108*i,44,75+108*i,372,1,'3 7','var(--line)'))+
  arrow(75,372,650,372)+arrow(75,372,75,29)+txt(652,399,'p','var')+txt(43,42,'pVₘ','var')+
  line(75,204,628,204,1.5,'7 5','var(--soft)')+txt(358,194,'低压极限 RT','outline')+
  txt(96,36,'0 °C   /   温度固定','lab','start')+txt(308,360,'向右读，压力增大 →','lab outline')+
  path('M75 204 L615 48',m?1.9:3.5,m?'var(--soft)':'var(--ink)','none',m?'7 4':'')+
  path('M75 204 Q345 474 615 69',m?3.5:1.9,m?'var(--ink)':'var(--soft)','none',m?'':'7 4')+
  txt(628,41,'H₂','lab outline','start')+txt(628,86,'CH₄','lab outline','start')
 a+=line(X,Y,X,371,1.4,'4 4','var(--signal)')
 if(sign){
  a+=`<g opacity=".12">${path(`M${l} ${yl}H${r}V${yr}Z`,0,'none','var(--signal)')}</g>`+
   line(l,yl,r,yl,1.8,'5 4','var(--signal)')+line(r,yl,r,yr,1.8,'5 4','var(--signal)')
 }
 a+=line(l,yl,r,yr,5,'','var(--signal)')+c3mark(X,Y)
 // Always show all three possible inclinations. Only the selected one is lit.
 a+=seq(3,j=>{
  const active=sign===j-1,x0=74+j*185,dy0=(1-j)*11,col=active?'var(--signal)':'var(--soft)'
  return line(x0,398,x0+170,398,active?3:1,'',active?col:'var(--line)')+line(x0+9,424-dy0,x0+47,424+dy0,3,'',col)+
    txt(x0+61,430,['下降  B < 0','水平  B = 0','上升  B > 0'][j],'lab','start',`style="fill:${col}"`)
 })
 const row=`<div class="c3-sum"><div><small>内能项 A</small><b>未知</b></div><i>+</i><div><small>图中斜率 B</small><b>${['负','零','正'][sign+1]}</b></div><i>=</i><div><small>焓的斜率 A + B</small><b>${sign?'待定':'只剩 A'}</b></div></div>`
 const explanation=k?'B = 0 时，内能项 A 也为零吗？':m?'移动切点，找出切线变平的位置。':'氢气的切线在图示范围内始终向上。'
 const side=`${group('定温曲线　/　0 °C',btn(webEdition?'定温图解':'教材原图','scan:4'))}${choice([['CH4','CH₄　甲烷'],['H2','H₂　氢气']],'chem',S.chem)}
 <div>${group('移动切点',btn('定位甲烷极小点','min17'))}${slider('x17',2,96,1,'切点位置')}</div>
 <div class="formula c3-b"><i>B</i> = ${defB}<b>${relation} 0</b></div>${row}
 <strong>${k===2?'转换要求 A + B = 0。':explanation}</strong>${k===2?hint('最低点只给出 B = 0。还要知道 A = 0，才能判定这里是转换点。'):btn(k?'揭晓转换条件':'观察极小点 →','plus',false,'major')}`
 return frame(17,grid(plot(graph(a,'x17',`aria-label="等温图，${m?'甲烷':'氢气'}的切线${meaning}"`),'定温看 pVₘ，读 B。等焓看 T，读 μ<sub>JT</sub>。图 2.11.2 定性重绘。'),side)+'<div id="tip" hidden></div>')
}
function airGraph(p,t,show,mode=18){
 const small=mode===15,teaching=mode===19,{p_bar,T_upper_K:u,T_lower_K:l}=DATA.air
 const pts=arr=>arr.map((v,i)=>[ax(p_bar[i]/10),ay(v)].join(','))
 const upper='M'+pts(u).join(' L'),lower='M'+pts(l).join(' L'),outline=upper+' L'+pts(l).reverse().join(' L')+' Z'
 let a=axes([0,10,20,30,40],[0,100,200,300,400,500,600,700,800],ax,ay,'压力 p / MPa','温度 T / K',65,633,37,393)
 if(small)return graph(a+path(upper,3.8,'var(--signal)')+path(lower,2,'var(--soft)','none','7 4')+
  line(ax(10),ay(550),ax(10),ay(650),2,'5 5')+dot(ax(10),ay(550),8,'var(--signal)')+dot(ax(10),ay(650),8,'var(--white)'))
 const x=ax(p),y=ay(t),b=branch(p),bound=ay(b),col='var(--signal)'
 const compare=mode===18?S.compare:null
 const objects=[[x,y],[x,bound],...(compare?[[ax(compare[0]),ay(compare[1])]]:[])]
 const label=(cx,cy,w,name)=>{
  const obscured=objects.some(([a,b])=>Math.abs(cx-a)<w/2+18&&Math.abs(cy-b)<25)
  if(!obscured)a+=txt(cx,cy,name,'lab outline')
 }
 if(show)a+=`<g opacity=".11">${path(outline,0,'none',col)}</g>`
 a+=path(upper,3.2,'var(--ink)')+path(lower,2,'var(--soft)','none','7 5')
 a+=line(x,37,x,393,1.5,'5 5','var(--soft)')+line(65,y,x,y,1.4,'5 4','var(--soft)')
 if(teaching){
  // Vertical input rail only. The actual leftward pressure change is drawn
  // in the small tangent inset, so this marker never looks like a process.
  const preset=({10:[550,606,650],20:[500,555,600],40:[330,386,430]})[p]
  a+=line(x,ay(750),x,ay(250),2,'','var(--soft)')
  for(let n of preset)a+=dot(x,ay(n),5,'var(--white)',2)
 }
 if(show){
  const muLabel='μ<tspan baseline-shift="sub" font-size="12">JT</tspan>'
  label(392,77,164,muLabel+' &lt; 0　升温')
  label(324,239,164,muLabel+' &gt; 0　降温')
  label(355,364,144,'下支仅作参考')
  const anchor=x>ax(26)?ax(13):ax(31),yy=ay(branch(x>ax(26)?13:31))
  if(!objects.some(([ox,oy])=>Math.abs(ox-anchor-56)<85&&Math.abs(oy-yy+23)<42)){
   a+=path(`M${anchor} ${yy}l23 -29h14`,1.5)+txt(anchor+40,yy-24,muLabel+' = 0','lab outline','start')
  }
 }else{
  label(355,364,144,'下支仅作参考')
 }
 // The highlighted interval compares two possible inlet temperatures at
 // the same pressure. Its length is never used as a throttling temperature.
 if(show||teaching){
  a+=line(x,bound,x,y,3,'',col)
  a+=rect(x-5.5,bound-5.5,11,11,'var(--white)',2.3,col)
  const left=x>470
  const tx=x+(left?-20:20)
  a+=txt(tx,bound+5,fmt(b,c3Precision(b,t),false)+' K','lab outline',left?'end':'start',`style="fill:${col}"`)
 }
 if(compare){
  const [P,T]=compare
  a+=rect(ax(P)-10,ay(T)-10,20,20,'none',2,'var(--ink)')
 }
 a+=tag(clamp(x,87,591),411,p.toFixed(1),60)+tag(40,y+3,t,48)
 a+=`<g class="${teaching?'tempMark':'c3-live'}">${c3mark(x,y)}</g>`
 return graph(a,teaching?'temp':'air',teaching?'aria-label="竖向拖动改变入口温度"':'data-double="compare" aria-label="拖动空气入口，双击锁定比较点"')
}
function direction(p,t){
 return ['局部降温','近似转换条件','局部升温'][airDir(p,t)+1]
}
function c3Answer(p,t,k,label){
 const n=airDir(p,t),i=n+1
 const chain=`<span>A + B ${['&lt; 0','≈ 0','&gt; 0'][i]}</span><span>→</span><span>${mu} ${['&gt; 0','≈ 0','&lt; 0'][i]}</span>`
 return `<div class="window c3-result" data-double="reveal">${group(label,btn(k?'遮住':'揭晓','reveal',false,k?'':'major'))}<div class="readout">${k?`<div>${chain}</div><b>${direction(p,t)}${[' ↓','',' ↑'][i]}</b>`:blank}</div></div>`
}
function c3Precision(b,t){
 // A non-zero difference smaller than the default display increment still
 // needs the correct sign. The interpolated boundary is approximate.
 const distance=Math.abs(b-t)
 return distance>1e-7&&distance<.1?2:Number.isInteger(b)?0:1
}
function c3Gap(p,t){
 const b=branch(p),d=t-b,digits=c3Precision(b,t)
 return `上支约 ${fmt(b,digits,false)} K　·　${airDir(p,t)?'入口'+(d<0?'低':'高')+'约 '+fmt(Math.abs(d),digits,false)+' K':'入口恰在分界上'}`
}
function inversion(){
 const p=S.airP,t=S.airT,k=st(18)
 if(S.book&&webEdition)return frame(18,grid(plot(`<img class="original enlargeable" src="${ASSETS.scan3}" alt="空气转换线上支和下支" data-a="scan:3">`,'空气转换线　·　按工程手册表 2-152 近似值重绘。'),`<div class="between"><h3>先固定入口压力</h3>${btn('放大图解','scan:3')}</div><p>在 10 MPa 下，比较 550 K 和 650 K 两个入口。它们在上支的哪一侧？微小降压后，各自会升温还是降温？</p>${hint('横轴是绝对压力，单位为 MPa。图上的分界表示一阶温变约为零。')}${btn('返回手册定量图','book',false,'major')}`),'比较曲线两侧的入口状态。返回后保留刚才的读数。')
 if(S.book)return frame(18,grid(plot(`<img class="original" src="${ASSETS.scan3}" alt="教材图 2.11.3 空气的转换曲线">`,'教材第 80 页原图　·　横轴原印 p / kPa，仅作形状对照。'),`<h3>教材示意图</h3><p>虚线将两种局部温变方向分开。看图时先固定压力，再比较上下两个入口温度。</p>${hint('原图轴标与工程手册的压力量级不同。定量判断请回到手册图，按 bar 换算为 MPa。')}${btn('返回手册定量图','book',false,'major')}`),'对照虚线的形状与分区，保留手册图中的当前点。')
 const cap=k?'橙线比较入口与上支的温度。表 2-152 分段线性插值，0 bar 仅作边界。':'空气转换曲线近似值，工程手册表 2-152。实线为上支，0 bar 仅作边界。'
 return frame(18,grid(plot(airGraph(p,t,k),cap),`${group('空气　/　入口状态',btn(webEdition?'转换线总图':'教材示意图','book'))}<div class="rule"></div>
 <div><div class="small">绝对压力　0.1–43.1 MPa</div>${drum('airP')}</div>
 <div><div class="small">入口温度　250–750 K，限下支以上</div>${drum('airT')}</div>
 <div class="group">${btn(S.compare?'释放比较点':'锁定比较点','compare')}${btn('↶ 撤销','undoAir',false,'',airUndo.length?'':'disabled')}</div>
 <div class="small">${S.compare?`□　${S.compare[0].toFixed(1)} MPa，${S.compare[1]} K　${k?direction(...S.compare):''}`:'双击图面也可以锁定当前点。'}</div>
 ${c3Answer(p,t,k,'微小降压')}<small>${k?c3Gap(p,t):'拖动入口点，比较它在曲线的哪一侧。'}</small>`))
}
function c3Tangent(p,t,k){
 // Slope and length are intentionally qualitative, unrelated to chart scales.
 const n=airDir(p,t),y=47-29*n
 let a=line(15,47,151,47,1.2,'4 4','var(--soft)')+line(142,8,142,86,1.2,'4 4','var(--soft)')
 if(k){
  a+=line(142,47,27,y,3.4,'','var(--signal)')+
   path(`M39 ${y-6+n*3}L27 ${y}L39 ${y+6+n*3}`,3.4,'var(--signal)')+
   txt(82,n>0?76:25,n?`ΔT ${n>0?'&gt;':'&lt;'} 0`:'一阶温变为零','lab')
 }else{
  a+=txt(66,53,'ΔT = ?','lab outline')+path('M142 47L27 76M142 47L27 18',1.6,'var(--soft)','none','5 5')
 }
 a+=dot(142,47,4.5)
 return svg(164,112,a+txt(81,104,'← 降压','lab'),'aria-label="等焓线局部方向示意"')
}
function heat(){
 const p=S.air19,t=S.t19,k=st(19),preset=({10:[550,606,650],20:[500,555,600],40:[330,386,430]})[p]
 const inset=`<div class="c3-pair"><div><small>同一装置</small><div class="tinyRig">${rig(.5)}</div></div><div><small>等焓线局部示意</small>${c3Tangent(p,t,k)}</div></div>`
 return frame(19,grid(plot(airGraph(p,t,k,19),'竖向移动只换入口。等焓线小图从右向左读，箭头只示方向。'),`<div class="between"><strong>空气入口</strong>${choice([10,20,40].map(n=>[n,n+' MPa']),'air19',p)}</div>${inset}
 <div>${group('只改入口温度',`<output class="big">${t} K</output>`)}${slider('t19',250,750,1,'空气入口温度')}</div>
 <div class="between preset">${preset.map((n,i)=>btn(n+' K'+(k?`<small>${['降温','近似转换','升温'][i]}</small>`:''),'set:t19:'+n,n===t)).join('')}</div>
 ${c3Answer(p,t,k,'局部节流方向')}<small>${k?c3Gap(p,t):'先选入口温度，再揭开读数窗。'}</small>`))
}

function cover(p){return poster(p)}
function fans(){
 let a=dot(325,265,214,'none',1,'8 6')+line(45,265,604,265,1,'15 6 3 6')+line(325,20,325,510,1,'15 6 3 6')+arrow(94,480,594,480)+arrow(94,480,94,48)+txt(606,490,'p','var')+txt(73,51,'T','var')+line(507,108,507,480,1,'5 6')
 for(let j of [-1,0,1])a+=line(547,265-18*j,147,265+162*j,3,j===0?'8 4':'',j===1?'var(--signal)':'currentColor')+dot(147,265+162*j,8,'var(--white)')
 return svg(640,536,a+dot(507,265,9)+txt(537,235,'入口','lab')+arrow(507,435,223,435,2)+txt(359,422,'降压'))
}
function overview(p){
 let end=p===21,k=st(21),ready=S.done.every(Boolean)
 const col=`<colgroup>${[13,16,31,16,24].map(w=>`<col style="width:${w}%">`).join('')}</colgroup>`
 let rows=opening.map((g,i)=>{
  let n=dt(g,90),prediction=S.guess[g]
  let mark=`<span class="sample">${'甲乙丙'[i]}　<b>${names[g]}</b></span>`
  let pick=signs.map((label,j)=>btn(label,'guess:'+g+':'+j,prediction===j,'',(end||S.frozen)?'disabled':'')).join('')
  return `<tr><td>${mark}</td>${i?'':`<td rowspan="3"><div class="conditions"><b>0 °C</b>${gauges()}<span>kPa</span></div></td>`}<td><div class="group center">${pick}${end&&k&&prediction!=null?(prediction===(n>0?0:2)?' ✓':' ×'):''}</div></td><td>${end?(S.most===g?'● 预测':'—')+(k===3&&S.most===g?(g==='CO2'?' ✓':' ×'):''):btn(S.most===g?'● 最大':'○ 选它','most:'+g,S.most===g,'',S.frozen?'disabled':'')}</td><td class="delta" data-double="plus">${end&&k?`<b>${n>0?'升温':'降温'}</b>　${k>=2?`<output>${fmt(n)} mK</output>`:blank}`:blank}</td></tr>`
 }).join('')
 const cards=chapters.map((name,i)=>`<section class="panel chapter ${S.done[i]?'done':''}" data-a="go:${starts[i]}" tabindex="0" role="link"><div class="between"><small class="mono">${pad(i+1)}　/　${S.done[i]?'已记录':'第'+'一二三'[i]+'章'}</small>${btn(S.show[i]?'●':'○','toggle:'+i,false,'circle',`aria-label="显示或隐藏第 ${i+1} 章结论" ${S.done[i]?'':'disabled'}`)}</div><h3>${name}</h3><p>${S.show[i]?results[i]:''}</p><div class="between"><span>${S.done[i]?'回看实验':'进入本章'}</span><span class="mono">P${pad(starts[i])}–${[7,14,21][i]} →</span></div></section>`).join('')
 let endrow=`<div class="between endrow"><span>${k===3?`出口温度　<b>He ＞ N₂ ＞ CO₂</b>　　|　　绝对温变最大　<b>CO₂</b>`:'预测变化最大　'+(names[S.most]||'未选')}</span><div class="group">${btn('重做预测','redo')}${btn('引用出处','r')}${k<3?btn(['揭示方向','填入估算值','比较出口温度'][k]+' →','plus',false,'major'):''}</div></div><div class="cards final">${['第一定律给出等焓条件。','等焓线斜率决定局部温变。','转换曲线标出符号改变的边界。'].map((x,i)=>`<section class="panel"><small>0${i+1}　/　${chapters[i]}</small><h3>${k===3?x:'—'}</h3></section>`).join('')}</div>`
 return frame(p,`<div class="overview"><table class="samples">${col}<thead><tr><th>样品</th><th>共同条件</th><th>最初判断</th><th>|ΔT| 最大</th><th class="delta">${end?'局部估算　ΔT':'温差　ΔT'}</th></tr></thead><tbody>${rows}</tbody></table>${end?endrow:`<div class="between overviewline"><span class="small">${ready?'三章结论已记录，回到最初的预测。':S.frozen?'已保留开场判断。'+btn('重做预测','redo'):'可跳过预测，直接进入任一章。'}</span>${btn(ready?'核对最初的判断 →':'进入第'+'一二三'[S.done.indexOf(false)]+'章 →','route',false,ready?'major':'')}</div><div class="cards">${cards}</div>`}</div>`)
}
function free(){
 return svg(420,94,rect(47,11,326,72,'none',3)+line(210,6,210,88,1.5,'5 5')+seq(18,i=>dot(60+(i*41)%130,18+(i*29)%56,2.7))+arrow(164,47,255,47,2)+txt(313,53,'真空','lab'))
}
function valve(){
 return svg(166,72,rect(20,5,126,62,'none',0)+path('M8 36H60M106 36H158 M60 19L106 53V19L60 53Z M83 36V8M70 8H96',2)+path('M33 3H133V67H33Z',1,'currentColor','none','5 4')+arrow(4,36,25,36)+arrow(138,36,164,36),'style="width:166px;flex-shrink:0"')
}
function comparePage(){
 let k=st(7)
 return frame(7,`<div class="compare7">${[0,1].map(i=>`<div class="panel padded spread"><div class="between"><b>${i?'双活塞节流':'绝热自由膨胀'}</b><small>${i?'两端各自恒压':'刚性容器，移去隔板'}</small></div><div class="miniExp">${i?rig(.5):free()}</div><div class="formula"><span><i>Q</i> = 0　 <i>W</i> = ${i?'<i>p</i>₁<i>V</i>₁ − <i>p</i>₂<i>V</i>₂':'0'}</span></div><div class="rule"></div><div class="between">${choice7(i)}<strong>${k?`${S.check7[i]==null?'':S.check7[i]==i?'✓ ':'× '}Δ${i?'H':'U'} = 0`:'待核对'}</strong></div></div>`).join('')}</div><div class="panel below7 row">${k===2?valve()+`<div><b>稳流阀　/　固定控制体</b><p>绝热、无轴功，忽略进出口动能与位能变化时，<i>h</i>₁ = <i>h</i>₂。流动功已经包含在焓中。</p></div>`:`<span>${k?'两种装置的功不同。把视角换到工业节流阀。':'选出各自保持不变的量，再核对结果。'}</span>`}${btn(['核对判断','展开稳流视角','收起稳流视角'][k],k===2?'step:1':'plus',false,'major')}</div>`)
}
function choice7(i){return `<div class="group">${['内能 U','焓 H','温度 T'].map((l,j)=>btn(l,'check:'+i+':'+j,S.check7[i]===j)).join('')}</div>`}
const quizText=['筒壁绝热，所以气体的内能一定不变。',mu+' 是正数，节流后温度就升高。','入口恰好在转换曲线上，降到任意低压都等温。']
const evidence=['隔热只排除热交换，两端的边界功仍可能改变内能。','节流降压时 Δp < 0，局部正斜率对应降温。','入口的一阶斜率为零，整段等焓线仍可能弯曲。']
function quiz(){
 return frame(20,`<div class="exercises">${quizText.map((t,i)=>`<section class="panel exercise" data-double="quizreveal:${i}"><span class="qno">0${i+1}</span><div class="spread"><h3>${t}</h3><div class="explain">${S.revealed[i]?`<b>${S.quiz[i]===false?'✓ 判断正确':S.quiz[i]===true?'× 再想一想':'错误'}</b>　${evidence[i]}`:' '}</div></div><div class="spread"><div class="group">${[true,false].map(v=>btn(v?'对':'错','quiz:'+i+':'+v,S.quiz[i]===v)).join('')}${btn(S.revealed[i]?'遮住':'揭晓','quizreveal:'+i,false,'',S.quiz[i]==null?'disabled':'')}</div>${btn('回到 P'+pad([5,9,14][i])+' 检查 ↗','review:'+[5,9,14][i])}</div></section>`).join('')}</div>`)
}
function render(p){
 switch(p){
  case 1:case 3:case 8:case 15:return cover(p)
  case 2:case 21:return overview(p)
  case 4:case 5:return lab(p)
  case 6:case 12:case 13:case 16:return formulaPage(p)
  case 7:return comparePage()
  case 9:case 10:return anglePage(p)
  case 11:return thermoPage()
  case 14:return finite()
  case 17:return isotherms()
  case 18:return inversion()
  case 19:return heat()
  case 20:return quiz()
 }
}

// Shared absolute-pressure pair for the question and its closing comparison.
function gauges(){
 let v=''
 for(let i=0;i<2;i++){
  let x=41+86*i,y=42
  const pt=(n,r)=>[x+r*Math.sin((n-95)*Math.PI/22),y-r*Math.cos((n-95)*Math.PI/22)]
  v+=dot(x,y,35,'var(--white)',1.7)+dot(x,y,31,'none',.7)
  for(let n=80;n<=110;n++)v+=line(...pt(n,n%5===0?21:25),...pt(n,28),n%5===0?1.7:.8)
  v+=line(x,y,...pt(i?90:100,23),3,'','var(--signal)')+dot(x,y,3)+txt(x,y+20,i?'p₂':'p₁','var','middle','style="font-size:16px"')+txt(x,101,i?'90':'100','lab')
 }
 return svg(168,107,v+arrow(70,95,101,95,1.5),'aria-label="入口 100 kPa，出口 90 kPa"')
}

/* § 2.11 • Room edition. All dimensions below are CSS pixels.
   Start with a five-plane projection. At z = depth the back plane is 1:1.
   At that instant match the model and the headline to P01 in screen space. */
function projectionGap(){
 // In the embedded viewer the comment field floats over the bottom edge.
 if(window.self===window.top||document.fullscreenElement)return 0
 return Math.min(Math.round(innerHeight*.25),innerWidth<700?166:84)
}
function buildChamber(){
 const red='#ff4f1f', black='#0d0d0d', paper='#eeede8'
 // Each piece of display type is fitted within a trim box before projection.
 const board=(w,h,body)=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${body}</svg>`
 const word=(s,x,y,w,h,color,style='')=>`<text x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs" style="font:900 ${h}px var(--sans);fill:${color};${style}">${s}</text>`
 const micro=(s,x,y,w,c)=>word(s,x,y,w,23,c,'font-family:var(--mono);font-weight:700')
 const block=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const plus=(x,y,c)=>block(x-12,y-2,24,4,c)+block(x-2,y-12,4,24,c)
 const top=board(1600,900,
  block(0,0,1600,900,black)+micro('PHYSICAL CHEMISTRY',44,52,298,paper)+micro('THERMODYNAMICS',1314,52,242,paper)+
  plus(800,43,red)+word('JOULE–THOMSON',40,286,1520,268,paper)+
  block(0,319,1600,581,red)+micro('§ 2.11',44,390,116,black)+micro('EXPERIMENT  /  01',1270,390,288,black)+
  word('THROTTLING',48,614,1504,273,black)+word('EXPANSION',48,840,1504,273,black))
 const bottom=board(1600,900,
  block(0,0,1600,900,black)+block(0,0,1600,302,red)+
  word('N',90,244,210,254,black)+word('2',314,265,80,134,black)+
  word('He',623,244,310,254,black)+word('CO',1126,244,297,254,black)+word('2',1438,265,80,134,black)+
  [534,1054].map(x=>`<path fill="${black}" d="M${x} 70h22l-62 162h-22z"/>`).join('')+
  block(0,311,1600,260,paper)+word('T',345,517,178,211,black,'font-family:var(--math);font-style:italic')+
  word('2',522,540,67,106,black)+block(647,433,132,19,black)+
  word('T',813,517,178,211,black,'font-family:var(--math);font-style:italic')+word('1',990,540,66,106,black)+
  block(1114,401,109,17,black)+block(1114,453,109,17,black)+word('?',1288,523,111,218,black)+
  [100,1450].map(x=>repeat(5,i=>block(x+i*20,360,8,163,black))).join('')+
  word('降压一定会降温吗',116,827,1248,208,paper)+word('？',1378,830,181,213,red))
 function side(right){
  const bg=right?paper:black,ink=right?black:paper
  const num=String(right?DATA.gases.p2_kPa_default:DATA.gases.p1_kPa),cx=415,cy=408
  let scale=repeat(81,i=>{
   const angle=(i-40)*3.375, d=i%10===0?47:i%5===0?30:16
   return `<path transform="rotate(${angle} ${cx} ${cy})" stroke="${ink}" stroke-width="${i%10===0?8:3}" d="M${cx} 133v${d}"/>`
  })
  let needle=`<g transform="rotate(${right?-31:31} ${cx} ${cy})"><path fill="${red}" d="M394 197L415 112 436 197Z"/></g>`
  return board(830,900,block(0,0,830,900,bg)+
    micro(right?'(02)  OUTLET':'(01)  INLET',41,58,224,ink)+word(right?'低压端':'高压端',651,60,133,36,ink,'font-weight:700')+
    block(40,87,746,3,ink)+
    '<g class="jt-meter">'+scale+needle+`<circle cx="415" cy="408" r="292" stroke="${ink}" stroke-width="2" fill="none"/>`+
    word('p',293,463,188,393,ink,'font-family:var(--math);font-style:italic;font-weight:700')+
    word(right?'2':'1',484,524,86,148,ink)+
    block(56,643,718,223,bg)+'</g><g class="jt-h-value">'+word(num,66,830,right?398:457,214,ink)+word('kPa',right?487:550,830,right?269:203,119,ink,'font-weight:800')+
    '</g><g class="jt-v-value">'+word(num,97,702,624,126,ink)+word('kPa',159,823,512,107,ink,'font-weight:700')+'</g>'+
    block(44,863,742,4,ink)+[56,772].map(x=>plus(x,405,ink)).join(''))
 }
 const wheel=board(720,720,repeat(120,i=>`<path transform="rotate(${i*3} 360 360)" d="M360 18v${i%10===0?24:i%5===0?15:7}" stroke="${i%30===0?red:'#777774'}" stroke-width="${i%10?1.4:2.8}"/>`)+
  `<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>`)
 return `<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${top}</div><div class="jt-wall jt-bottom">${bottom}</div>
  <div class="jt-wall jt-l">${side(false)}</div><div class="jt-wall jt-r">${side(true)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${wheel}</div></div>
   <div class="jt-bar"><span><b></b> § 2.11</span><span>焦耳–汤姆孙实验</span></div>
   <div class="jt-headline">节流膨胀</div>
   <div class="jt-engine">${rig(.5,'small')}<i class="jt-flow"></i></div>
   <div class="jt-enter">进入实验 <span>→</span></div>
  </div>
 </div>
 <div class="jt-shutter" aria-hidden="true"><div class="jt-mark">${repeat(9,i=>`<b style="--k:${[0,1,2,7,8,3,6,5,4][i]}"></b>`)}</div></div>`
}
let roomController=null
function openChamber(){
 if(S.p!==1||overlay||roomController)return
 const room=document.createElement('section')
 room.id='jt-room'
 room.setAttribute('role','button')
 room.setAttribute('aria-label','节流膨胀，焦耳–汤姆孙实验。按空格或回车进入实验，Esc 跳过开场。')
 room.tabIndex=0
 room.innerHTML=buildChamber()
 const space=$('.jt-space',room),rear=$('.jt-rear',room),engine=$('.jt-engine',room),head=$('.jt-headline',room)
 const ctrl=new AbortController()
 const watch=(el,name,fn,opts={})=>el.addEventListener(name,fn,{...opts,signal:ctrl.signal})
 const set=(k,v)=>space.style.setProperty('--'+k,v)
 let x=0,y=0,tx=0,ty=0,depth=0,z=0,frame=0,phase='wait',origin=0,at=0,drag=null,snap=0,closing=false
 let wheelTarget=0,prevTime=0
 const cap=t=>clamp(t,0,1)
 const smooth=t=>t*t*(3-2*t)
 function project(){
  set('z',(depth*z).toFixed(3)+'px')
  set('ox',(50+x*7*(1-z)).toFixed(3)+'%')
  set('oy',(50+y*7*(1-z)).toFixed(3)+'%')
 }
 function resize(){
  if(phase==='match')return close()
  const gap=projectionGap()
  room.style.bottom=gap+'px'
  room.style.boxShadow=gap?'0 '+gap+'px 0 var(--b)':'none'
  const W=room.clientWidth,H=room.clientHeight
  const ratio=W/H,phone=ratio<.84
  // Keep the projection readable on a portrait screen as well as a projector.
  const scale0=phone ? .565 : ratio<1.32 ? .49 : .43
  const f=.95*H
  depth=f*(1/scale0-1)
  set('f',f+'px');set('d',depth+'px')
  set('u',Math.min(H/720,W/1280)+'px')
  set('unit',Math.min(H/720,W/860)+'px')
  room.classList.toggle('is-portrait',phone)
  project()
 }
 function schedule(){if(!frame&&!closing)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0
  const elapsed=clamp(now-prevTime,1,40)
  prevTime=now
  if(phase==='scrub'){
   // A single high-resolution wheel event must never cut to the back wall.
   z+=(wheelTarget-z)*(1-Math.exp(-elapsed/110))
   project()
   if(Math.abs(wheelTarget-z)>.0005)schedule()
   return
  }
  if(phase==='move'||phase==='home'){
   const t=cap((now-at)/(phase==='move'?1060*Math.max(.46,1-origin):360))
   // Ease the projected size, not the camera distance. s=f/(f+d-z).
   let q=smooth(t),s0=1/(1+(1-origin)*depth/(.95*room.clientHeight))
   let s=s0+q*((phase==='move'?1:1/(1+depth/(.95*room.clientHeight)))-s0)
   z=cap(1-(1/s-1)*(.95*room.clientHeight)/depth)
   project()
   if(t===1){if(phase==='move')return matchPage();phase='wait'}
   else return schedule()
  }
  if(phase==='wait'){
   const gain=1-Math.exp(-elapsed/164)
   x+=(tx-x)*gain;y+=(ty-y)*gain;project()
   if(Math.abs(tx-x)+Math.abs(ty-y)>.001)schedule()
  }
 }
 function matchPage(){
  if(closing)return
  z=1;project();phase='match'
  room.classList.add('docked')
  // Preserve the exact model in both views. Match the two bounding boxes.
  const dst=$('#page.p1 .plate .rig'),title=$('#page.p1 .hero')
  if(!dst||!title||reduce.matches||!head.animate)return close()
  const opts={duration:760,easing:'cubic-bezier(.65,0,.19,1)',fill:'both'}
  const track=(el,to,fade)=>{
   const a=el.getBoundingClientRect(),b=to.getBoundingClientRect()
   const X=b.x+b.width/2-a.x-a.width/2,Y=b.y+b.height/2-a.y-a.height/2
   const transform=`translate(${X}px,${Y}px) scale(${b.width/a.width},${b.height/a.height})`
   el.animate([{transform:'none'},{transform}],opts)
   if(fade)el.animate([{opacity:1},{opacity:0}],{duration:150,delay:550,fill:'both'})
  }
  track(head,title,true);track(engine,dst,false)
  rear.animate([{backgroundColor:'#0d0d0d'},{backgroundColor:'transparent'}],opts)
  head.animate([{color:'#eeede8'},{color:getComputedStyle(title).color}],opts)
  for(const el of $$('.jt-instrument,.jt-bar,.jt-enter,.jt-flow',room))el.animate([{opacity:1},{opacity:0}],{duration:255,fill:'both'})
  stage.classList.add('jt-landing')
  room.animate([{opacity:1},{opacity:0}],{duration:170,delay:665,fill:'both'}).finished.then(close,close)
 }
 function close(){
  if(closing)return
  closing=true;ctrl.abort();cancelAnimationFrame(frame);clearTimeout(snap)
  room.remove();roomController=null
  stage.inert=false;stage.classList.remove('jt-waiting','jt-landing')
  hud.classList.remove('up')
  if(S.p===1){page.setAttribute('tabindex','-1');page.focus({preventScroll:true});page.removeAttribute('tabindex')}
 }
 function enter(){
  if(closing||phase==='match'||phase==='move')return
  if(reduce.matches)return close()
  clearTimeout(snap);room.classList.add('in-flight')
  origin=z;at=performance.now();phase='move';schedule()
 }
 function scrub(delta){
  if(reduce.matches){if(delta>0)close();return}
  clearTimeout(snap)
  if(phase!=='scrub'){wheelTarget=z;prevTime=performance.now()}
  wheelTarget=cap(wheelTarget+delta)
  if(wheelTarget>=.33)return enter()
  phase='scrub';schedule()
  snap=setTimeout(()=>{
   if(delta>0&&wheelTarget>.018)return enter()
   phase='home';origin=z;at=performance.now();schedule()
  },138)
 }
 watch(window,'keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  let k=e.key.toLowerCase()
  if(['g','n','q','r','end','home'].includes(k)){close();return}
  if(['f','d'].includes(k))return
  if(![' ','enter','arrowright','arrowleft','arrowdown','arrowup','pagedown','pageup','escape'].includes(k))return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.repeat)return
  if(k==='escape')return close()
  if(['arrowleft','arrowup','pageup'].includes(k)||e.shiftKey)return
  enter()
 },{capture:true})
 watch(room,'pointermove',e=>{
  if(reduce.matches||phase!=='wait'||e.pointerType==='touch')return
  tx=clamp(2*e.clientX/room.clientWidth-1,-1,1);ty=clamp(2*e.clientY/room.clientHeight-1,-1,1);schedule()
 })
 watch(room,'pointerleave',()=>{tx=ty=0;if(phase==='wait')schedule()})
 watch(room,'pointerdown',e=>{if(e.isPrimary)drag=[e.clientX,e.clientY]})
 watch(room,'pointerup',e=>{
  if(!drag||!e.isPrimary)return
  if(Math.max(drag[0]-e.clientX,drag[1]-e.clientY)>32)enter()
  drag=null
 })
 watch(room,'click',enter)
 watch(room,'wheel',e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(phase==='match'||!e.deltaY)return
  if(phase==='move'&&(z>.82||e.deltaY>=-6))return
  const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?room.clientHeight:1)
  if(Math.abs(dy)<1.2)return
  scrub(dy/Math.max(360,room.clientHeight*.78))
 },{passive:false})
 watch(window,'resize',resize)
 watch(reduce,'change',()=>{if(reduce.matches)close()})
 roomController={close,enter}
 stage.inert=true;stage.classList.add('jt-waiting');hud.classList.remove('up')
 document.body.appendChild(room)
 resize();room.focus({preventScroll:true})
}

// The index uses the same templates at 15%, independent of viewport size.
function headings(p,body,lead,corner){
 const ch=chapter(p),code=['WORK','SLOPE','INVERSION'][ch]
 const slugs=['','INTRO','PREDICTION','','PISTONS','BOUNDARY WORK','ENTHALPY','COMPARISON','','SLOPE','SIGN','TEMPERATURE','DIFFERENTIAL','IDEAL GAS','INTEGRATION','','BALANCE','ISOTHERMS','INVERSION','INLET STATE','REVIEW','RESULTS']
 const title=p===12?'从焓的全微分求 μ<sub>JT</sub>':titles[p]
 return `<header><div class="corner"><span>§ 2.11　/　${pad(p)} — ${slugs[p]||code}</span><strong>${corner||(p===2?'主线总览':p===21?'课堂小结':'第'+'一二三'[ch]+'章　/　'+chapters[ch])}</strong></div><h1><span>${title}</span></h1><p>${lead}</p></header><div class="content">${body}</div>`
}
function degreeRing(){
 return svg(640,640,`<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>`+seq(144,j=>`<path transform="rotate(${j*2.5} 320 320)" stroke="${j%12?'var(--soft)':'var(--signal)'}" opacity="${j%12?.47:1}" stroke-width="${j%12?1.1:3}" d="M320 22v${j%12?j%3?6:12:22}"/>`)+path('M0 320H640M320 0V640',.8,'var(--line)','none','10 7')+dot(320,320,240,'none',.65,'1 8'),'class="dialImprint" aria-hidden="true"')
}
function poster(p){
 const i=chapter(p),hero=p===1
 let art=p<=3?plate(.5,true):p===8?fans():airGraph(10,550,false,15)
 const en=['BOUNDARY WORK','ISENTHALPIC SLOPE','INVERSION'][i]
 const over=hero?'物理化学　/　热力学第一定律':'第'+'一二三'[i]+'章　/　节流膨胀'
 const sub=hero?'焦耳–汤姆孙实验':titles[p]
 const label=['高压端与低压端','等焓线与切线','空气的转换曲线'][i]
 const lines=['气体穿过多孔塞时，筒壁不传热。<br>两侧的活塞还能改变气体的内能吗？','从同一压力出发，沿三条不同的等焓线降压。<br>出口温度会落在入口温度的哪一侧？','同样是空气，入口压力都为 10 MPa。<br>把入口从 550 K 调到 650 K，结果会变吗？']
 return `<div class="opening poster ${hero?'posterMain':'posterPart'}">
 <div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">${over}</div>
 ${hero?`<div class="hero">节流膨胀</div><div class="subtitle">${sub}</div><div class="en">JOULE–THOMSON<br> EXPERIMENT</div>`:`<div class="chapterNo"><b>${pad(i+1)}</b><span>${en}</span></div><h2>${p===15?'同一种气体<br>会改变方向吗？':sub}</h2><p>${lines[i]}</p>`}</div>
 <div class="posterArt ${p===15?'posterAir':''}">${p===15?'':degreeRing()}<div class="plate ${p===15?'chapterAir':''}">${art}</div>
 <div class="plateLabel"><span>${hero?'§ 2.11　 /　 THROTTLING':'FIG. 0'+(i+1)+'　 /　 '+en}</span><b>${label}</b></div></div>
 <div class="posterBottom"><span>${hero?'100 kPa　→　90 kPa':['绝热　 /　 压差　 /　 边界功','等焓　 /　 局部斜率　 /　 温差','真实气体　 /　 转换条件　 /　 温度'][i]}</span><b>${hero?'N₂　 He　 CO₂':'0'+(i+1)+' / 03'}</b></div></div>`
}
function styledSection(p){
 return 'p'+p+([1,3,8,15].includes(p)?' isPoster':'')+([6,12,13,16].includes(p)?' proofPage':'')
}

// A local, linear teaching model. Coefficients have units J/(mol MPa).
// All products in calcLesson are exact to 0.01 J/mol for these integer steps.
const modelCp=30,modelA=-60
function calcLesson(b,drop,temp){
 const sum=modelA+b,mu=-sum/modelCp
 const pressure=-sum*drop/1000,goal=-mu*drop
 const thermal=(temp??goal)*modelCp/1000
 return {b,drop,sum,mu,pressure,goal,thermal,net:+(pressure+thermal).toFixed(6)}
}
const sf=(v,n=0)=>fmt(v,n,true)
const modelB=()=>60+30*S.sum
const lessonSteps=['拆开两项','只算降压','动手调温','读出斜率']
let lesson={step:0,b:30,drop:10,temp:0}
function balanceBar(label,n,max,u,accent=false,digits=2){
 const a=Math.min(50,Math.abs(n/max)*50)
 return `<div class="bal-row ${accent?'bal-hot':''}"><span>${label}</span><div class="bal-track"><i style="${n<0?'right':'left'}:50%; width:${a}%"></i></div><output>${sf(n,digits)} <small>${u}</small></output></div>`
}
function shortLab(k){
 const {b,pressure,thermal,goal,mu:m,sum}=calcLesson(modelB(),10)
 let left='',right=''
 if(k===0){
  left=`<div class="bal-split"><span><i>U</i><sub>m</sub>　内能项</span>${defA}<strong>= A</strong></div>
        <div class="bal-split"><span><i>pV</i><sub>m</sub>　乘积项</span>${defB}<strong>= B</strong></div>`
  right=`<div class="bal-caption">定温读斜率　/　示例</div>${balanceBar('A',-60,90,'',false,0)}${balanceBar('B',b,90,'',true,0)}
  <p>A + B = ${sf(sum)} J/(mol·MPa)。<br>这里只固定温度来求偏导，节流时保持的是焓。</p>`
 }else if(k===1){
  left=`<div class="bal-caption">把两项合并</div><div class="bal-equation">${dHp} = <i>A</i> + <i>B</i> = ${sf(sum)}</div><p>示例单位为 J/(mol·MPa)。<br>B = ${Vm} + <i>p</i>${pd(Vm,"p","<i>T</i>","定温下，压力改变也会带动摩尔体积改变。")}　两项分别来自压力和体积的变化。</p>`
  right=`<div class="bal-caption">等焓要求两项抵消</div><div class="bal-equation">${cp} d<i>T</i> + (<i>A</i> + <i>B</i>) d<i>p</i> = 0</div>
  <p>移项得到 ${math(cp+' d<i>T</i> = −(<i>A</i> + <i>B</i>) d<i>p</i>')}。<br>这一步产生了分式前面的负号。</p>`
 }else{
  left=`<div class="bal-caption">试三种情况　/　Δp = −10 kPa</div>${choice([[-1,'A + B < 0'],[0,'A + B = 0'],[1,'A + B > 0']],'sum',S.sum)}
  <p>取 A = −60，B = ${sf(b)}，单位为 J/(mol·MPa)。<br>${math(cp)} = 30 J/(mol·K)，算得 ${math(mu)} = ${sf(m)} K/MPa。</p>`
  right=`${balanceBar('压力项',pressure,.3,'J/mol',true)}${balanceBar('温度项',thermal,.3,'J/mol')}<div class="bal-out"><strong>${['局部降温','一阶温变为零','局部升温'][1+S.sum]}</strong><output>ΔT ≈ ${sf(goal)} mK</output></div>`
 }
 return `<div class="auxbox bal-quick"><div>${left}</div><div>${right}</div></div>`
}
function lessonControl(label,field,min,max,step,val,unit){
 return `<label class="coach-slide"><span>${label}<output data-reading="${field}">${val} ${unit}</output></span><input type="range" aria-label="${label}" data-model="${field}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`
}
function lessonPane(){
 const j=lesson.step,L=lesson
 let control=[
  `<p>温度固定时，压力向右增加。看三条切线，内能和 <i>pV</i><sub>m</sub> 分别往哪边倾斜？</p>
   <div class="coach-eq">${Hm} = ${Um} + <i>p</i>${Vm}</div>
   <p>内能的斜率记作 A，乘积的斜率记作 B。两条线一升一降时，哪一条更陡？它们相加后，焓的斜率是多少？</p>
   <div class="coach-eq">${dHp} = <i>A</i> + <i>B</i></div>
   <p>固定 A = −60，改一改 B。两项合计什么时候为零？</p>`,
  `<p>取 1 mol 模型气体。入口为 100 kPa，拖动滑块，让出口压力比入口低一些。</p>
   <div class="coach-eq">Δ<i>p</i> = <i>p</i>₂ − <i>p</i>₁ &lt; 0</div>
   <p>把刚才的斜率乘上压差，估算温度不变时摩尔焓会偏移多少。</p>
   <div class="coach-eq">Δ<i>H</i><sub>m,p</sub> ≈ (<i>A</i> + <i>B</i>) Δ<i>p</i></div>
   <p>把压降从 10 kPa 减到 5 kPa，压力项会怎么变？</p>`,
  `<p>节流时总焓不变。试着改变温度，让温度项恰好抵消压力项。</p>
   <div class="coach-eq">${cp} Δ<i>T</i> ≈ −(<i>A</i> + <i>B</i>) Δ<i>p</i></div>
   <p>这里取 ${math(cp)} = 30 J/(mol·K)。每调高 1 mK，温度项就增加 0.03 J/mol。</p>
   <p class="coach-point">${L.b===60?"压力项已经是零。试着改变温度，看看合计还能保持为零吗？":"调温，让两根条形等长、方向相反。合计为零时，读出温差。"}</p>`,
  `<p>把压力项移到右边，负号就出现了。两边同除以 ${math(cp+" d<i>p</i>")}，得到等焓线的斜率。</p>
   <div class="coach-eq">${mu} = ${dTp} = − ${frac('A + B',cp)}</div>
   <p>从右边的入口向左降压。Δp 为负，所以温变与斜率的符号相反。</p>
   <div class="coach-eq">Δ<i>T</i> ≈ ${mu} Δ<i>p</i></div>
   <p>选 B = 0 再比较 B = +60。哪一种才满足转换条件？</p>`
 ][j]
 if(j===0||j===3) control+=`<div class="coach-switch">${[0,30,60,90].map(v=>btn('B = '+sf(v),'coachB:'+v,L.b===v)).join('')}</div>`
 if(j===1)control+=lessonControl('压降大小','drop',1,10,1,L.drop,'kPa')
 if(j===2)control+=lessonControl('你选择的温差 ΔT','temp',-20,20,1,L.temp,'mK')+`<div class="group">${btn('自动调平','coachAuto',false,'major')}${btn('回到 0 mK','coachZero')}</div>`
 return `<section class="coach" data-part="${j}" tabindex="-1" aria-label="等焓推导练习">
 <div class="coach-head between"><h2>${['哪两项决定焓的变化？','只算压降，焓会偏多少？','温度要变多少，才能等焓？','为什么降压会有三种结果？'][j]}</h2>${btn('返回原页　Esc','close')}</div>
 <div class="coach-tabs">${lessonSteps.map((n,i)=>btn('0'+(i+1)+'　'+n,'coachStep:'+i,i===j)).join('')}</div>
 <div class="coach-body"><div class="coach-text">${control}</div><div class="coach-visual" aria-live="polite">${lessonPicture()}</div></div>
 <div class="coach-foot between"><small>教学算例　/　按入口处的一阶变化计算。分项只为计算，气体实际经历一次节流。</small>
 <div class="group">${btn('← 上一步','coachStep:'+(j-1),false,'',j?'':'disabled')}${btn(j===3?'回到课件 →':'下一步 →',j===3?'close':'coachStep:'+(j+1),false,'major')}</div></div>
 </section>`
}
// All three miniatures use one pressure scale. Only local tangent directions
// are meaningful. No absolute U, pV, or H is inferred from the exercise.
function fixedTSlopes(b){
 const data=[['Uₘ',modelA],['pVₘ',b],['Hₘ',modelA+b]]
 return svg(510,100,data.map(([name,s],i)=>{
  const x=10+176*i,y=52,h=s*.34,c=i===1?'var(--signal)':'var(--ink)'
  return line(x,y,x+126,y,1.4,'4 3','var(--rule)')+
   line(x+6,11,x+6,94,1.4,'','var(--rule)')+
   line(x+12,y+h,x+122,y-h,3.4,'',c)+dot(x+67,y,4.5,c,0)+
   txt(x+12,17,name,'lab','start')+txt(x+129,58,'p','lab','start')+
   (i===2?'':txt(x+153,58,i? '=':'+','lab'))
 }).join(''),'class="coach-slopes" aria-label="定温下，内能、压力体积乘积和焓随压力变化的三条局部切线"')
}
function pressureRig(drop){
 return '<div class="coach-rig"><div>入口<b>100 kPa</b></div>'+rig(.5)+
  '<div>出口<b>'+(100-drop)+' kPa</b></div></div>'
}
function localArrow(drop,goal){
 const x=376-21*drop,y=52-2.1*goal
 const angle=Math.atan2(y-52,x-376)*180/Math.PI
 return svg(510,110,line(120,52,399,52,1.3,'6 4','var(--rule)')+
  line(376,5,376,99,1.3,'6 4','var(--rule)')+txt(398,58,'入口','lab','start')+
  txt(73,58,'出口','lab')+line(376,52,x,y,3.2,'','var(--signal)')+
  '<path d="M0 0L-14 -6L-14 6Z" fill="var(--signal)" transform="translate('+x+' '+y+') rotate('+angle+')"/>'+
  dot(376,52,5)+txt(268,goal<0?22:95,'← 降压 '+drop+' kPa','lab'),
  'class="coach-arrow" aria-label="从右边入口向左降压，'+(goal>0?'向上升温':goal<0?'向下降温':'一阶温变为零')+'"')
}
function lessonPicture(){
 const {step:j,b,drop,temp}=lesson
 const {sum,pressure,thermal,net,goal,mu:m}=calcLesson(b,drop,temp)
 const unit='J/mol'
 const a=balanceBar('内能贡献',-modelA*drop/1000,.9,unit)
 const v=balanceBar('乘积贡献',-b*drop/1000,.9,unit,true)
 const gauge=(val,limit,unit,decimals)=>{
  const theta=val/limit*74
  let ticks=seq(41,i=>`<path transform="rotate(${(i-20)*3.7} 252 155)" d="M252 11v${i%5===0?18:8}" stroke="${i%5===0?'var(--ink)':'var(--rule)'}" stroke-width="${i%5===0?3:1.6}"/>`)
  let needle=`<g transform="rotate(${theta} 252 155)"><path d="M246 155L252 30L258 155Z" fill="var(--signal)"/></g>`
  return svg(504,191,ticks+needle+dot(252,155,7,'var(--signal)')+txt(252,184,'0','tick')+txt(78,125,'−','lab')+txt(426,125,'+','lab')+line(23,155,188,155,1,'','var(--rule)')+line(316,155,481,155,1,'','var(--rule)'),'class="coach-dial" aria-hidden="true"')
 }
 if(j===0)return `<div class="bal-caption">定温　/　从左向右看，压力逐渐增大</div>${fixedTSlopes(b)}
  ${balanceBar('内能项 A',modelA,90,'',false,0)}${balanceBar('乘积项 B',b,90,'',true,0)}${balanceBar('合计',sum,90,'',false,0)}
  <div class="coach-value">A + B = ${sf(sum)} <small>J/(mol·MPa)</small></div>
  <p>${b===0?'B 为零，内能项还在。此时总斜率仍为 −60。':!sum?'两项都不为零，合起来恰好为零。':sum<0?'A 的绝对值更大，合计为负。':'B 的绝对值更大，合计为正。'}</p>
  <small>乘积求导时，一项来自压力变化，另一项来自体积变化。<br>B = <i>V</i><sub>m</sub> + <i>p</i> (∂<i>V</i><sub>m</sub>/∂<i>p</i>)<sub>T</sub></small>`
 if(j===1)return `${pressureRig(drop)}<div class="bal-caption">Δp = −${drop} kPa = −${(drop/1000).toFixed(3)} MPa</div>
  ${a}${v}${balanceBar('压力项',pressure,.9,unit)}
  <div class="coach-sub">(${sf(sum)}) × (−${(drop/1000).toFixed(3)}) = <strong>${sf(pressure,2)} J/mol</strong></div>
  <p>${!pressure?'两项相抵，降压的一阶贡献为零。':'若温度不变，焓会'+(pressure>0?'增加':'减少')+'。要保持等焓，温度项就得'+(pressure>0?'往下调。':'往上调。')}</p>`
 if(j===2)return `<div class="bal-caption">压力项 + 温度项　/　目标为零</div>${gauge(net,1.2)}
  <div class="coach-value">${sf(net,2)} <small>J/mol</small></div>
  ${balanceBar('压力项',pressure,.6,unit,true)}${balanceBar('温度项',thermal,.6,unit)}
  <p class="coach-feedback">${net?'合计偏'+(net>0?'高，再降低':'低，再升高')+'一点温度。':'已调平。ΔT ≈ ('+sf(-pressure,2)+' ÷ 30) K = '+sf(goal)+' mK，'+(goal<0?'气体降温。':goal>0?'气体升温。':'一阶温变为零。')}</p>`
 return `<div class="bal-caption">A = −60　 /　 B = ${sf(b)}　 /　 J/(mol·MPa)</div>
  <div class="coach-sub">μ<sub>JT</sub> = −(${sf(sum)}) / 30 = ${sf(m)} K/MPa</div>
  <div class="coach-sub">ΔT ≈ (${sf(m)}) × (−${drop}) mK = <strong>${sf(goal)} mK</strong></div>${localArrow(drop,goal)}
  <div class="coach-table">${[0,30,60,90].map(v=>{let z=calcLesson(v,drop);return `<div class="${b===v?'active':''}"><span>B = ${sf(v)}</span><span>A + B = ${sf(z.sum)}</span><b>${z.goal===0?'一阶为零':z.goal>0?'升温 ↑':'降温 ↓'}</b></div>`}).join('')}</div>
  <p>B 为零时，A 还在。只有 A + B 为零，斜率才为零。</p>`
}
function updateLesson(){
 const box=$('.coach-visual',layer)
 if(!box)return
 box.innerHTML=lessonPicture()
 const r=$('[data-reading]',layer)
 if(r)r.textContent=r.dataset.reading==='temp'?sf(lesson.temp)+' mK':lesson.drop+' kPa'
 const input=$('[data-model]',layer)
 if(input)input.value=lesson[input.dataset.model]
}
function coachAction(a,k){
 if(a==='coach'){lesson={step:0,b:modelB(),drop:10,temp:0};return show('learn')}
 if(a==='coachStep'){
  if(+k>3)return closeLayer()
  lesson.step=clamp(+k,0,3)
  if(lesson.step===2)lesson.temp=0
  layer.innerHTML=lessonPane()
  layer.querySelector(".coach")?.focus({preventScroll:true})
  return
 }
 if(a==='coachB'){
  lesson.b=+k
  for(const el of $$('.coach-switch button',layer))el.classList.toggle('sel',el.dataset.a==='coachB:'+k)
 }else lesson.temp=a==='coachAuto'?calcLesson(lesson.b,lesson.drop).goal:0
 updateLesson()
}

// A touch/pen shortcut layer in viewport coordinates, independent of slide scale.
function installTouchWheel(){
 const holdMs=440,slop=11
 const icons={
  g:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  n:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 7h8M8 11.5h8M8 16h4"/>',
  q:'<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9.4 8.1a2.6 2.6 0 1 1 4.3 2c-1 .8-1.7.9-1.7 2"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/>',
  d:'<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" stroke="none" fill="currentColor"/>'
 }
 const controls='button,a,input,textarea,select,summary,[contenteditable],[data-a],[data-digit],[data-tip],[data-drag],[data-slider],#hud,#layer,[role="slider"]'
 let press=null,panel=null,dial=null,focusBefore=null,ignoreUntil=0
 const listen=(type,f)=>window.addEventListener(type,f,true)
 const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()}
 function clearPress(){
  if(press)clearTimeout(press.timer)
  press=null
 }
 function dismiss(cmd){
  clearPress()
  if(!panel)return
  panel.remove();panel=dial=null
  if(roomController)$('#jt-room').inert=false
  else stage.inert=false
  focusBefore?.focus?.({preventScroll:true});focusBefore=null
  if(cmd){
   roomController?.close()
   action(cmd)
  }
 }
 function reveal(){
  if(!press||overlay||edit||press.p!==S.p||press.room!==roomController||
     (dragObj&&dragObj.type!=='swipe')||$('#jt-room.in-flight'))return clearPress()
  if(dragObj?.id===press.id)dragObj=null
  clearTimeout(timer);hud.classList.remove('up')
  const choices=[['g','总览'],['q','问答'],['d',document.body.classList.contains('dark')?'浅色':'深色'],['n','备注']]
  panel=document.createElement('div')
  panel.id='jt-wheel-mask'
  panel.setAttribute('role','dialog')
  panel.setAttribute('aria-modal','true')
  panel.setAttribute('aria-label','快捷菜单')
  const item=([k,label])=>'<button type="button" data-wheel="'+k+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>'+label+'</span></button>'
  panel.innerHTML='<div class="jt-wheel-area"><div id="jt-wheel">'+choices.map(item).join('')+
   '<button type="button" class="jt-wheel-center" aria-label="关闭快捷菜单，第 '+S.p+' 幕，共 21 幕">'+S.p+' / 21</button></div></div>'
  focusBefore=document.activeElement
  document.body.appendChild(panel)
  dial=$('#jt-wheel',panel)
  const box=dial.parentElement.getBoundingClientRect(),r=dial.offsetWidth/2
  dial.style.left=clamp(press.x-box.left-r,0,box.width-2*r)+'px'
  dial.style.top=clamp(press.y-box.top-r,0,box.height-2*r)+'px'
  press.open=true
  ;(roomController?$('#jt-room'):stage).inert=true
  $('.jt-wheel-center',panel).focus({preventScroll:true})
  panel.addEventListener('click',e=>{
   stop(e)
   dismiss(e.target.closest('[data-wheel]')?.dataset.wheel)
  })
 }
 function sector(e){
  const b=dial.getBoundingClientRect(),r=b.width/2
  const x=e.clientX-b.left-r,y=e.clientY-b.top-r,d=Math.hypot(x,y)
  if(d<=r*.285||d>r+10)return ''
  return Math.abs(x)>Math.abs(y)?(x>0?'q':'n'):(y>0?'d':'g')
 }
 function down(e){
  ignoreUntil=0
  if(!e.isPrimary||press){
   if(press&&dragObj?.type==='swipe')dragObj=null
   dismiss();return
  }
  if(panel||e.button!==0||!['touch','pen'].includes(e.pointerType)||overlay||edit||dragObj)return
  if(e.target.closest(controls)||e.target.closest('#jt-room.in-flight,#jt-room.preparing'))return
  press={id:e.pointerId,x:e.clientX,y:e.clientY,room:roomController,p:S.p,timer:setTimeout(reveal,holdMs)}
 }
 function motion(e){
  if(!press||e.pointerId!==press.id)return
  const moved=Math.hypot(e.clientX-press.x,e.clientY-press.y)>slop
  if(!press.open){if(moved)clearPress();return}
  stop(e)
  if(moved)press.dragged=true
  if(press.dragged){
   const k=sector(e)
   if(k===press.over)return
   press.over=k
   for(const b of $$('[data-wheel]',dial))b.classList.toggle('aim',b.dataset.wheel===k)
  }
 }
 function up(e){
  if(!press||e.pointerId!==press.id)return
  if(!press.open){clearPress();return}
  stop(e)
  // Absorb the synthesized click from the opening touch, not the next tap.
  ignoreUntil=performance.now()+650
  if(e.type==='pointercancel')return dismiss()
  if(press.dragged||Math.hypot(e.clientX-press.x,e.clientY-press.y)>slop)return dismiss(sector(e))
  clearPress()
 }
 listen('pointerdown',down);listen('pointermove',motion)
 listen('pointerup',up);listen('pointercancel',up)
 listen('click',e=>{if(e.detail&&performance.now()<ignoreUntil)stop(e)})
 listen('contextmenu',e=>{if(press||panel||(e.pointerType==='touch'&&performance.now()<ignoreUntil))stop(e)})
 listen('keydown',e=>{
  if(!panel){clearPress();return}
  const k=e.key.toLowerCase()
  if(k==='tab'){
   const buttons=$$('button',dial)
   const idx=buttons.indexOf(document.activeElement)
   stop(e);buttons[(idx+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus({preventScroll:true})
   return
  }
  if(k==='enter'||k===' '){stop(e);dismiss(document.activeElement?.dataset.wheel);return}
  stop(e)
  if(k==='escape')dismiss()
  else if(icons[k])dismiss(k)
 })
 const reset=()=>{if(press?.open)ignoreUntil=performance.now()+650;dismiss()}
 for(const k of ['blur','resize','orientationchange','pagehide'])window.addEventListener(k,reset)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
}

function size(){
 const vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight
 mobile=vw/vh<.84
 let space=projectionGap()
 let W=mobile?760:1280,H=mobile?1320:720
 scale=Math.min(vw/W,(vh-space)/H)
 stage.classList.toggle('narrow',mobile)
 stage.style.cssText=`width:${W}px;height:${H}px;top:${(vh-space-scale*H)/2}px;left:${(vw-scale*W)/2}px;transform:scale(${scale})`
}
function draw(animate=false){
 const p=S.p,c=chapter(p),changed=lastP!==p,prev=animate&&!changed?capture():null
 const secondPass=intermediate
 clearTimeout(settle)
 intermediate=!!(p===6&&!changed&&animate&&prev?.z&&!secondPass&&!reduce.matches&&((st()===3&&!prev.left&&!prev.v.el.classList.contains('hot'))||(st()===2&&prev.v.el.classList.contains('hot')&&!prev.left)))
 if(intermediate)settle=setTimeout(()=>{if(S.p===6&&intermediate)draw(true)},590)
 let active=document.activeElement?.dataset?.slider
 const digitState=changed?[]:$$('.digit',page).map(el=>el.textContent)
 page.className=styledSection(p)
 page.innerHTML=render(p)
 if(p===1)page.insertAdjacentHTML('beforeend','<div class="jt-actions">'+btn('预测三种气体的温变  →','go:2')+btn('↻  重播开场','room')+'</div>')
 if(prev)morph(prev)
 if(!reduce.matches&&digitState.length)$$('.digit',page).forEach((el,i)=>{
  if(el.textContent!==digitState[i]&&!dragObj){
   const a=el.textContent, b=digitState[i]
   if(!b)return
   const shift=((+a-Number(b)+10)%10<=5)?1:-1
   const cur=document.createElement('span')
   cur.textContent=a;el.replaceChildren(cur)
   cur.animate([{transform:'translateY('+(shift*85)+'%)',opacity:.15},{transform:'translateY(0)',opacity:1}],{duration:205,easing:'ease-out'})
  }
 })
 if(changed){page.classList.add('arrive');lastP=p}
 if(active&&!changed&&!edit)$(`[data-slider="${active}"]`,page)?.focus({preventScroll:true})
 let i=ends.indexOf(p)
 foot.innerHTML=`<span class="credit">物理化学 / 热力学第一定律 / § 2.11<span class="speaker">讲者 ${c+1}　·　${p<3?['','引言','主线总览'][p]:p===21?'小结':chapters[c]}</span></span>${S.back&&p!==20?btn('↩ 回到判断题','go:20',false,'major'):i<0?'':btn('继续直读 →','go:'+(p+1))+btn('记录 '+pad(i+1)+' 并回总览','record',false,'major')}<b class="mono">${pad(p)} / 21</b>`
 $('#progress').style.width=(100*p/21)+'%'
 if(changed)toolbar()
 if(mobile)fitMath()
}
function fitMath(){
 let el=$('.expression',page)
 if(el){el.style.transform='';if(el.scrollWidth>el.clientWidth)el.style.transform='scale('+Math.min(1,(el.clientWidth-8)/(2*el.scrollWidth-el.clientWidth))+')'}
}
function toolbar(){
 let full=!!document.fullscreenElement
 hud.innerHTML=[['←','prev'],[pad(S.p)+' / 21','g'],['→','next'],['G 索引','g'],['N 讲稿','n'],['Q 问答','q'],['R 依据','r'],['D '+(document.body.classList.contains('dark')?'浅色':'深色'),'d'],['F '+(full?'退出全屏':stage.classList.contains('focus')?'退出专注':document.fullscreenEnabled?'全屏':'专注'),'f'],['复原本页','reset'],['重新演示','restart']].map(([l,a])=>btn(l,a)).join('')
}
function toastBar(){
 if(overlay)return
 hud.classList.add('up');clearTimeout(timer);timer=setTimeout(()=>hud.classList.remove('up'),2100)
}
function go(n){
 roomController?.close()
 stopPlay();closeLayer();edit='';dragObj=null
 if(n===20||![5,9,14].includes(n))S.back=0
 if(S.p===2&&n!==2&&(Object.keys(S.guess).length||S.most))S.frozen=true
 S.p=clamp(n,1,21);draw();hud.classList.remove('up')
}
function resetPage(){
 let p=S.p,defaults=init(),keys={2:'guess most frozen',4:'s entered4',5:'s forces',7:'check7',9:'m9 p9 pick9',10:'m10 p10',11:'g lock p11 unit',13:'ideal p13',14:'span',16:'sum',17:'x17 chem',18:'airP airT compare book',19:'air19 t19',20:'quiz revealed'}
 for(let k of (keys[p]||'').split(' ').filter(Boolean))S[k]=defaults[k]
 if(p===18)airUndo=[]
 if(p===4)S.s=0
 S.step[p]=0;go(p)
}
function record(){
 let i=ends.indexOf(S.p)
 if(i<0)return
 S.done[i]=S.show[i]=true;go(2)
}
function move(dir){
 let p=S.p,k=st(),last=steps[p]||0
 if(p===2&&dir>0)return go(starts[S.done.indexOf(false)]||21)
 if(p===4){
  if(playing){stopPlay();draw();return}
  if(!S.entered4&&dir>0){S.entered4=true;S.s=0;draw();return}
  if(dir>0&&S.s<1)return playTo(S.s<.5?.5:1)
  if(dir<0&&S.s>0)return playTo(S.s>.5?.5:0)
 }
 if(p===5){
  if(dir>0&&S.forces!==3){S.forces|=S.forces&1?2:1;draw();return}
  if(dir<0&&S.forces){S.forces=S.forces===3?1:0;draw();return}
  return go(p+dir)
 }
 if(p===17&&dir>0&&!k){action('min17');return}
 if(p===18&&S.book){S.book=false;draw();return}
 if(p===18&&dir<0&&airUndo.length){undoAir();draw();return}
 if(p===20){if(dir>0&&k<3){if(S.quiz[k]==null){let b=$$('.exercise',page)[k];$('button',b).focus();return}return action('quizreveal:'+k)}if(dir<0&&k>0)return action('quizreveal:'+(k-1))}
 if(k+dir>=0&&k+dir<=last){
  if(p===18)memAir()
  if(p===17&&k===1&&dir<0)S.x17=18
  S.step[p]=k+dir;draw(true);return
 }
 if(dir>0&&ends.includes(p)&&!S.back)return record()
 if(dir>0&&p===21)return
 go(p+dir)
}
function closeLayer(){layer.innerHTML='';overlay='';page.inert=foot.inert=hud.inert=false}
function show(k){
 stopPlay();if([4,5].includes(S.p))draw()
 if(intermediate)draw(false)
 overlay=k;hud.classList.remove('up');page.inert=foot.inert=hud.inert=true
 const p=S.p,head=l=>`<div class="between"><h2>${l}</h2>${btn('关闭　Esc','close')}</div>`
 let body=''
 if(k==='learn')body=lessonPane()
 else if(k==='macro')body=macro()
 else if(k==='restart')body=`<section class="panel confirm"><h2>重新演示</h2><p>清空全部预测、章节记录和实验进度，回到封面。</p><div class="group">${btn('取消','close') }${btn('从头开始','fresh',false,'major')}</div></section>`
 else if(k.startsWith('scan'))body=`<section class="panel origBox"><div class="between"><h2>${['','图 2.11.1　焦耳–汤姆孙实验','表 2.11.1　入口系数',webEdition?'表 2-152　空气的转换曲线':'图 2.11.3　空气的转换曲线','图 2.11.2　定温曲线'][+k.at(-1)]}</h2><div class="group">${btn('放大 +','zoomFigure',false,'','aria-pressed="false"')}${btn('关闭　Esc','close')}</div></div><div class="figure-window" tabindex="0"><img class="original" draggable="false" src="${ASSETS[k]}" alt="${webEdition?['','三个状态下的绝热双活塞装置','六种气体的入口系数','空气转换线与温变分区','氢气及甲烷的等温切线'][+k.at(-1)]:'教材原图'}"></div><small>${webEdition? (k==='scan3'?'按工程手册表 2-152 重绘，横轴单位为 MPa。':'课堂图解　/　对应教材 § 2.11，第 '+[0,78,79,80,80][+k.at(-1)]+' 页。') : `教材 § 2.11　/　第 ${[0,78,79,80,80][+k.at(-1)]} 页局部${k==='scan3'?'。原图横轴印作 kPa，定量图另据工程手册重绘。':''}`}</small></section>`
 else if(k==='g'){
  body=`<section class="index">${head('全页索引　/　21 幕')}<div class="grid">${seq(21,j=>{
   let n=j+1
   return `<div tabindex="0" role="button" data-a="go:${n}" class="thumb ${n===p?'now':''}"><div inert class="mini"><div class="surface ${styledSection(n)}">${render(n)}</div></div><span>${n>=3&&S.done[chapter(n)]?'● ':''}${pad(n)}　${titles[n]}</span></div>`
  })}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`
 }else if(k==='n'){
  let [secs,op,err,next]=notes[p]
  body=head('讲者 '+(chapter(p)+1)+'　/　P'+pad(p))+`<div class="between" style="margin:26px 0"><b>${titles[p]}</b><span class="chip">${secs} 秒</span></div><p>${TEXT[p][1]}</p><h3>现场操作</h3><p>${op}</p><h3>容易讲错</h3><p>${err}</p><h3>${p===21?'课后追问':'衔接'}</h3><p>${next}</p>`
 }else if(k==='q'){
  body=head('现场问答　/　'+questions.length+' 题')+`<div class="group filters">${topics.map(l=>btn(l,'filter:'+l,l===filter)).join('')}</div>`
  let entries=questions.filter(([type,n])=>filter==='当前内容'?Math.abs(n-p)<=1||n===([1,2,3].includes(p)?4:0)||p===20&&[5,9,14].includes(n):filter==='全部'||filter===type)
  body+=entries.map(([type,n,q,a])=>`<details><summary>${q}</summary><p>${a}</p>${btn('回到 P'+pad(n)+' ↗','go:'+n)}</details>`).join('')
 }else if(k==='r'){
  let sc=p<=7?1:[2,11,13,21].includes(p)?2:p===17?4:p>=15?3:0
  if(p===2)sc=2
  body=head('依据与符号　/　P'+pad(p))+`<h3>${titles[p]}</h3><p>${sourceNotes[p]}</p>${sc?'<br>'+btn(webEdition?'展开图解 ↗':'展开教材原图 ↗','scan:'+sc):''}${p>=3&&p<=6?`<img style="width:100%;margin-top:15px;background:white" src="${ASSETS.inspect}" alt="多孔塞斜视与贯通孔"><small>多孔塞剖切　/　贯通孔与示踪点</small>`:''}
  <h3>符号与约定</h3><p>1 为入口，2 为出口。压力取绝压，温差和压差都按出口减入口。W 为外界对系统做的功。μ<sub>JT</sub> 为焦耳–汤姆孙系数。</p><h3>原始资料</h3><p>《热力学第一定律》§ 2.11，第 78–80 页。图中颗粒仅示意物质迁移。压力表指针示意高低关系。</p>
  <a target="_blank" rel="noopener" href="https://chemistry.njit.edu/sites/chemistry/files/Knowel_Chap02.pdf#page=133">工程手册表 2-152　/　空气转换曲线 ↗</a>
  <a target="_blank" rel="noopener" href="https://cfyang.stanford.edu/notes/ug/thermal/thermal.pdf#page=69">热力学讲义　/　节流过程 ↗</a>
  <a target="_blank" rel="noopener" href="https://bernevig.lab.princeton.edu/teaching/phy511-week03.pdf#page=54">普林斯顿大学讲义　/　热力学偏导 ↗</a>
  <a target="_blank" rel="noopener" href="https://indico.cern.ch/event/194284/contributions/1472792/attachments/281491/393566/CAS_thermodynamics_2013.pdf#page=11">CERN 低温工程讲义　/　氦气预冷 ↗</a><small>课件可离线使用，打开外部文献需要联网。</small>`
 }
 layer.innerHTML=['n','q','r'].includes(k)?`<section class="drawer">${body}</section>`:body
 layer.dataset.kind=k;layer.querySelector(k==='learn'?'.coach':'button')?.focus({preventScroll:true})
}
function action(cmd){
 const [a,k,b]=cmd.split(':'),p=S.p,val=t=>t==='true'?true:t==='false'?false:isNaN(Number(t))?t:Number(t)
 if(a.startsWith('coach'))return coachAction(a,k)
 switch(a){
 case 'room':if(p===1){draw();openChamber()}return
 case 'next':return go(p+1)
 case 'prev':return go(p-1)
 case 'go':return go(+k)
 case 'route':return go(starts[S.done.indexOf(false)]||21)
 case 'plus':return move(1)
 case 'minus':return move(-1)
 case 'step':S.step[p]=+k;return draw(true)
 case 'set':setVal(k,val(b));break
 case 'record':return record()
 case 'toggle':S.show[k]=!S.show[k];break
 case 'guess':S.guess[k]=+b;break
 case 'most':S.most=k;break
 case 'redo':S.guess={};S.most='';S.frozen=false;S.step[21]=0;return go(2)
 case 'play':S.entered4=true;if(!playing)return playTo();stopPlay();break
 case 'stop':stopPlay();S.entered4=true;S.s=+k;break
 case 'force':S.forces^=+k;break
 case 'vector':S.vector=!S.vector;break
 case 'check':S.check7[k]=+b;break
 case 'reveal':if(p===18)memAir();S.step[p]=1-st();break
 case 'lock':S.lock=S.lock?'':S.g;break
 case 'min17':S.chem='CH4';S.x17=40;S.step[17]=1;break
 case 'compare':memAir();S.compare=S.compare?null:[S.airP,S.airT];break
 case 'undoAir':undoAir();break
 case 'book':S.book=!S.book;break
 case 'quiz':S.quiz[k]=val(b);S.revealed[k]=false;S.step[20]=[0,1,2].find(i=>!S.revealed[i])??3;break
 case 'quizreveal':if(S.quiz[k]==null)return;S.revealed[k]=!S.revealed[k];S.step[20]=[0,1,2].find(i=>!S.revealed[i])??3;break
 case 'review':S.back=20;return go(+k)
 case 'filter':filter=k;return show('q')
 case 'zoomFigure':{
  const box=$('.figure-window',layer),control=$('[data-a="zoomFigure"]',layer)
  if(!box||!control)return
  const large=box.classList.toggle('magnified')
  control.setAttribute('aria-pressed',String(large))
  control.textContent=large?'还原 −':'放大 +'
  box.scrollTo(0,0)
  return
 }
 case 'scan':return show('scan'+k)
 case 'close':if(overlay.startsWith('scan')&&scanReturn){show(scanReturn);scanReturn='';return}return closeLayer()
 case 'q':filter='当前内容';return show(a)
 case 'n':case 'r':case 'g':case 'macro':case 'restart':return show(a)
 case 'reset':return resetPage()
 case 'fresh':S=init();airUndo=[];go(1);return openChamber()
 case 'edit':edit=k;draw();$('#num').focus();$('#num').select();return
 case 'commit':if(edit&&$('#num')?.value)setVal(edit,Number($('#num').value),true);edit='';break
 case 'd':document.body.classList.toggle('dark');toolbar();return
 case 'f':if(document.fullscreenElement)document.exitFullscreen();else if(!document.fullscreenEnabled||stage.classList.contains('focus')){stage.classList.toggle('focus');toolbar()}else document.documentElement.requestFullscreen().catch(()=>{stage.classList.toggle('focus');toolbar()});return
 }
 draw()
}
function localXY(e,inv){
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(inv)
 return [pt.x,pt.y]
}
function pull(e){
 let d=dragObj;if(!d||d.id!==e.pointerId)return
 const dx=e.clientX-d.x,dy=e.clientY-d.y
 if(Math.hypot(dx,dy)>3)d.moved=true
 if(d.type==='swipe'||d.type==='hold')return
 if(d.type==='digit'){
  if(!d.moved)return
  let inc=Math.trunc(-dy/(14*scale))
  setVal(d.key,d.orig+inc*d.inc);draw();return
 }
 if(d.type==='range'){
  let r=d.rect,margin=9*scale,u=clamp((e.clientX-r.left-margin)/(r.width-2*margin),0,1)
  let v=d.min+Math.round(u*(d.max-d.min)/d.step)*d.step
  setVal(d.key,+clamp(v,d.min,d.max).toFixed(4));draw()
  $(`[data-slider="${d.key}"]`,page)?.focus({preventScroll:true});return
 }
 let [x,y]=localXY(e,d.inv)
 switch(d.type){
  case 'piston1':case 'piston2':
   if(!d.moved)return
   S.s=clamp(d.orig+(x-d.startX)/(d.type==='piston1'?248:304),0,1);break
  case 'p':S['p'+S.p]=+clamp(90+(x-72)/54.8,90,100).toFixed(1);break
  case 'span':S.span=clamp(Math.round((615-x)/5.15),5,100);break
  case 'x17':setVal('x17',clamp(Math.round((x-75)/5.4),2,96));break
  case 'air':setVal('airP',(x-65)/12.35);setVal('airT',(393-y)/.445);break
  case 'temp':S.t19=clamp(Math.round((393-y)/.445),250,750);break
 }
 draw()
}
let lastTap=0,lastTapKey='',scanReturn=''
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||overlay||dragObj||e.target.closest('#hud,footer button'))return
 const t=e.target.closest('[data-slider],[data-drag],[data-digit],[data-tip]')
 let d={id:e.pointerId,x:e.clientX,y:e.clientY,type:'swipe',moved:false}
 if(t){
  let a=t.dataset
  if(a.tip&&$('#tip')){$('#tip').innerHTML=a.tip;$('#tip').hidden=false;d.type='hold'}
  else if(a.tip)return
  else if(a.digit){
   Object.assign(d,{type:'digit',key:a.digit,orig:S[a.digit],inc:+a.inc})
   if(a.digit.startsWith('air'))memAir()
  }else if(a.slider){
   Object.assign(d,{type:'range',key:a.slider,min:+t.min,max:+t.max,step:+t.step,rect:t.getBoundingClientRect()})
   if(a.slider==='s'){stopPlay();S.entered4=true}
  }else{
   d.type=a.drag;d.inv=t.closest('svg').getScreenCTM().inverse()
   if(d.type.startsWith('piston')){stopPlay();S.entered4=true;d.orig=S.s;d.startX=localXY(e,d.inv)[0]}
   if(d.type==='air')memAir()
  }
  e.preventDefault();stage.setPointerCapture(e.pointerId)
 }else if(e.pointerType!=='touch'||e.target.closest('button,input,[data-a]'))return
 dragObj=d
 if(t)pull(e)
})
window.addEventListener('pointermove',e=>{
 if(roomController)return
 if(dragObj){pull(e);return}
 if(e.clientY>stage.getBoundingClientRect().bottom-(mobile?60:37)*scale||e.target.closest('#hud'))toastBar()
})
function endPull(e){
 // The stage is letterboxed on tall phones. Include the lower margin in the tap target.
 if(!dragObj&&e.type==='pointerup'&&e.pointerType==='touch'&&!roomController&&!overlay&&
    (e.target===document.body||e.target===document.documentElement)&&e.clientY>=stage.getBoundingClientRect().bottom){toastBar();return}
 const d=dragObj;if(!d||d.id!==e.pointerId)return
 dragObj=null;if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId)
 if($('#tip'))$('#tip').hidden=true
 if(e.type==='pointercancel')return
 if(d.type==='swipe'){
  let dx=e.clientX-d.x,dy=e.clientY-d.y
  if(Math.abs(dx)>52&&Math.abs(dx)>1.5*Math.abs(dy))go(S.p+(dx<0?1:-1))
  else if(!d.moved&&e.clientY>innerHeight*.82)toastBar()
  return
 }
 if(d.type==='digit'&&!d.moved){action('edit:'+d.key);return}
 if(d.type.startsWith('piston')&&!d.moved&&S.p===5)action('force:'+d.type.slice(-1))
 if(d.type==='air'&&!d.moved){
  let now=performance.now()
  if(lastTapKey==='air'&&now-lastTap<380){action('compare');lastTapKey=''}else {lastTapKey='air';lastTap=now}
 }
}
window.addEventListener('pointerup',endPull);window.addEventListener('pointercancel',endPull)
stage.addEventListener('wheel',e=>{
 let el=e.target.closest('[data-digit]');if(!el||overlay)return
 e.preventDefault();let {digit,inc}=el.dataset
 setVal(digit,S[digit]-Math.sign(e.deltaY)*+inc,true);draw()
},{passive:false})
// Built-in scrolling handles touch and trackpads. A mouse can pan a zoomed plate.
layer.addEventListener('pointerdown',e=>{
 const box=e.target.closest('.figure-window.magnified')
 if(!box||e.pointerType!=='mouse'||e.button!==0)return
 const x=e.clientX,y=e.clientY,l=box.scrollLeft,t=box.scrollTop
 box.setPointerCapture(e.pointerId)
 box.onpointermove=v=>box.scrollTo(l-(v.clientX-x)/scale,t-(v.clientY-y)/scale)
 box.onlostpointercapture=()=>{box.onpointermove=null;box.onlostpointercapture=null}
})
stage.addEventListener('click',e=>{
 let t=e.target.closest('[data-a]')
 if(e.target===layer)return action('close')
 if(!t||t.disabled)return
 if(t.closest('#hud')){t.blur();toastBar()}
 if(t.dataset.a.startsWith('scan'))scanReturn=overlay
 if(t.dataset.a.startsWith('set:t19:')&&!reduce.matches){
  let j=S.t19
  action(t.dataset.a)
  let rise=(S.t19-j)*.445
  $('.tempMark',page)?.animate([{transform:'translateY('+rise+'px)'},{transform:'translateY(0)'}],{duration:460,easing:'cubic-bezier(.2,.6,.3,1)'})
  return
 }
 action(t.dataset.a)
})
stage.addEventListener('dblclick',e=>{
 if(e.target.closest('button,input')||overlay)return
 let a=e.target.closest('[data-double]')?.dataset.double
 if(a&&a!=='compare'&&S.p!==2)action(a)
})
stage.addEventListener('input',e=>{
 if(overlay==='learn'&&e.target.dataset.model){
  lesson[e.target.dataset.model]=Number(e.target.value);updateLesson();return
 }
 let k=e.target.dataset.slider;if(k){if(k==='s'){stopPlay();S.entered4=true}setVal(k,+e.target.value);draw()}})
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase(),target=e.target
 if(e.altKey||e.metaKey||e.ctrlKey)return
 if(k==='escape'){
  if(overlay.startsWith('scan')&&scanReturn){show(scanReturn);scanReturn='';return}
  if(overlay)return closeLayer()
  if(S.p===18&&S.book)return action('book')
  if(edit){edit='';return draw()}
  stage.classList.remove('focus');toolbar();hud.classList.remove('up');target.blur?.();return
 }
 if(target.id==='num'){if(k==='enter')action('commit');return}
 if(target.matches('input[type=range]')&&['arrowleft','arrowright','arrowup','arrowdown','home','end'].includes(k))return
 if(target.dataset.digit&&['arrowup','arrowdown'].includes(k)){e.preventDefault();let a=target.dataset;setVal(a.digit,S[a.digit]+(k==='arrowup'?1:-1)*+a.inc,true);draw();$(`[data-digit="${a.digit}"][data-inc="${a.inc}"]`,page)?.focus();return}
 if(k==='enter'&&target.matches('[role=button],[role=link]')){e.preventDefault();if(target.dataset.drag)action('force:'+target.dataset.drag.slice(-1));else target.click();return}
 if(overlay==='learn'&&['arrowleft','arrowright',' '].includes(k)&&!(k===' '&&target.matches('button:focus-visible'))){
  e.preventDefault();if(!e.repeat)coachAction('coachStep',lesson.step+(k==='arrowleft'||e.shiftKey?-1:1));return
 }
 if(overlay){if(k===overlay)closeLayer();else if(['g','q','r','n','d','f'].includes(k))action(k);return}
 if(k===' '&&target.matches('button:focus-visible')&&!target.closest('#hud'))return
 let map={arrowleft:'prev',arrowright:'next',' ':e.shiftKey?'minus':'plus',home:'go:1',end:'go:21',g:'g',q:'q',r:'r',n:'n',d:'d',f:'f'}
 if(map[k]){e.preventDefault();if(!e.repeat)action(map[k])}
})
document.addEventListener('visibilitychange',()=>{
 stage.classList.toggle('paused',document.hidden)
 if(document.hidden&&playing){stopPlay();draw()}
})
document.addEventListener('fullscreenchange',()=>{toolbar();size()})
window.addEventListener('resize',()=>{size();if(mobile)fitMath();else if($('.expression'))$('.expression').style.transform=''})
document.addEventListener('focusin',e=>{if(e.target.dataset.tip&&$('#tip')){$('#tip').innerHTML=e.target.dataset.tip;$('#tip').hidden=false}})
document.addEventListener('focusout',()=>{if($('#tip'))$('#tip').hidden=true})
assetBank();size();installTouchWheel()
waitingForRig=webEdition
document.body.classList.toggle('waitingRig',waitingForRig)
draw();openChamber()
document.fonts.ready.then(()=>{if(mobile)fitMath()})

})();
;(()=>{
 const css=document.createElement("style")
 css.textContent='.backTopic{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--ink);text-decoration:none;font-weight:700;padding:4px 2px}.backTopic:hover{color:var(--signal)}.backTopic:focus-visible{outline:2px solid var(--signal)}.backRoom{position:fixed;z-index:42;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));color:#eeede8;background:#0d0d0d;border:1px solid #64645f;font-size:13px;padding:9px 13px;opacity:.9}.backRoom:hover{color:#ff6840}body:not(:has(#jt-room)) .backRoom{display:none}.credit .backTopic{color:var(--signal)}.narrow .credit .backTopic{font-size:19px;padding-block:0}.focus .backTopic{display:none}'
 document.head.append(css)
 const link=cls=>{const a=document.createElement('a');a.href='./';a.className='backTopic '+cls;a.textContent='← 目录';a.setAttribute('aria-label','返回物理化学主题目录');return a}
 document.body.append(link('backRoom'))
 const nav=()=>{
  const el=document.querySelector('#foot .credit')
  if(!el||el.querySelector('.backTopic'))return
  if(el.firstChild?.nodeType===3)el.firstChild.nodeValue=el.firstChild.nodeValue.replace(/^物理化学/,'')
  el.prepend(link(''))
 }
 nav()
 new MutationObserver(nav).observe(document.querySelector('#foot'),{childList:true})
})();

