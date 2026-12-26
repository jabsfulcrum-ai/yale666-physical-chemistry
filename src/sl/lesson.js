(()=>{'use strict';
const DATA={"edition":"public"};
const ASSETS={"engine-base":"assets/engine-base.b6dbcccfd91513d1.png","engine-front":"assets/engine-front.f38c2dff4f61df49.png","engine-wheel":"assets/engine-wheel.e2e8431b7690f380.png","engine-rod":"assets/engine-rod.f16b9f4d7bb7e4f3.png","engine-piston":"assets/engine-piston.a21d46700bd8438c.png","engine-cover":"assets/engine-cover.b8559d0e167e75a8.png"};
const TEXT=[null,["上一节算清了能量的进出。若把每一支箭头都调转方向，过程还能照样发生吗？","上一节从能量进出判断焓变。现在保留所有数值，把热流与功的方向调转，收支仍然能平衡。这样的机器能运转吗？"],["三种设想都符合能量守恒。逐个判断能否实现，再挑出哪一项需要外界输入功。","甲只做一次等温膨胀。乙让一台循环装置把热从冷源送到热源。丙声称不必放热就能持续做功。三者都满足守恒，差别在哪里？"],["让一热一冷的两个物体相互接触。它们最终会停在什么状态？还能自行回到起点吗？","温度相同是两物体彼此达到热平衡的标志。要把它们分回原来的一热一冷，光等着行不行？"],["拖动橙点，观察两个物体的温度变化。再倒放一次，看看倒放过程能否自发发生。","热容都为 1 kJ/K，甲从 360 K 降到 330 K，乙从 300 K 升到 330 K。一边少掉的能量恰好等于另一边得到的能量。倒放时算式也成立。"],["先选定一个例子。点亮正向与逆向两条路径，找出逆向过程所需的外界作用。","一定条件下，无须外界提供额外驱动就能自行发生的过程称为自发过程。温差、压力差、物质组成不同，都可能带来这样的方向性。相同条件下的逆向不会自行发生。"],["把两个物体合并起来看。分别代入正向与逆向的热量，检查总能量是否发生变化。","把接触面包进系统内部。对系统整体，外界的热和功都为零。内部两笔能量交换正好抵消，正放和倒放都如此。"],["对比两种情形。先判断热力学能否给出答案，再核对你的理由。","热力学能排除不允许的过程。即使一个反应在给定条件下有自发趋势，也可能因动力学阻碍，在观察时间内没有明显变化。"],["蒸汽推动活塞就能对外做功。要持续做功，怎样让工质回到起点？","摩擦能把输入的功全部耗散为热。反过来，让一台循环运转的机器把吸收的热全部变成功，会遇到什么限制？"],["拖动飞轮，让活塞往复一次。再切换到工质循环，跟着水和蒸汽走一圈。","蒸汽推动活塞的同时改变自己的状态。要让工质重复使用，还要冷凝、用泵升压，再在锅炉中吸热。把设备串起来，才看得清哪部分在吸热、哪部分在放热。"],["按一个循环计算。调整吸热量与放热量的大小，先估算输出功，再揭晓结果。","热机把一部分吸热转成净功，其余的热排给低温热源。先把吸热设成 100 kJ，放热设成 60 kJ。请大家报出带符号的 Q₂ 和 W。"],["先锁定一台热机，再切换一组读数。对比输出功与吸热量的比值。","工况甲每循环吸热 100 kJ、做功 30 kJ。乙吸热 200 kJ、做功 40 kJ。乙的净功更大，甲的效率却更高。比较时要统一计量单位。"],["工质回到初态时，内能怎样变化？再用第一定律算一算净吸热量和净功。","循环结束，工质状态复原，内能变化为零。吸热、放热和功都按全过程合计。它们各自可以不为零，代数和为零。"],["用每个循环的输出功除以吸热量，留意放热时热量的符号。","效率衡量有多少从高温热源取得的热变为净功。循环收支代入后得到 1 加上 Q₂ 与 Q₁ 的比。Q₂ 为负，故也可写成 1 减去放热量大小与吸热量之比。"],["保持吸热量不变，逐步减小放热量。橙点到达最左端时，热机还能运行吗？","把放热量设成零，算式给出 100%。但若工质和装置都复原，唯一效果只是从单一热源吸热并全部做功，这正是第二类永动机的设想。"],["一种表述说传热，另一种说做功。两者都强调了哪一个条件？","克劳修斯说法排除没有其他变化的自发逆向传热。开尔文说法排除没有其他变化的单一热源取热全做功。措辞不同，关键都在清点其他变化。"],["让理想气体进行等温可逆膨胀。算完热和功后，别忘了检查气体的体积。","对一定量的理想气体，等温时内能不变。等温可逆膨胀吸收的热可以全部转化为功，但体积增大，环境也得到了功，气体没有复原。"],["假设其中一种表述不成立。把两台装置接起来，看看总的效果违反了哪一种表述。","先让一台普通热机做功，再假定排入冷源的热可以不费功自动传回。两台机器循环运行，冷源复原，只剩单一热源供热做功。反过来，假想一台单源热机从冷源取热做功，用摩擦把功全部变成热送给热源。"],["假设热量能自行从冷源传回热源。拖动橙点，试着让冷源的净吸热量为零。","设普通热机每次输出 20 kJ 的功。它传给冷源 D，假想回路取回 R。D 等于 R 时，冷源的能量不变，高温热源净放出 20 kJ。这就违反了开尔文说法。"],["在膨胀、制冷与循环做功之间切换。逐一核查系统与环境，找出被忽略的变化。","把吸热量都设为 40 kJ。等温膨胀留下体积改变。制冷机需要输入 20 kJ 功，向热端放出 60 kJ。假想的单源循环热机却声称没有其他变化。"],["逐句辨别各自成立的条件。拿不准时，回到对应的实验或推导过程再作判断。","用自己的话说明为什么热力学允许不代表很快发生，为什么一次膨胀可以把热全部变成功，为什么冰箱并没有违反第二定律。"],["核对开场时的判断。说明每个过程能否实现、依据是什么，以及还留下了什么变化。","甲能做到，代价是气体体积改变。乙能做到，要由外界输入功。丙虽满足第一定律，却违反了开尔文说法。判断方向时，先查能量，再查过程留下了什么。"]];
const webEdition=DATA.edition==='public'
const titles=["","热力学第二定律","能量守恒就够了吗？","热会向哪边传递？","温差消失后会怎样？","把过程倒过来，需要什么？","守恒能决定方向吗？","能发生，就会立刻发生吗？","怎样把热转化为功？","活塞回程，工质就复原了吗？","吸收的热都去哪了？","输出功大，效率就高吗？","一个循环能输出多少功？","热机效率怎样计算？","不向冷源放热，行吗？","第二定律限制了什么？","吸的热能全部转化为功吗？","两种表述为什么等价？","怎样抵消冷源的变化？","还有什么发生了变化？","这三句话成立吗？","回到最初的三种设想"]
const notes=[
 null,
 [
  30,
  "上一节从能量进出判断焓变。现在保留所有数值，把热流与功的方向调转，收支仍然能平衡。这样的机器能运转吗？",
  "让学生指出汽缸和飞轮，想象倒放。",
  "机械运动能倒放，不能据此断定热过程可逆。"
 ],
 [
  55,
  "甲只做一次等温膨胀。乙让一台循环装置把热从冷源送到热源。丙声称不必放热就能持续做功。三者都满足守恒，差别在哪里？",
  "每行选一个判断，再标出需要输入功的一项。",
  "乙限定为只与两个热源交换热量的循环制冷机。"
 ],
 [
  35,
  "温度相同是两物体彼此达到热平衡的标志。要把它们分回原来的一热一冷，光等着行不行？",
  "指出甲、乙初温与热容。",
  "这里没有相变，两个物体的热容取相同常量。"
 ],
 [
  90,
  "热容都为 1 kJ/K，甲从 360 K 降到 330 K，乙从 300 K 升到 330 K。一边少掉的能量恰好等于另一边得到的能量。倒放时算式也成立。",
  "拖到中点，再选平衡和倒放。打开温度曲线，指出交点。",
  "进度轴按累计传热量刻度，不是时间轴。"
 ],
 [
  90,
  "一定条件下，无须外界提供额外驱动就能自行发生的过程称为自发过程。温差、压力差、物质组成不同，都可能带来这样的方向性。相同条件下的逆向不会自行发生。",
  "点开气体和置换实例，分别揭示正向与逆向。",
  "锌置换铜的方向对应教材所给条件。外加电功可驱动相反反应。"
 ],
 [
  85,
  "把接触面包进系统内部。对系统整体，外界的热和功都为零。内部两笔能量交换正好抵消，正放和倒放都如此。",
  "移项时观察乙的负号。对照两次代入。",
  "这里采用固定容器、无其他功和忽略机械能变化的简化条件。"
 ],
 [
  65,
  "热力学能排除不允许的过程。即使一个反应在给定条件下有自发趋势，也可能因动力学阻碍，在观察时间内没有明显变化。",
  "先答两题，再对照反应能垒图。",
  "自发不等于快速。图上纵轴和反应进程没有定量刻度。"
 ],
 [
  35,
  "摩擦能把输入的功全部耗散为热。反过来，让一台循环运转的机器把吸收的热全部变成功，会遇到什么限制？",
  "跟着飞轮，观察连杆怎样把往复运动变成转动。",
  "单次做功与持续循环做功要分开。"
 ],
 [
  80,
  "蒸汽推动活塞的同时改变自己的状态。要让工质重复使用，还要冷凝、用泵升压，再在锅炉中吸热。把设备串起来，才看得清哪部分在吸热、哪部分在放热。",
  "拖动飞轮到两个极限位置，切换剖面和工质循环。",
  "曲柄回到原角度不能证明工质已复原。转速和流路均为示意。"
 ],
 [
  70,
  "热机把一部分吸热转成净功，其余的热排给低温热源。先把吸热设成 100 kJ，放热设成 60 kJ。请大家报出带符号的 Q₂ 和 W。",
  "拖动放热刻度，揭晓输出功，再核对方向。",
  "这里输入的是放热量的大小。Q₂ 为负，输出功是 −W。"
 ],
 [
  75,
  "工况甲每循环吸热 100 kJ、做功 30 kJ。乙吸热 200 kJ、做功 40 kJ。乙的净功更大，甲的效率却更高。比较时要统一计量单位。",
  "锁定甲，切换到乙，揭晓效率，再试焦耳与千焦。",
  "示例只比较能量收支，不给定热源温度，也不主张任意效率均可达到。"
 ],
 [
  70,
  "循环结束，工质状态复原，内能变化为零。吸热、放热和功都按全过程合计。它们各自可以不为零，代数和为零。",
  "逐项指出 Q₁、Q₂、W，观察 W 移项后的符号。",
  "循环净功已经扣除了给水泵等部件的耗功。"
 ],
 [
  70,
  "效率衡量有多少从高温热源取得的热变为净功。循环收支代入后得到 1 加上 Q₂ 与 Q₁ 的比。Q₂ 为负，故也可写成 1 减去放热量大小与吸热量之比。",
  "按住分母看定义，让学生解释为什么分母不能换成净吸热量。",
  "只用同一循环内的量，输出净功为正。"
 ],
 [
  70,
  "把放热量设成零，算式给出 100%。但若工质和装置都复原，唯一效果只是从单一热源吸热并全部做功，这正是第二类永动机的设想。",
  "把橙点拖至最左端，再回到普通工作点。",
  "效率小于 100% 也不保证可行，给定温度还有更严格的上限。"
 ],
 [
  55,
  "克劳修斯说法排除没有其他变化的自发逆向传热。开尔文说法排除没有其他变化的单一热源取热全做功。措辞不同，关键都在清点其他变化。",
  "读出两种表述，圈出共同的条件。",
  "第二定律是经验规律。两种说法互相等价不等于用数学证明了定律本身。"
 ],
 [
  85,
  "对一定量的理想气体，等温时内能不变。等温可逆膨胀吸收的热可以全部转化为功，但体积增大，环境也得到了功，气体没有复原。",
  "先按住 ΔU，再按住体积关系，辨别一次过程与循环。",
  "只有理想气体的这个例子用到内能只取决于温度。"
 ],
 [
  100,
  "先让一台普通热机做功，再假定排入冷源的热可以不费功自动传回。两台机器循环运行，冷源复原，只剩单一热源供热做功。反过来，假想一台单源热机从冷源取热做功，用摩擦把功全部变成热送给热源。",
  "正反两条路径各做一次，依次显示第二台装置和净效果。",
  "假设中的异常装置并非真实设备。普通热机取相容的热源温度。"
 ],
 [
  80,
  "设普通热机每次输出 20 kJ 的功。它传给冷源 D，假想回路取回 R。D 等于 R 时，冷源的能量不变，高温热源净放出 20 kJ。这就违反了开尔文说法。",
  "双击锁定一个点，沿对角线取两组数，再按撤销。",
  "这个抵消建立在假想回路不耗功的前提下。"
 ],
 [
  65,
  "把吸热量都设为 40 kJ。等温膨胀留下体积改变。制冷机需要输入 20 kJ 功，向热端放出 60 kJ。假想的单源循环热机却声称没有其他变化。",
  "保持吸热量不变，依次切换三种过程。",
  "制冷示例中，转移热量与输入功之比取 2，只用于比较。"
 ],
 [
  65,
  "用自己的话说明为什么热力学允许不代表很快发生，为什么一次膨胀可以把热全部变成功，为什么冰箱并没有违反第二定律。",
  "分别选择对错，揭晓后点击证据幕，再返回。",
  "不能省略热源个数、循环和其他变化。"
 ],
 [
  55,
  "甲能做到，代价是气体体积改变。乙能做到，要由外界输入功。丙虽满足第一定律，却违反了开尔文说法。判断方向时，先查能量，再查过程留下了什么。",
  "三步揭晓，比较预测与结论，邀请学生补全条件。",
  "两类永动机分别触犯不同的定律。"
 ]
]
const questions=[
 [
  "方向",
  1,
  "把动画倒放，能说明过程可逆吗？",
  "不能。动画能回放，真实过程却可能需要输入功，还会在环境中留下变化。"
 ],
 [
  "方向",
  2,
  "能量守恒排除了哪一种永动机？",
  "第一类永动机。它声称不消耗能量就能持续对外做功。第二类永动机并不违反守恒。"
 ],
 [
  "方向",
  3,
  "什么叫自发过程？",
  "在给定条件下，无须外界另行驱动而能自行发生的过程。它的逆过程不能在相同条件下自行发生。"
 ],
 [
  "方向",
  4,
  "为什么终温恰好是 330 K？",
  "两物体各自热容都为 1 kJ/K 且保持不变，不与外界换热，也不做功。放热量等于吸热量，故终温是两初温的平均值。"
 ],
 [
  "方向",
  4,
  "到了热平衡，分子也停下来了吗？",
  "没有。宏观上不再有净热流，微观热运动仍在继续。"
 ],
 [
  "方向",
  5,
  "气体为什么不会自行回到高压瓶？",
  "初态存在压力差，气体自发地向低压侧流动。要让均压后的空气重新集中、增压，可用压缩机做功。"
 ],
 [
  "方向",
  5,
  "锌能把铜置换出来，相反的反应就做不到吗？",
  "在教材的相同条件下，逆反应不自发。用合适的电解装置输入电功可以驱动逆反应。"
 ],
 [
  "方向",
  6,
  "系统整体绝热，两个物体还能传热吗？",
  "整体绝热限定的是外边界，内部的接触面仍可传热。"
 ],
 [
  "方向",
  7,
  "为什么氢氧反应可能很慢？",
  "反应有动力学阻碍。热力学有利不能保证在观察时间内有明显反应。"
 ],
 [
  "热机",
  8,
  "功可以全部变成热吗？",
  "可以。摩擦可使输入功耗散为内能，再通过传热交给热源。反向转换受条件限制。"
 ],
 [
  "热机",
  9,
  "为什么蒸汽机还要用给水泵？",
  "冷凝后的水要回到高压锅炉，需提高压力。给水泵耗功，循环净功要扣除这部分输入。"
 ],
 [
  "热机",
  9,
  "活塞回到原位，工质就复原了吗？",
  "只知道几何位置还不够。要看工质的温度、压力和相态等是否都回到初始状态。"
 ],
 [
  "热机",
  10,
  "为什么放热量显示为正，Q₂ 却是负的？",
  "放热量的大小记为 −Q₂。Q₂ 是工质从低温热源吸热的带符号值，放热时为负。"
 ],
 [
  "热机",
  11,
  "多做功就更有效率吗？",
  "不一定。若吸热量按更大比例增加，效率反而会降低。"
 ],
 [
  "热机",
  12,
  "ΔU 为零能否推出 Q 和 W 都为零？",
  "只能推出 Q + W = 0。热和功是过程量，分别可能不为零。"
 ],
 [
  "热机",
  13,
  "把净吸热量放在分母可以吗？",
  "不可以。净吸热量等于循环输出功，用它作分母会让有净功的热机都算成 100%。"
 ],
 [
  "热机",
  13,
  "效率有没有单位？",
  "没有。相除前，功和热量应先换算为同一单位。"
 ],
 [
  "热机",
  14,
  "η 小于 100% 就一定可实现吗？",
  "不能这样断定。还要考虑两个热源的温度及不可逆损失。下一节讨论卡诺定理。"
 ],
 [
  "表述",
  15,
  "为什么要保留“无其他变化”？",
  "气体一次等温膨胀会留下体积变化，制冷机要消耗功。这些都不在相应说法排除的情形内。"
 ],
 [
  "表述",
  15,
  "第二定律可以从第一定律推出吗？",
  "第一定律只约束能量收支。第二定律来自经验事实，补充了方向和限度。"
 ],
 [
  "表述",
  16,
  "理想气体膨胀后为什么不降温？",
  "这里选择等温可逆膨胀。气体与热源交换热量，补偿了做功引起的能量流出。"
 ],
 [
  "表述",
  16,
  "把气体沿原路压回去，能否留下净功？",
  "不能。若沿同一等温可逆路径压回，外界付出的功与膨胀时得到的功大小相等。"
 ],
 [
  "表述",
  17,
  "两个说法的等价性怎样证明？",
  "分别假设其中一条可被违反，把异常装置和普通装置组合。消去中间的热或功，剩下的净效果恰好违反另一条。"
 ],
 [
  "表述",
  18,
  "两台装置各自在交换热量，冷源为什么能复原？",
  "只要送入冷源的热量与从冷源取回的热量相等，冷源的净吸热就是零。这里的无功回传是假设。"
 ],
 [
  "表述",
  19,
  "冰箱的散热量为什么大于从箱内吸收的热量？",
  "制冷机每循环的内能变化为零。输入功与从箱内吸收的热量一起被送到环境中。"
 ],
 [
  "表述",
  20,
  "低温端向高温端传热一定不可能吗？",
  "有外界做功等其他变化时可以。不能发生的是把这种逆向传热作为唯一效果。"
 ],
 [
  "表述",
  21,
  "两类永动机最大的区别是什么？",
  "第一类声称凭空产生能量。第二类在能量守恒的前提下，声称只用单一热源、无其他变化就能把热全部转化为循环净功。"
 ]
]
const topics=['当前内容','全部',...new Set(questions.map(q=>q[0]))]
const sourceNotes=[
 null,
 "教材第 92 页。上一节从能量进出判断焓变。现在保留所有数值，把热流与功的方向调转，收支仍然能平衡。这样的机器能运转吗？ 机械运动能倒放，不能据此断定热过程可逆。",
 "教材第 92–95 页。甲只做一次等温膨胀。乙让一台循环装置把热从冷源送到热源。丙声称不必放热就能持续做功。三者都满足守恒，差别在哪里？ 乙限定为只与两个热源交换热量的循环制冷机。",
 "教材第 92–93 页。温度相同是两物体彼此达到热平衡的标志。要把它们分回原来的一热一冷，光等着行不行？ 这里没有相变，两个物体的热容取相同常量。",
 "教材第 92–93 页。热容都为 1 kJ/K，甲从 360 K 降到 330 K，乙从 300 K 升到 330 K。一边少掉的能量恰好等于另一边得到的能量。倒放时算式也成立。 进度轴按累计传热量刻度，不是时间轴。",
 "教材第 92–93 页。一定条件下，无须外界提供额外驱动就能自行发生的过程称为自发过程。温差、压力差、物质组成不同，都可能带来这样的方向性。相同条件下的逆向不会自行发生。 锌置换铜的方向对应教材所给条件。外加电功可驱动相反反应。",
 "教材第 92–93 页。把接触面包进系统内部。对系统整体，外界的热和功都为零。内部两笔能量交换正好抵消，正放和倒放都如此。 这里采用固定容器、无其他功和忽略机械能变化的简化条件。",
 "教材第 92 页。热力学能排除不允许的过程。即使一个反应在给定条件下有自发趋势，也可能因动力学阻碍，在观察时间内没有明显变化。 自发不等于快速。图上纵轴和反应进程没有定量刻度。",
 "教材第 93 页。摩擦能把输入的功全部耗散为热。反过来，让一台循环运转的机器把吸收的热全部变成功，会遇到什么限制？ 单次做功与持续循环做功要分开。",
 "教材第 93 页。蒸汽推动活塞的同时改变自己的状态。要让工质重复使用，还要冷凝、用泵升压，再在锅炉中吸热。把设备串起来，才看得清哪部分在吸热、哪部分在放热。 曲柄回到原角度不能证明工质已复原。转速和流路均为示意。",
 "教材第 93–94 页。热机把一部分吸热转成净功，其余的热排给低温热源。先把吸热设成 100 kJ，放热设成 60 kJ。请大家报出带符号的 Q₂ 和 W。 这里输入的是放热量的大小。Q₂ 为负，输出功是 −W。",
 "教材第 94 页。工况甲每循环吸热 100 kJ、做功 30 kJ。乙吸热 200 kJ、做功 40 kJ。乙的净功更大，甲的效率却更高。比较时要统一计量单位。 示例只比较能量收支，不给定热源温度，也不主张任意效率均可达到。",
 "教材第 93–94 页。循环结束，工质状态复原，内能变化为零。吸热、放热和功都按全过程合计。它们各自可以不为零，代数和为零。 循环净功已经扣除了给水泵等部件的耗功。",
 "教材第 94 页。效率衡量有多少从高温热源取得的热变为净功。循环收支代入后得到 1 加上 Q₂ 与 Q₁ 的比。Q₂ 为负，故也可写成 1 减去放热量大小与吸热量之比。 只用同一循环内的量，输出净功为正。",
 "教材第 94 页。把放热量设成零，算式给出 100%。但若工质和装置都复原，唯一效果只是从单一热源吸热并全部做功，这正是第二类永动机的设想。 效率小于 100% 也不保证可行，给定温度还有更严格的上限。",
 "教材第 94–95 页。克劳修斯说法排除没有其他变化的自发逆向传热。开尔文说法排除没有其他变化的单一热源取热全做功。措辞不同，关键都在清点其他变化。 第二定律是经验规律。两种说法互相等价不等于用数学证明了定律本身。",
 "教材第 94 页。对一定量的理想气体，等温时内能不变。等温可逆膨胀吸收的热可以全部转化为功，但体积增大，环境也得到了功，气体没有复原。 只有理想气体的这个例子用到内能只取决于温度。",
 "教材第 94–95 页。先让一台普通热机做功，再假定排入冷源的热可以不费功自动传回。两台机器循环运行，冷源复原，只剩单一热源供热做功。反过来，假想一台单源热机从冷源取热做功，用摩擦把功全部变成热送给热源。 假设中的异常装置并非真实设备。普通热机取相容的热源温度。",
 "教材第 95 页。设普通热机每次输出 20 kJ 的功。它传给冷源 D，假想回路取回 R。D 等于 R 时，冷源的能量不变，高温热源净放出 20 kJ。这就违反了开尔文说法。 这个抵消建立在假想回路不耗功的前提下。",
 "教材第 93–95 页。把吸热量都设为 40 kJ。等温膨胀留下体积改变。制冷机需要输入 20 kJ 功，向热端放出 60 kJ。假想的单源循环热机却声称没有其他变化。 制冷示例中，转移热量与输入功之比取 2，只用于比较。",
 "教材第 92–95 页。用自己的话说明为什么热力学允许不代表很快发生，为什么一次膨胀可以把热全部变成功，为什么冰箱并没有违反第二定律。 不能省略热源个数、循环和其他变化。",
 "教材第 92–95 页。甲能做到，代价是气体体积改变。乙能做到，要由外界输入功。丙虽满足第一定律，却违反了开尔文说法。判断方向时，先查能量，再查过程留下了什么。 两类永动机分别触犯不同的定律。"
]

const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)], page=$('#page'),stage=$('#stage'),layer=$('#layer'),hud=$('#hud'),foot=$('#foot')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),pad=n=>String(n).padStart(2,'0'),clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const signs=['能','不能','存疑'],opening=['expand','pump','cycle'],names={expand:'等温膨胀',pump:'逆向传热',cycle:'单源热机'}
const samples=['理想气体吸热全做功','由冷到热，允许做功','循环取热全做功，无其他变化'],chapters=['自发过程','热功转换','两种表述'],ends=[7,14,20],starts=[3,8,15],chapter=p=>p<8?0:p<15?1:2
const results=['守恒给出收支，不能单凭守恒判定方向。','输出功要按完整循环计算。效率为 −W / Q₁。','两种说法等价。判断时要清点所有变化。']
const init=()=>({p:1,frozen:false,guess:{},most:'',done:[false,false,false],show:[false,false,false],step:{},s:0,entered4:false,forces:0,example:0,check7:{},angle:90,shell:false,runway:false,phase:0,heat:100,loss:65,g:'A',lock:null,sink:70,unit:'kJ',testLoss:60,proof:'C',amount:60,airP:40,airT:22,compare:null,book:false,case19:0,t19:40,quiz:{},revealed:{},back:0,vector:false})
let S=init(),scale=1,mobile=false,overlay='',filter='当前内容',timer=0,playing=false,raf=0,dragObj=null,edit='',lastP=0,airUndo=[]
const st=(p=S.p)=>S.step[p]||0,steps={5:2,6:5,7:2,10:1,11:1,12:4,13:4,14:1,16:3,17:2,18:1,19:1,20:3,21:3}
const fmt=(x,d=1,plus=true)=>{let a=Number(Math.abs(x).toFixed(d));return a===0?'0':(x<0?'−':plus?'+':'')+a.toFixed(d)}
const btn=(label,a,on=false,c='',attr='')=>`<button type="button" data-a="${a}" class="${on?'sel ':''}${c}" ${attr}>${label}</button>`
const choice=(list,key,current)=>`<div class="group">${list.map(([v,l])=>btn(l,`set:${key}:${v}`,v===current)).join('')}</div>`
const slider=(key,min,max,step=1,label='')=>`<input type="range" aria-label="${label||key}" data-slider="${key}" min="${min}" max="${max}" step="${step}" value="${S[key]}">`
const hint=t=>`<div class="hint">${t}</div>`,math=t=>`<span class="math">${t}</span>`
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
const limits={angle:[0,360,0,'°',3],heat:[80,160,0,'kJ',3],loss:[0,80,0,'kJ',2],sink:[0,100,0,'%',3],testLoss:[0,100,0,'kJ',3],amount:[10,80,0,'kJ',2],airP:[1,80,0,'kJ',2],airT:[0,80,0,'kJ',2],t19:[10,80,0,'kJ',2]}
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
 if(k==='g'){S.sink=({'A':70,'B':80,'C':60})[v];S.step[11]=0}
 if(k==='example')S.forces=0
 if(k==='proof')S.step[17]=0
 if(k==='case19')S.step[19]=0
}
function memAir(){airUndo.push([S.airP,S.airT,S.compare,st(18),S.book]);if(airUndo.length>60)airUndo.shift()}
function undoAir(){if(airUndo.length)[S.airP,S.airT,S.compare,S.step[18],S.book]=airUndo.pop()}
function answerBox(label,value,show,act='reveal'){
 return `<div class="window" data-double="${act}">${group(label,btn(show?'遮住':'揭晓',act,false,show?'':'major'))}<div class="readout">${show?value:blank}</div></div>`
}

let waitingForRig=false
/* NATIVE_FIGURES */
const useArt=id=>`<use href="#img-engine-${id}"/>`
const paint=(s,c='var(--signal)')=>`<g style="color:${c}">${s}</g>`
const sig='var(--signal)'
function graphText(x,y,v,c='currentColor',size=20,anchor='middle'){
 return txt(x,y,v,'',anchor,`style="font:600 ${size}px var(--sans);fill:${c}"`)
}
// 100 units of crank throw, 352 between the wrist and crank pin. Match the native rig.
function crank(a){
 const t=a*Math.PI/180,b=Math.asin(100*Math.sin(t)/352)
 const x=916+100*Math.cos(t)-352*Math.cos(b)
 return [x-664,b*180/Math.PI]
}
function engine(a,opts={}){
 const {live=false,interactive=false,room=false,cut=true,blue=false}=opts
 const [dx,beta]=crank(a)
 const tween=(type,fn)=>!live||reduce.matches?'':`<animateTransform attributeName="transform" type="${type}" values="${Array.from({length:145},(_,i)=>fn(i*2.5)).join(';')}" dur="5.6s" repeatCount="indefinite"/>`
 const wheel=g=>`<g class="fly" transform="rotate(${a} 916 301)">${tween('rotate',r=>r+' 916 301')}${g}</g>`
 const slide=g=>`<g class="slide" transform="translate(${dx} 0)">${tween('translate',r=>crank(r)[0].toFixed(4)+' 0')}${g}</g>`
 const rod=g=>slide(`<g class="conrod" transform="rotate(${beta} 664 301)">${tween('rotate',r=>crank(r)[1].toFixed(4)+' 664 301')}${g}</g>`)
 const sketch=()=>rect(70,187,306,228,'var(--paper)',6)+rect(90,212,270,178,'var(--fill)',3)+
    rect(114,126,218,60,'var(--paper)',5)+[182,268].map(x=>rect(x-21,82,42,44,'none',5)).join('')+
    line(60,301,1150,301,1,'14 10')+line(916,67,916,529,1,'14 10')+line(378,245,700,245,8)+line(378,357,700,357,8)+
    wheel(dot(916,301,205,'none',10)+dot(916,301,177,'none',3)+seq(8,i=>`<g transform="rotate(${22.5+i*45} 916 301)">${line(916,301,916,124,13)}</g>`)+dot(916,301,31,'var(--paper)',6)+line(916,301,1016,301,22))+
    slide(rect(299,216,52,170,'var(--paper)',6)+line(350,301,664,301,11)+rect(630,261,68,80,'var(--paper)',5))+
    rod(line(664,301,1016,301,26)+[664,1016].map(x=>dot(x,301,25,'var(--paper)',7)+dot(x,301,9,sig)).join(''))+rect(50,528,1086,23,'var(--fill)',4)
 let section=blue?`<g class="${room?'sf-casing':'jacket'}">${useArt('cover')}</g>`:cut?'':useArt('cover')
 const machine=useArt('base')+wheel(useArt('wheel'))+slide(useArt('piston'))+useArt('front')+rod(useArt('rod'))+section
 let g=S.vector?sketch():`<g class="draftRig">${sketch()}</g><g class="readyRig">${machine}</g>`
 if(blue&&!room&&!S.vector)g+=' <g class="blueprint">'+sketch()+'</g>'
 if(live)g+=`<path class="sf-trace${room?' jt-flow':''}" d="M182 15V104M267 104V15" fill="none" stroke="#ff4f1f" stroke-width="8" stroke-dasharray="18 82"/>`
 if(interactive)g+=`<g data-drag="fly" aria-label="沿飞轮拖动曲柄"><circle cx="916" cy="301" r="225" fill="transparent"/>${wheel(dot(1016,301,41,'none',4,'7 6')+dot(1016,301,8,sig,0))}</g>`
 return svg(1200,600,g,'class="rig sf-machine flowArt" role="img" aria-label="往复式蒸汽机，曲柄连杆机构与飞轮"')
}
function thermalPlate(s=0,drag=false,large=false){
 const v=30*s,t=[360-v,300+v],x=96+s*488
 let g=rect(68,62,544,218,'none',1.5,'var(--soft)')+rect(81,75,259,192,S.vector?'none':'url(#metalA)',2)+rect(340,75,259,192,S.vector?'none':'url(#metalB)',2)
 for(let j=0;j<2;j++){
  const cx=211+j*258
  g+=graphText(cx,43,(j?'乙':'甲')+'　/　C = 1 kJ·K⁻¹',undefined,18)
  g+=seq(24,i=>line(cx-116+10*i,81,cx-116+10*i,81+(i%4===0?14:6),1,'','var(--soft)'))
  g+=graphText(cx,156,t[j].toFixed(1)+' K',S.vector?'currentColor':'#151514',33)
  g+=rect(cx-93,185,186,9,'#eeede8',0)+rect(cx-93,185,186*(t[j]-280)/100,9,j?'#30302d':'#ff4f1f',0)
  g+=graphText(cx,236,fmt(j?v:-v,1)+' kJ',S.vector?'currentColor':'#151514',21)
 }
 g+=paint(line(340,70,340,272,4,'4 5'))
 if(!large){
  g+=line(96,352,584,352,2)+seq(21,i=>line(96+i*24.4,352,96+i*24.4,352+(i%5?8:15),1.3))
  g+=graphText(96,394,'初态',undefined,17)+graphText(584,394,'平衡',undefined,17)+graphText(340,400,'传热进度　'+(100*s).toFixed(0)+' %',sig,18)
  g+=`<path class="flow-path" d="M96 352H584" stroke-width="58" stroke="transparent" data-drag="trace"/><g data-drag="trace" class="flow-marker" transform="translate(${x} 352)">${target(0,0)+dot(0,0,33,'transparent',0)}</g>`
 }
 return svg(680,large?310:424,`<defs>${['A','B'].map((q,i)=>`<linearGradient id="metal${q}" x1="${i}" x2="${1-i}" y1="0" y2=".8"><stop stop-color="#7c7c79"/><stop stop-color="#f4f3ec" offset=".43"/><stop stop-color="#bab9b3" offset=".76"/><stop stop-color="#9d9c97" offset="1"/></linearGradient>`).join('')}</defs>`+g,'class="flowArt heat-blocks" aria-label="两个等热容的物体只相互传热"')
}
function contactGraph(){
 const X=f=>85+f*500,Y=t=>300-(t-300)*3.65,now=X(S.s)
 return svg(680,385,seq(5,i=>line(85,Y(300+i*15),592,Y(300+i*15),1,'4 5','var(--line)')+graphText(58,Y(300+i*15)+6,300+i*15,undefined,15))+
 arrow(85,320,85,35)+arrow(85,320,616,320)+graphText(57,28,'T / K',undefined,17)+graphText(509,351,'传热量 / kJ',undefined,16)+
 seq(4,i=>graphText(X(i/3),342,10*i,undefined,14))+line(85,81,585,Y(330),4,'',sig)+line(85,300,585,Y(330),4,'8 5')+
 line(now,61,now,319,1,'4 5')+dot(now,Y(360-30*S.s),6,sig)+dot(now,Y(300+30*S.s),6)+graphText(539,61,'甲　/　实线',sig,18)+graphText(537,280,'乙　/　虚线',undefined,18))
}
function macro(){
 return `<section class="panel origBox"><div class="between"><h2>温度随传热量的变化</h2>${btn('关闭　Esc','close')}</div><div class="flow-macro">${contactGraph()}</div><p>横轴是甲传给乙的热量。两者热容相同，甲每放出 1 kJ 就降温 1 K，乙升温 1 K。交点是两者共同的平衡温度。</p></section>`
}
function examples(){
 const i=S.example,on=S.forces
 let g=graphText(340,38,['只在两端传热','空气在瓶内外流动','相同条件下的金属置换'][i],undefined,19)
 const blocks=[['热端','冷端'],['高压钢瓶','低压侧'],['Zn ＋ Cu²⁺','Zn²⁺ ＋ Cu']][i]
 for(let j=0;j<2;j++){
  const c=131+418*j
  if(i===1)g+=`<rect x="${c-73}" y="122" width="146" height="195" rx="42" fill="var(--fill)" stroke="currentColor" stroke-width="3"/>`+rect(c-22,96,44,26,'var(--ink)',1)+line(c-32,94,c+32,94,6)+seq(j?9:24,n=>dot(c-52+21*(n%6),146+14*Math.floor(n/6),3))
  else if(i===2)g+=path(`M${c-84} 95v197q0 14 14 14h140q14 0 14 -14V95`,3)+rect(c-81,183,162,116,'var(--fill)',0)+rect(c-40,78,27,138,'url(#hatch)',3)
  else g+=rect(c-77,107,154,202,j?'var(--fill)':'url(#hatch)',3)
  g+=graphText(c,235,blocks[j],undefined,i===2?24:23)
 }
 for(let j=0;j<2;j++){
  const y=157+120*j,n=j+1
  g+=`<g role="button" data-a="force:${n}" tabindex="0"><rect x="232" y="${y-67}" width="216" height="106" fill="transparent"/>${paint(arrow(j?432:248,y,j?248:432,y,4,j?'8 5':'')+graphText(340,y-21,j?'逆向':'正向'),on&n?sig:'var(--soft)')}</g>`
 }
 return svg(680,408,g+graphText(340,371,on===3?['制冷机需输入功','压缩机需输入功','电解需输入电功'][i]:'点箭头，比较两个方向',sig,19),'class="flowArt"')
}
function experiment(p){
 let fig,side,cap
 if(p===4){
  fig=thermalPlate(S.s,true)
  cap='两物体与外界绝热，不做功。进度表示已交换的热量，不代表时间。'
  side=group('甲传给乙',`<output>${(30*S.s).toFixed(1)} kJ</output>`)+slider('s',0,1,.002,'传热进度')+
    `<div class="between">${[0,.5,1].map((v,i)=>btn(['初态','途中','平衡'][i],'stop:'+v,S.s===v)).join('')}</div>
    <div class="window"><small>温差　T甲 − T乙</small><div class="readout">${(60*(1-S.s)).toFixed(1)} K</div></div>
    <p>${playing&&reversing?'这是倒放。没有外界干预，温差不会自行恢复。':S.s===1?'达到热平衡，净传热停止。倒放只是在回看。':'热从甲流向乙。两者总能量始终不变。'}</p>
    <div class="between">${btn(playing?'暂停':S.s===1?'重播':'播放','play',false,'major')}${btn('倒放','rewind')}${btn('温度曲线','macro')}${btn(S.vector?'实物':'线图','vector')}</div>`
 }else if(p===5){
  fig=examples();cap='实线表示可自发发生的方向，虚线表示相同条件下的逆向。'
  side=choice([[0,'传热'],[1,'气体'],[2,'置换']],'example',S.example)+
    [1,2].map((n,j)=>`<div class="window"><div class="between"><b>${j?'逆向':'正向'}</b>${btn(S.forces&n?'遮住':'点亮','force:'+n,!!(S.forces&n))}</div><p>${S.forces&n?[['热从高温物体传到低温物体。','通过制冷机做功，把热从冷处送往热处。'],['阀门打开，气体从高压侧流向低压侧。','压缩机消耗功，把空气压回高压瓶。'],['锌被氧化，铜离子被还原为铜。','外加电功，铜失电子，锌离子得电子。']][S.example][j]:blank}</p></div>`).join('')+
    `<div class="between">${btn('教材图解','scan:1')}${btn('核对能量 →','go:6',false,'major')}</div>`
 }else{
  fig=S.runway?steamPath(S.phase):engine(S.angle,{interactive:true,cut:!S.shell})
  cap=S.runway?'实线跟随工质，虚线标出能量交换。给水泵也要消耗功。':'曲柄半径 100，连杆长 352，按比例绘制。转速仅作示意。'
  const dx=crank(S.angle)[0]
  if(S.runway){
   const v=S.phase,steps=['锅炉','汽缸','冷凝器','给水泵']
   const effect=['吸热　Q₁ > 0','膨胀做功','放热　Q₂ < 0','输入功'][v]
   const detail=['高压水在锅炉中吸热，变成高压蒸汽，随后进入汽缸。','蒸汽膨胀，推动活塞对外做功。排出的低压蒸汽叫作乏汽。','乏汽向冷源放热，凝结成液态水。水的压力仍然较低。','给水泵消耗一部分功，把水加压送回锅炉。汽缸输出功减去泵耗功，才是循环的净功。'][v]
   side=group('跟随工质','<b class="mono">0'+(v+1)+' / 04</b>')+choice(steps.map((label,j)=>[j,label]),'phase',v)+
    '<div class="window"><small>'+steps[v]+'</small><div class="readout">'+effect+'</div></div><p>'+detail+'</p>'+
    '<div class="between">'+btn('看机构','loop')+btn('教材图解','scan:4')+btn(steps[(v+1)%4]+' →','set:phase:'+(v+1)%4,false,'major')+'</div>'
  }else side=group('曲柄转角',drum('angle'))+slider('angle',0,360,1,'曲柄转角')+
   `<div class="window"><small>活塞位置　/　从左端算起</small><div class="readout" id="stroke">${(100+.5*dx).toFixed(1)} %</div></div>
   <p>${'位置复原只说明机构走完一圈。要让工质复原，还需放热、加压和再加热。'}</p>
   <div class="between">${btn('工质循环','loop')}${btn(S.shell?'看剖面':'合外壳','shell',S.shell)}${btn(S.vector?'实物':'线图','vector')}${btn(playing?'暂停':reduce.matches?'转 90°':'转一圈','spin',false,'major')}</div>`
 }
 return frame(p,grid(plot(fig,cap),side))
}
function steamPath(phase=-1){
 const paths=[[224,97,452,97],[547,136,547,264],[455,305,226,305],[133,266,133,139]]
 return svg(680,412,
  seq(4,i=>{const [x,y]=[[133,97],[547,97],[547,305],[133,305]][i]
   const color=i===phase?sig:'currentColor'
   const box=rect(x-83,y-31,166,62,i===phase?'var(--highlight)':'var(--paper)',i===phase?3:2,color)+graphText(x,y+7,['锅炉','汽缸','冷凝器','给水泵'][i],color,22)
   return phase<0?box:'<g role="button" style="cursor:pointer" tabindex="0" data-a="set:phase:'+i+'" aria-pressed="'+(i===phase)+'">'+box+'</g>'})+
  paths.map((a,i)=>arrow(...a,3)+(i===phase?line(...a,4,'12 8',sig,'class="heatMotion"'):'' )).join('')+
  graphText(340,79,'高压蒸汽')+graphText(340,342,'冷凝水')+graphText(616,205,'乏汽',undefined,18)+graphText(76,205,'高压水',undefined,18)+
  paint(arrow(133,11,133,57,3,'5 3')+arrow(547,57,547,11,3,'5 3')+arrow(547,344,547,391,3,'5 3')+arrow(133,390,133,344,3,'5 3'))+
  graphText(183,41,'吸热',sig,18)+graphText(598,41,'做功',sig,18)+graphText(597,378,'放热',sig,18)+graphText(184,378,'耗功',sig,18)+
  graphText(340,197,'水 → 蒸汽 → 水',sig,25)+graphText(340,232,'一个工质循环',undefined,17))
}


let reversing=false
function stopPlay(){cancelAnimationFrame(raf);if(playing&&S.p===9)S.angle=Math.round(S.angle);playing=false;reversing=false}
function playTo(end=1){
 stopPlay()
 if(end===1&&S.s===1)S.s=0
 if(!end&&!S.s)S.s=1
 reversing=end<S.s
 if(reduce.matches){S.s=end;stopPlay();draw();return}
 const start=S.s,t0=performance.now()
 playing=true;draw()
 function step(time){
  if(!playing||S.p!==4)return
  const t=clamp((time-t0)/Math.max(50,5400*Math.abs(end-start)),0,1)
  S.s=start+(end-start)*t
  if(t>=1){S.s=end;stopPlay();draw();return}
  $('figure .heat-blocks',page).outerHTML=thermalPlate(S.s,true)
  $('[data-slider=s]',page).value=S.s
  $('output',page).textContent=(30*S.s).toFixed(1)+' kJ'
  $('.readout',page).textContent=(60*(1-S.s)).toFixed(1)+' K'
  $$('[data-a^="stop:"]',page).forEach(b=>b.classList.toggle('sel',S.s===+b.dataset.a.slice(5)))
  raf=requestAnimationFrame(step)
 }
 raf=requestAnimationFrame(step)
}
function spin(){
 if(playing){stopPlay();draw();return}
 S.runway=false
 if(reduce.matches){S.angle=(S.angle+90)%360;draw();return}
 const a=S.angle,time=performance.now()
 playing=true;draw()
 function step(t){
  if(!playing||S.p!==9)return
  const u=clamp((t-time)/5600,0,1)
  if(u>=1){S.angle=a;stopPlay();draw();return}
  S.angle=(a+u*360)%360
  const [d,b]=crank(S.angle)
  for(let el of $$('.fly',page))el.setAttribute('transform','rotate('+S.angle+' 916 301)')
  for(let el of $$('.slide',page))el.setAttribute('transform','translate('+d+' 0)')
  for(let el of $$('.conrod',page))el.setAttribute('transform','rotate('+b+' 664 301)')
  $('#stroke').textContent=(100+d*.5).toFixed(1)+' %'
  $('[data-slider=angle]',page).value=S.angle
  const s=String(Math.round(S.angle)).padStart(3,'0')
  $$('.digit',page).forEach((q,i)=>q.textContent=s[i])
  raf=requestAnimationFrame(step)
 }
 raf=requestAnimationFrame(step)
}



// Keys persist as terms cross the equals sign, change signs, and enter fractions.
const steadyProof=(()=>{
 const v=(s,n='')=>'<i>'+s+'</i>'+(n!==''?'<sub>'+n+'</sub>':'')
 const sections={
  6:{tail:'正放与倒放都守恒。要判断传热方向，还需要第二定律。',steps:[
    ['选两个物体组成系统。','封闭系统','ΔU = Q + W','甲与乙只在接触面上传热。把它们合在一起，接触面就成了内部边界。'],
    ['去掉对外的热交换和功。','与外界绝热','Q = 0， W = 0','外界既不供热也不做功。甲乙之间的热量只是系统内部的能量转移。'],
    ['把系统总变化分给两个物体。','能量守恒','ΔU = ΔU甲 + ΔU乙','忽略其他能量变化。两者的内能变化之和为零，单独一个物体的内能仍可改变。'],
    ['把乙的内能变化移过等号。','移项','ΔU甲 = −ΔU乙','两个变化量大小相等、符号相反。单靠这个等式还看不出谁升温、谁降温。'],
    ['正向，甲放出 30 kJ。','热平衡','360 K、300 K → 330 K','热容各为 1 kJ/K。高温的甲放热，低温的乙吸热，最终温度相等。'],
    ['试着倒放，甲吸收 30 kJ。','只做代数检验','330 K → 360 K、300 K','两者的总能量仍然不变。可是在没有外界作用的条件下，温差不会自发地重新出现。']
   ]},
  12:{tail:'工质吸热取正，外界对它做功取正。热机输出的功用 −W 表示。',steps:[
    ['以完成一次循环的工质为系统。','第一定律','ΔU = Q + W','这里的 Q 和 W 都是整个循环的代数和。忽略整体动能和势能变化。'],
    ['工质复原，内能变化为零。','状态函数','U末 = U初','工质回到原状态。内能的变化为零，吸收的热和对外做的功却都可以不为零。'],
    ['分别写出与两个热源交换的热量。','两个热源','Q = Q₁ + Q₂','从热源吸热，Q₁ 为正。向冷源放热，Q₂ 为负。两个带符号的热量相加，得到工质的净吸热量。'],
    ['把 W 移到左侧，得到输出功。','每个循环','−W = Q₁ + Q₂','净吸热量等于输出的净功。看清移项后的负号，输出功的大小为正。'],
    ['代入每循环吸热 100 kJ、放热 60 kJ。','课堂算例','W = −40 kJ','从热源得到 100 kJ，交给冷源 60 kJ，余下的 40 kJ 以净功的形式输出。']
   ]},
  13:{tail:'效率是无量纲的比值。两项要用同一单位，分母是从高温热源吸收的热量。',steps:[
    ['用输出功除以吸热量。','式 (3.1.1)','η = −W / Q₁','这里用一个循环对外做的净功来衡量热机的有用输出。分母取 Q₁，不取净吸热量。'],
    ['把上一步的能量收支代入分子。','循环收支','−W = Q₁ + Q₂','把输出功换成两个带符号的热量之和。此时 Q₂ 本身就是负数。'],
    ['让分子里的两项分别除以 Q₁。','拆分分式','Q₁ > 0','第一个分式分子、分母相同。第二个分式保留冷源一侧的热量及其符号。'],
    ['约掉相同的 Q₁。','带符号的热量','Q₂ = −|Q₂|','因为 Q₂ 为负，右边小于 1。写成放热量的大小时，两个分式之间就要用减号。'],
    ['检查数值与单位。','效率','40 kJ / 100 kJ','把 Q₁ = 100 kJ、Q₂ = −60 kJ 代入，两个能量单位相消，输出功占吸热量的 40%。']
   ]},
  16:{tail:'开尔文说法的关键是从单一热源吸热、全部做功，且没有其他变化。',steps:[
    ['先看一次膨胀，不要求复原。','理想气体','T₂ = T₁','一定量理想气体与一个恒温热源接触，经历等温可逆膨胀，只做体积功。'],
    ['理想气体的内能只取决于温度。','等温过程','ΔT = 0','温度不变，所以内能不变。这个结论依赖理想气体条件，不能随意推广。'],
    ['写出热与功的关系。','体积增大','V₂ > V₁','膨胀时外界对气体做负功，气体吸热。体积已改变，不能把这一步当作完整循环。'],
    ['把输出功放在左边。','开尔文说法','−W = Q','吸收的热全部转化为功，但气体体积增大。若沿原路等温压回去，外界需付出同样多的功。']
   ]}
 }
 function equation(p,k){
  const term=(id,html,tip='',hot=false)=>'<span data-id="'+id+'" class="proof-token'+(hot?' hot':'')+'"'+(tip?' tabindex="0" data-tip="'+tip+'" aria-label="'+tip+'"':'')+'>'+html+'</span>'
  const sign=(id,value='+',hot=false)=>term('s-'+id,'<span class="proof-sign">'+value+'</span>','',hot)
  const eq=term('eq','='),run=(...parts)=>'<span class="proof-run">'+parts.join('')+'</span>'
  const w=term('w',v('W'),'外界对系统做功为正。热机输出净功时 W 为负。',k===3)
  const work=sign('w','−',k===3)+w
  const u=term('u','Δ'+v('U'),'系统热力学能的末值减初值。')
  const z=term('zero','0','内能变化为零，内能本身不一定为零。',k===1)
  const q=term('q',v('Q'),'系统吸热为正。循环的 Q 是净吸热量。')
  const h=term('h',v('Q',1),'工质从高温热源吸收的热量，Q₁ 大于零。',p===13&&k===2)
  const l=term('l',v('Q',2),'工质向低温热源放热，Q₂ 小于零。',p===12&&k===2||p===13&&k===3)
  const first=run(k?z:u,eq,q,sign('w'),w)
  if(p===6){
   const a=term('a','Δ'+v('U','甲'),'甲的内能变化。'),b=term('b','Δ'+v('U','乙'),'乙的内能变化。')
   if(!k)return first
   if(k===1)return run(u,eq,z)
   if(k===2)return run(a,sign('b'),b,eq,z)
   if(k===3)return run(a,eq,sign('b','−',true),b)
   const n=k===4?'−30':'＋30',m=k===4?'＋30':'−30'
   return run(term('a',n+' kJ','甲的内能变化，单位 kJ。',true),sign('b'),term('b','('+m+' kJ)','乙的内能变化，单位 kJ。'),eq,z,term('unit','&nbsp;kJ'))
  }
  if(p===12){
   if(k<=1)return first
   if(k===2)return run(z,eq,h,sign('l'),l,sign('w'),w)
   if(k===3)return run(work,eq,h,sign('l'),l)
   return run(work,eq,term('h','(100'),sign('l'),term('l','(−60)) kJ'),term('eq2','='),term('r','40 kJ','工质在每个循环对外做的净功。',true))
  }
  if(p===13){
   const eta=term('eta',v('η'),'热机效率，输出功占高温热源供热量的比例。')
   const den=term('den',v('Q',1),'分母用吸热量，不能用净吸热量。')
   if(k===0)return run(eta,eq,frac(work,den))
   if(k===1)return run(eta,eq,frac(h+sign('l')+l,den))
   const part=sign('l')+frac(l,den)
   if(k===2)return run(eta,eq,frac(h,term('denA',v('Q',1),'同一热量除以自身，结果为 1。',true)),part)
   if(k===3)return run(eta,eq,term('one','1','Q₁ 除以 Q₁。',true),part)
   return run(eta,eq,term('one','1'),sign('l'),frac(term('l','−60'),term('den','100')),term('eq2','='),term('r','40%','净功为每循环 40 kJ。',true))
  }
  if(k<2)return first
  if(k===2)return run(z,eq,q,sign('w'),w)+run(term('v',v('V',2)+' > '+v('V',1),'膨胀留下的变化。',true))
  return run(work,eq,q)+run(term('v',v('V',2)+' > '+v('V',1),'体积改变，不是循环。',true))
 }
 function render(p){
  const k=st(p),section=sections[p],last=section.steps.length-1
  const [caption,ref,formula,description]=section.steps[k]
  const dots=seq(last+1,i=>btn('','step:'+i,k===i,k>i?'past':'',
   'aria-label="第 '+(i+1)+' 步，'+section.steps[i][0]+'" title="'+section.steps[i][0]+'"'+(i===k?' aria-current="step"':'')))
  const controls=(p===16?btn('动手调平 ↗','coach',false,'coach-invite'):'')+
    btn('← 上一步','minus',false,'',k?'':'disabled')+btn(k===last?'下一幕 →':'推导 →','plus',false,'major')
  const size={6:[51,51,54,46,43,44],12:[52,54,54,55,51],13:[45,42,42,40,45],16:[51,52,56,54]}[p][k]
  const board='<section class="panel board steady-proof"><div class="boardhead between">'+
   '<div class="segments group">'+dots+'</div><div class="group">'+controls+'</div></div>'+
   '<div class="row"><span class="chip">STEP '+(k+1)+' / '+(last+1)+'</span><span class="exprnote">'+caption+'</span></div>'+
   '<div class="expression proof-equation" data-proof="'+p+'.'+k+'" style="--proof-size:'+size+'px">'+equation(p,k)+'</div>'+
   '<div class="proof proof-explain"><div class="proof-ref"><strong>'+ref+'</strong>'+math(formula)+'</div>'+
   '<p>'+description+'</p></div><div id="tip" role="status" hidden></div></section>'
  return frame(p,board+hint(section.tail),TEXT[p][0])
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
  const exchange=([12,16].includes(p)&&Math.min(from,k)<=2&&Math.max(from,k)>=3)||(p===6&&Math.min(from,k)===2&&Math.max(from,k)===3)
  const reduceArea=p===13&&from===2&&k===3
  const narrow=stage.classList.contains('narrow')
  const timing={duration:exchange?885:610,easing:'cubic-bezier(.34,.05,.24,1)',delay:reduceArea?265:0,fill:'backwards'}
  const r=page.getBoundingClientRect(),zoom=r.width/page.offsetWidth||1
  const center=root.getBoundingClientRect()
  const factor=center.width/(parseFloat(getComputedStyle(root).width)||1)||zoom
  const travel=(a,b)=>a&&b?Math.abs(a.x-b.x)+(narrow?Math.abs(a.y-b.y)*2:0):0
  function anchor(id,items){
   if(items[id])return items[id]
   if(id==='u'||id==='zero')return items.zero||items.u
   if(id==='q'||id==='h')return items.h||items.q
   if(id==='a'||id==='denA'||id==='one')return items.one||items.h||items.denA
   if(id==='w'||id==='v')return items.w||items.v
   if(id==='l'||id==='r')return items.r||items.l
  }
  for(const [id,b] of Object.entries(next)){
   const a=anchor(id,old)
   if(!a){
    b.el.animate([{opacity:0,transform:'scale(.75)'},{opacity:1,transform:'scale(1)'}],
      {...timing,delay:timing.delay+165,duration:365})
    continue
   }
   const dx=(a.x-b.x)/factor,dy=(a.y-b.y)/factor
   const movingOutlet=exchange&&['s-w','w','s-b','b'].includes(id)
   const movingInlet=exchange&&['zero','h','q','a','s-a'].includes(id)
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
   const cancel=reduceArea&&(id==='h'||id==='denA')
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

function control(label,key,step=1){
 const [a,b]=limits[key]
 return `<div class="flowCtrl">${group(label,drum(key))}${slider(key,a,b,step,label)}</div>`
}
function resultLine(label,val){return `<div class="between flowData"><span>${label}</span><output>${val}</output></div>`}

function stream(x,y,X,Y,n,c='currentColor'){
 if(!n)return ''
 const horizontal=y===Y
 const thickness=clamp(n*.24,3,34)
 const tip=horizontal?[X-16*Math.sign(X-x),Y]:[X,Y-16*Math.sign(Y-y)]
 return line(x,y,...tip,thickness,'',c)+
   line(x,y,...tip,1.5,'9 11','var(--paper)','class="heatMotion"')+
   `<path d="M-18 -${thickness*.5+5} L0 0 L-18 ${thickness*.5+5}Z" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})" fill="${c}"/>`
}
function engineFlow(q,l,reveal=true,adjust=false){
 const w=q-l
 let g=rect(87,12,368,60,'var(--fill)',2)+graphText(271,51,'高温热源　T₁',undefined,24)
 g+=rect(87,377,368,60,'var(--fill)',2)+graphText(271,415,'低温热源　T₂',undefined,24)
 g+=dot(271,224,65,'var(--paper)',3)+graphText(271,232,'热机',undefined,25)
 g+=stream(271,75,271,155,q,sig)+graphText(235,118,'Q₁ = '+q,sig,22,'end')
 g+=stream(271,293,271,373,l)+graphText(235,343,'−Q₂ = '+l,undefined,22,'end')
 g+=stream(339,224,578,224,w,sig)+graphText(465,187,'−W = '+(reveal?w:'?'),sig,23)+graphText(463,265,'输出功',undefined,16)
 g+=graphText(578,49,'kJ / 循环',undefined,17)
 if(adjust){
  const x=363+3*l
  g+=line(363,342,603,342,2)+graphText(481,319,'拖动改变放热量',undefined,15)
  g+=`<g data-drag="split">${line(363,342,603,342,46,'','transparent')+target(x,342)}</g>`
 }
 return svg(680,451,g,'class="energyDiagram" aria-label="热机从高温热源吸热，对外做功，并向低温热源放热"')
}
const loads={A:100,B:200,C:60}
const workOf=(q,r)=>q*(100-r)/100
function comparePlot(){
 const q=loads[S.g],s=S.sink,unit=S.unit
 let g=seq(6,i=>line(80+104*i,65,80+104*i,378,1,'5 6','var(--line)')+graphText(80+104*i,410,unit==='J'?i*40000:i*40,undefined,15))
 g+=graphText(596,32,unit,undefined,17)
 for(const [n,v] of [[0,{g:S.g,s}],[1,S.lock]]){
  const y=109+n*160
  if(!v){g+=graphText(340,y+48,'锁定当前读数，换一台热机比较','var(--soft)',17);continue}
  const total=loads[v.g],power=workOf(total,v.s)
  const x=80+power*2.6
  g+=graphText(80,y-27,'工况 '+({A:'甲',B:'乙',C:'丙'}[v.g])+(n?'　/　锁定':'　/　当前'),undefined,20,'start')+
     graphText(596,y-27,(n||st(11))?'η = '+(100-v.s)+' %':'η = ?',sig,21,'end')
  g+=rect(80,y,total*2.6,52,'url(#hatch)',1)+rect(80,y,power*2.6,52,sig,0)
  if(!n)g+=`<g data-drag="eff">${rect(74,y-5,total*2.6+12,77,'transparent',0)+target(x,y+52)}</g>`
 }
 return svg(680,440,g)
}
function efficiencyPlot(){
 const f=S.testLoss,px=86+5.15*f,py=60+3.15*f
 let g=seq(6,i=>line(86,60+i*63,601,60+i*63,1,'4 6','var(--line)')+line(86+i*103,60,86+i*103,375,1,'4 6','var(--line)')+graphText(47,67+i*63,100-i*20,undefined,16)+graphText(86+i*103,403,20*i,undefined,16))
 g+=arrow(86,375,86,24)+arrow(86,375,632,375)+graphText(46,26,'η / %',undefined,17)+graphText(528,432,'放热量 −Q₂ / kJ',undefined,17)
 g+=line(86,60,601,375,3)+dot(86,60,8,'var(--paper)',3)+graphText(216,62,'100%　/　待检验',sig,19)
 g+=line(px,py,px,375,2,'5 4',sig)+line(86,py,px,py,2,'5 4',sig)
 g+=`<g data-drag="thermal">${rect(68,39,556,357,'transparent',0)+target(px,py)}</g>`
 return svg(680,447,g)
}
function coupled(k=st(17),mode=S.proof,d=S.amount){
 const c=mode==='C',w=20,q=d+w
 let g=rect(70,22,538,59,'var(--fill)',2)+rect(70,362,538,59,'var(--fill)',2)
 const mark=(x,y,v)=>graphText(x,y,v,sig,21)
 g+=graphText(339,59,'高温热源'+(k===2?(c?'　净放热 '+w:'　净吸热 '+d):''),undefined,23)+graphText(339,401,'低温热源'+(k===2?(c?'　无净变化':'　净放热 '+d):''),undefined,23)
 if(k===2){
  if(c)g+=stream(222,86,222,215,w,sig)+stream(222,215,553,215,w,sig)+mark(422,187,'输出功 '+w)+mark(330,311,'其余均复原')
  else g+=stream(340,358,340,87,d,sig)+mark(437,226,'传热 '+d)+graphText(340,329,'')
 }else if(c){
  g+=dot(218,220,50,'var(--paper)',2)+graphText(218,227,'热机')+stream(218,84,218,167,q)+mark(155,128,q)+stream(218,273,218,359,d)+mark(155,322,d)+stream(272,220,393,220,w,sig)+mark(332,197,'功 '+w)
  if(k)g+=stream(515,359,515,84,d,sig)+mark(563,229,d)+graphText(456,283,'假设',undefined,16)+graphText(456,307,'自发',undefined,16)
 }else{
  g+=dot(202,222,59,'var(--paper)',2)+graphText(202,212,'假想',sig,17)+graphText(202,237,'热机',sig,19)+stream(202,359,202,286,d)+mark(146,328,d)+stream(266,222,433,222,d,sig)+mark(345,194,'功 '+d)
  if(k)g+=rect(438,185,118,74,'var(--fill)',2)+graphText(497,229,'摩擦')+stream(497,181,497,85,d,sig)+mark(561,139,d)
 }
 return svg(680,450,g,'aria-label="假设一种说法失效，对照两台循环装置的净效果"')
}
function balancePlot(q=S.airP,w=S.airT,compare=S.compare){
 let xx=n=>90+n*6,yy=n=>407-n*4.5,x=xx(q),y=yy(w)
 let s=path('M90 407V47H570Z',0,'none','var(--fill)')+path('M90 407H570V47Z',0,'none','var(--highlight)')
 s+=seq(9,i=>line(90,yy(i*10),570,yy(i*10),1,'4 4','var(--line)')+line(xx(i*10),47,xx(i*10),407,1,'4 4','var(--line)')+txt(70,yy(i*10)+5,i*10,'tick')+txt(xx(i*10),431,i*10,'tick'))
 s+=arrow(90,407,603,407)+arrow(90,407,90,24)+line(90,407,570,47,3,'',sig)
 s+=graphText(107,26,'假想回传热量 R / kJ','currentColor',17,'start')+graphText(580,457,'热机放热量 D / kJ','currentColor',17,'end')
 s+=graphText(217,133,'冷源净放热')+graphText(464,336,'冷源净吸热',sig)+graphText(512,54,'D = R',sig,16)
 if(compare)s+=dot(xx(compare[0]),yy(compare[1]),13,'none',3,'5 4')+line(xx(compare[0]),yy(compare[1]),x,y,1,'5 4')
 s+=line(90,y,x,y,2,'7 6')+line(x,y,x,407,2,'7 6')+target(x,y)
 return svg(657,466,s,'data-drag="air" data-double="compare" aria-label="热机放热量与假想回传热量的组合"')
}

function devicesPlot(){
 const n=S.case19,v=S.t19,y=359-3.6*v
 const info=[['等温膨胀','吸热','做功'],['制冷机','从冷源吸热','输入功'],['假想单源热机','吸热','做功']][n]
 let g=graphText(340,36,info[0],sig,22)+line(82,359,610,359,2)
 g+=seq(5,j=>line(82,359-72*j,610,359-72*j,1,'6 4','var(--line)')+graphText(57,365-72*j,20*j,undefined,16))+graphText(57,48,'kJ',undefined,17)
 for(let j=0;j<2;j++){
  const x=220+225*j,b=n===1&&j?v/2:v
  g+=rect(x-45,359-3.6*b,90,3.6*b,j?'url(#hatch)':sig,1)+graphText(x,393,info[j+1],undefined,18)
 }
 g+=`<g class="tempMark" data-drag="temp">${line(83,y,609,y,2,'6 5',sig)+line(83,y,609,y,41,'','transparent')+target(609,y)+dot(609,y,30,'transparent',0)}</g>`
 return svg(680,424,g)
}
function plotPage(p){
 let k=st(p),a,b,cap
 if(p===10){
  const w=S.heat-S.loss
  a=engineFlow(S.heat,S.loss,k,true)
  b=control('吸热量 Q₁','heat')+control('放热量 −Q₂','loss')+resultLine('工质的 Q₂',fmt(-S.loss,0)+' kJ')+
   answerBox('每循环输出功 −W',w+' kJ',k)+hint(!S.loss?'假设不放热，循环又无其他变化。这是第二类永动机。':!w?'输出功为零，装置只是在传热。':'热机向低温热源放热时，工质的 Q₂ 为负。')
  cap='据图 3.1.1 重绘。按能量守恒试算，不代表任意热源温度下都能做到。'
 }else if(p===11){
  const q=loads[S.g],out=workOf(q,S.sink)
  const val=n=>+(n*(S.unit==='J'?1000:1)).toFixed(2)+' '+S.unit
  a=comparePlot()
  b=group('工况',choice([['A','甲'],['B','乙'],['C','丙']],'g',S.g))+resultLine('吸热量 Q₁',val(q))+control('放热占比','sink')+resultLine('输出功 −W',val(out))+
    answerBox('热机效率 η',(100-S.sink)+' %',k)+
    `<div class="between">${btn(S.lock?'解除锁定':'锁定比较','lock',!!S.lock)}${choice([['kJ','kJ'],['J','J']],'unit',S.unit)}</div>`
  cap=S.sink===0?'全部变成功只是算式端点。单一热源循环且无其他变化时不可能。':'橙色为输出功，斜线为放热量。拖动分界点，改变两者比例。'
 }else if(p===14){
  const x=S.testLoss
  a=efficiencyPlot()
  b=resultLine('工质吸热量 Q₁','100 kJ')+control('放热量 −Q₂','testLoss')+
  group('试算值',choice([[0,'0'],[40,'40'],[80,'80']],'testLoss',x))+resultLine('输出功 −W',(100-x)+' kJ')+answerBox('热机效率 η',(100-x)+' %',k)+
   hint(!x?'100% 符合能量守恒。但从单一热源循环取热，若无其他变化，这一点不可能达到。':x===100?'全部传给冷源，输出功为零。':'仅凭守恒得到的直线，不能判定实际可达到的效率。')
  cap='横轴取放热量的大小。热机效率的理论上限留到 § 3.2 再讨论。'
 }else if(p===17){
  const c=S.proof==='C'
  a=coupled()
  b=group('假设违反',choice([['C','克劳修斯'],['K','开尔文']],'proof',S.proof))+
   control(c?'热机放热量':'从冷源吸热','amount')+
   `<div class="window"><b>${['① 单台装置','② 接入第二台','③ 只看净效果'][k]}</b><p>${(c?['热机吸热 '+(S.amount+20)+' kJ，放热 '+S.amount+' kJ，输出 20 kJ 功。','假设放出的热全部自行回到热源，不消耗功。','只从高温热源取热做功，违反开尔文说法。']:['假设热机只从低温热源吸热，全部做功，其他均不变。','把全部输出功用于摩擦发热，传给高温热源。','只剩热从低温传向高温，违反克劳修斯说法。'])[k]}</p></div>
    <div class="between">${btn('← 上一步','minus',false,'',k?'':'disabled')}${btn(k===2?'重看':'下一步 →',k===2?'step:0':'plus',false,'major')}</div>
    <div class="between">${btn('图解','scan:3')}${btn('动手调平 ↗','coach')}</div>`
  cap='反证演示。数值单位为 kJ，假想装置均为循环装置。'
 }else if(p===18){
  if(S.book)return frame(18,`<div class="panel padded explain18"><h2>斜线上，冷源没有净变化</h2><p>假设热机从热源吸收 D + 20 kJ，输出 20 kJ 功，向冷源排放 D kJ。再假设有一台装置无须做功就能把 R kJ 从冷源送回热源。</p><div class="formula">D − R = ${S.airP} − ${S.airT} = ${S.airP-S.airT} kJ</div><p>沿斜线取 D = R，冷源复原。高温热源净放热 20 kJ，外界得到 20 kJ 功。这个净效果恰好违反开尔文说法。</p>${btn('返回图表','book')}</div>`)
  a=balancePlot()
  b=control('热机放热 D','airP')+control('假想回传 R','airT')+answerBox('冷源净吸热 D − R',fmt(S.airP-S.airT,0)+' kJ',k)+
  `<div class="group">${btn(S.compare?'取消对照':'锁定比较点','compare',!!S.compare)}${btn('撤销','undoAir',false,'',airUndo.length?'':'disabled')}${btn('读图','book')}</div>`+
  hint(S.compare?'对照点　冷源净吸热 '+fmt(S.compare[0]-S.compare[1],0)+' kJ。':S.airP===S.airT?'冷源复原，净效果是把热源的 20 kJ 热全部变成功。':'双击图面锁定。斜线上 D = R，冷源没有净变化。')
  cap='假设回传不耗功。热机每循环吸热 D + 20 kJ，输出 20 kJ 功。'
 }else if(p===19){
  const i=S.case19,v=S.t19
  a=devicesPlot()
  b=choice([[0,'膨胀'],[1,'制冷'],[2,'单源热机']],'case19',i)+
   control(i===1?'从冷源吸热':'吸热量','t19')+
   group('设值',choice([[20,'20'],[40,'40'],[60,'60']],'t19',v))+
   resultLine(i===1?'向热源放热':'输出功',(i===1?1.5*v:v)+' kJ')+
   answerBox('其他变化',[ '体积增大','消耗 '+v/2+' kJ 功','无　/　不可能'][i],k)+
   hint(['理想气体等温可逆膨胀，末态与初态不同。','制冷机循环运行。示例中输入功为从冷源吸热量的一半。','假设反复循环，唯一效果是从单一热源取热并全部做功。'][i])
  cap='上下拖动橙点，比较相同吸热量下各过程还伴随什么变化。'
 }
 return frame(p,grid(plot(a,cap),b))
}

function overview(p){
 const end=p===21,k=st(21),ready=S.done.every(Boolean)
 const col=`<colgroup>${[16,24,24,13,23].map(w=>`<col style="width:${w}%">`).join('')}</colgroup>`
 const rows=opening.map((g,i)=>{
  const answer=[0,0,1][i],prediction=S.guess[g]
  const pick=signs.map((label,j)=>btn(label,'guess:'+g+':'+j,prediction===j,'',(end||S.frozen)?'disabled':'')).join('')
  const reveal=end&&k?`<b>${signs[answer]}${prediction==null?'':prediction===2?' · 存疑':prediction===answer?' ✓':' ×'}</b>${k>=2?`<br><span>${['体积增大','外界做功','违反开尔文说法'][i]}</span>`:''}`:blank
  return `<tr><td><span class="sample">${'甲乙丙'[i]}　<b>${names[g]}</b></span></td><td>${samples[i]}</td>
   <td><div class="group center">${pick}</div></td><td>${end?(S.most===g?'● 预测':'—')+(k===3&&S.most===g?(g==='pump'?' ✓':' ×'):''):btn(S.most===g?'● 已选':'○ 选它','most:'+g,S.most===g,'',S.frozen?'disabled':'')}</td>
   <td class="delta" data-double="plus">${reveal}</td></tr>`
 }).join('')
 const cards=chapters.map((name,i)=>`<section class="panel chapter ${S.done[i]?'done':''}" data-a="go:${starts[i]}" tabindex="0" role="link"><div class="between"><small class="mono">${pad(i+1)}　/　${S.done[i]?'已记录':'第'+'一二三'[i]+'章'}</small>${btn(S.show[i]?'●':'○','toggle:'+i,false,'circle',`aria-label="显示或隐藏第 ${i+1} 章结论" ${S.done[i]?'':'disabled'}`)}</div><h3>${name}</h3><p>${S.show[i]?results[i]:''}</p><div class="between"><span>${S.done[i]?'回看实验':'进入本章'}</span><span class="mono">P${pad(starts[i])}–${[7,14,21][i]} →</span></div></section>`).join('')

 const endrow=`<div class="between endrow"><span>${k===3?'乙　/　制冷需要输入功':'预测要输入功　'+(names[S.most]||'未选')}</span><div class="group">${btn('重做预测','redo')}${btn('引用出处','r')}${k<3?btn(['揭示判断','检查条件','核对输入功'][k]+' →','plus',false,'major'):''}</div></div>
 <div class="cards final">${['守恒不能判定方向。','效率按完整循环算。','别漏掉其他变化。'].map((x,i)=>`<section class="panel"><small>0${i+1}　/　${chapters[i]}</small><h3>${k===3?x:'—'}</h3></section>`).join('')}</div>`
 return frame(p,`<div class="overview"><table class="samples">${col}<thead><tr><th>过程</th><th>给定条件</th><th>能否实现</th><th>需输入功</th><th class="delta">${end?'核对结果':'依据'}</th></tr></thead><tbody>${rows}</tbody></table>${end?endrow:`<div class="between overviewline"><span class="small">${ready?'三章结论已记录，回到最初的预测。':S.frozen?'已保留开场判断。'+btn('重做预测','redo'):'乙只与两个热源交换热量，装置循环运行。可跳过预测。'}</span>${btn(ready?'核对最初的判断 →':'进入第'+'一二三'[S.done.indexOf(false)]+'章 →','route',false,ready?'major':'')}</div><div class="cards">${cards}</div>`}</div>`)
}
const quizText=['只要热力学允许，一个反应就一定会很快发生。','理想气体等温可逆膨胀时，可以把吸收的热全部转化为功。','家用冰箱把热从低温处送到高温处，违反第二定律。']
const evidence=['热力学判断可能性，快慢还要考察动力学。','理想气体内能不变，但体积增大，未完成循环。','压缩机消耗电功，环境也发生了其他变化。']
function quiz(){
 return frame(20,`<div class="exercises">${quizText.map((t,i)=>`<section class="panel exercise" data-double="quizreveal:${i}"><span class="qno">0${i+1}</span><div class="spread"><h3>${t}</h3><div class="explain">${S.revealed[i]?`<b>${S.quiz[i]===[false,true,false][i]?'✓ 判断正确':S.quiz[i]!=null?'× 再想一想':'错误'}</b>　${evidence[i]}`:' '}</div></div><div class="spread"><div class="group">${[true,false].map(v=>btn(v?'对':'错','quiz:'+i+':'+v,S.quiz[i]===v)).join('')}${btn(S.revealed[i]?'遮住':'揭晓','quizreveal:'+i,false,'',S.quiz[i]==null?'disabled':'')}</div>${btn('回到 P'+pad([7,16,19][i])+' 检查 ↗','review:'+[7,16,19][i])}</div></section>`).join('')}</div>`)
}


function comparePage(){
 let k=st(7)
 const cases=['两块温度不同的金属只彼此接触，热会自发地从哪边传到哪边？','常温下氢和氧有生成水的趋势，混合后是否马上出现可见变化？']
 return frame(7,`<div class="compare7">${cases.map((name,i)=>`<div class="panel padded spread">
 <div class="between"><b>${i?'乙　/　反应快慢':'甲　/　传热方向'}</b><small>${i?'氢与氧':'高温与低温'}</small></div>
 ${i?svg(500,185,arrow(50,152,476,152)+arrow(50,152,50,17)+graphText(455,177,'进程',undefined,15)+graphText(28,23,'能量',undefined,15)+path('M62 86 H115 C185 86 163 26 227 26 S278 135 379 135 H450',3,sig)+line(226,26,226,86,2,'5 4')+line(115,86,225,86,2,'5 4')+graphText(338,49,'反应能垒示意',undefined,17)):svg(500,185,rect(64,48,125,90,'url(#hatch)',2)+rect(311,48,125,90,'var(--fill)',2)+graphText(126,99,'360 K',sig,25)+graphText(374,99,'300 K',undefined,25)+(k?paint(arrow(197,94,302,94,4)):graphText(250,104,'?',undefined,32)))}
 <p>${name}</p><div class="between"><div class="group">${['能判断','不能判断'].map((l,j)=>btn(l,'check:'+i+':'+j,S.check7[i]===j)).join('')}</div><strong>${k?(S.check7[i]==null?'':S.check7[i]===i?'✓ ':'× ')+(i?'要看动力学':'高温到低温'):'待核对'}</strong></div></div>`).join('')}</div>
 <div class="panel below7 row"><span>${['只凭热力学，能回答这两个问题吗？','热力学给出方向。反应要跨越能垒，快慢还取决于动力学。','允许发生不等于立即发生。没有观察到变化，也不能据此判定反应不可能。'][k]}</span>${btn(['核对判断','再看速率','返回对照'][k],k===2?'step:1':'plus',false,'major')}</div>`)
}
function render(p){
 if([1,3,8,15].includes(p))return poster(p)
 if(p===2||p===21)return overview(p)
 if(p===4||p===5||p===9)return experiment(p)
 if([6,12,13,16].includes(p))return formulaPage(p)
 if(p===7)return comparePage()
 if(p===20)return quiz()
 return plotPage(p)
}

/* § 3.1 • Room edition. All dimensions below are CSS pixels.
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
  plus(800,43,red)+word('SECOND LAW',40,286,1520,268,paper)+
  block(0,319,1600,581,red)+micro('§ 3.1',44,390,116,black)+micro('HEAT ENGINE  /  03',1270,390,288,black)+
  word('HEAT &amp;',48,614,1504,273,black)+word('WORK',48,840,1504,273,black))
 const bottom=board(1600,900,
  block(0,0,1600,900,black)+block(0,0,1600,302,red)+
  word('Q',117,213,221,223,black,'font-family:var(--math);font-style:italic')+
  word('W',657,226,220,247,black,'font-family:var(--math);font-style:italic')+
  word('η',1171,227,312,238,black,'font-family:var(--math);font-style:italic')+
  [515,1062].map(x=>`<path fill="${black}" d="M${x} 70h22l-62 162h-22z"/>`).join('')+
  block(0,311,1600,260,paper)+word('Q',321,517,198,211,black,'font-family:var(--math);font-style:italic')+
  word('1',520,540,67,106,black)+block(647,433,132,19,black)+block(703,380,19,126,black)+
  word('Q',806,517,198,211,black,'font-family:var(--math);font-style:italic')+word('2',1005,540,66,106,black)+
  block(1114,401,109,17,black)+block(1114,453,109,17,black)+word('?',1288,523,111,218,black)+
  [100,1450].map(x=>repeat(5,i=>block(x+i*20,360,8,163,black))).join('')+
  word('热能全变成功吗',116,827,1248,208,paper)+word('？',1378,830,181,213,red))
 function side(right){
  const bg=right?paper:black,ink=right?black:paper
  const num=right?'02':'01',cx=415,cy=408
  let scale=repeat(81,i=>{
   const angle=(i-40)*3.375, d=i%10===0?47:i%5===0?30:16
   return `<path transform="rotate(${angle} ${cx} ${cy})" stroke="${ink}" stroke-width="${i%10===0?8:3}" d="M${cx} 133v${d}"/>`
  })
  let needle=`<g transform="rotate(${right?-31:31} ${cx} ${cy})"><path fill="${red}" d="M394 197L415 112 436 197Z"/></g>`
  return board(830,900,block(0,0,830,900,bg)+
    micro(right?'(02)  COLD':'(01)  HOT',41,58,224,ink)+word(right?'低温端':'高温端',651,60,133,36,ink,'font-weight:700')+
    block(40,87,746,3,ink)+
    '<g class="jt-meter">'+scale+needle+`<circle cx="415" cy="408" r="292" stroke="${ink}" stroke-width="2" fill="none"/>`+
    word('T',274,487,209,350,ink,'font-family:var(--math);font-style:italic;font-weight:700')+
    word(right?'2':'1',484,524,86,148,ink)+
    block(56,643,718,223,bg)+'</g><g class="jt-h-value">'+word('热源',77,821,274,119,ink,'font-weight:800')+word(num,401,830,348,212,ink)+
    '</g><g class="jt-v-value">'+word('热源',225,672,380,86,ink,'font-weight:700')+word(num,154,828,522,155,ink)+'</g>'+
    block(44,863,742,4,ink)+[56,772].map(x=>plus(x,405,ink)).join(''))
 }
 const wheel=board(720,720,repeat(120,i=>`<path transform="rotate(${i*3} 360 360)" d="M360 18v${i%10===0?24:i%5===0?15:7}" stroke="${i%30===0?red:'#777774'}" stroke-width="${i%10?1.4:2.8}"/>`)+
  `<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>`)
 return `<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${top}</div><div class="jt-wall jt-bottom">${bottom}</div>
  <div class="jt-wall jt-l">${side(false)}</div><div class="jt-wall jt-r">${side(true)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${wheel}</div></div>
   <div class="jt-bar"><span><b></b> § 3.1</span><span>自发过程与热功转换</span></div>
   <div class="jt-headline">热力学第二定律</div>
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
 room.setAttribute('aria-label','热力学第二定律，自发过程与热功转换。按空格或回车进入实验，Esc 跳过开场。')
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
 const slugs=['','SECOND LAW','PREDICTION','DIRECTION','EQUILIBRIUM','SPONTANEITY','CONSERVATION','RATE','HEAT & WORK','RECIPROCATING ENGINE','ENERGY FLOW','COMPARISON','CYCLE','EFFICIENCY','LIMIT','TWO STATEMENTS','EXPANSION','EQUIVALENCE','CANCELLATION','OTHER EFFECTS','REVIEW','RESULTS']
 return `<header><div class="corner"><span>§ 3.1　/　${pad(p)} — ${slugs[p]}</span><strong>${corner||(p===2?'主线总览':p===21?'课堂小结':'第'+'一二三'[ch]+'章　/　'+chapters[ch])}</strong></div><h1><span>${titles[p]}</span></h1><p>${lead}</p></header><div class="content">${body}</div>`
}
function degreeRing(){
 return svg(640,640,`<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>`+seq(144,j=>`<path transform="rotate(${j*2.5} 320 320)" stroke="${j%12?'var(--soft)':'var(--signal)'}" opacity="${j%12?.47:1}" stroke-width="${j%12?1.1:3}" d="M320 22v${j%12?j%3?6:12:22}"/>`)+path('M0 320H640M320 0V640',.8,'var(--line)','none','10 7')+dot(320,320,240,'none',.65,'1 8'),'class="dialImprint" aria-hidden="true"')
}

function posterRig(p=1,room=false){return engine(90,{live:true,room,blue:p===1})}
function posterDrawing(p){
 if(p===3)return thermalPlate(0,false,true)
 if(p===15)return engineFlow(100,60,true)
 const label=(x,y,v)=>txt(x,y,v,'sf-label')
 const leader=(key,fn)=>reduce.matches?'':'<animate attributeName="'+key+'" values="'+Array.from({length:145},(_,i)=>fn(i*2.5).toFixed(3)).join(';')+'" dur="5.6s" repeatCount="indefinite"/>'
 const midX=a=>(664+crank(a)[0]+916+100*Math.cos(a*Math.PI/180))/2, midY=a=>301+50*Math.sin(a*Math.PI/180)
 const marks=label(72,80,'汽缸')+line(75,96,84,189,2)+label(914,15,'飞轮')+line(916,24,916,84,2)+label(507,153,'活塞杆')+path('M509 170L410 214V296',2.4)+label(543,462,'连杆')+
 '<line x1="566" y1="432" x2="'+midX(90)+'" y2="'+midY(90)+'" stroke="currentColor" stroke-width="2">'+leader('x2',midX)+leader('y2',midY)+'</line>'
 return posterRig(p)+svg(1200,600,marks,'class="sf-marks" aria-hidden="true"')
}
function poster(p){
 const i=chapter(p),hero=p===1
 const en=['DIRECTION','HEAT & WORK','EQUIVALENCE'][i]
 const art=posterDrawing(p)
 const over=hero?'物理化学　/　第三章':'第'+'一二三'[i]+'章　/　'+chapters[i]
 const lines=[TEXT[3][0],TEXT[8][0],'<b>克劳修斯</b>　若无其他变化，热不能自行从低温物体传到高温物体。<br><br><b>开尔文</b>　不可能只从单一热源吸热，把热全部转化为功而不留下其他变化。']
 const title=p===15?titles[p].replace('，','，<br>'):titles[p]
 const label=hero?'往复式蒸汽机':['两个等热容物体','曲柄与连杆','热机能量流向'][i]
 return `<div class="opening poster ${hero?'posterMain':'posterPart'}">
 <div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">${over}</div>
 ${hero?`<div class="hero">${title}</div><div class="subtitle">自发过程与热功转换</div><div class="en">SECOND LAW OF<br> THERMODYNAMICS</div>`:`<div class="chapterNo"><b>${pad(i+1)}</b><span>${en}</span></div><h2>${title}</h2><p>${lines[i]}</p>`}</div>
 <div class="posterArt ${p===15?'posterReactor':''}">${p===15?'':degreeRing()}<div class="plate">${art}</div>
 <div class="plateLabel"><span>${hero?'§ 3.1　 /　 SECOND LAW':'FIG. 0'+(i+1)+'　 /　 '+en}</span><b>${label}</b></div></div>
 <div class="posterBottom"><span>${hero?'物理化学　 /　 第七版 · 上册':['方向　 /　 限度　 /　 速率','吸热　 /　 做功　 /　 放热','克劳修斯说法　 /　 开尔文说法'][i]}</span><b>${hero?'Q　 /　 W　 /　 η':'0'+(i+1)+' / 03'}</b></div></div>`
}
function styledSection(p){
 return 'p'+p+([1,3,8,15].includes(p)?' isPoster':'')+([6,12,13,16].includes(p)?' proofPage':'')
}

const lessonSteps=['假设逆流','接入热机','动手调平','检查净效果']
let lesson={step:0,out:20,heat:60,kin:22}
function lessonControl(label,field,max,min=0){
 return `<label class="coach-slide"><span>${label}<output id="co-${field}">${lesson[field]} kJ</output></span><input aria-label="${label}" type="range" min="${min}" max="${max}" value="${lesson[field]}" data-model="${field}"></label>`
}
function lessonPane(){
 let j=lesson.step
 const paragraphs=[
 '假设有一条回路，能把热从冷源送回热源，无须输入功，也没有其他变化。先看回传量 R。',
 '热机从热源吸收 Q₁，输出净功 A，其余的热进入冷源。再让假想回路把一部分热送回热源。',
 '保持热机做功，试着让冷源回到原状。改变吸热量或输出功后，再调一次回传量。',
 '当冷源复原，两台装置又都回到初态，剩下的就是从单一热源取热并全部做功。这违反了开尔文说法。'
 ]
 return `<section class="coach" tabindex="-1"><div class="coach-head between"><h2>动手调平　/　让冷源复原</h2>${btn('关闭　Esc','close')}</div>
 <div class="coach-tabs">${lessonSteps.map((l,i)=>btn(pad(i+1)+'　'+l,'coachStep:'+i,i===j)).join('')}</div>
 <div class="coach-body"><div class="coach-text"><p>${paragraphs[j]}</p><div class="coach-eq">Q<sub>冷，净</sub> = Q₁ − A − R</div>
 ${lessonControl('热机吸热 Q₁','heat',80,42)}${lessonControl('输出功 A','out',40,1)}${lessonControl('假想回传 R','kin',80)}</div>
 <div class="coach-visual" id="coach-out">${lessonPicture()}</div></div>
 <div class="between coach-foot"><div class="group">${btn('复原','coachReset')}${btn('自动调平','coachBalance',false,'major')}</div>
 <div class="group">${btn('← 上一步','coachStep:'+(j-1),false,'',j?'':'disabled')}${btn(j===3?'返回原处 →':'下一步 →',j===3?'close':'coachStep:'+(j+1),false,'major')}</div></div></section>`
}
function lessonPicture(){
 let {heat,out,kin}=lesson,h=heat-out-kin
 return `<strong class="bal-caption">能量收支　/　单位 kJ</strong>${[heat,-out,-kin,h].map((x,i)=>`<div class="bal-row ${i===3?'bal-hot':''}"><b>${['吸热量','减输出功','减回传热','冷源净热'][i]}</b><div class="bal-track"><i style="left:${50+Math.min(0,x)*.625}%;width:${Math.abs(x)*.625}%"></i></div><output>${fmt(x,0)}</output></div>`).join('')}
 <div class="coach-value">Q<sub>冷，净</sub> = ${fmt(h,0)} <small>kJ</small></div>
 <p class="coach-feedback">${h?'保持另外两项不动，把假想回传量'+(h>0?'调高':'调低')+' '+Math.abs(h)+' kJ。':'已调平。热源净放热 '+out+' kJ，外界得到 '+out+' kJ 功。假想回路不能成立。'}</p>`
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
 if(a==='coachReset')lesson={step:0,out:20,heat:60,kin:22}
 if(a==='coachBalance'){
  lesson.kin=lesson.heat-lesson.out;updateLesson()
  if(!reduce.matches)$$('.bal-row i',layer).forEach(e=>e.animate([{transform:'scaleX(.15)'},{transform:'scaleX(1)'}],{duration:400}))
  return
 }
 show('learn')
}

const plateNames=['自发传热','热机能流','两种表述','工质循环']
function plateWindow(i){
 const fig=[thermalPlate(.5,false,true),engineFlow(100,60),coupled(1,S.proof,S.amount),steamPath()][i-1]
 return `<section class="panel origBox sfFig"><div class="between"><h2>${plateNames[i-1]}</h2><div class="group">${btn('放大 +','zoomFigure',false,'','aria-pressed="false"')}${btn('关闭　Esc','close')}</div></div>
 <div class="figure-window" tabindex="0"><div class="original">${fig}</div></div>
 <small>教材 § 3.1　/　${['第 92–93 页，等热容物体传热示例。','第 94 页，图 3.1.1。Q₂ 为工质向冷源放热时的带符号热量。','第 94–95 页，假设违反'+(S.proof==='C'?'克劳修斯':'开尔文')+'说法后，考察组合装置。单位 kJ。','第 93 页，水与蒸汽的循环路径。'][i-1]}　课堂重绘</small></section>`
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
 page.innerHTML=render(p)
 if(p===1)page.insertAdjacentHTML('beforeend','<div class="jt-actions">'+btn('判断三种设想  →','go:2')+btn('↻  重播开场','room')+'</div>')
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
 foot.innerHTML=`<span class="credit">物理化学 / 热力学第二定律 / § 3.1<span class="speaker">讲者 ${c+1}　·　${p<3?['','引言','主线总览'][p]:p===21?'小结':chapters[c]}</span></span>${S.back&&p!==20?btn('↩ 回到判断题','go:20',false,'major'):i<0?'':btn('继续直读 →','go:'+(p+1))+btn('记录 '+pad(i+1)+' 并回总览','record',false,'major')}<b class="mono">${pad(p)} / 21</b>`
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
 let p=S.p,defaults=init(),keys={2:'guess most frozen',4:'s entered4 vector',5:'forces example',7:'check7',9:'angle shell vector runway phase',10:'heat loss',11:'g lock sink unit',14:'testLoss',17:'amount proof',18:'airP airT compare book',19:'case19 t19',20:'quiz revealed'}
 for(let k of (keys[p]||'').split(' ').filter(Boolean))S[k]=defaults[k]
 if(p===18)airUndo=[]
 if(p===16)lesson={step:0,out:20,heat:60,kin:22}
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
 if(p===9&&S.runway&&S.phase+dir>=0&&S.phase+dir<4){S.phase+=dir;draw();return}
 if(p===9&&playing){stopPlay();draw();return}
 if(p===18&&S.book){S.book=false;draw();return}
 if(p===18&&dir<0&&airUndo.length){undoAir();draw();return}
 if(p===20){if(dir>0&&k<3){if(S.quiz[k]==null){let b=$$('.exercise',page)[k];$('button',b).focus();return}return action('quizreveal:'+k)}if(dir<0&&k>0)return action('quizreveal:'+(k-1))}
 if(k+dir>=0&&k+dir<=last){
  if(p===18)memAir()

  S.step[p]=k+dir;draw(true);return
 }
 if(dir>0&&ends.includes(p)&&!S.back)return record()
 if(dir>0&&p===21)return
 go(p+dir)
}
function closeLayer(){layer.innerHTML='';overlay='';page.inert=foot.inert=hud.inert=false}
function show(k){
 stopPlay();if([4,5,9].includes(S.p))draw()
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
  const sc=p===9?4:p<8?1:p>=15?3:2
  body=head('依据与符号　/　P'+pad(p))+`<h3>${titles[p]}</h3><p>${sourceNotes[p]}</p><br>${btn('展开教材图解 ↗','scan:'+sc)}
  <h3>符号与约定</h3><p>以工质为系统，吸热为正，外界对系统做功为正。T₁ 高于 T₂。每循环 Q₁ &gt; 0，Q₂ &lt; 0，输出功为 −W，放热量的大小为 −Q₂。</p>
  <h3>第二定律</h3><p>克劳修斯说法　若没有其他变化，热不能自行从低温物体传向高温物体。</p><p>开尔文说法　不可能仅从单一热源吸热，把热全部转化为功而不留下其他变化。</p>
  <h3>原始资料</h3><p>天津大学物理化学教研室编，《物理化学》第七版上册，第三章 § 3.1，第 92–95 页（PDF 第 109–112 页）。能流图据图 3.1.1 重绘。装置、温度和数值均为课堂示例。</p>
  <h3>图解索引</h3><div class="group" style="flex-wrap:wrap">${plateNames.map((n,i)=>btn(n,'scan:'+(i+1))).join('')}</div>`
 }
 layer.innerHTML=['n','q','r'].includes(k)?`<section class="drawer">${body}</section>`:body
 layer.dataset.kind=k;layer.querySelector(k==='learn'?'.coach':'button')?.focus({preventScroll:true})
}
function action(cmd){
 const [a,k,b]=cmd.split(':'),p=S.p,val=t=>t==='true'?true:t==='false'?false:isNaN(Number(t))?t:Number(t)
 if(p===9&&playing&&['edit','set','loop','shell','vector'].includes(a))stopPlay()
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
 case 'vector':S.vector=!S.vector;S.shell=false;break
 case 'check':S.check7[k]=+b;break
 case 'reveal':if(p===18)memAir();S.step[p]=1-st();break
 case 'lock':S.lock=S.lock?null:{g:S.g,s:S.sink};break
 case 'loop':stopPlay();S.runway=!S.runway;break
 case 'shell':S.vector=false;S.shell=!S.shell;break
 case 'spin':return spin()
 case 'rewind':S.entered4=true;return playTo(0)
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
 case 'fresh':lesson={step:0,out:20,heat:60,kin:22};S=init();airUndo=[];go(1);return openChamber()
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
  case 'fly':if(Math.hypot(x-916,y-301)>28)setVal('angle',(Math.atan2(y-301,x-916)*180/Math.PI+360)%360);break
  case 'split':setVal('loss',(x-363)/3);break
  case 'eff':setVal('sink',100*(1-(x-80)/(2.6*loads[S.g])));break
  case 'thermal':setVal('testLoss',(x-86)/5.15);break
  case 'air':setVal('airP',(x-90)/6);setVal('airT',(407-y)/4.5);break
  case 'temp':setVal('t19',(359-y)/3.6);break
 }
 draw()
}
let lastTap=0,lastTapKey='',scanReturn=''
stage.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||overlay||dragObj||e.target.closest('#hud,footer button'))return
 const t=e.target.closest('[data-slider],[data-drag],[data-digit],[data-tip]')
 let d={id:e.pointerId,x:e.clientX,y:e.clientY,type:'swipe',moved:false}
 if(t){
  if(S.p===9&&playing)stopPlay()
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
  let rise=(S.t19-j)*3.6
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
 let k=e.target.dataset.slider;if(k){if(k==='angle')stopPlay();if(k==='s'){stopPlay();S.entered4=true}setVal(k,+e.target.value,true);draw()}})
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

