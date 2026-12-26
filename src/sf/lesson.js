(()=>{'use strict';
const DATA={"edition":"public"};
const ASSETS={"flow-base":"assets/flow-base.e2d95e1d61496820.png","flow-front":"assets/flow-front.f55741567e1e0eda.png","flow-rotor":"assets/flow-rotor.23ab6d46b1deb4c0.png","flow-cover":"assets/flow-cover.f45c7f18277539d4.png","reactor-base":"assets/reactor-base.f5803f81fed62ddc.png","reactor-cover":"assets/reactor-cover.9e3d95a4d5126264.png"};
const TEXT=[null,["上一节中，气体流经节流阀时焓保持不变。若把节流阀换成一台转动的涡轮机，这个结论还成立吗？","上节看的是气体穿过多孔塞。这次把视野拉远，先看整条连续生产的管线。哪几种能量可以进出这段管线？"],["各取一千克物料，暂不计动能和势能变化。先猜焓变方向，再选出焓变绝对值最大的一台。","三份物料各取一千克。负的热量表示物料向外放热，负的轴功表示设备向外做功。先留下自己的判断，之后再推算。"],["先在同一截面反复读数，再跟着一小团物料流向下游。两种观察会得到一样的结果吗？","下一秒进入设备的物料，已经不是上一秒的那一份了。我们说的稳定，究竟是指哪里稳定？"],["拖动橙点，跟着物料走。再守住入口和出口，看两支温度计的读数会不会随时间变化。","让一位同学站在入口，另一位站在出口。两人的读数各自不动，但读数并不相同。跟着橙点走的人却经历了温度变化。"],["固定两道截面，点亮入口和出口。逐一辨认穿过控制边界的物料、热量和功。","把两个截面之间的设备圈起来。物料跨过边界，热可以穿过器壁，功还能通过转轴传递。设备里的总质量和总能量都不随时间积累。"],["跟随同一份物料从入口到出口，除了热力学能，还要把流速和高度的变化算进去。","跟踪一份质量为 m 的物料。热力学能与物料的状态有关，整股物料还可能加速，也可能被抬高。三笔加起来，才是总能量的改变。"],["比较两台正有物料流过的设备。哪一台处于稳流？只看进出质量相等，够不够？","在同一位置重复读数。第一幅图两条线不重合，但各自是水平线。第二幅图两处温度都随时间上升，进出质量相等也不能使它成为稳流。"],["上游物料把这一段推入设备。它离开时，又是谁在推动前方的物料？","跟踪这一段流体。上游流体要把它推入设备，离开时它又要推开下游流体。两端都发生了力和位移。"],["让同一体积的物料穿过不同截面积的入口，观察推力和位移各自怎么变化。","同一体积通过两种截面。压力给定时，面积放大一倍，力扩大一倍，推进距离恰好减半。两者相乘，面积就消去了。"],["这次换到出口，跟着选中的物料，判断外界施加的力与物料位移是否同向。","选中的物料向右离开，右边的流体给它一个向左的力。外界对这段物料做负功。压力用正值，负号来自力和位移的方向。"],["每次取一千克物料。切换工况，比较入口和出口两处压力与体积的乘积。","入口和出口的质量相同，体积却未必相同。分别算压力乘体积，再相减。出口压力变小，不足以说明流动功合计就一定为正。"],["从力乘位移出发，分别算出两端的流动功，再计入经由转轴传递的功。","上游和下游流体分别对所选物料做功。如果设备还有一根转轴，通过它传来的功要另记。教材把外界输入系统的功规定为正。"],["把两端的流动功移到状态量一侧，观察哪个压力应与哪个体积配在一起。","让两端的压力体积项回到各自所属的状态。出口组成 H₂，入口组成 H₁。式子一旦用焓来写，右端只留下热和轴功。"],["先估算动能和势能的变化，再判断这两项能否省略。","一千克物料，热与轴功合计十千焦。把出口流速从二十调到二百米每秒，动能增加十九点八千焦。即使不升高，焓变也会由正转负。"],["把同一个能量方程分别用到反应器、涡轮机和节流阀上。每次划掉一项，都要说出理由。","先认设备与环境的边界，再看什么穿过边界。反应器的管壁、涡轮机的转轴、节流阀的狭窄流道，分别提示我们要检查什么？"],["沿着反应物料通道划定边界，逐项核查，找出其中不需要的条件。","管内没有轴，进出口速度相近，升降高度带来的势能差很小。这样，反应物流的焓变就近似等于它吸收的热。整个推导都没有要求两端压力相同。"],["对照反应器剖面，先分清反应气体和载热体的路径，再判断哪一边失去热量。","把反应气体作为系统时，热从管内传向管外。改把载热体作为系统，同一笔热量变成正值。流体各有进出口，彼此没有混合。"],["拖动工作点，尝试让传入的热量恰好抵消输出的轴功，再换一组读数验证。","现在让设备吸热，也对外做功。沿对角线移动，吸收的热恰好补足输出的轴功。原点和斜线上别的点都可等焓，传能方式却不同。"],["同样绝热，依次换成涡轮机、节流阀和喷嘴。每次焓变都一样吗？","涡轮机向外输出轴功，给定条件下焓下降。节流阀无轴功，动能和势能变化可忽略，才得到上一节的等焓结论。喷嘴则把焓降转为动能增加。"],["逐句找出成立的条件。作答后，可返回对应证据所在的那一幕核对。","判断前，先找出句子里被省掉的条件。说出一个反例，往往比背一遍公式更能解释自己为什么改判。"],["先核对焓变方向，再读出数值，看哪台设备的焓变绝对值最大。","三台设备分别是负三十六、负二十四和零千焦。第一台靠热量流出，第二台靠轴功输出，第三台在题设下等焓。判断焓变，先把跨过边界的能量逐一核对。"]];
const webEdition=DATA.edition==='public'
const titles=["", "稳流过程", "流得一样稳，焓变也一样吗？", "流动中，什么保持不变？", "盯住截面，还是跟着物料走？", "边界该画在哪里？", "物料流过时，能量怎样变化？", "稳流等于静止吗？", "是谁把物料推进设备的？", "入口这一段位移怎么变？", "出口的功，由谁付出？", "两端的流动功会抵消吗？", "轴功之外，还有哪两笔功？", "流动功怎样并入焓？", "哪两项真的可以忽略？", "换一台设备，结论还成立吗？", "反应器必须保持恒压吗？", "热量从哪条通道离开？", "怎样让焓变恰好为零？", "绝热时，焓就不变吗？", "判断三句话", "回到三台设备"]
const notes=[
 null,
 [
  30,
  "沿管路依次指出换热器和涡轮机。",
  "绝热只表示没有热交换。",
  "先猜三台设备的焓变。"
 ],
 [
  60,
  "分别选择增减，再选变化幅度最大的一行。",
  "题中的三组数都是课堂设值。",
  "先把稳流这两个字讲清楚。"
 ],
 [
  35,
  "让学生用手比出一条固定截面。",
  "固定截面和固定物料要分开。",
  "换两种观察方式。"
 ],
 [
  85,
  "在半程暂停，拖回入口，再拖到出口。",
  "两端温度是示范读数，途中未给温度分布。",
  "画一条不跟着物料走的边界。"
 ],
 [
  80,
  "点亮两个截面，核对一进一出的质量流率。",
  "负号在这里表示流出，不能理解成负质量。",
  "跟同样多的物料算一次能量变化。"
 ],
 [
  100,
  "逐步展开式 (2.12.1) 和 (2.12.2)。",
  "先平方后相减，顺序不能颠倒。",
  "做一次判断，区分时间变化和位置变化。"
 ],
 [
  55,
  "先选甲乙，再核对理由。",
  "甲的其余状态量也不随时间变。乙只凭温度的变化就能判断。",
  "能量随物料穿过边界，功是怎样传过去的？"
 ],
 [
  35,
  "用两只手分别表示前后两段流体。",
  "没有实体活塞也存在流动功。",
  "先算入口这一笔。"
 ],
 [
  65,
  "保持体积四升，把面积从二调到四平方分米。",
  "一升等于一立方分米。",
  "把视角移向出口。"
 ],
 [
  60,
  "先揭示方向，再算数值。",
  "改变研究对象，功的正负号也要重新判断。",
  "把两端的功相加。"
 ],
 [
  80,
  "锁定工况甲，再切换到乙和丙，比较零点。",
  "两端的体积都对应同一质量，工况只是算术示例。",
  "流动功之外，别漏掉设备的轴。"
 ],
 [
  80,
  "推进到式 (2.12.3)，指出两个符号的来源。",
  "涡轮机输出轴功，对物料而言是负值。",
  "把总功代回第一定律。"
 ],
 [
  100,
  "观察移项变号，倒退一步再合并。",
  "用焓后再加一次流动功会重复计算。",
  "动能和势能真的小吗？"
 ],
 [
  70,
  "先让高差为零，比较两个速度，再改变高度。",
  "能否忽略取决于量级和允许的误差。",
  "拿同一个式子走进真实设备。"
 ],
 [
  30,
  "指出反应气体的入口和出口。",
  "按条件删项，不按设备名称背公式。",
  "先看反应器。"
 ],
 [
  80,
  "逐项检查条件，再打开调平练习。",
  "流动功已经并入焓，不能套用封闭系统的判据。",
  "看热量究竟穿过哪一层壁。"
 ],
 [
  85,
  "合上外壳，再打开。变更系统，看符号翻转。",
  "移热量不能直接称作标准反应焓。",
  "另换一台既能吸热又能输出轴功的设备。"
 ],
 [
  90,
  "锁定原点，再试四十和四十。撤销后读回。",
  "纵轴是输出大小，代入时轴功取负。图中只考察第一定律。",
  "再去掉热交换，看焓是否必然不变。"
 ],
 [
  75,
  "切换三种装置，先猜后揭晓。",
  "喷嘴是迁移练习。涡轮机讨论的是绝热情况。",
  "判断三个容易混淆的说法。"
 ],
 [
  65,
  "逐句选择、揭晓、回看，再回到本题。",
  "选对还需要能解释原理。",
  "回到最初的三台设备。"
 ],
 [
  65,
  "分三步揭晓。请一位学生重述自己的改判理由。",
  "这些是每份一千克物料的焓变，不是功率。",
  "若只知道稳流和绝热，还缺哪些条件才能判断焓变？"
 ]
]
const questions=[
 [
  "稳流",
  1,
  "节流阀和稳流有什么关系？",
  "节流阀在稳定运行时是稳流设备的一种。再满足绝热、无轴功及机械能变化可忽略等条件，才得到等焓。"
 ],
 [
  "设备",
  2,
  "为什么表中有负的热量和轴功？",
  "本课按物料得到能量为正。向外放热写成负热量，向外输出轴功也写成负值。"
 ],
 [
  "稳流",
  3,
  "稳流时每个分子的速度都一样吗？",
  "稳流描述宏观截面性质随时间不变，不要求分子以同一速度运动。"
 ],
 [
  "稳流",
  4,
  "稳流能有温差吗？",
  "能。固定入口和固定出口可以保持不同的温度。"
 ],
 [
  "稳流",
  4,
  "橙点跑得多快就是流速吗？",
  "不是。橙点给出路径与先后次序。计算平均流速还要知道截面处的体积流量与面积。"
 ],
 [
  "稳流",
  5,
  "为什么边界固定，物料却能通过？",
  "控制体是一块选定的空间。固定边界可以允许质量和能量交换。"
 ],
 [
  "稳流",
  5,
  "流入与流出相等的是体积还是质量？",
  "稳流单进单出时质量流率相等。两端密度不同，体积流率可不同。"
 ],
 [
  "能量",
  6,
  "u 与 U 是同一个量吗？",
  "小写 u 是截面流速，单位是米每秒。大写 U 是热力学能，单位是焦耳。"
 ],
 [
  "能量",
  6,
  "Δu² 为什么不是速度差的平方？",
  "动能取决于每一端的速度平方，所以要先平方后相减。速度下降时差值可为负。"
 ],
 [
  "稳流",
  7,
  "只有进出等量能否证明稳流？",
  "不能。若物料持续升温，截面状态还在随时间改变。"
 ],
 [
  "功与焓",
  8,
  "看不见活塞，功从哪里来？",
  "上游流体通过压力把所选物料推入系统，物料在出口处需要推开下游流体。"
 ],
 [
  "功与焓",
  9,
  "为什么面积不出现在流动功的结果里？",
  "力为 pA，推进长度为 V/A。两者相乘，A 消去。"
 ],
 [
  "功与焓",
  10,
  "出口的压力为负吗？",
  "压力仍为正。负号来自所选物料受到的力与物料位移方向相反。"
 ],
 [
  "功与焓",
  11,
  "怎样快速检查单位？",
  "1 kPa 乘 1 L，相当于一千帕乘千分之一立方米，等于 1 J。"
 ],
 [
  "功与焓",
  11,
  "入口和出口质量相等，流动功相消吗？",
  "只在两端 pV 相等时相消。相同质量并不确定压力与体积的乘积。"
 ],
 [
  "功与焓",
  12,
  "轴功和流动功怎么分？",
  "轴功通过转轴交换。流动功由两端流体的推挤产生，和物料穿越边界有关。"
 ],
 [
  "功与焓",
  13,
  "改写成焓以后，流动功去哪儿了？",
  "它和热力学能合并到 H = U + pV 中。右侧不能重复加一次流动功。"
 ],
 [
  "能量",
  14,
  "可以直接略去动能和势能吗？",
  "先比较量级。流速很高或高度差很大时，必须先算再判断。"
 ],
 [
  "设备",
  15,
  "同一方程为什么会给出不同结果？",
  "不同设备交换能量的方式不同。每次简化都必须指出哪些项为零，哪些只是在本次允许的误差内可略。"
 ],
 [
  "设备",
  16,
  "为什么反应器不需要恒压？",
  "流动功已计入焓。无轴功且动能、势能变化可忽略时，就有 ΔH ≈ Q。"
 ],
 [
  "设备",
  17,
  "放热反应的出口一定更热吗？",
  "单凭反应放热还无法判断。要联系移出的热量、组成和物性，才能由出口焓求温度。"
 ],
 [
  "设备",
  17,
  "为什么载热体得到正的热量？",
  "在忽略设备散热时，反应物料放出的热穿过管壁进入载热体，两者符号相反。"
 ],
 [
  "能量",
  18,
  "等焓一定绝热吗？",
  "并不一定。在整体机械能不变时，传入热量可恰好抵消输出轴功。这只是能量条件。"
 ],
 [
  "设备",
  19,
  "绝热涡轮机输出 24 kJ，轴功怎样代入？",
  "物料对外做功，代入 −24 kJ。忽略动能和势能变化时焓减少 24 kJ。"
 ],
 [
  "设备",
  19,
  "为什么喷嘴的焓会下降？",
  "喷嘴绝热、无轴功且位差可忽略时，焓降用于增加流体的整体动能。"
 ],
 [
  "能量",
  20,
  "稳流绝热功与封闭系统绝热功一样吗？",
  "忽略动能、势能变化时，封闭系统得到的绝热功等于热力学能变，稳流的绝热轴功等于焓变。"
 ],
 [
  "设备",
  21,
  "怎样得到功率？",
  "把每千克物料对应的轴功乘以质量流率。若单位分别为 kJ/kg 和 kg/s，所得功率单位为 kW。"
 ]
]
const topics=['当前内容','全部',...new Set(questions.map(q=>q[0]))]
const sourceNotes=[
 null,
 "教材第 80、84 页。上节看的是气体穿过多孔塞。这次把视野拉远，先看整条连续生产的管线。哪几种能量可以进出这段管线？ 绝热只表示没有热交换。",
 "教材第 83、84 页。三份物料各取一千克。负的热量表示物料向外放热，负的轴功表示设备向外做功。先留下自己的判断，之后再推算。 题中的三组数都是课堂设值。",
 "教材第 80、81 页。下一秒进入设备的物料，已经不是上一秒的那一份了。我们说的稳定，究竟是指哪里稳定？ 固定截面和固定物料要分开。",
 "教材第 80、81 页。让一位同学站在入口，另一位站在出口。两人的读数各自不动，但读数并不相同。跟着橙点走的人却经历了温度变化。 两端温度是示范读数，途中未给温度分布。",
 "教材第 80、81 页。把两个截面之间的设备圈起来。物料跨过边界，热可以穿过器壁，功还能通过转轴传递。设备里的总质量和总能量都不随时间积累。 负号在这里表示流出，不能理解成负质量。",
 "教材第 81、82 页。跟踪一份质量为 m 的物料。热力学能与物料的状态有关，整股物料还可能加速，也可能被抬高。三笔加起来，才是总能量的改变。 先平方后相减，顺序不能颠倒。",
 "教材第 81 页。在同一位置重复读数。第一幅图两条线不重合，但各自是水平线。第二幅图两处温度都随时间上升，进出质量相等也不能使它成为稳流。 甲的其余状态量也不随时间变。乙只凭温度的变化就能判断。",
 "教材第 82 页。跟踪这一段流体。上游流体要把它推入设备，离开时它又要推开下游流体。两端都发生了力和位移。 没有实体活塞也存在流动功。",
 "教材第 82 页。同一体积通过两种截面。压力给定时，面积放大一倍，力扩大一倍，推进距离恰好减半。两者相乘，面积就消去了。 一升等于一立方分米。",
 "教材第 82 页。选中的物料向右离开，右边的流体给它一个向左的力。外界对这段物料做负功。压力用正值，负号来自力和位移的方向。 改变研究对象，功的正负号也要重新判断。",
 "教材第 82 页。入口和出口的质量相同，体积却未必相同。分别算压力乘体积，再相减。出口压力变小，不足以说明流动功合计就一定为正。 两端的体积都对应同一质量，工况只是算术示例。",
 "教材第 82 页。上游和下游流体分别对所选物料做功。如果设备还有一根转轴，通过它传来的功要另记。教材把外界输入系统的功规定为正。 涡轮机输出轴功，对物料而言是负值。",
 "教材第 82、83 页。让两端的压力体积项回到各自所属的状态。出口组成 H₂，入口组成 H₁。式子一旦用焓来写，右端只留下热和轴功。 用焓后再加一次流动功会重复计算。",
 "教材第 82、83 页。一千克物料，热与轴功合计十千焦。把出口流速从二十调到二百米每秒，动能增加十九点八千焦。即使不升高，焓变也会由正转负。 能否忽略取决于量级和允许的误差。",
 "教材第 83、84 页。先认设备与环境的边界，再看什么穿过边界。反应器的管壁、涡轮机的转轴、节流阀的狭窄流道，分别提示我们要检查什么？ 按条件删项，不按设备名称背公式。",
 "教材第 83 页。管内没有轴，进出口速度相近，升降高度带来的势能差很小。这样，反应物流的焓变就近似等于它吸收的热。整个推导都没有要求两端压力相同。 流动功已经并入焓，不能套用封闭系统的判据。",
 "教材第 83 页。把反应气体作为系统时，热从管内传向管外。改把载热体作为系统，同一笔热量变成正值。流体各有进出口，彼此没有混合。 移热量不能直接称作标准反应焓。",
 "教材第 83 页。现在让设备吸热，也对外做功。沿对角线移动，吸收的热恰好补足输出的轴功。原点和斜线上别的点都可等焓，传能方式却不同。 纵轴是输出大小，代入时轴功取负。图中只考察第一定律。",
 "教材第 83、84 页。涡轮机向外输出轴功，给定条件下焓下降。节流阀无轴功，动能和势能变化可忽略，才得到上一节的等焓结论。喷嘴则把焓降转为动能增加。 喷嘴是迁移练习。涡轮机讨论的是绝热情况。",
 "教材第 81、83、84 页。判断前，先找出句子里被省掉的条件。说出一个反例，往往比背一遍公式更能解释自己为什么改判。 选对还需要能解释原理。",
 "教材第 83、84 页。三台设备分别是负三十六、负二十四和零千焦。第一台靠热量流出，第二台靠轴功输出，第三台在题设下等焓。判断焓变，先把跨过边界的能量逐一核对。 这些是每份一千克物料的焓变，不是功率。"
]

const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)], page=$('#page'),stage=$('#stage'),layer=$('#layer'),hud=$('#hud'),foot=$('#foot')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),pad=n=>String(n).padStart(2,'0'),clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const signs=['增大','不变','减小'],opening=['heat','work','valve'],names={heat:'反应器',work:'涡轮机',valve:'节流阀'}
const samples=[[-36,0],[0,-24],[0,0]],chapters=['稳流与能量','流动功与焓','设备与条件'],ends=[7,14,20],starts=[3,8,15],chapter=p=>p<8?0:p<15?1:2
const results=['固定截面的状态不随时间变，各截面之间可以不同。','流动功并入焓，轴功仍单独计入。','能否等焓，还要逐项检查热、轴功、动能和势能。']
const init=()=>({p:1,frozen:false,guess:{},most:'',done:[false,false,false],show:[false,false,false],step:{},s:0,forces:0,entered4:false,check7:{},area:2,vol:4,po:200,outvol:5,g:'A',lock:'',p11:200,unit:'kJ',speed:20,rise:1,unit14:'kJ',sum:-1,x17:36,chem:'gas',airP:20,airT:40,compare:null,book:false,air19:0,t19:24,quiz:{},revealed:{},back:0,vector:false})
let S=init(),scale=1,mobile=false,overlay='',filter='当前内容',timer=0,playing=false,raf=0,dragObj=null,edit='',lastP=0,airUndo=[]
const st=(p=S.p)=>S.step[p]||0,steps={5:2,6:5,7:2,9:1,10:2,11:1,12:4,13:4,14:1,16:3,17:2,18:1,19:1,20:3,21:3}
const fmt=(x,d=1,plus=true)=>{let a=Number(Math.abs(x).toFixed(d));return a===0?'0':(x<0?'−':plus?'+':'')+a.toFixed(d)}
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
const limits={area:[1,5,1,'dm²',1],vol:[1,5,1,'L',1],po:[100,600,0,'kPa',3],outvol:[1,8,1,'L',1],p11:[100,600,0,'kPa',3],speed:[1,300,0,'m/s',3],rise:[0,200,0,'m',3],x17:[0,72,0,'kJ',2],airP:[0,80,0,'kJ',2],airT:[0,80,0,'kJ',2],t19:[1,64,0,'kJ',2]}
function drum(k){
 let [lo,hi,d,u,width]=limits[k],s=S[k].toFixed(d).padStart(width+(d?1+d:0),'0')
 if(edit===k)return `<div class="drum"><input type="number" min="${lo}" max="${hi}" step="${10**(-d)}" aria-label="输入${u}" value="${S[k]}" id="num">${u}${btn('确定','commit',false,'edit')}</div>`
 return `<div class="drum">${[...s].map((v,i)=>v==='.'?'.':`<button class="digit" data-digit="${k}" data-inc="${10**(width-i-1+(i>width?1:0))}" aria-label="${u} 第${i+1}位" title="滚轮或上下拖动这一位，单击可输入">${v}</button>`).join('')}<small>${u}</small>${btn('输入','edit:'+k,false,'edit')}</div>`
}
function setVal(k,v,remember=false){
 if(limits[k]){
  if(!isFinite(v))return
  let [lo,hi,d]=limits[k];v=+clamp(v,lo,hi).toFixed(d)
 }
 if(remember&&['airP','airT'].includes(k))memAir()
 S[k]=v
 if(k==='g'){S.p11=({A:200,B:400,C:500})[v];S.step[11]=0}
 if(k==='chem')S.step[17]=0
 if(k==='air19'){S.step[19]=0}
}
function memAir(){airUndo.push([S.airP,S.airT,S.compare,st(18),S.book]);if(airUndo.length>60)airUndo.shift()}
function undoAir(){if(airUndo.length)[S.airP,S.airT,S.compare,S.step[18],S.book]=airUndo.pop()}
function answerBox(label,value,show,act='reveal'){
 return `<div class="window" data-double="${act}">${group(label,btn(show?'遮住':'揭晓',act,false,show?'':'major'))}<div class="readout">${show?value:blank}</div></div>`
}

let waitingForRig=false
const streamPath='M68 70 H320 A52 52 0 0 1 372 122 V290 A52 52 0 0 0 424 342 H732 C764 342 778 326 820 326 A104 104 0 0 1 923.305 418 C923.768 426 928 430 936 430 H1132'
/* NATIVE_FIGURES */
const useArt=(id,attr='')=>`<use href="#img-${id}" ${attr}/>`
const paint=(str,c="var(--signal)")=>`<g style="color:${c}">${str}</g>`
function flowLine(){
 return path(streamPath,53,'currentColor')+path(streamPath,48,'var(--paper)')+rect(292,120,160,172,'var(--white)',3)+seq(6,i=>line(315+i*23,135,315+i*23,277,4))+dot(820,430,122,'var(--white)',4)+seq(12,i=>`<g transform="rotate(${i*30} 820 430)">${path('M820 414 Q811 373 842 329 L868 342 Q838 351 827 413Z',2,'currentColor','var(--fill)')}</g>`)+dot(820,430,24,'var(--paper)',4)
}
function flowRig(v=S.s,mode='track'){
 const track=mode==='track',port=mode==='boundary', heat=mode==='heat'
 let art=S.vector?flowLine():'<g class="draftRig">'+flowLine()+'</g><g class="readyRig">'+useArt('flow-base')+useArt('flow-rotor',`class="flowRotor" transform="rotate(${v*360} 820 430)"`)+useArt('flow-front')+'</g>'
 const actionPort=(i,x,y)=>{
  const on=port&&(S.forces&i)
  let side=`<g ${port?'role="button" tabindex="0" data-a="force:'+i+'" aria-label="截面 '+i+'"':'pointer-events="none"'}>${rect(x-44,y-58,88,116,'transparent',0)+line(x,y-48,x,y+48,5)+txt(x,y+89,'截面 '+i,'lab')}</g>`
  return on?paint(side):side
 }
 let a=art
 a+=txt(506,105,'换热器','lab','start')+line(488,110,426,150,1.5)+txt(833,207,'涡轮机','lab')+line(833,218,833,289,1.5)
 a+=paint(arrow(145,216,284,216,4)+txt(210,199,'Q','var')+line(820,430,1052,545,4)+path('M1052 545L1017 542L1029 519Z',0,'currentColor','currentColor')+txt(1072,552,'轴功','lab','start'))
 if(port){
  a+=path('M68 11H460V43H482V244H670V285H996V359H1132V490H1002V586H635V416H257V134H68Z',2.5,'var(--signal)','none','10 9')
  if(S.forces&1)a+=paint(arrow(78,70,206,70,4)+txt(174,124,'物料流入','lab'))
  if(S.forces&2)a+=paint(arrow(1006,430,1126,430,4)+txt(1024,383,'物料流出','lab'))
 }
 if(track){
  a+=path(streamPath,2,'var(--signal)','none','8 9')
  a+=`<path class="flow-path" d="${streamPath}" data-drag="trace" stroke="transparent" fill="none" stroke-width="80"/>
   <g data-drag="trace" class="flow-marker">${dot(0,0,40,'transparent',0)+paint(dot(0,0,27,'none',3,'9 6'))+dot(0,0,5.5,'var(--signal)',1.5)}</g>`
 }
 if(heat)a+=useArt('flow-cover')
 a+=actionPort(1,68,70)+actionPort(2,1132,430)
 return svg(1200,600,a,'class="flowArt" aria-label="物料从上方入口经换热器和涡轮机到达下方出口"')
}
function placeMarker(){
 for(const root of $$('.flowArt')){
  const marker=$('.flow-marker',root),route=$('.flow-path',root)
  if(!route||!marker)continue
  const p=route.getPointAtLength(S.s*route.getTotalLength())
  marker.setAttribute('transform',`translate(${p.x} ${p.y})`)
 }
}
function trackLabel(pos){
 const state=pos<25?'入口管段':pos<37?'换热段':pos<65?'连接管段':pos<87?'涡轮段':'出口管段'
 return state+'　'+pos.toFixed(0)+'%'
}
function flowExperiment(p){
 let a=p===4, pos=S.s*100
 const side=a?`<div class="between"><b>跟随物料</b><output class="flowMeter">${trackLabel(pos)}</output></div>
 <div>${slider('s',0,1,.002,'沿管路追踪')}<div class="between">${[0,.5,1].map((v,i)=>btn(['入口','途中','出口'][i],'stop:'+v,S.s===v)).join('')}</div></div>
 <div class="window"><small>两支固定温度计　/　示例</small><div class="readout">300 K　→　340 K</div></div>
 <p>同一时刻，两处读数不同。过一会儿再看，各处仍是原来的读数。</p>
 <div class="between">${btn(playing?'暂停':S.s===1?'重播':'播放','play',false,'major')}${btn('观察截面','macro')}${btn(S.vector?'实物':'线图','vector')}</div>`:
 `<div class="between"><b>固定控制体</b>${btn('教材图解','scan:1')}</div>
 <div class="group">${[1,2].map(i=>btn((i===1?'入口':'出口')+'　'+i,'force:'+i,!!(S.forces&i))).join('')}</div>
 ${[1,2].map(i=>`<div class="window"><small>截面 ${i}　/　单位时间</small><div class="readout">${S.forces&i?(i===1?'＋':'−')+'2 kg/s':blank}</div></div>`).join('')}
 <p>${S.forces===3?'一进一出，质量没有积累。热、轴功和物料携带的能量也穿过边界。':'虚线围住的是固定空间。点两端的截面，核对物料收支。'}</p>
 <div class="between">${btn('观察截面','macro')}${btn(S.vector?'实物':'线图','vector')}${btn('推导能量式 →','go:6',false,'major')}</div>`
 return frame(p,grid(plot(flowRig(S.s,a?'track':'boundary'),a?'拖动管内的橙点。路径进度仅用于追踪，不表示流速。':'虚线为控制边界。本图吸热，向外输出轴功，W轴 < 0。'),side))
}
function macro(){
 return `<section class="panel origBox"><div class="between"><h2>截面特写　/　同一位置，连续取样</h2>${btn('关闭　Esc','close')}</div>
 <div class="macro flow-macro">${svg(820,320,rect(42,83,736,146,'var(--paper)',3)+rect(42,82,736,16,'url(#hatch)')+rect(42,214,736,16,'url(#hatch)')+seq(45,i=>`<circle cx="${68+(i*51)%652}" cy="${109+(i*39)%98}" r="5" fill="currentColor" style="animation-delay:-${i*.119}s" class="micro-dot"/>`)+paint(line(410,57,410,250,5)+txt(410,42,'固定截面　Aₛ','lab'))+arrow(95,279,340,279,2)+txt(460,286,'流速  u','var'))}</div>
 <p>同一时刻，穿过截面的物料在更替。取一小段时间，流过的体积等于截面积乘以平均流速再乘以时间。</p>
 <div class="between"><b class="math">u = V̇ / Aₛ</b><small>示意点只表示流动方向</small>${btn('看两端的流动功 →','go:9')}</div></section>`
}
function stopPlay(){cancelAnimationFrame(raf);playing=false}
function playTo(end=1){
 stopPlay();if(S.s===1&&end===1)S.s=0
 let t0=performance.now(),s0=S.s;playing=true
 if(reduce.matches){S.s=end;stopPlay();draw();return}
 draw()
 function step(t){
  if(!playing||S.p!==4)return
  let u=clamp((t-t0)/(Math.abs(end-s0)*5400||1),0,1)
  S.s=s0+(end-s0)*u
  if(u>=1){S.s=end;stopPlay();draw();return}
  placeMarker()
  $('.flowRotor',page)?.setAttribute('transform','rotate('+(360*S.s)+' 820 430)')
  $('.flowMeter',page).textContent=trackLabel(100*S.s)
  $('[data-slider=s]',page).value=S.s
  for(const b of $$('[data-a^="stop:"]',page))b.classList.toggle('sel',+b.dataset.a.slice(5)===S.s)
  raf=requestAnimationFrame(step)
 }
 raf=requestAnimationFrame(step)
}
function reactorArt(cover=false,focus='both'){
 let base=useArt('reactor-base')
 let channel=(x,y,end)=>paint(arrow(x,y,x,end,4,'16 8'))
 let a=cover?'':(focus!=='shell'?[230,320,410].map(x=>channel(x,543,255)).join('')+paint(arrow(525,648,366,648,4)+arrow(320,150,320,49,4)):'')+
 (focus!=='gas'?[196,275,365,444].map(x=>`<g style="color:var(--soft)">${arrow(x,497,x,282,3,'10 6')}</g>`).join('')+arrow(60,556,147,556,4)+arrow(470,222,586,222,4):'')
 return svg(640,820,base+(cover?useArt('reactor-cover'):a),'class="reactorArt" aria-label="催化反应器剖面，气体从右下进入管内，载热体在管外流过"')
}

// § 2.12, textbook pp. 81–83. The key of a token is independent of its side,
// sign and highlighting. A mobile line break is never a new equation state.
const steadyProof=(()=>{
 const v=(s,n='')=>'<i>'+s+'</i>'+(n!==''?'<sub>'+n+'</sub>':'')
 const du='Δ'+v('U'),dh='Δ'+v('H'),de='Δ'+v('E'),uSq='Δ'+v('u')+'<sup>2</sup>',dz='Δ'+v('z')
 const squared=n=>v('u')+'<span class="proof-indices"><sup>2</sup><sub>'+n+'</sub></span>'
 const area=v('A','s,1'),shaft=v('W','轴'),flow=n=>v('W','流'+(n?','+n:''))
 const pv=n=>v('p',n)+v('V',n),half=frac('1','2'),mass=v('m'),gravity=v('mg')
 const speedDiff=squared(2)+' − '+squared(1)
 const heatSign='以物料为系统。吸热时 Q 为正，放热时 Q 为负。'
 const shaftSign='外界通过轴对物料做功取正，物料通过轴对外做功取负。'
 const energySign='总功 W 包括轴功和两端流动功。外界对物料做功为正。'
 const sections={
  6:{
   cue:'跟随质量为 m 的物料，从截面 1 到截面 2。按住式中的量，查看它代表什么。',
   tail:'大写 U 表示热力学能，小写 u 表示流速。各项均为这份物料的能量，单位为 J。',
   steps:[
    ['给同一份物料列能量收支。','入口与出口',v('E',2)+' = '+v('E',1)+' + '+v('Q')+' + '+v('W'),
     '物料进入时带有能量。它在途中吸收的热量和得到的功，都要计入离开时的总能量。'],
    ['把入口能量移到左边。','末态减始态',de+' ≡ '+v('E',2)+' − '+v('E',1),
     '两端取同样的质量，位能也用同一个基准面。入口能量移过等号后，前面出现负号。'],
    ['用总能量的改变量表示两端之差。','式 (2.12.1)',de+' = '+v('Q')+' + '+v('W'),
     '稳流时，设备内没有能量积累。物料却可能一边流动，一边和环境交换能量。'],
    ['把总能量分成热力学能、整体动能和整体势能。','三项能量',v('E')+' = '+v('U')+' + '+half+mass+v('u')+'<sup>2</sup> + '+v('mgz'),
     '温度、压力等状态量影响热力学能。物料整体运动和所处高度对应另外两项。'],
    ['分别代入两个截面上的流速和位高。','式 (2.12.2)',uSq+' ≡ '+speedDiff,
     '先分别求两个流速的平方，再用出口值减去入口值。若出口更慢，这一差值就会是负数。'],
    ['把三项变化代回第一定律。','平方差',uSq+' ≠ (Δ'+v('u')+')<sup>2</sup><span class="proof-qualifier">一般情形</span>',
     '流速从 3 m/s 降到 2 m/s，平方差是 4 − 9 = −5 m²/s²。若先求差再平方，会得到 +1 m²/s²。']
   ]
  },
  12:{
   cue:'从截面 1 的压力和面积出发，算出推动这份物料所做的功。',
   tail:'两个截面各用当地的压力和体积。V₁、V₂ 都对应同一质量 m，不代表体积流量。',
   steps:[
    ['入口推力乘以推进距离。','入口推力',v('F',1)+' = '+v('p',1)+area,
     '把入口处的一段物料看作截面均匀的柱体。体积除以流通面积，得到这段物料的长度。'],
    ['约去分子和分母中的同一个截面积。','单位核对','Pa · m³ = N · m = J',
     '给定体积和压力时，截面越大，推力越大，推进距离越短。两者的乘积与截面积无关。'],
    ['再看出口。物料要推开下游的流体。','功的正负',flow(2)+' = −'+pv(2),
     '入口处，外界的推力与物料位移同向。出口处，下游流体对物料的力与位移反向。'],
    ['将入口和出口两笔流动功相加。','两端合计',flow('')+' = '+flow(1)+' + '+flow(2),
     '两笔功一正一负。即使入口压力较高，也要比较两个 pV 乘积，才能判断合计的符号。'],
    ['再加上通过机械轴传递的功。','式 (2.12.3)',v('W')+' = '+shaft+' + '+flow(''),
     '这里考虑轴功和流动功。即使设备没有转轴，仍需计算物料流进和流出时的功。']
   ]
  },
  13:{
   cue:'把两端的流动功代入能量式。留意每一项跨过等号时的符号。',
   tail:'使用焓以后，两端的流动功已经计入左边。右边只保留热量和轴功。',
   steps:[
    ['先写出这份物料的总能量变化。','能量收支',de+' = '+v('Q')+' + '+v('W'),
     '三个变化量都取出口减入口。右边的 W 暂时代表物料从外界得到的总功。'],
    ['将总功展开为轴功和两端的流动功。','代入式 (2.12.3)',v('W')+' = '+shaft+' + ('+pv(1)+' − '+pv(2)+')',
     '入口处外界推动物料，所以取正。出口处物料推开下游流体，所以取负。'],
    ['将两笔流动功移到左边。','移项',pv(2)+' − '+pv(1)+' = Δ('+v('pV')+')',
     '出口项由负变正，入口项由正变负。现在两项的顺序和热力学能一样，都是出口减入口。'],
    ['展开热力学能的变化，按截面分组。','焓的定义',v('H','i')+' ≡ '+v('U','i')+' + '+v('p','i')+v('V','i'),
     '出口一组是 H₂，入口一组是 H₁。入口组前面的负号作用于整组，展开后两个量都要减去。'],
    ['将两组能量之差写作焓变。','式 (2.12.4)',dh+' ≡ '+v('H',2)+' − '+v('H',1),
     '同一质量的物料从入口流到出口，焓、整体动能和整体势能的变化之和，等于吸收的热量与得到的轴功之和。']
   ]
  },
  16:{
   cue:'只跟随催化反应器中的反应物料。每消去一项，都说说这一步的依据。',
   tail:'载热体在反应管外流动。若热量由反应物料传给载热体，物料的 Q 为负。',
   steps:[
    ['从稳流能量式开始。','反应物料',dh+' = '+v('H',2)+' − '+v('H',1),
     '反应气体从管底进入，从管顶流出。进出物料的组成可以不同，计算两端焓时要分别使用各自的状态和组成。'],
    ['反应器没有通过轴与外界交换功。','条件一',shaft+' = 0',
     '反应管中没有转轴，轴功为零。物料仍在流动，两端流动功已经包含在焓内。'],
    ['比较流速，确认整体动能的变化可以忽略。','条件二',half+mass+'('+speedDiff+') ≈ 0',
     '如果进出口流速相近，先算动能差，再和所需的热量精度比较。删去这一小项后，等号改为约等号。'],
    ['位高差引起的势能变化也可以忽略。','条件三',gravity+'('+v('z',2)+' − '+v('z',1)+') ≈ 0',
     '在这些条件下，交换的热量近似等于物料的焓变。推导无需恒压，入口和出口压力可以不同。']
   ]
  }
 }
 // Algebra is defined by individual, stable atoms. The 's-' atoms move with
 // their term and can switch glyph exactly as the term crosses the equals sign.
 function equation(p,k){
  const term=(id,html,tip='',hot=false)=>
   '<span data-id="'+id+'" class="proof-token'+(hot?' hot':'')+'"'+
   (tip?' tabindex="0" data-tip="'+tip+'" aria-label="'+tip+'"':'')+'>'+html+'</span>'
  const sign=(id,value='+',hot=false)=>term('s-'+id,'<span class="proof-sign">'+value+'</span>','',hot)
  const eq=term('eq',p===16&&k>=2?'≈':'=')
  const run=(...parts)=>'<span class="proof-run">'+parts.join('')+'</span>'
  const q=term('q',v('Q'),heatSign,p===16&&k===3)
  const w=term('w',v('W'),energySign)
  const ax=term('ax',shaft,shaftSign,p===12&&k===4||p===16&&k===0)
  const QW=q+sign('w')+w
  const Qaxis=q+sign('w')+ax
  const U=term('U',du,'同一质量物料在两个截面的热力学能之差。',p===6&&k===5)
  const H=term('H',dh,'出口焓减去入口焓，已包括两端流动功。',p===13&&k===4||p===16&&k===3)
  const K=term('K',half+mass+uSq,'整体动能变化。Δu² 表示出口流速的平方减入口流速的平方。',p===16&&k===1||p===6&&k===5)
  const Z=term('Z',gravity+dz,'整体势能变化。两处高度都从同一基准面量起。',p===16&&k===2||p===6&&k===5)
  const motion=sign('K')+K+sign('Z')+Z
  const pvTerms=(n,hot=false)=>term('p'+n,v('p',n),n===1?'入口截面上的压力。':'出口截面上的压力。',hot)+
    term('V'+n,v('V',n),n===1?'质量为 m 的物料在入口所占的体积。':'同一质量的物料在出口所占的体积。',hot)
  const left=term('open1','('),right=term('close1',')')
  if(p===6){
   const initial=term('E1',v('E',1),'物料在截面 1 的总能量。',k===1)
   const final=term('E2',v('E',2),'物料在截面 2 的总能量。')
   const E=term('E',de,'出口总能量减去入口总能量。',k===2)
   const s=sign('E1',k===0?'':'−',k===1)
   if(k===0)return run(final,eq,s,initial,sign('q'),QW)
   if(k===1)return run(final,s,initial,eq,QW)
   if(k===2)return run(E,eq,QW)
   if(k===3)return run(E,eq,U,sign('K'),term('K','Δ'+v('E','k'),'物料整体平动动能的变化。',true),
                        sign('Z'),term('Z','Δ'+v('E','p'),'由位高改变引起的重力势能变化。',true))
   if(k===4)return run(E,eq,term('U','('+v('U',2)+' − '+v('U',1)+')','热力学能也称内能。'))+
    run(sign('K'),term('K',half+mass+'('+speedDiff+')','出口流速的平方减去入口流速的平方。',true))+
    run(sign('Z'),term('Z',gravity+'('+v('z',2)+' − '+v('z',1)+')','取出口高度减去入口高度，向上为正。',true))
   return run(E,eq,U,motion)+run(term('eq2','='),QW)
  }
  if(p===12){
   const i=term('flow1',flow(1),'环境向入口推入物料，对物料做正功。')
   const o=term('flow2',flow(2),'物料推开下游流体，环境对物料做负功。')
   const A='截面 1 的流通面积。推力和位移用的是同一个面积。'
   if(k===0)return run(i,eq,term('p1',v('p',1),'截面 1 的压力。'),term('area',area,A,true),
                      term('times','×'),frac(term('V1',v('V',1),'质量为 m 的物料在入口所占的体积。'),
                                         term('den',area,A,true)))
   const inlet=sign('in','+',k===1)+pvTerms(1,k===1)
   const outlet=sign('out','−',k===2)+pvTerms(2,k===2)
   if(k===1)return run(i,eq,inlet)
   if(k===2)return run(i,eq,inlet)+run(o,term('eq2','='),outlet)
   if(k===3)return run(term('flow',flow(''),'两端物料对系统做的流动功之和。'),eq,pvTerms(1),outlet)
   return run(w,eq,ax,sign('flow'),left,pvTerms(1),outlet,right)
  }
  if(p===13){
   if(k===0)return run(U,motion)+run(eq,QW)
   if(k===1)return run(U,motion)+run(eq,Qaxis,sign('in'),pvTerms(1,true),sign('out','−'),pvTerms(2,true))
   if(k===2)return run(U,sign('out','+',true),pvTerms(2,true),sign('in','−',true),pvTerms(1,true))+run(motion,eq,Qaxis)
   if(k===3){
    const h2=term('open2','(')+term('U2',v('U',2),'截面 2 处物料的热力学能。')+sign('out')+pvTerms(2)+term('close2',')')
    const h1=left+term('U1',v('U',1),'截面 1 处物料的热力学能。')+sign('add1')+pvTerms(1)+right
    return run('<span class="proof-pair">'+h2+'</span>',sign('in','−'),'<span class="proof-pair">'+h1+'</span>')+
           run(motion,eq,Qaxis)
   }
   return run(H,motion)+run(eq,Qaxis)
  }
  if(k===0)return run(H,motion)+run(eq,Qaxis)
  if(k===1)return run(H,motion)+run(eq,q)
  if(k===2)return run(H,sign('Z'),Z,eq,q)
  return run(H,eq,q)
 }
 function render(p){
  const k=st(p),section=sections[p],last=section.steps.length-1
  const [caption,ref,formula,description]=section.steps[k]
  const dots=seq(last+1,i=>btn('','step:'+i,k===i,k>i?'past':'',
   'aria-label="第 '+(i+1)+' 步，'+section.steps[i][0]+'" title="'+section.steps[i][0]+'"'+(i===k?' aria-current="step"':'')))
  const controls=(p===16?btn('动手调平 ↗','coach',false,'coach-invite'):'')+
    btn('← 上一步','minus',false,'',k?'':'disabled')+btn(k===last?'下一幕 →':'推导 →','plus',false,'major')
  const size={6:[51,51,54,46,43,44],12:[49,54,47,50,46],13:[45,42,42,40,45],16:[45,48,52,62]}[p][k]
  const board='<section class="panel board steady-proof"><div class="boardhead between">'+
   '<div class="segments group">'+dots+'</div><div class="group">'+controls+'</div></div>'+
   '<div class="row"><span class="chip">STEP '+(k+1)+' / '+(last+1)+'</span><span class="exprnote">'+caption+'</span></div>'+
   '<div class="expression proof-equation" data-proof="'+p+'.'+k+'" style="--proof-size:'+size+'px">'+equation(p,k)+'</div>'+
   '<div class="proof proof-explain"><div class="proof-ref"><strong>'+ref+'</strong>'+math(formula)+'</div>'+
   '<p>'+description+'</p></div><div id="tip" role="status" hidden></div></section>'
  return frame(p,board+hint(section.tail),section.cue)
 }

 // Take the on-screen position even when the previous move is still running.
 // A rapid reverse therefore starts where each term is currently visible.
 function snapshot(root){
  const out={}
  for(const el of $$('[data-id]',root)){
   const r=el.getBoundingClientRect()
   out[el.dataset.id]={el,x:r.left+r.width/2,y:r.top+r.height/2,
     font:parseFloat(getComputedStyle(el).fontSize),width:r.width}
  }
  return out
 }
 function capture(){
  const root=$('.proof-equation',page)
  if(!root||reduce.matches)return null
  const items=snapshot(root)
  for(const node of $$('[data-ghost]',root)){
   const now=$('.proof-sign:not([data-ghost])',node.parentElement)
   if(now&&+getComputedStyle(node).opacity>.5)now.textContent=node.textContent
   node.remove()
  }
  for(const animation of root.getAnimations({subtree:true}))animation.cancel()
  return {key:root.dataset.proof,items}
 }
 // One timeline for motion and both sign glyphs. The equals sign moves too,
 // so the intersection depends on both relative positions, not a fixed pause.
 function flipSign(item,previous,f,timing){
  const cur=$('.proof-sign',item.el)
  const fading=$('.proof-sign',previous.el)
  if(!cur||!fading||fading.textContent===cur.textContent)return
  fading.dataset.ghost=''
  fading.setAttribute('aria-hidden','true')
  item.el.append(fading)
  const dissolve=(a,b)=>[a,a,b,b].map((opacity,i)=>({opacity,offset:[0,f-.018,f+.018,1][i]}))
  cur.animate(dissolve(0,1),timing)
  fading.animate(dissolve(1,0),timing).onfinish=()=>fading.remove()
 }
 function morph(before){
  const root=$('.proof-equation',page)
  if(!root||!before||before.key===root.dataset.proof||reduce.matches)return
  // Let the host finish fitting portrait math before measuring destinations.
  queueMicrotask(()=>{if(root.isConnected)moveTerms(before,root)})
 }
 function moveTerms(before,root){
  const old=before.items
  // Reuse actual nodes for unchanged glyphs (including the fraction numerator).
  for(const el of $$('[data-id]',root)){
   const last=old[el.dataset.id]?.el
   if(last&&last.innerHTML===el.innerHTML){
    for(const attr of ['class','data-tip','aria-label','tabindex']){
     if(el.hasAttribute(attr))last.setAttribute(attr,el.getAttribute(attr))
     else last.removeAttribute(attr)
    }
    el.replaceWith(last)
   }
  }
  const next=snapshot(root)
  const [p,k]=root.dataset.proof.split('.').map(Number)
  const from=Number(before.key.split('.')[1])
  const exchange=(p===6&&from+k===1)||(p===13&&Math.min(from,k)===1&&Math.max(from,k)===2)
  const reduceArea=p===12&&from===0&&k===1
  const narrow=stage.classList.contains('narrow')
  const timing={duration:exchange?885:610,easing:'cubic-bezier(.34,.05,.24,1)',delay:reduceArea?265:0,fill:'backwards'}
  const r=page.getBoundingClientRect(),zoom=r.width/page.offsetWidth||1
  const center=root.getBoundingClientRect()
  const factor=center.width/(parseFloat(getComputedStyle(root).width)||1)||zoom
  const travel=(a,b)=>a&&b?Math.abs(a.x-b.x)+(narrow?Math.abs(a.y-b.y)*2:0):0
  function anchor(id,items){
   if(items[id])return items[id]
   if(p===6&&/^(E[12]|s-E1)$/.test(id))return items.E
   if(p===6&&id==='E')return items.E2
   if(p===13&&/^(U[12]?|[pV][12]|open[12]|close[12]|s-(in|out|add1))$/.test(id)){
    if(items.H)return items.H
    if(id==='U1'||id==='U2')return items.U
    if(id==='U')return items.U2
   }
   if(p===13&&id==='H')return items.U2||items.U
   if(p===13&&id==='ax')return items.w
   if(p===13&&id==='w')return items.ax
   if(p===12&&/^flow[12]$/.test(id))return items.flow
   if(p===12&&id==='flow')return items.flow1||items.w
   if(p===12&&id==='w')return items.flow
  }
  for(const [id,b] of Object.entries(next)){
   const a=anchor(id,old)
   if(!a){
    b.el.animate([{opacity:0,transform:'scale(.75)'},{opacity:1,transform:'scale(1)'}],
      {...timing,delay:timing.delay+165,duration:365})
    continue
   }
   const dx=(a.x-b.x)/factor,dy=(a.y-b.y)/factor
   const movingOutlet=exchange&&['s-out','p2','V2'].includes(id)
   const movingInlet=exchange&&['s-in','p1','V1','s-E1','E1'].includes(id)
   const arc=movingOutlet?-74:movingInlet?74:0
   const same=old[id]?.el===b.el
   const size=same||id.startsWith('s-')?a.font/b.font:.72
   const frames=[{transform:'translate('+dx+'px,'+dy+'px) scale('+size+')',opacity:same||arc?1:0}]
   if(arc)frames.push({transform:'translate('+dx/2+'px,'+(dy/2+arc)+'px) scale('+(1+size)/2+')',opacity:1,offset:.5})
   frames.push({transform:'translate(0,0) scale(1)',opacity:1})
   b.el.animate(frames,timing)
   if(exchange&&id.startsWith('s-')&&!same){
    const first=travel(a,old.eq),last=travel(b,next.eq)
    flipSign(b,a,clamp(first/(first+last||1),.05,.95),timing)
   }
  }
  // Keep removed atoms outside the flex layout while they converge or fade.
  for(const [id,a] of Object.entries(old)){
   if(next[id]?.el===a.el||exchange&&next[id])continue
   const b=anchor(id,next),node=a.el
   const cancel=reduceArea&&(id==='area'||id==='den')
   node.removeAttribute('data-id')
   node.removeAttribute('data-tip')
   node.removeAttribute('tabindex')
   node.setAttribute('aria-hidden','true')
   node.classList.add('proof-discard')
   if(cancel)node.classList.add('proof-cancel')
   node.style.left=(a.x-r.left)/zoom+'px'
   node.style.top=(a.y-r.top)/zoom+'px'
   node.style.fontSize=a.font+'px'
   page.append(node)
   const dx=b?(b.x-a.x)/zoom:0,dy=b?(b.y-a.y)/zoom:-16
   node.animate([{opacity:1,transform:'translate(-50%,-50%)'},
    {opacity:0,transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+(b ? .45 : .75)+')'}],
    {...timing,duration:b?460:325}).onfinish=()=>node.remove()
  }
 }
 return {render,capture,morph}
})()
function formulaPage(p){return steadyProof.render(p)}
function capture(){return steadyProof.capture()}
function morph(prev){steadyProof.morph(prev)}

const flowCases={A:[300,4,5],B:[500,4,5],C:[400,3,4]}
const netFlow=()=>{let [p,v,x]=flowCases[S.g];return p*v-S.p11*x}
function control(label,key,step=1){
 const [a,b]=limits[key]
 return `<div class="flowCtrl">${group(label,drum(key))}${slider(key,a,b,step,label)}</div>`
}
function resultLine(label,val){return `<div class="between flowData"><span>${label}</span><output>${val}</output></div>`}
function graphText(x,y,v,c='currentColor',size=20,anchor='middle'){
 return txt(x,y,v,'',anchor,`style="font:600 ${size}px var(--sans);fill:${c}"`)
}
const sig='var(--signal)'
function sideBar(x,y,w,h,length,signal=true){
 return rect(x,y,w,h,'var(--fill)',0)+rect(x,y,length*w,h,signal?'var(--accent)':'var(--soft)',0)
}
function pushDiagram(out=false){
 const area=out?2:S.area,vol=out?S.outvol:S.vol,P=out?S.po:300
 const F=P*area*10,d=vol/area*10
 let x=100, w=vol*(out?55:88/area),h=area*32,r=146+h/2, mid=x+w/2
 let s=graphText(48,39,out?'02   /   物料推出':'01   /   物料推进',sig,20,'start')
 s+=rect(30,146-h/2,616,h,'var(--fill)',2)+rect(x,146-h/2,w,h,'url(#hatch)',1)
 s+=line(x,146-h/2-12,x,r+12,4,'',sig)+line(x+w,146-h/2-12,x+w,r+12,2,'6 5',sig)
 s+=paint(arrow(out?x+w+90:30,146,out?x+w:94,146,4))
 s+=line(100,r+35,100+w,r+35,2)+[100,100+w].map(t=>line(t,r+27,t,r+43,2)).join('')
 s+=graphText(Math.max(133,mid),r+70,'Δx = '+fmt(d,2,false)+' cm',sig)
 s+=arrow(454,42,610,42,2)+graphText(532,28,'物料向右',undefined,16)
 s+=out?`<g data-drag="outvol">${target(100+w,146)+dot(100+w,146,34,'transparent',0)}</g>`:`<g data-drag="area">${target(606,r)+dot(606,r,38,'transparent',0)}</g>`
 s+=line(45,327,635,327,1,'','var(--rule)')
 s+=graphText(45,376,'推力大小','currentColor',18,'start')+sideBar(150,358,320,17,F/15000)+graphText(635,376,fmt(F,0,false)+' N',sig,20,'end')
 s+=graphText(45,426,'物料体积','currentColor',18,'start')+sideBar(150,408,320,17,vol/8,false)+graphText(635,426,fmt(vol,1,false)+' L','currentColor',20,'end')
 return svg(680,454,s)
}
function pairsPlot(){
 const [p,v,V]=flowCases[S.g]
 const a=p*v,b=S.p11*V,z=a-b
 const unit=n=>fmt(n/(S.unit==='J'?1:1000),S.unit==='J'?0:3)+' '+S.unit
 let s=seq(5,i=>line(60+i*143,68,60+i*143,389,1,'4 5','var(--line)'))+line(346,55,346,387,2)
 ;[a,-b,z].forEach((n,i)=>{
  const y=101+i*105,t=i===2?sig:'var(--ink)'
  s+=graphText(40,y-31,['入口   p₁V₁','出口   −p₂V₂','流动功合计'][i],t,20,'start')
  if(i!==2||st(11)){
   const dx=n*.092
   s+=rect(Math.min(346,346+dx),y,Math.abs(dx),23,t,0)+graphText(636,y-31,unit(n),t,22,'end')
  }
 })
 s+=graphText(346,414,'0','var(--soft)',16)+graphText(102,414,'物料做功','var(--soft)',16)+graphText(587,414,'物料得功','var(--soft)',16)
 if(S.lock)s+=paint(line(346+S.lock.n*.092,297,346+S.lock.n*.092,368,3,'5 4'))
 return svg(680,440,s)
}
function kinetic(v,z){const k=(v*v-20*20)/2000,g=9.81*z/1000;return [k,g,10-k-g]}
function velocityPlot(){
 const [k,g,h]=kinetic(S.speed,S.rise),x=90+1.74*S.speed,y=a=>218-3.35*a
 let s=seq(9,i=>line(90, y(i*10-40),612,y(i*10-40),1,'4 5','var(--line)')+txt(71,y(i*10-40)+6,i*10-40,'tick','end'))
 s+=arrow(90,379,90,54)+arrow(90,y(0),641,y(0))
 s+=graphText(61,27,'kJ')+graphText(600,431,'u₂ / (m·s⁻¹)',undefined,17)
 s+=seq(7,i=>txt(90+i*87,403,i*50,'tick')+line(90+i*87,379,90+i*87,385,1))
 function lineOf(j,col,dash=''){
  return path(seq(151,i=>(i?'L':'M')+(90+i*3.48)+' '+y(kinetic(i*2,S.rise)[j])),3,col,'none',dash)
 }
 s+=lineOf(0,'currentColor','7 5')+lineOf(1,'var(--soft)','2 4')
 if(st(14))s+=lineOf(2,sig)
 s+=line(x,55,x,380,1.5,'5 4')+dot(x,y(k),7)+dot(x,y(g),5,'var(--paper)')+(st(14)?target(x,y(h)):'')
 s+=graphText(396,26,'虚线  动能变化　·　点线  势能变化',undefined,17)
 return svg(680,454,s)
}
function balancePlot(q=S.airP,w=S.airT,compare=S.compare){
 let xx=n=>90+n*6,yy=n=>407-n*4.5,x=xx(q),y=yy(w)
 let s=path('M90 407V47H570Z',0,'none','var(--fill)')+path('M90 407H570V47Z',0,'none','var(--highlight)')
 s+=seq(9,i=>line(90,yy(i*10),570,yy(i*10),1,'4 4','var(--line)')+line(xx(i*10),47,xx(i*10),407,1,'4 4','var(--line)')+txt(70,yy(i*10)+5,i*10,'tick')+txt(xx(i*10),431,i*10,'tick'))
 s+=arrow(90,407,603,407)+arrow(90,407,90,24)+line(90,407,570,47,3,'',sig)
 s+=graphText(107,26,'输出轴功大小 / kJ','currentColor',17,'start')+graphText(580,457,'吸热量 / kJ','currentColor',17,'end')
 s+=graphText(217,133,'ΔH < 0')+graphText(464,336,'ΔH > 0',sig)+graphText(512,54,'ΔH = 0',sig,16)
 if(compare)s+=dot(xx(compare[0]),yy(compare[1]),13,'none',3,'5 4')+line(xx(compare[0]),yy(compare[1]),x,y,1,'5 4')
 s+=line(90,y,x,y,2,'7 6')+line(x,y,x,407,2,'7 6')+target(x,y)
 return svg(657,466,s,'data-drag="air" data-double="compare" aria-label="吸热量与输出轴功的组合"')
}
function deviceModel(which,w){
 return which===0?[-w,0,-w]:which===1?[0,0,0]:[0,w,-w]
}
function devicesPlot(){
 let v=S.t19,caseNo=S.air19,y=359-4*v
 let s=graphText(170,53,'涡轮机',caseNo===0?sig:'currentColor')+graphText(347,53,'节流阀',caseNo===1?sig:'currentColor')+graphText(524,53,'喷嘴',caseNo===2?sig:'currentColor')
 s+=seq(5,i=>line(72,359-64*i,606,359-64*i,1,'6 6','var(--line)')+txt(50,365-64*i,i*16,'tick'))
 s+=graphText(72,78,'kJ','currentColor',17)+line(72,359,606,359,2)
 for(let i=0;i<3;i++){
  let x=170+i*177
  if(i!==1)s+=rect(x-37,y,74,359-y,i===caseNo?'var(--accent)':'url(#hatch)',1)
  s+=graphText(x,399,['输出轴功','无轴功、低速差','动能增量'][i],undefined,17)
 }
 s+=`<g class="tempMark" data-drag="temp">${line(72,y,610,y,2,'4 4',sig)+target(610,y)+dot(610,y,32,'transparent',0)}</g>`
 return svg(680,440,s)
}
function plotPage(p){
 const k=st(p),u=S.unit==='kJ'?1000:1
 let a,b,cap
 if(p===9){
  a=pushDiagram()
  b=group('入口压力','<b>300 kPa</b>')+control('截面积','area',.1)+control('流过体积','vol',.1)+
  answerBox('入口物料得到的功',fmt(300*S.vol,0)+' J',k)+hint('截面积变大，推力变大，同一体积需要的位移变短。')
  cap='拖动下管壁的橙点改变面积。剖面宽度示意面积，轴向标尺表示位移。'
 }else if(p===10){
  a=pushDiagram(true)
  b=group('出口截面积','<b>2 dm²</b>')+control('出口压力','po')+control('流出体积','outvol',.1)+
   group('外界对这一段物料做功',btn(k===2?'收起':k?'算出功':'先看方向',k===2?'step:0':'plus',false,'major'))+
   `<div class="window"><div class="readout">${k===2?fmt(-S.po*S.outvol,1)+' J':k===1?'力与位移反向':blank}</div></div>`+hint('位移向右，出口下游流体施加的压力指向左。')
  cap='拖动出口截面。斜线表示所选体积，橙色箭头表示物料受到的力。'
 }else if(p===11){
  let [p1,v1,v2]=flowCases[S.g]
  a=pairsPlot()
  b=group('工况',choice([['A','甲'],['B','乙'],['C','丙']],'g',S.g))+resultLine('p₁　/　V₁　→　V₂',p1+' kPa　'+v1+' → '+v2+' L')+control('出口压力','p11')+
   group('显示单位',choice([['J','J'],['kJ','kJ']],'unit',S.unit))+answerBox('流动功合计',fmt(netFlow()/u,u===1?0:3)+' '+S.unit,k)+
   group('锁定对照',btn(S.lock?'解除锁定':'锁定当前','lock',!!S.lock))
  cap=S.lock?'锁定点　'+({A:'甲',B:'乙',C:'丙'})[S.lock.g]+'　/　'+S.lock.p+' kPa　/　'+fmt(S.lock.n/u,u===1?0:3)+' '+S.unit:'例题设值。1 kPa × 1 L = 1 J。点数字可直接输入，也可逐位拖动。'
 }else if(p===14){
  const [dk,dz,h]=kinetic(S.speed,S.rise)
  a=velocityPlot()
  b=group('入口流速 20 m/s','<b>Q + W轴 = 10 kJ</b>')+control('出口流速','speed')+control('出口高差','rise')+resultLine('动能变化',fmt(dk,3)+' kJ')+resultLine('势能变化',fmt(dz,3)+' kJ')+answerBox('焓变 ΔH',fmt(h,3)+' kJ',k)
  cap='另取 1 kg，高差为 z₂ − z₁，g = 9.81 m/s²。橙线为焓变。'
 }else if(p===17){
  let shell=S.chem==='shell'
  a=reactorArt(k===2,S.chem)
  b=group('选取系统',choice([['gas','反应气体'],['shell','载热体']],'chem',S.chem))+
   `<p>${shell?'从左下进，沿管外上行，从右上出。':'从右下进，经过下气室和催化剂管，从顶部离开。'}</p>`+
   control('移出热量','x17')+resultLine(shell?'载热体吸热':'反应物流吸热',fmt((shell?1:-1)*S.x17,0)+' kJ')+
   `<div class="between">${btn(k===2?'看剖面':'合上外壳','shade')}${btn('流路图','scan:3')}${btn('调平练习','coach',false,'major')}</div>`+
   hint(S.x17===0?'此时两侧交换的净热量都为零。':'两股物料各走各的通道。忽略设备散热，一边放出的热正好由另一边吸收。')
  cap='按图 2.12.2 重建。调整的是穿过管壁的热量，不能直接当作反应焓。'
 }else if(p===18){
  if(S.book)return frame(18,`<div class="panel padded explain18"><h2>一条等焓线上的两种情况</h2><p>当整体动能和势能不变时，ΔH = Q + W轴。横轴是吸热量，纵轴是输出轴功的大小，故 W轴 取负值。</p><div class="formula">ΔH = ${S.airP} − ${S.airT} = ${fmt(S.airP-S.airT,0)} kJ</div><p>原点表示既不吸热也不输出轴功。斜线上其余各点都有热和功穿过边界，但二者正好抵消。能量收支相同，不代表过程相同。</p>${btn('返回原工作点','book',false,'major')}</div>`)
  a=balancePlot()
  b=control('吸热量 Q','airP')+control('输出轴功大小','airT')+answerBox('焓变 ΔH',fmt(S.airP-S.airT,0)+' kJ',k)+
  `<div class="group">${btn(S.compare?'取消对照':'锁定比较点','compare',!!S.compare)}${btn('撤销','undoAir',false,'',airUndo.length?'':'disabled')}${btn('读图','book')}</div>`+hint(S.compare?'对照点　ΔH = '+fmt(S.compare[0]-S.compare[1],0)+' kJ。':'忽略动能和势能变化。双击图面锁定对照点。')
  cap='教学用能量收支图。斜线上两项抵消。实际设备还需满足其他物性和过程条件。'
 }else if(p===19){
  const n=S.air19,[w,d,h]=deviceModel(n,S.t19)
  a=devicesPlot()
  b=choice([[0,'涡轮机'],[1,'节流阀'],[2,'喷嘴']],'air19',n)+group('绝热　/　无位差','<b>1 kg</b>')+control('比较量','t19')+
  resultLine('轴功 W轴',fmt(w,0)+' kJ')+resultLine('动能变化',fmt(d,0)+' kJ')+answerBox('焓变 ΔH',fmt(h,0)+' kJ',k)+
  hint(['涡轮机向外做功。忽略动能变化。','节流阀无轴功。忽略动能变化。','喷嘴无轴功。物料加速带走动能。'][n])
  cap='同一根标尺比较两种能量去向。可拖动橙点。喷嘴为迁移练习。'
 }
 return frame(p,grid(plot(a,cap),b))
}

function overview(p){
 let end=p===21,k=st(21),ready=S.done.every(Boolean)
 const col=`<colgroup>${[15,22,29,13,21].map(w=>`<col style="width:${w}%">`).join('')}</colgroup>`
 let rows=opening.map((g,i)=>{
  let n=samples[i][0]+samples[i][1],prediction=S.guess[g]
  let mark=`<span class="sample">${'甲乙丙'[i]}　<b>${names[g]}</b></span>`
  let pick=signs.map((label,j)=>btn(label,'guess:'+g+':'+j,prediction===j,'',(end||S.frozen)?'disabled':'')).join('')
  return `<tr><td>${mark}</td><td><div class="row flowSamples">${samples[i].map(x=>`<output>${fmt(x,0)}</output>`).join("")}</div></td><td><div class="group center">${pick}${end&&k&&prediction!=null?(prediction===(n===0?1:2)?' ✓':' ×'):''}</div></td><td>${end?(S.most===g?'● 预测':'—')+(k===3&&S.most===g?(g==='heat'?' ✓':' ×'):''):btn(S.most===g?'● 最大':'○ 选它','most:'+g,S.most===g,'',S.frozen?'disabled':'')}</td><td class="delta" data-double="plus">${end&&k?`<b>${n===0?'不变':'减小'}</b>　${k>=2?`<output>${fmt(n,0)} kJ</output>`:blank}`:blank}</td></tr>`
 }).join('')
 const cards=chapters.map((name,i)=>`<section class="panel chapter ${S.done[i]?'done':''}" data-a="go:${starts[i]}" tabindex="0" role="link"><div class="between"><small class="mono">${pad(i+1)}　/　${S.done[i]?'已记录':'第'+'一二三'[i]+'章'}</small>${btn(S.show[i]?'●':'○','toggle:'+i,false,'circle',`aria-label="显示或隐藏第 ${i+1} 章结论" ${S.done[i]?'':'disabled'}`)}</div><h3>${name}</h3><p>${S.show[i]?results[i]:''}</p><div class="between"><span>${S.done[i]?'回看实验':'进入本章'}</span><span class="mono">P${pad(starts[i])}–${[7,14,21][i]} →</span></div></section>`).join('')
 let endrow=`<div class="between endrow"><span>${k===3?`|ΔH|　<b>反应器 ＞ 涡轮机 ＞ 节流阀</b>`:'预测变化最大　'+(names[S.most]||'未选')}</span><div class="group">${btn('重做预测','redo')}${btn('引用出处','r')}${k<3?btn(['揭示方向','填入估算值','比较焓变幅度'][k]+' →','plus',false,'major'):''}</div></div><div class="cards final">${['稳流看固定截面。','流动功已并入焓。','节流是稳流的特例。'].map((x,i)=>`<section class="panel"><small>0${i+1}　/　${chapters[i]}</small><h3>${k===3?x:'—'}</h3></section>`).join('')}</div>`
 return frame(p,`<div class="overview"><table class="samples">${col}<thead><tr><th>设备</th><th>Q　 /　 W轴　(kJ)</th><th>焓变方向</th><th>|ΔH| 最大</th><th class="delta">${end?'核对　ΔH':'焓变　ΔH'}</th></tr></thead><tbody>${rows}</tbody></table>${end?endrow:`<div class="between overviewline"><span class="small">${ready?'三章结论已记录，回到最初的预测。':S.frozen?'已保留开场判断。'+btn('重做预测','redo'):'课堂设值。物料吸热、得到轴功记为正。可跳过预测。'}</span>${btn(ready?'核对最初的判断 →':'进入第'+'一二三'[S.done.indexOf(false)]+'章 →','route',false,ready?'major':'')}</div><div class="cards">${cards}</div>`}</div>`)
}

const quizText=['既然是稳流，入口和出口的温度就一定相同。','无轴功，忽略动能、势能变化，稳流时即使有压降也有 ΔH ≈ Q。','只要绝热，稳流设备的出口焓就等于入口焓。']
const evidence=['守住同一截面反复读数，才知道它稳不稳。两处可以不同。','代入第一个条件，右侧只剩热量。再略去机械能的两项即可。','涡轮机可以输出轴功，喷嘴可以增加动能。这些都要算。']
function quiz(){
 return frame(20,`<div class="exercises">${quizText.map((t,i)=>`<section class="panel exercise" data-double="quizreveal:${i}"><span class="qno">0${i+1}</span><div class="spread"><h3>${t}</h3><div class="explain">${S.revealed[i]?`<b>${S.quiz[i]===[false,true,false][i]?'✓ 判断正确':S.quiz[i]!=null?'× 再想一想':'错误'}</b>　${evidence[i]}`:' '}</div></div><div class="spread"><div class="group">${[true,false].map(v=>btn(v?'对':'错','quiz:'+i+':'+v,S.quiz[i]===v)).join('')}${btn(S.revealed[i]?'遮住':'揭晓','quizreveal:'+i,false,'',S.quiz[i]==null?'disabled':'')}</div>${btn('回到 P'+pad([7,16,19][i])+' 检查 ↗','review:'+[7,16,19][i])}</div></section>`).join('')}</div>`)
}

function comparePage(){
 let k=st(7)
 const cases=['截面 1 保持 300 K，截面 2 保持 360 K。','两个截面的温度都在持续上升。']
 return frame(7,`<div class="compare7">${cases.map((name,i)=>`<div class="panel padded spread">
 <div class="between"><b>${i?'乙':'甲'}　/　两处温度</b><small>进、出质量流量相等</small></div>
 ${svg(500,185,arrow(50,153,480,153)+arrow(50,153,50,12)+txt(462,179,'时间')+txt(19,33,'T','var')+[1,2].map((n,j)=>line(62,120-j*62,428,120-j*62-i*38,3,j?'':'8 5',j?'var(--signal)':'currentColor')+txt(447,124-j*62-i*38,n,'lab')).join(''))}
 <p>${name}${i?'只看温度随时间的变化，就能判断。':'其余状态量各自恒定。'}</p><div class="between"><div class="group">${['稳流','非稳流'].map((l,j)=>btn(l,'check:'+i+':'+j,S.check7[i]===j)).join('')}</div><strong>${k?(S.check7[i]==null?'':S.check7[i]===i?'✓ ':'× ')+(i?'非稳流':'稳流'):'待核对'}</strong></div></div>`).join('')}</div>
 <div class="panel below7 row"><span>${['只比较两个位置的温差，会漏掉什么？','沿时间轴阅读同一条线。甲的两条线虽分开，却都水平。','进出质量相等只排除了质量积累。温度仍可随时间变化。'][k]}</span>${btn(['核对判断','再看质量','返回对照'][k],k===2?'step:1':'plus',false,'major')}</div>`)
}
function render(p){
 if([1,3,8,15].includes(p))return poster(p)
 if(p===2||p===21)return overview(p)
 if(p===4||p===5)return flowExperiment(p)
 if([6,12,13,16].includes(p))return formulaPage(p)
 if(p===7)return comparePage()
 if(p===20)return quiz()
 return plotPage(p)
}

/* § 2.12 • Room edition. All dimensions below are CSS pixels.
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
  plus(800,43,red)+word('FIRST LAW',40,286,1520,268,paper)+
  block(0,319,1600,581,red)+micro('§ 2.12',44,390,116,black)+micro('OPEN SYSTEM  /  02',1270,390,288,black)+
  word('STEADY FLOW',48,614,1504,273,black)+word('PROCESS',48,840,1504,273,black))
 const bottom=board(1600,900,
  block(0,0,1600,900,black)+block(0,0,1600,302,red)+
  word('Q',117,213,221,223,black,'font-family:var(--math);font-style:italic')+
  word('W',657,226,220,247,black,'font-family:var(--math);font-style:italic')+word('轴',872,260,95,93,black)+
  word('ΔH',1171,227,312,238,black,'font-family:var(--math);font-style:italic')+
  [515,1062].map(x=>`<path fill="${black}" d="M${x} 70h22l-62 162h-22z"/>`).join('')+
  block(0,311,1600,260,paper)+word('H',321,517,198,211,black,'font-family:var(--math);font-style:italic')+
  word('2',520,540,67,106,black)+block(647,433,132,19,black)+
  word('H',806,517,198,211,black,'font-family:var(--math);font-style:italic')+word('1',1005,540,66,106,black)+
  block(1114,401,109,17,black)+block(1114,453,109,17,black)+word('?',1288,523,111,218,black)+
  [100,1450].map(x=>repeat(5,i=>block(x+i*20,360,8,163,black))).join('')+
  word('稳流时焓会变吗',116,827,1248,208,paper)+word('？',1378,830,181,213,red))
 function side(right){
  const bg=right?paper:black,ink=right?black:paper
  const num=right?'02':'01',cx=415,cy=408
  let scale=repeat(81,i=>{
   const angle=(i-40)*3.375, d=i%10===0?47:i%5===0?30:16
   return `<path transform="rotate(${angle} ${cx} ${cy})" stroke="${ink}" stroke-width="${i%10===0?8:3}" d="M${cx} 133v${d}"/>`
  })
  let needle=`<g transform="rotate(${right?-31:31} ${cx} ${cy})"><path fill="${red}" d="M394 197L415 112 436 197Z"/></g>`
  return board(830,900,block(0,0,830,900,bg)+
    micro(right?'(02)  OUTLET':'(01)  INLET',41,58,224,ink)+word(right?'流出端':'流入端',651,60,133,36,ink,'font-weight:700')+
    block(40,87,746,3,ink)+
    '<g class="jt-meter">'+scale+needle+`<circle cx="415" cy="408" r="292" stroke="${ink}" stroke-width="2" fill="none"/>`+
    word('u',274,487,209,350,ink,'font-family:var(--math);font-style:italic;font-weight:700')+
    word(right?'2':'1',484,524,86,148,ink)+
    block(56,643,718,223,bg)+'</g><g class="jt-h-value">'+word('截面',77,821,274,119,ink,'font-weight:800')+word(num,401,830,348,212,ink)+
    '</g><g class="jt-v-value">'+word('截面',225,672,380,86,ink,'font-weight:700')+word(num,154,828,522,155,ink)+'</g>'+
    block(44,863,742,4,ink)+[56,772].map(x=>plus(x,405,ink)).join(''))
 }
 const wheel=board(720,720,repeat(120,i=>`<path transform="rotate(${i*3} 360 360)" d="M360 18v${i%10===0?24:i%5===0?15:7}" stroke="${i%30===0?red:'#777774'}" stroke-width="${i%10?1.4:2.8}"/>`)+
  `<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>`)
 return `<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${top}</div><div class="jt-wall jt-bottom">${bottom}</div>
  <div class="jt-wall jt-l">${side(false)}</div><div class="jt-wall jt-r">${side(true)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${wheel}</div></div>
   <div class="jt-bar"><span><b></b> § 2.12</span><span>热力学第一定律及其应用</span></div>
   <div class="jt-headline">稳流过程</div>
   <div class="jt-engine">${posterRig(1,true)}</div>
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
 room.setAttribute('aria-label','稳流过程，热力学第一定律及其应用。按空格或回车进入实验，Esc 跳过开场。')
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

// The 1280 × 720 canvas and the index use the same four chapter plates.
function headings(p,body,lead,corner){
 const ch=chapter(p)
 const slugs=['','INTRO','PREDICTION','STEADY FLOW','FIXED SECTION','CONTROL VOLUME','TOTAL ENERGY','STEADY STATE','FLOW WORK','INLET','OUTLET','NET FLOW WORK','SHAFT WORK','ENTHALPY','ENERGY SCALES','APPLICATIONS','REACTION HEAT','HEAT TRANSFER','HEAT & WORK','ADIABATIC FLOW','REVIEW','RESULTS']
 return `<header><div class="corner"><span>§ 2.12　/　${pad(p)} — ${slugs[p]}</span><strong>${corner||(p===2?'主线总览':p===21?'课堂小结':'第'+'一二三'[ch]+'章　/　'+chapters[ch])}</strong></div><h1><span>${titles[p]}</span></h1><p>${lead}</p></header><div class="content">${body}</div>`
}
function degreeRing(){
 return svg(640,640,`<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>`+seq(144,j=>`<path transform="rotate(${j*2.5} 320 320)" stroke="${j%12?'var(--soft)':'var(--signal)'}" opacity="${j%12?.47:1}" stroke-width="${j%12?1.1:3}" d="M320 22v${j%12?j%3?6:12:22}"/>`)+path('M0 320H640M320 0V640',.8,'var(--line)','none','10 7')+dot(320,320,240,'none',.65,'1 8'),'class="dialImprint" aria-hidden="true"')
}

// The image bank is shared by the moving room, the slides and the index.
// The rotor turns under a fixed front race, with the machine casing above it.
function posterRig(p=1,room=false){
 const pipe='M68 70H320A52 52 0 0 1 372 122V290A52 52 0 0 0 424 342H732C764 342 778 326 820 326A104 104 0 0 1 924 430H1132'
 const angle=p===8?19:p===3?8:0
 const wheel=body=>`<g transform="rotate(${angle} 820 430)"><g class="sf-wheel">${body}</g></g>`
 const cover=p===1?`<g class="${room?'sf-casing':'jacket'}"><use href="#img-flow-cover"/></g>`:''
 const machine='<use href="#img-flow-base"/>'+wheel('<use href="#img-flow-rotor"/>')+'<use href="#img-flow-front"/>'+cover
 // Keep a complete line drawing on early skip or a failed image fetch.
 const sketch=path(pipe,77)+path(pipe,69,'var(--paper)')+
  rect(291,120,162,172,'var(--paper)',4)+rect(305,134,134,144,'var(--fill)',2)+
  seq(6,i=>line(320,148+i*23,424,148+i*23,5))+
  [68,1132].map((x,i)=>rect(x-7,(i?430:70)-57,14,114,'var(--fill)',4)).join('')+
  dot(820,430,128,'var(--paper)',4)+dot(820,430,99,'var(--fill)',3)+
  wheel(seq(12,i=>`<path transform="rotate(${30*i} 820 430)" d="M814 414Q785 385 806 346L827 347Q803 375 828 411Z" fill="currentColor"/>`))+
  dot(820,430,22,'var(--paper)',4)+dot(820,430,7)
 const layers=S.vector?sketch:`<g class="draftRig">${sketch}</g><g class="readyRig">${machine}</g>`
 const jacket=p===1&&!room&&!S.vector?`<g class="blueprint">${sketch}</g>`:''
 const trace=`<path class="sf-trace${room?' jt-flow':''}" d="${pipe}" pathLength="1000" fill="none" stroke="#ff4f1f" stroke-width="15" stroke-linecap="round" stroke-dasharray="15 185"/>`
 return svg(1200,600,layers+jacket+trace,'class="rig sf-machine" role="img" aria-label="从左上方的截面 1 流经换热器和涡轮机，到右下方的截面 2"')
}

function posterDrawing(p){
 const label=(x,y,s,c='sf-label',a='middle')=>txt(x,y,s,c,a)
 const mathLabel=(x,y,s)=>label(x,y,s,'sf-symbol')
 const index=(s,n)=>`${s}<tspan dy="10" class="sf-index">${n}</tspan>`
 const cap=(x,y)=>line(x,y-66,x,y+66,4,'','var(--signal)')+line(x-9,y-66,x+9,y-66,4,'','var(--signal)')+line(x-9,y+66,x+9,y+66,4,'','var(--signal)')
 const guides=cap(68,70)+cap(1132,430)
 let mark=''
 if(p===1){
  mark=label(68,-27,'截面 1')+label(1132,550,'截面 2')+
   arrow(110,-7,247,-7,4)+arrow(967,354,1099,354,4)+
   path('M464 206H511L574 143H635',2.6)+dot(464,206,5)+label(654,154,'换热器','sf-label','start')+
   path('M715 505L640 580H564',2.6)+dot(715,505,5)+label(545,591,'涡轮机','sf-label','end')
 }else if(p===3){
  // The two elevations share one datum, regardless of the pipe shape.
  mark=line(25,631,1175,631,3)+label(600,685,'位能基准面')+
   line(68,147,68,631,2.5,'12 7')+line(1132,506,1132,631,2.5,'12 7')+
   line(54,631,82,631,6)+line(1118,631,1146,631,6)+
   mathLabel(105,368,index('z',1))+mathLabel(1089,588,index('z',2))+
   arrow(68,-10,248,-10,4)+mathLabel(158,-38,index('u',1))+
   arrow(982,350,1132,350,4)+mathLabel(1057,319,index('u',2))+
   arrow(164,206,278,206,4)+mathLabel(216,179,'Q')
 }else{
  const work=n=>index('p',n)+index('<tspan dy="-10">V</tspan>',n)
  mark=mathLabel(164,-40,'+'+work(1))+arrow(68,-10,253,-10,4)+
   mathLabel(1062,311,'−'+work(2))+arrow(1132,348,979,348,4)+
   arrow(820,430,962,572,4)+mathLabel(997,627,index('W','轴'))+
   label(577,234,'物料流向')+
   arrow(487,268,667,268,4)
 }
 return posterRig(p)+svg(1200,600,guides+mark,'class="sf-marks" aria-hidden="true"')
}

function poster(p){
 const i=chapter(p),hero=p===1
 const en=['STEADY FLOW','FLOW WORK','APPLICATIONS'][i]
 const art=p===15?reactorArt(false):posterDrawing(p)
 const over=hero?'物理化学　/　第二章':'第'+'一二三'[i]+'章　/　'+chapters[i]
 const lines=['站在管道旁，温度计的读数始终不变。<br>跟着一小团物料走，温度也不变吗？','入口外的物料推着它前进。<br>到了出口，它又要推开谁？','反应器向外放热，涡轮机对外做功。<br>两台设备的焓变该怎样算？']
 const title=p===15?titles[p].replace('，','，<br>'):titles[p]
 const label=hero?'换热器与涡轮机':['两处截面与同一位能基准面','两端的流动功与轴功','催化反应器'][i]
 return `<div class="opening poster ${hero?'posterMain':'posterPart'}">
 <div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">${over}</div>
 ${hero?`<div class="hero">${title}</div><div class="subtitle">热力学第一定律及其应用</div><div class="en">STEADY FLOW<br> PROCESS</div>`:`<div class="chapterNo"><b>${pad(i+1)}</b><span>${en}</span></div><h2>${title}</h2><p>${lines[i]}</p>`}</div>
 <div class="posterArt ${p===15?'posterReactor':''}">${p===15?'':degreeRing()}<div class="plate">${art}</div>
 <div class="plateLabel"><span>${hero?'§ 2.12　 /　 STEADY FLOW':'FIG. 0'+(i+1)+'　 /　 '+en}</span><b>${label}</b></div></div>
 <div class="posterBottom"><span>${hero?'截面 1　→　截面 2':['截面　 /　 流速　 /　 位能','流动功　 /　 轴功　 /　 焓','反应器　 /　 涡轮机　 /　 节流阀'][i]}</span><b>${hero?'Q　 /　 W　 /　 ΔH':'0'+(i+1)+' / 03'}</b></div></div>`
}
function styledSection(p){
 return 'p'+p+([1,3,8,15].includes(p)?' isPoster':'')+([6,12,13,16].includes(p)?' proofPage':'')
}

const lessonSteps=['划定边界','拆开收支','动手调平','回到焓变']
let lesson={step:0,out:40,heat:12,kin:0}
function lessonControl(label,field,max){
 return `<label class="coach-slide"><span>${label}<output id="co-${field}">${lesson[field]} kJ</output></span><input aria-label="${label}" type="range" min="0" max="${max}" value="${lesson[field]}" data-model="${field}"></label>`
}
function lessonPane(){
 let j=lesson.step
 let paragraphs=[
 '取一千克稳流物料，进出口在同一高度。系统吸热为正。轴向外输出功，系统得到的轴功为负。',
 '先看两股能量的方向。除了向外做功，还可以把一部分热量转成物料的整体动能。两项都会占用传入的能量。',
 '试着让焓变为零。拖动吸热量，再改变输出轴功。若增加出口动能，该向哪里调？',
 '调平时，传入的热量恰好补足对外做的功和动能增量。即使焓不变，也可能同时有热和功穿过边界。'
 ]
 return `<section class="coach" tabindex="-1"><div class="coach-head between"><h2>动手调平　/　热量去了哪里？</h2>${btn('关闭　Esc','close')}</div>
 <div class="coach-tabs">${lessonSteps.map((l,i)=>btn(pad(i+1)+'　'+l,'coachStep:'+i,i===j)).join('')}</div>
 <div class="coach-body"><div class="coach-text"><p>${paragraphs[j]}</p><div class="coach-eq">ΔH = Q − W<sub>出</sub> − ΔE<sub>k</sub></div>
 ${lessonControl('输出轴功大小','out',60)}${lessonControl('动能增加','kin',20)}${lessonControl('物料吸热','heat',80)}</div>
 <div class="coach-visual" id="coach-out">${lessonPicture()}</div></div>
 <div class="between coach-foot"><div class="group">${btn('复原','coachReset')}${btn('自动调平','coachBalance',false,'major')}</div>
 <div class="group">${btn('← 上一步','coachStep:'+(j-1),false,'',j?'':'disabled')}${btn(j===3?'返回原处 →':'下一步 →',j===3?'close':'coachStep:'+(j+1),false,'major')}</div></div></section>`
}
function lessonPicture(){
 let {heat,out,kin}=lesson,h=heat-out-kin
 return `<strong class="bal-caption">能量收支　/　单位 kJ</strong>${[heat,-out,-kin,h].map((x,i)=>`<div class="bal-row ${i===3?'bal-hot':''}"><b>${['输入热','轴功','扣除动能','焓变'][i]}</b><div class="bal-track"><i style="left:${50+Math.min(0,x)*.625}%;width:${Math.abs(x)*.625}%"></i></div><output>${fmt(x,0)}</output></div>`).join('')}
 <div class="coach-value">ΔH = ${fmt(h,0)} <small>kJ</small></div>
 <p class="coach-feedback">${h?'保持另外两项不动，把吸热量'+(h>0?'调低':'调高')+' '+Math.abs(h)+' kJ。':'已调平。热量输入等于轴功输出与动能增加之和。'}</p>`
}
function updateLesson(){
 for(let k of ['out','heat','kin']){
  $('#co-'+k).textContent=lesson[k]+' kJ'
  $('[data-model="'+k+'"]').value=lesson[k]
 }
 $('#coach-out').innerHTML=lessonPicture()
}
function coachAction(a,k){
 if(a==='coachStep')lesson.step=clamp(+k,0,3)
 if(a==='coachReset')lesson={step:0,out:40,heat:12,kin:0}
 if(a==='coachBalance'){
  lesson.heat=lesson.out+lesson.kin;updateLesson()
  if(!reduce.matches)$$('.bal-row i',layer).forEach(e=>e.animate([{transform:'scaleX(.15)'},{transform:'scaleX(1)'}],{duration:400}))
  return
 }
 show('learn')
}
const plateNames=['稳流装置','两端的流动功','催化反应器','总能量方程']
function plateWindow(i){
 let fig=[
  flowRig(.35,'diagram'),
  svg(900,465,seq(2,j=>`<g transform="translate(0 ${j*214})">${rect(186,80,532,79,'var(--paper)',2)+rect(337,80,170,79,'url(#hatch)')+paint(arrow(j?680:214,121,j?517:325,121,4))+arrow(335,47,505,47,3)+graphText(418,30,'物料位移',undefined,17)+graphText(446,201,j?'出口　−p₂V₂':'入口　+p₁V₁',sig,23)+graphText(146,128,j?'截面 2':'截面 1',undefined,20,'end')}</g>`)),
  reactorArt(false),
  svg(900,420,graphText(450,55,'ΔU + ½m(u₂² − u₁²) + mg(z₂ − z₁)',undefined,32)+graphText(450,113,'= Q + W轴 + p₁V₁ − p₂V₂',undefined,32)+paint(arrow(450,142,450,198,3))+graphText(450,241,'H₂ − H₁ = (U₂ + p₂V₂) − (U₁ + p₁V₁)',undefined,28)+rect(60,300,780,94,'var(--highlight)',2,sig)+graphText(450,360,'ΔH + ½mΔu² + mgΔz = Q + W轴',sig,33))
 ][i-1]
 return `<section class="panel origBox sfFig"><div class="between"><h2>${plateNames[i-1]}</h2><div class="group">${btn('放大 +','zoomFigure',false,'','aria-pressed="false"')}${btn('关闭　Esc','close')}</div></div>
 <div class="figure-window" tabindex="0"><div class="original">${fig}</div></div>
 <small>教材 § 2.12　/　${['第 81 页，图 2.12.1。Q 指向流体，轴功向外输出。','第 82 页，式 (2.12.3)。橙箭头为物料所受的力。','第 83 页，图 2.12.2。催化剂在管内，载热体在管外。','第 82–83 页，式 (2.12.2) 至 (2.12.4)。'][i-1]}　课堂重绘</small></section>`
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
 let active=document.activeElement?.dataset?.slider
 const digitState=changed?[]:$$('.digit',page).map(el=>el.textContent)
 page.className=styledSection(p)
 page.innerHTML=render(p);if(p===4)placeMarker()
 if(p===1)page.insertAdjacentHTML('beforeend','<div class="jt-actions">'+btn('预测三台设备的焓变  →','go:2')+btn('↻  重播开场','room')+'</div>')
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
 foot.innerHTML=`<span class="credit">物理化学 / 热力学第一定律 / § 2.12<span class="speaker">讲者 ${c+1}　·　${p<3?['','引言','主线总览'][p]:p===21?'小结':chapters[c]}</span></span>${S.back&&p!==20?btn('↩ 回到判断题','go:20',false,'major'):i<0?'':btn('继续直读 →','go:'+(p+1))+btn('记录 '+pad(i+1)+' 并回总览','record',false,'major')}<b class="mono">${pad(p)} / 21</b>`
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
 if(n===20||![7,16,19].includes(n))S.back=0
 if(S.p===2&&n!==2&&(Object.keys(S.guess).length||S.most))S.frozen=true
 S.p=clamp(n,1,21);draw();hud.classList.remove('up')
}
function resetPage(){
 let p=S.p,defaults=init(),keys={2:'guess most frozen',4:'s entered4',5:'forces',7:'check7',9:'area vol',10:'po outvol',11:'g lock p11 unit',13:'',14:'speed rise unit14',16:'sum',17:'x17 chem',18:'airP airT compare book',19:'air19 t19',20:'quiz revealed'}
 for(let k of (keys[p]||'').split(' ').filter(Boolean))S[k]=defaults[k]
 if(p===18)airUndo=[]
 if(p===4){S.s=0;S.vector=false}
 if(p===5)S.vector=false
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
  if(!S.entered4&&dir>0){S.entered4=true;S.s=0}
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
  if(p===17&&k===1&&dir<0)S.chem='gas'
  S.step[p]=k+dir;draw(true);return
 }
 if(dir>0&&ends.includes(p)&&!S.back)return record()
 if(dir>0&&p===21)return
 go(p+dir)
}
function closeLayer(){layer.innerHTML='';overlay='';page.inert=foot.inert=hud.inert=false}
function show(k){
 stopPlay();if([4,5].includes(S.p))draw()
 overlay=k;hud.classList.remove('up');page.inert=foot.inert=hud.inert=true
 const p=S.p,head=l=>`<div class="between"><h2>${l}</h2>${btn('关闭　Esc','close')}</div>`
 let body=''
 if(k==='learn')body=lessonPane()
 else if(k==='macro')body=macro()
 else if(k==='restart')body=`<section class="panel confirm"><h2>重新演示</h2><p>清空全部预测、章节记录和实验进度，回到封面。</p><div class="group">${btn('取消','close') }${btn('从头开始','fresh',false,'major')}</div></section>`
 else if(k.startsWith('scan'))body=plateWindow(+k.at(-1))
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
  let entries=questions.filter(([type,n])=>filter==='当前内容'?Math.abs(n-p)<=1||n===([1,2,3].includes(p)?4:0)||p===20&&[7,16,19].includes(n):filter==='全部'||filter===type)
  body+=entries.map(([type,n,q,a])=>`<details><summary>${q}</summary><p>${a}</p>${btn('回到 P'+pad(n)+' ↗','go:'+n)}</details>`).join('')
 }else if(k==='r'){
  const sc=p===17||p===16||p===15?3:p===6||p===13||p===18||p>=19||p===14?4:p>=8?2:1
  body=head('依据与符号　/　P'+pad(p))+`<h3>${titles[p]}</h3><p>${sourceNotes[p]}</p><br>${btn('展开教材图解 ↗','scan:'+sc)}
  <h3>符号与约定</h3><p>1 为入口，2 为出口。Δ 表示出口减入口。u 表示截面平均流速，U 表示热力学能。系统吸热为正，外界对系统做功为正。W轴 为通过轴输入系统的净功。</p>
  <h3>原始资料</h3><p>天津大学物理化学教研室编，《物理化学》第七版上册，第二章 § 2.12，第 80–84 页（PDF 第 97–101 页）。图 2.12.1、2.12.2 据原书重新建模。动画只示意方向，课堂设值不代表设备实测。</p>
  <h3>图解索引</h3><div class="group" style="flex-wrap:wrap">${plateNames.map((n,i)=>btn(n,'scan:'+(i+1))).join('')}</div>`
 }
 layer.innerHTML=['n','q','r'].includes(k)?`<section class="drawer">${body}</section>`:body
 layer.dataset.kind=k;placeMarker();layer.querySelector(k==='learn'?'.coach':'button')?.focus({preventScroll:true})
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
 case 'lock':S.lock=S.lock?null:{g:S.g,n:netFlow(),p:S.p11};break
 case 'min17':S.chem='shell';S.step[17]=1;break
 case 'compare':memAir();S.compare=S.compare?null:[S.airP,S.airT];break
 case 'undoAir':undoAir();break
 case 'book':S.book=!S.book;break
 case 'quiz':S.quiz[k]=val(b);S.revealed[k]=false;S.step[20]=[0,1,2].find(i=>!S.revealed[i])??3;break
 case 'quizreveal':if(S.quiz[k]==null)return;S.revealed[k]=!S.revealed[k];S.step[20]=[0,1,2].find(i=>!S.revealed[i])??3;break
 case 'review':S.back=20;return go(+k)
 case 'filter':filter=k;return show('q')
 case 'shade':S.step[17]=st(17)===2?1:2;break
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
  case 'trace':{
   let index=0,min=Infinity
   for(let i=0;i<d.path.length;i++){let v=d.path[i],l=(x-v.x)**2+(y-v.y)**2;if(l<min){min=l;index=i}}
   S.s=index/(d.path.length-1);break
  }
  case 'area':setVal('area',(y-146)/16);break
  case 'outvol':setVal('outvol',(x-100)/55);break
  case 'x17':setVal('x17',Math.round((y-100)/4));break
  case 'air':setVal('airP',(x-90)/6);setVal('airT',(407-y)/4.5);break
  case 'temp':setVal('t19',(359-y)/4);break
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
   if(a.slider==='airP'||a.slider==='airT')memAir()
   if(a.slider==='s'){stopPlay();S.entered4=true}
  }else{
   d.type=a.drag;d.inv=t.closest('svg').getScreenCTM().inverse()
   if(d.type==='trace'){stopPlay();S.entered4=true;const track=$('.flow-path',page);let n=track.getTotalLength();d.path=Array.from({length:501},(_,i)=>track.getPointAtLength(i*n/500))}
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
  let rise=(S.t19-j)*4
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
 let k=e.target.dataset.slider;if(k){if(k==='s'){stopPlay();S.entered4=true}setVal(k,+e.target.value,true);draw()}})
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
 if((k==='enter'||k===' ')&&target.matches('[role=button],[role=link]')){e.preventDefault();if(target.dataset.a)action(target.dataset.a);else if(target.dataset.drag)action('force:'+target.dataset.drag.slice(-1));else target.click();return}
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

