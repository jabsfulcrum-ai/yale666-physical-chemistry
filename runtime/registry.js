import {engine,heat} from './engine'
import {flow,section,reactor,devices} from './flow'
import {jt} from './jt'
import {carnot} from './carnot'
import {entropy} from './entropy'
import {adiabat} from './adiabat'
import {crystal} from './crystal'
import {winch} from './winch'
import {isochor} from './isochor'
import {boiler} from './boiler'
import {mixer} from './mixer'
import {affinity} from './affinity'
import {gasbench} from './gasbench'
import {plotter} from './plotter'
import {tensimeter} from './tensimeter'
import {blendmeter} from './blendmeter'
import {partitioner} from './partitioner'
import {actimeter} from './actimeter'
import {osmometer} from './osmometer'
import {tangent} from './tangent'
import {quotient} from './quotient'
import {dissociator} from './dissociator'
import {kiln} from './kiln'
import {shiftbench} from './shiftbench'
import {coupler} from './coupler'
import {fugacitycell} from './fugacitycell'
import {liquidcell} from './liquidcell'
import {phaserule} from './phaserule'
import {phasecell} from './phasecell'
import {vaporcell} from './vaporcell'
import {station} from './series'
import {IA} from '../src/ia/science'
import {IB} from '../src/ib/science'
import {IC} from '../src/ic/science'
import {ID} from '../src/id/science'
import {IE} from '../src/ie/science'
import {HA} from '../src/ha/science'
import {HB} from '../src/hb/science'
import {HC} from '../src/hc/science'
import {HD} from '../src/hd/science'
import {HE} from '../src/he/science'
import {HF} from '../src/hf/science'
import {HG} from '../src/hg/science'
import {HH} from '../src/hh/science'
import {HI} from '../src/hi/science'
import {HJ} from '../src/hj/science'
const gaslaw=station(["ia","1.1","gaslaw","恒温压缩缸","ISOTHERM","等温线与气体密度","p","T","300 K","375 K","450 K","固定物质的量，体积减半，比较同一温度下的两次压力。","压力 0–350 kPa，温度 0–500 K。"],IA)
const gasmix=station(["ib","1.2","gasmix","双气源混合缸","GAS MIXER","分压与分体积","p","p O2","氧占 20%","氧占 50%","氧占 80%","橙点代表氧气，黑点代表氮气。相同温度和体积下，改变配比不改变总压。","总压与氧分压均为 0–225 kPa。"],IB)
const liquefier=station(["ic","1.3","liquefier","临界观察管","CRITICAL CELL","液化平台与临界点","p","T","低于临界温度","临界温度","高于临界温度","沿模型等温线压缩。仅第一档出现两相区，橙线标出液面，平台末端重新成为单相。","压力 0–25 MPa，温度 0–350 K。"],IC)
const realgas=station(["id","1.4","realgas","实气对照缸","REAL GAS","吸引、排斥与偏差","p","Z","只计体积修正","计入分子吸引","理想参照","保持甲烷的温度和摩尔体积路径相同，依次切换方程中的修正项。","压力 0–17 MPa，压缩因子 0–1.5。"],ID)
const reduced=station(["ie","1.5","reduced","对比态压力台","REDUCED STATE","对比参数与查图","p","p r","甲烷","二氧化碳","氮气","把三种气体放在同一对比温度下，按相同的对比体积路径压缩，比较实际压力与对比压力。","压力 0–22 MPa，对比压力 0–3。"],IE)
const boundary=station(["ha","2.1","boundary","等压加热缸","BOUNDARY","系统边界与平衡态","T","p","100 kPa","120 kPa","150 kPa","封闭缸内气体受热，活塞随体积上升。先选系统边界，再判断什么穿过它。","温度 300–450 K，压力 0–150 kPa。"],HA)
const energycell=station(["hb","2.2","energycell","热功平衡缸","ENERGY CELL","热、功与内能","Q","W out","吸热 600 J","吸热 1200 J","吸热 1800 J","恒压受热时活塞上升。右表记气体对外做功的正值，写入内能账时取负号。","吸热 0–1800 J，对外功 0–720 J。"],HB)
const enthalpy=station(["hc","2.3","enthalpy","焓变对照缸","ENTHALPY","恒压热的适用条件","T","p","恒容加热","恒压加热","恒压通电","对比相同温升下的边界移动。加入电功后，即使恒压，热量也不能直接当作焓变。","温度 300–360 K，压力 0–120 kPa。"],HC)
const heatmeter=station(["hd","2.4","heatmeter","恒容量热缸","HEAT CAPACITY","定量供热与温升","T","Q","热容 1.5R","热容 2.5R","热容 3R","固定缸内容积，各次都供给相同热量。通过温升的差别比较三种摩尔热容。","温度 300–380 K，吸热 0–900 J。"],HD)
const latentcell=station(["he","2.5","latentcell","熔冰量热池","LATENT HEAT","两相共存时的热量","Q","m ice","冰 80 g","冰 65 g","冰 50 g","熔化时白色冰层变薄，液态水增加。相变期间供热不会使共存温度升高。","吸热 0–13.34 kJ，冰质量 0–100 g。"],HE)
const dissolver=station(["hf","2.6","dissolver","稀释量热池","DILUTION","积分溶解焓与稀释焓","ratio","Q out","水酸比 2","水酸比 4","水酸比 8","比较同温不同组成的溶液。读出两态累计放热的差值，搅拌器只标示状态切换。","水酸摩尔比 0–16，放热量 0–30 kJ。"],HF)
const reactionheat=station(["hg","2.7","reactionheat","反应进度池","EXTENT","计量数与反应进度","xi","NH3","原计量式","计量数减半","计量数加倍","在同一合成氨过程中改变反应方程写法。比较反应进度和生成氨的物质的量。","反应进度和氨的物质的量均为 0–2 mol。"],HG)
const bombcell=station(["hh","2.8","bombcell","燃烧量热弹","BOMB CELL","燃烧焓与生成焓","fuel","Q out","乙醇 1 mmol","乙醇 2 mmol","乙醇 3 mmol","量热弹固定容积，外浴搅拌均温。标准反应热的比较还要把产物折回指定温度。","消耗乙醇量 0–3 mmol，放热量 0–4.2 kJ。"],HH)
const ioncell=station(["hi","2.9","ioncell","电解质量热池","ION CELL","氢离子基准与溶解焓","n","Q","氯化氢","氯化钾","氯化锂","比较无限稀释下整份电解质的溶解热。量热实验只能给出电中性组合的热效应。","溶质量 0–1 mol，溶解热 −80 至 +20 kJ，80 格为零。"],HI)
const reversible=station(["hj","2.10","reversible","分级膨胀缸","EXPANSION","外压阶梯与功的极限","p ext","W out","一次卸载","分两次卸载","可逆极限","端态相同，比较各次外压对体积的积分。中间的活塞移动只是路径示意。","外压 0–3p₀，输出功 0–1.2RT。"],HJ)
import {VA} from '../src/va/science'
import {VB} from '../src/vb/science'
import {VC} from '../src/vc/science'
const azeocell=station(["va","6.4","azeocell","共沸平衡釜","VLE CELL","压力极值与恒沸组成","p","yB","一般正偏差","正偏差有极大","负偏差有极小","橙点为 B。下部液相、上部气相各取相同点数，比较组成，不能据此读相量。","压力 0–100 kPa，气相 B 摩尔分数 0–1。"],VA)
const rectifier=station(["vb","6.5","rectifier","精馏塔","RECTIFIER","逐级富集与分离界限","xB","yB","B 占 25%","B 占 50%","B 占 75%","橙点向上表示蒸气，黑点向下表示回流液。只读取中间标记级的两相组成。","液、气相 B 摩尔分数均为 0–1。"],VB)
const decanter=station(["vc","6.6","decanter","分层平衡釜","DECANTER","共轭溶液与水蒸气蒸馏","T","dw","B 占 55%","B 占 40%","B 占 25%","橙点示意 B。界面位置按质量份额示意，不等于实际体积比例。单相时界面消失。","温度 0–100 ℃，两液层 B 质量分数差 0–100%。"],VC)
import {OA} from '../src/oa/science'
import {OB} from '../src/ob/science'
import {OC} from '../src/oc/science'
import {VD} from '../src/vd/science'
import {XE} from '../src/xe/science'
import {VF} from '../src/vf/science'
import {VG} from '../src/vg/science'
import {XH} from '../src/xh/science'
const scopebench=station(["oa","0.1","scopebench","恒温反应池","REACTION CELL","反应的限度、快慢与微观解释","t","xB","原速","速率加倍","速率减半","黑点代表 A，橙点代表 B。颜色比例按组成取整，示踪运动不表示反应速率。","时间 0–100 s，B 的摩尔分数 0–1。"],OA)
const methodlab=station(["ob","0.2","methodlab","电热量热器","CALORIMETER","从可测量的温升推算热容","E","dT","空杯","样品甲","样品乙","橙点比例示意温升相对于满量程的大小。点的颜色不表示不同物质。","输入电能 0–600 J，温升 0–6 K。"],OB)
const unitmeter=station(["oc","0.3","unitmeter","恒温充气压力计","PRESSURE CELL","从压力刻度到量方程","p","Vm","用 kPa","用 Pa","用 bar","恒温定容下充入理想气体。点数随物质的量变化，切换表示单位不改变气体状态。","压力 0–150 kPa，摩尔体积 0–40 L/mol。"],OC)
const eutectic=station(["vd","6.7","eutectic","低共熔冷却炉","EUTECTIC","先析晶与低共熔平台","T","fs","硅占 15%","硅占 19.6%","硅占 75%","橙点代表硅。下部为固体，上部为残液，所占高度按原子份额示意。","温度 0–1600 ℃，固相份额 0–100%。"],VD)
const compound=station(["xe","6.8","compound","转熔反应炉","COMPOUND","相合熔化与转熔分解","T","fs","B 占 55%","B 占 65%","B 占 80%","橙点代表 B。下部示意全部固体的平均组成，上部为液体。","模型温度 0–100 ℃，固相份额 0–100%。"],XE)
const solidmix=station(["vf","6.9","solidmix","固溶结晶炉","SOLID MIX","晶格取代与固溶限","T","fs","铋占 30%","铋占 50%","铋占 70%","橙点代表铋，下部固溶体与上部液体的高度按质量份额示意。","温度 0–800 ℃，固相质量份额 0–100%。"],VF)
const ternary=station(["vg","6.10","ternary","三元萃取池","EXTRACTOR","加醋酸与两层液体的去向","wC","fL","水占 60%","水占 32%","水占 18%","黑点为氯仿，白点为水，橙点为醋酸。层高按质量份额示意。","左表为醋酸总质量分数，右表为共存时下层质量占比，均为 0–1。单相时右表归零。"],VG)
const transition=station(["xh","6.11","transition","磁序测量仪","MAGNETOMETER","从磁性消失到二阶导数","T","M","转变 300 K","转变 250 K","转变 350 K","橙、黑点表示正反取向。数目之差除以总点数示意相对磁化强度。","左表温度 0–400 K，右表为相对 200 K 的自发磁化强度 0–1。"],XH)
import {EA} from '../src/ea/science'
const coulometer=station(["ea","7.1","coulometer","串联银铜库仑计","COULOMETERS","相同电量，两种析出量","Ag","Cu","1 A","0.5 A","2 A","两槽串联，阴极析出金属，阳极溶解。镀层放大示意，定量读表。","银和铜的析出量，均为 0–1 mol。"],EA)
import {EB} from '../src/eb/science'
const hittorf=station(["eb","7.2","hittorf","三室离子迁移管","ION TRANSPORT","从两端的余量反推迁移数","CAT","AN","3 : 1","1 : 1","1 : 3","惰性电极示意。橙点向左，黑点向右。虚线分区，中间区保持 6 mol。","阴极区和阳极区的电解质余量，均为 0–6 mol。"],EB)
import {ED} from '../src/ed/science'
const acbridge=station(["ed","7.3","acbridge","交流滑线电桥","AC BRIDGE","从零电流找到电阻","AC / AB","NULL","KCl 标液","K₂SO₄ 样液","100 Ω 校验","滑动触头 C，寻找右表过零的位置。离子随交流往复示意，校验档切离电导池。","滑线位置 0–1、归一化差压 −1 至 1。"],ED)
import {EE} from '../src/ee/science'
const ioncloud=station(["ee","7.4","ioncloud","离子氛演示仪","ION ATMOSPHERE","从离子氛到平均活度因子","I","MEAN","KCl","ZnCl₂","ZnSO₄","橙色为阳离子，黑色为阴离子。中心附近反号离子平均较多，位置不断变动。示踪点不代表配位数。","离子强度 0–0.02 mol/kg、平均离子活度因子 0–1。"],EE)
import {EF} from '../src/ef/science'
const potentiometer=station(["ef","7.5","potentiometer","对消式电位差计","POTENTIOMETER","用零电流测出电动势","AB","G","标准电池","待测甲","待测乙","白点沿滑线从 C 到 A 表示工作电流，橙点表示检测支路的电流。对消时只有检流计回零。","滑线 0–100 cm，检流计只标方向和零位。"],EF)
import {EG} from '../src/eg/science'
const thermocell=station(["eg","7.6","thermocell","恒温电池测量台","THERMOCELL","沿温度轴读电动势的变化","T","E","银氯电池","零温度系数","正温度系数","橙点给出恒压下各温度的开路电动势，三条线在 298.15 K 相交。后两档为假想对照。","横轴 288.15–308.15 K，纵轴 1.130–1.142 V。"],EG)
import {EH} from '../src/eh/science'
const junction=station(["eh","7.7","junction","液接电势测量池","JUNCTION","扩散快慢与电势差","a1/a2","mV","AgNO₃","等迁移","阳离子快","左侧为溶液 1，右侧为溶液 2。黑点为阴离子，橙点为阳离子。右表显示计算的液接电势，方向取右减左。","下方为活度比 0–1，右表为 −4 至 +4 mV。"],EH)
import {EI} from '../src/ei/science'
const glassprobe=station(["ei","7.8","glassprobe","玻璃电极酸度计","GLASS ELECTRODE","读出玻璃膜两侧的氢离子活度差","pH","Em","内液1","内液4","内液7","左为甘汞外参比，右为带内参比的玻璃电极。换档代表换电极。示踪点在玻璃膜的两侧，不表示粒子数量。","上表为样品 pH 2–10，下表为膜电势 −600 至 +600 mV。"],EI)
import {EJ} from '../src/ej/science'
const rockingcell=station(["ej","7.9","rockingcell","锂离子电池剖面台","Li ION","从嵌入到脱出","OXIDE","C","充电","放电","往返","橙点为锂离子，白点为外电路中的电子。充电时均从左向右，放电反向。","下表为可交换锂在右侧石墨中的份额，0–100%。"],EJ)
import {EK} from '../src/ek/science'
const onsetcell=station(["ek","7.10","onsetcell","分解电压测定仪","ELECTROLYSIS","越过分解电压","V","mA","5 Ω","10 Ω","20 Ω","0.5 mol/L 硫酸溶液中电解水。左侧析氧，右侧析氢。忽略分解电压以下的微小电流，平台取假设值。","左侧电压 0–2.5 V，右侧电流 0–60 mA。"],EK)
import {EL} from '../src/el/science'
const polarimetercell=station(["el","7.11","polarimetercell","极化曲线测定台","POLARIZATION","搅拌怎样影响浓差极化","J","E","静置","慢搅","快搅","右侧为锌阴极，毛细管尖端靠近工作电极。橙点表示界面附近的锌离子，黑点表示体相中的锌离子。","横轴 0–9 mA/cm²，纵轴 −0.795 至 −0.760 V。"],EL)
import {EM} from '../src/em/science'
const dischargeorder=station(["em","7.12","dischargeorder","阴极析出顺序仪","CATHODE","比较两条析出电势线","H2","Zn","pH 5","pH 6","pH 7","从较高的电势向负方向扫描，先遇到哪条线，哪项就优先。两线并列时不能单凭电势排序。","纵轴 −1.2 至 −0.2 V。橙色灯标出优先项，不代表速率。"],EM)
import {QA} from '../src/qa/science'
const eigenmeter=station(["qa","8.1","eigenmeter","两能级测量演示仪","TWO LEVELS","两种测量结果与一个平均值","P1","P2","相位 0","相位 π/2","相位 π","左侧指针给出两个概率幅的模。右上方标尺显示概率，单次示意只亮一个结果，平均能量另读。","概率 0–1，平均能量 1–4，能量用相对单位。"],QA)
import {QB} from '../src/qb/science'
const boxwave=station(["qb","8.2","boxwave","势箱驻波演示台","BOX STATES","边界留下了哪些驻波","E","GAP","n = 1","n = 2","n = 3","上方为归一化波函数，下方为概率密度。两层共用箱壁，内部节点对齐。","L 为相对箱宽，能量和相邻能级差以参考箱宽的基态能量为单位。"],QB)
import {QC} from '../src/qc/science'
const springmass=station(["qc","8.3","springmass","弹簧振子能量台","CLASSICAL","动能和势能怎样交换","U","T","1 kg","2 kg","4 kg","经典模型。气轨上的滑块在两端速度为零，经过平衡位置时速率最大。","位移 −10 至 +10 cm，势能与动能各 0–20 mJ。"],QC)
import {QD} from '../src/qd/science'
const massrotor=station(["qd","8.4","massrotor","质心刚性转台","RIGID ROTOR","转轴随质量怎样移动","r1","r2","1∶1","1∶2","1∶4","两球球心间距为 1，银球质量不变，橙球质量可调。角度表示取向。","右侧上尺标出质心，两个距离之和为 1。"],QD)
import {QE} from '../src/qe/science'
const orbitalview=station(["qe","8.5","orbitalview","氢原子轨道观测台","HYDROGEN","最可能的半径在哪里","r","P","1s","2p_z","3d_xz","左侧分色表示氢原子实轨道的正负，轨道按各自的尺度展示。","右图横轴为核距 0–18 a₀，纵轴为径向概率密度 0–0.6 a₀⁻¹。"],QE)
import {QF} from '../src/qf/science'
const orbitalpair=station(["qf","8.6","orbitalpair","双中心轨道叠加台","LCAO","两个核之间会出现节点吗","x","PSI","R = 1","R = 2.02","R = 4","固定轨道指数为 1。上、下两台分别展示归一化的同相、反相组合，橙色为正，银灰色为负。","左尺沿核轴扫描 −4 至 4 a₀，右尺读出 ψ₊、ψ₋，范围 ±0.8 a₀⁻³ᐟ²。"],QF)
import {QG} from '../src/qg/science'
const linebench=station(["qg","8.7","linebench","分子谱线扫描仪","SPECTRUM","谱线为什么等间隔","J","WN","纯转动","P 支","R 支","吸收谱线的高度不表示强度。控制下态 J，比较两条支系的方向。","左尺显示下态 J = 1–8，右尺纯转动 0–200，振转 2800–3200 cm⁻¹。"],QG)
import {ZA} from '../src/za/science'
const levelsieve=station(["za","9.1","levelsieve","简并能级分选仪","DEGENERACY","一条能级线能放进几个状态","E","g","平动","转动","振动","三组刻度分别使用各自的能量单位。点亮一个窗格，代表一个独立量子态。","五条横轨按能级编号排列。左表读相对能量 0 至 20，右表读简并度 0 至 10。"],ZA)
import {ZB} from '../src/zb/science'
const triplerack=station(["zb","9.2","triplerack","三振子微态计数台","MICROSTATES","相同总能量下有几种分法","j","W","分布Ⅰ","分布Ⅱ","分布Ⅲ","A、B、C 表示三个固定位置。升降标块指示振动量子数，不是原子的瞬时高度。","沿柱读取 0 至 3。右侧分度盘列出本档微态，橙点是当前项。"],ZB)
import {ZC} from '../src/zc/science'
const binomwheel=station(["zc","9.3","binomwheel","等能双态概率仪","BINOMIAL","最可能的一项占多大比例","M / N","P / B","N = 10","N = 20","N = 100","两个状态等能且各占一半机会。分度轮选择第一态的占据数 M，灯列比较不同 M 的概率。","上方曲线按峰高归一。右尺给相对峰值，下方刻度为 M/N。"],ZC)
import {ZD} from '../src/zd/science'
const twostorey=station(["zd","9.4","twostorey","热平衡双能级台","BOLTZMANN","简并度怎样影响热布居","T","P","单重","二重","四重","两能级的能量差除以玻尔兹曼常数 k 等于 500 K。温标控制浴温。每个格子代表一个态，灯数表示所占比例。","上层橙色，下层白色，合计八十个读数点。每点约占 1.25%。"],ZD)
import {ZE} from '../src/ze/science'
const partitionruler=station(["ze","9.5","partitionruler","振动配分温标仪","REFERENCE","能量零点换了，布居会变吗","q","q0","NO","Cl2","I2","三对样品按振动特征温度排列。两条量尺用不同零点计算同一振子的配分函数。","左尺 q 保留零点能，右尺 q0 取基态为零。两尺量程 0 至 2.6。"],ZE)
import {ZF} from '../src/zf/science'
const popladder=station(["zf","9.6","popladder","振动能级布居梯","POPULATION","平均能量由哪些能级贡献","T","U","300 K","600 K","1200 K","六根水平滑杆按比例标示各能级布居，最高一根合并第五级及以上。","橙色竖标记为平均振动量子数。能量零点取基态，右表 0 至 8 kJ/mol。"],ZF)
import {ZG} from '../src/zg/science'
const splitcount=station(["zg","9.7","splitcount","双室微态组合器","MULTIPLICITY","微态翻倍时熵增加多少","W","S/k","4 个","8 个","12 个","位置用编号区分。可动指示只演示指定左右个数的一种安排。","横向两列数尺显示指定分布的 W 及 ln W，刻度分别到 1000 与 7。"],ZG)
import {ZH} from '../src/zh/science'
const latticeheat=station(["zh","9.8","latticeheat","晶格热容振动架","EINSTEIN","降温时哪些振动还能吸收热量","T","Cv","150 K","300 K","600 K","固定格点上各有三个简谐自由度。橙色点的示意幅度编码每个方向的热容贡献，不代表真实热位移。","左侧笼架标出平衡位置。温度表到 1000 K，热容表到 25 J/(mol K)。"],ZH)
import {ZI} from '../src/zi/science'
const reactionratio=station(["zi","9.9","reactionratio","反应配分比对台","EQUILIBRIUM","配分函数怎样决定反应组成","K","B","简并比 1","简并比 2","简并比 4","等质量气体 A 与 B 相互转化，只计基态。B 的摩尔基态能高 5 kJ/mol。","两轮按权重分配指针位置，底部计数条按 80 份近似显示 A 和 B 的摩尔分数。"],ZI)
import {ZJ} from '../src/zj/science'
const ensemble=station(["zj","9.10","ensemble","正则系综抽样盘","ENSEMBLE","在热浴中有多少副本处于激发态","T","P","200 K","400 K","800 K","环内八十个样品各代表一个双能级系统。橙点数按激发概率四舍五入，系统间不交换粒子。","温标 0 至 1000 K，概率标尺 0 至 0.5。盘面是分位点示意，热容由连续概率计算。"],ZJ)
import {YA} from '../src/ya/science'
const filmframe=station(["ya","10.1","filmframe","双面液膜拉伸台","FILM WORK","为什么拉力要乘上二","F / mN","W / uJ","20 mN/m","30 mN/m","40 mN/m","假设每档表面张力恒定。活动丝长 50 mm，向上移动。液膜原来就有面积，只计算新增面积。","表盘读拉力 0–4 mN。图上横轴为位移 0–50 mm，纵轴为功 0–200 μJ。"],YA)
import {YB} from '../src/yb/science'
const bubblepeak=station(["yb","10.2","bubblepeak","最大气泡压力仪","BUBBLE PEAK","压力计还包含哪一项","dP / Pa","Pmax / Pa","r = 1 mm","r = 0.5 mm","r = 2 mm","三支管在同一种液体中独立测量。橙色弧线标出所选管口压力达到峰值时的半球轮廓。","上表为附加压力 0–110 Pa，下表为最大表压 0–350 Pa。浸入深度从液面量到管口。"],YB)
import {YC} from '../src/yc/science'
const sorption=station(["yc","10.3","sorption","单层吸附观测仪","ADSORPTION","压力增大后还剩多少空位","p / kPa","theta","b = 0.01837","b 减半","b 加倍","正视吸附面，80 个等价格位最多各容纳一个分子。橙色位点数按平均覆盖率取整。","直尺读平衡压力 0–100 kPa，表盘读连续覆盖率 0–1。第一档采用例 10.3.1 的拟合值。"],YC)
import {YD} from '../src/yd/science'
const contactangle=station(["yd","10.4","contactangle","接触角测量台","WETTING","从液相一侧量角","theta","Wi","30 mN/m","50 mN/m","70 mN/m","黑点连成等体积液滴的截面，橙线是左接触点的切线。每一组参数代表一个理想平衡体系。","左屏量液相接触角 0–180°，右尺读浸湿功 −70 至 70 mJ/m²。"],YD)
import {YE} from '../src/ye/science'
const monolayer=station(["ye","10.5","monolayer","单分子膜压缩槽","MONOLAYER","单个分子能占多大面积","A / cm2","nm2","脂肪酸","饱和酯","醇","固定 0.100 μmol 长链分子，移动右障板。橙色亲水端浸在水中，链尾朝向空气。十个符号只表示排列。","槽宽 10 cm。上尺读膜面积 0–400 cm²，下尺读每个分子平均可用面积 0–0.7 nm²。"],YE)
import {KA} from '../src/ka/science'
const rategear=station(["ka","11.1","rategear","计量速率联动台","MOLE RATIOS","三种读数怎样归一","vB","v","N₂","H₂","NH₃","恒容合成氨的示意轨迹。每个亮点折合 0.05 mmol/L。点数按完整的反应份数取整，不表示反应机理。","左表读组分消耗或生成速率 0–0.30，右表读反应速率 0–0.10，单位 mmol/(L·s)。"],KA)
import {KB} from '../src/kb/science'
const decayrack=station(["kb","11.2","decayrack","积分速率对照仪","HALF LIFE","哪一支先走到一半","t / s","c","零级","一级","二级","三支标尺同时显示不同级数的浓度。初始浓度都为 1 mol/L，速率常数的数值均为 0.1，单位各不相同。","右表为时间 0–10 s。左侧三把直尺读浓度 0–1 mol/L，水平橙线位于 0.5 mol/L。"],KB)
import {KC} from '../src/kc/science'
const fitreader=station(["kc","11.3","fitreader","二聚反应判级仪","ORDER FIT","哪一种变换最接近直线","t / min","pA / kPa","pA","ln(pA/kPa)","1/pA","按例 11.3.1 的 11 组测压数据作图。黑点是观测值，橙色虚线为带截距的最小二乘拟合。","横尺为 0–120 min，右表为 0–90 kPa 的反应物分压。纵坐标按各档的观测范围缩放。"],KC)
import {KD} from '../src/kd/science'
const arrhenius=station(["kd","11.4","arrhenius","活化能差速率比较仪","ARRHENIUS","小小的能差能放大多少倍","T / K","k2 / k1","差 5 kJ/mol","差 10 kJ/mol","等活化能","两反应的指前因子相同。左边比较两道能垒，第一道取 50 kJ/mol 作参照，只有能差决定速率常数之比。","温度 300–400 K，右表读 k₂/k₁，范围 0–60。比较不同温度时保持各自活化能不变。"],KD)
import {KE} from '../src/ke/science'
const cascade=station(["ke","11.5","cascade","连串反应取样台","INTERMEDIATE","何时能取到最多中间体","t / s","B","先快后慢","先慢后快","两步相等","用三格表示同一反应样品中的 A、B、C。每个点折合总量的 1/80。橙色中间体在两步反应之间积累。","横尺为时间 0–4 s，橙色短标指出中间体的峰值时刻。指针读 B 浓度 0–1 mol/L。"],KE)
import {KF} from '../src/kf/science'
const steadybench=station(["kf","11.6","steadybench","稳态近似比较仪","STEADY STATE","中间体何时可以近似处理","B","B ss","k₂ = 20","k₂ = 5","k₂ = 1","外圈长针读精确的 B，内圈短针读稳态估计。两针共用刻度。第二步越快，稳态近似通常越好。","B 与稳态估计均为 0–1 mol/L。右尺为时间 0–4 s。第一步速率常数固定在 1 s⁻¹。"],KF)
import {KG} from '../src/kg/science'
const chaingate=station(["kg","11.7","chaingate","链传递计数台","CHAIN RELAY","每一步留下多少个传递者","g","N","单链","支链","终止","上排是单链通道，下方为二分支线路。白点记录已出现的传递者，橙点表示当前代。只演示计数关系。","横尺表示第 0–5 代，右尺显示当前代传递者数量 0–32。没有点亮的线路不参与所选模式。"],KG)
import {KH} from '../src/kh/science'
const crosssection=station(["kh","11.8","crosssection","碰撞截面演示台","CROSS SECTION","两球会相撞还是错开","x / nm","b / nm","正碰","偏碰","错开","橙球 A 沿水平轨道向右。黑球 B 的中心保持在 x = 0。两球半径各 0.2 nm，虚线是碰撞圆柱的投影边界。","上尺读 A 的横坐标 −2 至 2 nm，下尺读横向偏距 0–0.6 nm。抵达首次接触就停止。实际反应还要满足其他条件。"],KH)
import {KI} from '../src/ki/science'
const saddleprobe=station(["ki","11.9","saddleprobe","鞍点势垒扫描架","SADDLE PROBE","越过鞍点的分子有多快","T","lg k","60 kJ","70 kJ","80 kJ","左侧网格表示沿反应坐标上升、再下降的势能面。横向窄谷的最低通道穿过鞍点。","橙线标出最低通道，沿线运动只示意路径。右尺读 lg(k/s⁻¹)，假设透射系数为一。"],KI)
import {KJ} from '../src/kj/science'
const solventcage=station(["kj","11.10","solventcage","溶剂笼竞争仪","CAGE ESCAPE","相遇后是反应还是逃逸","kₑ","P","速率 1","速率 5","速率 10","笼内相遇对有两个一级出口。转动旋钮只改变逃逸常数，固定笼内反应常数。","外圈灯带有六十个采样位，橙灯表示反应，白灯表示先逃逸。两常数用同一相对单位。"],KJ)
import {KK} from '../src/kk/science'
const filmchannel=station(["kk","11.11","filmchannel","固液边界层流通池","FILM TRANSFER","反应越快，壁面浓度越低吗","δ","K","1 μm/s","5 μm/s","20 μm/s","一阶表面反应，扩散系数固定为十亿分之一平方米每秒。左端竖条代表固体。","白色游标标出膜外缘。橙点勾勒稳态浓度剖面，纵坐标为当地浓度与本体浓度之比。"],KK)
import {KL} from '../src/kl/science'
const photolysis=station(["kl","11.12","photolysis","光解吸收光路","PHOTOLYSIS","光都用上了吗","A","umol/s","0.2","1","2","入射 100 μmol 光子每秒。选定产物的量子产率，调节十进吸光度。","入口靠左，右边接收透射光。光点抽样示意衰减，表盘直接读产物速率 0 至 200 μmol/s。"],KL)
import {KM} from '../src/km/science'
const dualgate=station(["km","11.13","dualgate","双程能垒比较仪","DUAL BARRIER","催化会改变正逆速率常数之比吗","T","lg gain","0","10","20","固定反应物与产物的相对能量，等量降低正逆能垒。温度旋钮只改变同温催化倍率。","能量单位 kJ/mol。左端比右端高 20。上方机械桥同时标出两个方向的起算高度。右表读倍率的常用对数。"],KM)
import {KN} from '../src/kn/science'
const enzymedisk=station(["kn","11.14","enzymedisk","酶底物饱和台","ENZYME BINDING","底物越多，速率能一直成比例增加吗","S","umol/min","1","3","6","米氏常数三档，单位 mmol/L。二十个位点中橙点表示形成酶底物复合物的比例，按最接近整数显示。","左尺读底物浓度 0 至 12 mmol/L，右尺读初速 0 至 100 μmol/min。橙色横标对应半饱和。"],KN)
import {KO} from '../src/ko/science'
const binarybed=station(["ko","11.15","binarybed","双组分吸附反应床","COMPETITIVE BED","为什么增加 A 也能使速率下降","bar","r / ks","0.1","1","5","A 和 B 竞争相同位点，两吸附常数均为 1/bar。橙色表示 A，白色表示 B，深孔为空位。","八十个位点按占据率取整，不代表真实排列。两条竖尺读分压，横尺读覆盖率乘积 0 至 0.25。"],KO)
import {KP} from '../src/kp/science'
const molecularbeam=station(["kp","11.16","molecularbeam","分子束角分布仪","BEAM SCATTERING","出射方向能透露什么","deg","I","30°","90°","150°","左窗是质心系的速度方向示意。橙色入射束向右为零度，转动探测臂改变出射方向，另一束从右侧接近。","右图横轴为 0 至 180 度，纵轴为归一化相对强度。高斯峰标准差 20 度，为假想分布，并非实验数据。"],KP)
import {UA} from '../src/ua/science'
const dialyzer=station(["ua","12.1","dialyzer","溶胶渗析槽","DIALYSIS","换水能除去多少小分子","Cycle","%","等体积","外水两倍","外水四倍","橙色胶粒留在膜袋内。每轮等小分子扩散到内外浓度相同，再换成纯水；黑点为袋内剩余小分子的取整示意。","轮数尺 0–4，指针为袋内小分子剩余百分比 0–100%。外水体积用倍数表示，不按图中槽宽计算。"],UA)
import {UB} from '../src/ub/science'
const rayleigh=station(["ub","12.2","rayleigh","丁铎尔散射光度台","SCATTERING","从哪个方向看散射光","Angle","I / Iref","450 nm","550 nm","650 nm","左侧光束向右入射，探头绕样品转动。只比较理想瑞利散射分量，排除直射光。橙色是读数标记。","半圆尺 0–180°，右表为相对散射强度 0–5。以 550 nm、90° 的散射强度为 1。"],UB)
import {UC} from '../src/uc/science'
const brownian=station(["uc","12.3","brownian","布朗位移观测仪","BROWNIAN","位移的典型大小怎样变化","t / s","rms / um","25 nm","50 nm","100 nm","白点为同一胶粒的离散采样位置，橙点标出最近一次采样。各档共用一组模拟增量。指针给出统计量，不是这条轨迹的长度。","时间 0–10 s。右表读单轴均方根位移 0–15 μm。取 298.15 K、黏度 0.001 Pa·s。"],UC)
import {UD} from '../src/ud/science'
const electrophoresis=station(["ud","12.4","electrophoresis","U 形电泳仪","ELECTROPHORESIS","胶粒向哪一个电极移动","t / s","x / mm","正胶","负胶","不迁移","左正右负，电势梯度大小取 100 V/m。橙点为胶粒，银色短标表示胶体界面。运动速度是示意值。","横尺为 0–200 s，垂直尺为右界面相对起点的位移 −0.6 至 0.6 mm。"],UD)
import {UE} from '../src/ue/science'
const coagulation=station(["ue","12.5","coagulation","聚沉值比较台","COAGULATION","反离子价数怎样改变阈值","c / cc","Power","KCl","MgCl₂","AlCl₃","选用书中负电溶胶的聚沉值。每档都按本档聚沉值的倍数调节浓度，达到阈值后用成团图标记。","下尺为浓度与聚沉值之比 0–2，右表为相对聚沉能力 0–550，以 KCl 为 1。"],UE)
import {UF} from '../src/uf/science'
const emulsion=station(["uf","12.6","emulsion","乳化界面功测量台","EMULSION","油滴越小总界面越大吗","A / m2","G / mJ","液体石蜡与水","加入油酸","油酸中和后","总油量固定为 1 cm³。观察窗画一滴等径球形油滴的截面，全部油滴的总面积另计。只计算界面项 γA。","上尺为总面积 0–3 m²，下尺为界面项 0–125 mJ。装置没有把实际输入的机械能当作界面能。"],UF)
import {UG} from '../src/ug/science'
const flotation=station(["ug","12.7","flotation","泡沫浮选示意槽","FLOTATION","哪些颗粒能跟着气泡走","h / mm","N","无附着","附着 3 粒","附着 6 粒","选定一只上升的气泡。假设已有不同数量的矿粒附着，橙粒随气泡上升，亲水砂粒留在底部。","轨迹高度 0–100 mm。计数窗只读这只气泡携带的矿粒数 0–6，不用数量推算接触角。"],UG)
import {UH} from '../src/uh/science'
const settling=station(["uh","12.8","settling","斯托克斯沉降仪","SETTLING","粒径加倍会快多少","t / s","h / mm","5 μm","10 μm","20 μm","同一薄层的球形颗粒以终端速度沉降。密度差 1320 kg/m³，液体黏度 0.001 Pa·s，忽略壁面和粒子间作用。","时间指针 0–300 s，右侧沉降距离从上往下读 0–100 mm。颗粒大小按比例放大。"],UH)
import {UI} from '../src/ui/science'
const precipitator=station(["ui","12.9","precipitator","除尘效率比较仪","PRECIPITATOR","同样一批粉尘还剩多少","IN - OUT","OUT","机械 70%","二级 95%","静电 99%","左侧固定展示静电除尘器剖面。右侧比较三组示例总效率，橙点和白点按捕集量与排出量分组，点数取整。","两尺均为 0–100 mg。上尺读累计捕集量，下尺读累计排出量，二者之和为累计输入量。"],UI)
import {UJ} from '../src/uj/science'
const donnan=station(["uj","12.10","donnan","唐南平衡测量池","DONNAN","小离子为什么分配不均","c0","Pi / kPa","z = 1","z = 2","z = 4","左右两室等容。左侧橙色蛋白质阴离子不能透膜，白色钠离子和黑色氯离子可以透膜。圆点按电中性成对取整。","下尺读右侧初始盐浓度 0–10 mol/m³，右表读平衡渗透压差 0–13 kPa。蛋白质浓度为 1 mol/m³。"],UJ)
import {UK} from '../src/uk/science'
const swelling=station(["uk","12.11","swelling","凝胶溶胀测量台","SWELLING","怎样量出网络吸收的溶剂","V / cm3","V / V0","极限 2 倍","极限 4 倍","极限 6 倍","定截面量筒内有 10 cm³ 干凝胶。示意交联网络沿高度伸展，橙色节点数不变。进程刻度不表示实际时间。","左尺读总体积 0–60 cm³，右表读总体积与干体积之比 0–6。三档是教学设定的有限溶胀极限。"],UK)
export const scenes={coulometer,hittorf,acbridge,ioncloud,potentiometer,thermocell,junction,glassprobe,rockingcell,onsetcell,polarimetercell,dischargeorder,eigenmeter,boxwave,springmass,massrotor,orbitalview,orbitalpair,linebench,levelsieve,triplerack,binomwheel,twostorey,partitionruler,popladder,splitcount,latticeheat,reactionratio,ensemble,filmframe,bubblepeak,sorption,contactangle,monolayer,rategear,decayrack,fitreader,arrhenius,cascade,steadybench,chaingate,crosssection,saddleprobe,solventcage,filmchannel,photolysis,dualgate,enzymedisk,binarybed,molecularbeam,dialyzer,rayleigh,brownian,electrophoresis,coagulation,emulsion,flotation,settling,precipitator,donnan,swelling,scopebench,methodlab,unitmeter,eutectic,compound,solidmix,ternary,transition,azeocell,rectifier,decanter,gaslaw,gasmix,liquefier,realgas,reduced,boundary,energycell,enthalpy,heatmeter,latentcell,dissolver,reactionheat,bombcell,ioncell,reversible,vaporcell,phasecell,phaserule,liquidcell,fugacitycell,coupler,shiftbench,kiln,dissociator,quotient,tangent,osmometer,actimeter,partitioner,blendmeter,tensimeter,plotter,gasbench,affinity,mixer,boiler,isochor,winch,crystal,adiabat,entropy,carnot,engine,heat,flow,section,reactor,jt,devices}
export const primary={ea:'coulometer',eb:'hittorf',ed:'acbridge',ee:'ioncloud',ef:'potentiometer',eg:'thermocell',eh:'junction',ei:'glassprobe',ej:'rockingcell',ek:'onsetcell',el:'polarimetercell',em:'dischargeorder',qa:'eigenmeter',qb:'boxwave',qc:'springmass',qd:'massrotor',qe:'orbitalview',qf:'orbitalpair',qg:'linebench',za:'levelsieve',zb:'triplerack',zc:'binomwheel',zd:'twostorey',ze:'partitionruler',zf:'popladder',zg:'splitcount',zh:'latticeheat',zi:'reactionratio',zj:'ensemble',ya:'filmframe',yb:'bubblepeak',yc:'sorption',yd:'contactangle',ye:'monolayer',ka:'rategear',kb:'decayrack',kc:'fitreader',kd:'arrhenius',ke:'cascade',kf:'steadybench',kg:'chaingate',kh:'crosssection',ki:'saddleprobe',kj:'solventcage',kk:'filmchannel',kl:'photolysis',km:'dualgate',kn:'enzymedisk',ko:'binarybed',kp:'molecularbeam',ua:'dialyzer',ub:'rayleigh',uc:'brownian',ud:'electrophoresis',ue:'coagulation',uf:'emulsion',ug:'flotation',uh:'settling',ui:'precipitator',uj:'donnan',uk:'swelling',oa:'scopebench',ob:'methodlab',oc:'unitmeter',vd:'eutectic',xe:'compound',vf:'solidmix',vg:'ternary',xh:'transition',va:'azeocell',vb:'rectifier',vc:'decanter',ia:'gaslaw',ib:'gasmix',ic:'liquefier',id:'realgas',ie:'reduced',ha:'boundary',hb:'energycell',hc:'enthalpy',hd:'heatmeter',he:'latentcell',hf:'dissolver',hg:'reactionheat',hh:'bombcell',hi:'ioncell',hj:'reversible',ve:'vaporcell',sp:'phasecell',pr:'phaserule',lq:'liquidcell',rg:'fugacitycell',sm:'coupler',sh:'shiftbench',vh:'kiln',bc:'dissociator',eq:'quotient',re:'tangent',co:'osmometer',ac:'actimeter',ds:'partitioner',im:'blendmeter',rh:'tensimeter',fg:'plotter',gp:'gasbench',mu:'affinity',pm:'mixer',cp:'boiler',mx:'isochor',ag:'winch',td:'crystal',ec:'adiabat',en:'entropy',cn:'carnot',sl:'engine',jt:'jt',sf:'flow'}
export function pick(api){
 const S=api.state,p=S.p
 if(api.room)return [primary[api.kind],'room','#jt-room .jt-engine>svg']
 if(api.overlay){
  if(api.kind==='sf'&&document.querySelector('#layer .macro.flow-macro'))return ['section','section','#layer .macro.flow-macro>svg',true]
  if(api.kind==='jt'&&document.querySelector('#layer .lens'))return ['jt','pore','#layer .lens>svg',true,10.7]
  return null
 }
 if(['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em','qa','qb','qc','qd','qe','qf','qg','za','zb','zc','zd','ze','zf','zg','zh','zi','zj','ya','yb','yc','yd','ye','ka','kb','kc','kd','ke','kf','kg','kh','ki','kj','kk','kl','km','kn','ko','kp','ua','ub','uc','ud','ue','uf','ug','uh','ui','uj','uk',"oa","ob","oc","vd","xe","vf","vg","xh","va","vb","vc","ia","ib","ic","id","ie","ha","hb","hc","hd","he","hf","hg","hh","hi","hj"].includes(api.kind)){
  if(S.scene==='E01')return [primary[api.kind],'poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return [primary[api.kind],'lab','#page .cn-machine>svg.rig',true]
 }
 if(api.kind==='pr'){
  if(S.scene==='E01')return ['phaserule','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['phaserule','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='sp'){
  if(S.scene==='E01')return ['phasecell','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['phasecell','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='ve'){
  if(S.scene==='E01')return ['vaporcell','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['vaporcell','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='lq'){
  if(S.scene==='E01')return ['liquidcell','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['liquidcell','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='rg'){
  if(S.scene==='E01')return ['fugacitycell','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['fugacitycell','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='sm'){
  if(S.scene==='E01')return ['coupler','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['coupler','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='sh'){
  if(S.scene==='E01')return ['shiftbench','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['shiftbench','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='vh'){
  if(S.scene==='E01')return ['kiln','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['kiln','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='bc'){
  if(S.scene==='E01')return ['dissociator','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['dissociator','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='eq'){
  if(S.scene==='E01')return ['quotient','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['quotient','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='re'){
  if(S.scene==='E01')return ['tangent','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['tangent','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='co'){
  if(S.scene==='E01')return ['osmometer','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['osmometer','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='ac'){
  if(S.scene==='E01')return ['actimeter','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['actimeter','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='ds'){
  if(S.scene==='E01')return ['partitioner','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['partitioner','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='im'){
  if(S.scene==='E01')return ['blendmeter','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['blendmeter','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='rh'){
  if(S.scene==='E01')return ['tensimeter','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['tensimeter','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='fg'){
  if(S.scene==='E01')return ['plotter','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['plotter','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='gp'){
  if(S.scene==='E01')return ['gasbench','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['gasbench','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='mu'){
  if(S.scene==='E01')return ['affinity','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['affinity','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='pm'){
  if(S.scene==='E01')return ['mixer','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['mixer','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='cp'){
  if(S.scene==='E01')return ['boiler','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['boiler','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='mx'){
  if(S.scene==='E01')return ['isochor','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['isochor','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='ag'){
  if(S.scene==='E01')return ['winch','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['winch','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='td'){
  if(S.scene==='E01')return ['crystal','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['crystal','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='ec'){
  if(S.scene==='E01')return ['adiabat','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['adiabat','lab','#page .cn-machine>svg.rig',true]
  return null
 }
 if(api.kind==='en'){
  if(S.scene==='E01')return ['entropy','poster','#page .plate>svg.rig',true]
  if(S.scene==='E03'&&!S.vector)return ['entropy','lab','#page .cn-machine>svg.rig',true]
  if(S.scene==='E16')return ['entropy','link','#page .cn-plot>svg',false,11.5]
 }
 if(api.kind==='cn'&&!S.vector){
  if(S.scene==='P01')return ['carnot','poster','#page .plate>svg.rig',true]
  if(['P03','P11'].includes(S.scene))return ['carnot','lab','#page .cn-machine>svg.rig',true]
  if(['P04','P05','P06','P07'].includes(S.scene))return ['carnot','link','#page .cn-plot>svg',false,5+Math.floor(Math.min(3,S.phase))*4.5]
 }
 if(api.kind==='sl'){
  if(p===4)return ['heat','link','#page .plot>svg',false,8*(1-Math.sqrt(1-S.s))]
  if(p===9&&S.runway)return ['engine','link','#page .plot>svg',false,17.2+S.phase]
  if(p===9&&!S.vector)return ['engine','lab','#page .plot>svg.rig']
  if([1,8].includes(p)&&!S.vector)return ['engine','poster','#page .plate>svg.rig']
 }
 if(api.kind==='sf'){
  if(p===19)return ['devices','link','#page .plot>svg',false,[1,5,9][S.air19]]
  if([15,17].includes(p))return ['reactor',p===17?'lab':'poster','#page .reactorArt']
  if(!S.vector&&[1,3,8].includes(p))return ['flow','poster','#page .plate>svg.rig']
  if(!S.vector&&[4,5].includes(p))return ['flow','lab','#page .plot>svg.flowArt']
 }
 if(api.kind==='jt'&&!S.vector){
  if([1,3].includes(p))return ['jt','poster','#page .plate>svg']
  if([4,5].includes(p))return ['jt','lab','#page .station>svg.rig']
 }
 return null
}
