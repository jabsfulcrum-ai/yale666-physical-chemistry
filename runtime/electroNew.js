// Equal charge in both cells. The displayed thickness is a mole-scale
// schematic, not a prediction of the ratio of silver and copper volumes.
export function adjust(k,f){
 if(k==='em'){
  const h=f.z.a+(f.z.pH-5-f.m)*.05916
  if(!Number.isInteger(f.m))f.z.read='换用另一组 pH 条件'
  f.motion={moveYhydrogen:3.12*h,moveXchoice:f.z.winner==='并列'?0:f.z.winner==='H₂'?-.726:.726,
   wheel:-f.u*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='el'){
  if(!Number.isInteger(f.m))f.z.read='切换搅拌速度'
  f.motion={moveXcurrent:2.333*f.u,moveYvolts:1.855*f.z.b,turnYpaddle:2*Math.PI*f.turns,
   wheel:-f.u*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='ek'){
  f.motion={moveYtap:2.145*f.u,right:f.motion.right,wheel:-1.5*Math.PI*f.u,selector:f.motion.selector}
  return f
 }
 if(k==='ej'){
  f.motion={moveXshare:3.826*f.z.f,wheel:-f.z.f*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='ei'){
  const inside=1+3*f.m
  if(!Number.isInteger(f.m))f.z.read='更换玻璃电极'
  f.motion={moveXsample:3.30*f.u,moveXpotential:3.30*(.5+59.16*(inside-f.z.pH)/1200),
   moveXinner:.341*f.m,wheel:-f.u*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='eh'){
  f.motion={moveXactivity:2.726*f.z.ratio,moveYoffset:.385*f.z.E,
   wheel:-f.u*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='eg'){
  const tilt=(f.m-1)*.00595/.006
  f.chartY=(2*f.u-1)*tilt
  if(f.m!==Math.round(f.m))f.z.read='切换温度系数'
  f.motion={moveXtemp:2.882*f.u,moveYemf:f.chartY,
   slope:Math.atan2(tilt,1.441),wheel:-f.u*1.5*Math.PI,selector:(1-f.m)*Math.PI/2}
  return f
 }
 if(k==='ef'){
  const shut=1-Math.min(1,Math.abs(f.m-f.z.selected)*8)
  if(shut<1)f.z.read="切换电池　/　检测支路断开"
  f.connected=shut
  f.motion={moveXtap:7.60*f.u,moveXpair:.625*f.m,wheel:-f.u*4*Math.PI,
   needle:-f.z.delta*Math.PI/3.75*shut}
  return f
 }
 if(k==='ee'){
  f.motion.moveXcharge=f.m*.791
  return f
 }
 if(k==='ed'){
  f.motion.moveXcontact=4.54*f.z.x
  // Switch opens the cell branch when the 100 ohm standard is selected.
  f.motion.moveYshunt=.215*Math.min(1,Math.max(0,(f.m-1.1)/.8))
  return f
 }
 if(k==='eb'){
  const {q,t}=f.z
  // Pair of meter cursors under separate graduated bars, one per ion.
  f.motion.moveXplus=-.6875*q*t
  f.motion.moveXminus=.6875*q*(1-t)
  return f
 }
 const {ag,cu}=f.z
 Object.assign(f.motion,{coatAgP:1-.30*ag/.42,coatAgN:1+.30*ag/.12,
                         coatCuP:1-.30*cu/.42,coatCuN:1+.30*cu/.12})
 return f
}
export function tracer(k,i,T,f){
 if(k==='em')return lamps(i,f)
 if(k==='el')return polarField(i,T,f)
 if(k==='ek')return bubbles(i,T,f)
 if(k==='ej')return rocking(i,f)
 if(k==='ei')return membrane(i,T,f)
 if(k==='eh')return diffusion(i,T,f)
 if(k==='eg')return bath(i,T,f)
 if(k==='ef')return currents(i,T,f)
 if(k==='ee')return atmosphere(i,T,f)
 if(k==='ed')return excitation(i,T,f)
 if(k==='eb')return transport(i,f)
 const {ag,cu,e}=f.z
 if(i>=70){
  // Each visible horizontal run of the wire has its own direction of
  // electron flow. Vertical leads end in the ceramic terminal blocks.
  const n=i<73?0:i<76?1:2, count=n===2?4:3
  const s=((i-[70,73,76][n]+.5)/count+3*e)%1
  const x=[-3.272+2.443*s,.829+2.443*s,1.66-3.32*s][n]
  return [x,n===2?1.925:2.37,n===2?-.59:.128,1,.94*Math.min(1,12*s,12*(1-s))]
 }
 // AgNO3 and Cu(NO3)2. Equal numbers of negative markers, twice the
 // number of monovalent vs divalent positive markers. Motion follows
 // charge, not wall clock, so pause, rewind and scrubbing agree.
 const silver=i<40,n=i-(silver?0:40),neg=n>= (silver?20:10)
 const j=neg?n-(silver?20:10):n,d=silver?ag:cu
 const axis=silver?-2.72:2.72,dx=(n*.381966+.13+e*(neg?-2.5:2.5)+3)%1
 const x=axis-.39-.30*d+.072+.94*dx
 const y=-1.216+.392*(j%4)+.169*(neg?1:0)+.037*Math.cos(i*3.04+e*17)
 const z=(neg?-.23:.23)+.057*Math.sin(i*2.19+11*e)
 return [x,y,z,neg?2:0,Math.min(1,17*dx,17*(1-dx))*(silver||neg?1:1.14)]
}

// Fig. 7.2.1, not a silver-anode coulometer. Start with 6 positive and
// 6 negative symbols per chamber. Within the zone facing discharge the
// first four markers are staggered to reach the inert electrode in turn.
// Locations encode discrete amounts at the endpoints, not local density.
// All markers have constant drift per unit of charge. At a reset the
// zero-current layout morphs smoothly as the speed selector turns.
function transport(i,{m,z}){
 if(i>=36)return [0,.55,0,2,0]
 const plus=i<18,sg=plus?1:-1,j=i%18
 const r=plus?.75-.25*m:.25+.25*m
 const start=j<4?(j+.5)*r:j<6?4*r+(j-3.5)*(6-4*r)/2:j+.5
 const offset=start-r*z.q
 const alpha=Math.min(1,Math.max(0,offset*8))
 const x=sg*(-3.375+Math.max(0,offset)*.375)
 const y=.522+sg*(.279+.089*(j%2?1:-1))
 return [x,y,.04+.106*Math.sin(j*2.141),plus?0:2,1.537*alpha]
}

export const bridgeStops=[
 [0,'交流激励','滑线 A、B 两端接交流电源。用 KCl 标液校准，电容已补偿。'],
 [3,'标液平衡','触头 C 使检流计回零。先读出左表的分数，再用比值求电阻。'],
 [4,'读表','左表读 AC / AB，量程 0–1。右表读归一化同相差压，量程 −1 至 1。'],
 [9,'样液平衡','同一电导池换成硫酸钾样液，电阻变大。平衡点向 A 移动。'],
 [12,'复位','滑块退回起始位置。下一档用已知电阻替代电导池。'],
 [17,'等臂校验','两臂各 100 Ω，触头在正中，右表指零。'],
 [19,'复核','比较三次平衡位置。右表只判断平衡，电阻要由两段滑线长度之比求出。']
]
// Slowed in-phase AC motion. For the same filled volume, the two solutions
// carry 32 KCl vs 4 K2SO4 formula units. No ions for the reference resistor.
function excitation(i,T,{z}){
 const phase=T%1,sine=Math.sin(2*Math.PI*phase)
 if(i===79)return [-1.476+.976*(phase-.5),-1.302+.149*sine,.891,0,1.15]
 const standard=z.R===82.4
 if(i>=(standard?64:z.R===326?12:0))return [2.868,0,0,2,0]
 const cation=standard?i%2===0:i%3!==2
 const n=standard?i:i*5
 const x=2.868+((n%4)-1.5)*.174+(cation?1:-1)*.093*sine
 const y=-1.148+Math.floor(n/8)*.236+(n%2)*.077
 const d=(Math.floor(n/4)%2-.5)*.471+.097*Math.sin(n*2.1)
 return [x,y,d,cation?0:2,standard||cation?1:1.29]
}

export const cloudStops=[
 [0,'稀释极限','选一个阳离子做观察中心。离子强度趋近零时，平均离子活度因子趋近 1。'],
 [3,'KCl','同一离子强度下，先记下 1–1 型电解质的平均离子活度因子。'],
 [4,'读表','左表读离子强度，量程 0–0.02 mol/kg。右表读平均离子活度因子，量程 0–1。'],
 [9,'ZnCl₂','当离子强度为 0.015 mol/kg 时，氯化锌的质量摩尔浓度为 0.005 mol/kg。'],
 [12,'换样','回到无限稀释极限，再换成 2–2 型电解质。'],
 [17,'ZnSO₄','保持相同离子强度。电荷数乘积的绝对值越大，极限式给出的平均离子活度因子越小。'],
 [19,'看分布','中心阳离子周围的反号离子平均较多。离子不断交换位置，示踪点数没有定量意义。']
]
// A conditional, qualitative cloud. Independent quasi-periodic angular and
// radial trajectories sample overlapping radial distributions. Equal angular
// coverage, no bound neighbours, no shell at a prescribed orbital radius.
// A finite viewport is not a stoichiometric microstate. Quantitative values
// come only from the dilute-solution limiting law, never by counting dots.
function atmosphere(i,T,{z}){
 const neg=i%2===0,seed=(i*937.9157)%83.153
 const angle=i*2.399963+.57*Math.sin(.858*T+seed)+.237*Math.cos(1.39*T+4.631*i)
 const pole=Math.sin(Math.asin(2*((i*.618033989+.17)%1)-1)+.376*Math.sin(.713*T+i*1.84))
 const h=Math.sqrt(1-pole*pole)
 const a=.5+.5*Math.sin(i*3.9133+T*(.72+seed*.009)+.33*Math.sin(i*3.7+T))
 const bias=z.u*(.81+.0475*z.product)
 const r=.366+1.058*a**(neg?.38+.52*bias:.38-.24*bias)
 const size=(neg?1.47:1.32)*Math.min(1,Math.max(0,(z.u*12-(i*.51354)%1)*.48))
 return [r*h*Math.cos(angle),.487+r*pole,r*h*Math.sin(angle),neg?2:0,size]
}

export const potStops=[
 [0,'工作支路','白点从 C 流向 A。工作电池让均匀滑线保持稳定的电势梯度。'],
 [2,'越过零位','移动触头 B，AB 段的电势差超过标准电池电动势时，检流计反偏。'],
 [3,'标准电池','往回调到指针归零。记下标准电池的平衡长度 AB′。'],
 [4,'两条支路','橙点消失，白点仍在移动。检流计中没有电流，滑线上仍有工作电流。'],
 [9,'待测甲','工作支路保持不变，换到甲电池。平衡长度比标准电池的更长。'],
 [12,'切换','双触点将正负两条线一起切换，选下一只电池。'],
 [17,'待测乙','触头在 50 cm 处平衡。电势梯度相同，长度比就是电动势之比。'],
 [19,'查零位','向左右微调会让指针往两边偏。回零时再读长度。']
]
// Deliberately pass the null point first, then approach it from above.
export function nullScan(E,e){
 const nullAt=E/1.7
 return [[1,4.8],[7,10.8],[15,20]].reduce((x,[a,b])=>
  x+(nullAt+.18)*e(a,a+1.1)-.18*e(a+1.1,a+2)-nullAt*e(b,b+1.15),0)
}
// Direction only. The white DC stream represents the maintained current;
// orange marks show the detector current, disappearing at compensation.
function currents(i,T,{z,connected}){
 const dc=i<22
 if(i>=27)return [0,-.86,1,1,0]
 const direction=dc?1:Math.sign(z.delta)
 const x=dc?(i+.5)/22:(i-22+.5)/5
 const s=((x+direction*T*(dc?.165:.51))%1+1)%1
 const fade=Math.min(1,s*26,(1-s)*26)
 return dc?[3.8-7.6*s,-1.18,1.064,1,1.12*fade]:
 [1.89,.82-1.352*s,.771,0,1.27*fade*connected*Math.min(1,Math.abs(z.delta)*200)]
}

export const thermoStops=[
 [0,'开路测量','先在恒温浴中等电池温度稳定，再测开路电动势。'],
 [3,'负斜率','从 288.15 K 升到 308.15 K，银氯电池的电动势在此线性近似中降低 11.90 mV。'],
 [4,'读图','温度向右增大，电动势向上增大。橙点表示当前读数，斜线表示局部线性近似。'],
 [9,'零斜率','换成温度系数为零的假想电池。改变温度，电动势不变，可逆放电热为零。'],
 [12,'切换','保持 298.15 K 的电动势相同，再换一种温度系数。'],
 [17,'正斜率','假想电池的电动势随温度升高而上升，可逆放电时吸热。'],
 [19,'比较','三档在 298.15 K 的电动势相同，温度系数不同，反应熵和可逆热也不同。']
]
// Open-circuit measurement. Bath tracers denote circulating fluid only;
// no electron current or electrolysis is represented. The chart marker is
// independent of real time and can be read after dragging in either direction.
function bath(i,T,f){
 if(i===0)return [.804+2.882*f.u,.684+f.chartY,1.035,0,2.19]
 if(i<28){
  const s=(i-1)/26
  return [.804+2.882*s,.684+(2*s-1)*(f.m-1)*.00595/.006,.977,2,.62]
 }
 const j=i-28,a=j*2.39996323+.275*T
 const r=1.081+.065*Math.sin(.744*T+j)
 return [-2.31+r*Math.cos(a),-1.223+1.951*((j*.381966+.15)%1)+.118*Math.sin(.758*T+j*1.374),
  r*Math.sin(a),2,.738]
}

export const junctionStops=[
 [0,'相同活度','左边为溶液 1，右边为溶液 2。活度相同，液接电势为零。'],
 [2,'直接液接','左侧活度降低。阴离子最初向左扩散得快，左侧略负，右侧略正。'],
 [3,'硝酸银','橙点为阳离子，黑点为阴离子。电场建立后，两种离子以相同净通量扩散。'],
 [4,'右减左','右侧指针表示计算的液接项。向上偏，表示右侧溶液的电势更高。'],
 [9,'等迁移','假设两种离子迁移数相同。即使活度不同，也不会因扩散快慢不同产生电势差。'],
 [12,'恢复','让两侧活度重新相等，再换一个假想对照。'],
 [17,'阳离子快','让阳离子起初扩散得更快。左侧略正，右侧略负。'],
 [19,'反偏','保持相同活度比，交换两种离子的迁移数，液接电势的符号也随之反转。']
]
// The midplane is unblocked. A small lead builds with the activity
// contrast; at fixed u the two species traverse equal lengths per second.
// Background counts are illustrative, not a conversion from activity to c.
function diffusion(i,T,{z}){
 const positive=i%2===0,j=i>>1,sign=positive?1:-1,color=positive?0:2
 if(j<8){
  const s=(j*.125+.054+T*.172)%1
  const lead=(z.t-.5)/.03*z.u*.128
  return [-1.115+1.232-2.464*s-sign*lead,.298+sign*.144+.361*Math.sin(j*2.512),
   .394+.043*Math.sin(j+T),color,1.567*Math.min(1,s*9,(1-s)*9,z.u*4)]
 }
 const n=(j-8)%16,side=j<24?-1:1
 const x=side*(.196+2.455*((n*.618033989+.1)%1))
 const weight=side<0?Math.min(1,Math.max(0,16*Math.sqrt(z.ratio)-(n*11%16))):1
 return [-1.115+x+.104*Math.sin(j*1.824+T*.669+sign*.392),.305+.574*Math.sin(n*3.969+side)+sign*.079+.061*Math.sin(T*.771+i),
  .021+.281*Math.cos(i*1.498+T*.43),color,1.317*weight]
}

export const glassStops=[
 [0,'内外参比','左侧甘汞电极作外参比。右侧玻璃球泡中有内充液，银–氯化银电极作内参比。'],
 [3,'内液 pH 1','固定内液，样品 pH 每升高 1，25 ℃ 的理想膜电势就降低 59.16 mV。'],
 [4,'两行读数','上排读样品 pH，下排只显示膜电势。整只电池的电动势还含内外参比的贡献。'],
 [9,'内液 pH 4','改用另一支电极。相同样品下，膜电势比第一支高 177.48 mV。'],
 [12,'换电极','三档代表三支假想电极，每支电极使用时内充液保持不变。'],
 [17,'内液 pH 7','样品 pH 为 10 时，内外相差 3 个 pH 单位，膜电势为 −177.48 mV。'],
 [19,'斜率相同','换电极后，膜电势与样品 pH 的关系线平移，斜率保持不变。']
]
// Surface tracers illustrate the two hydrated faces. No tracer crosses
// the glass. Their count/size is not a hydrogen activity measurement.
function membrane(i,T,{z,m}){
 const outer=i%2===0,j=i>>1
 const pole=-.923+1.69*(j+.5)/40+.038*Math.sin(T*.947+i)
 const angle=j*2.399963+.232*Math.sin(T*.713+i)+(outer?0:.74)
 const r=outer?.695:.488,h=r*Math.sqrt(1-pole*pole)
 const response=outer?1-z.u:1-m/2
 return [-1.385+h*Math.cos(angle),-.746+r*pole,h*Math.sin(angle),outer?2:0,
   .684+.361*response]
}

export const rockingStops=[
 [0,'两条通路','左侧是正极，右侧是石墨负极。中部隔膜让锂离子通过，电子走外电路。'],
 [2,'充电','橙点从正极脱出，经电解质和隔膜进入石墨层间。白点沿上方外电路向右移动。'],
 [3,'嵌入','可交换的锂进入石墨层间。这里不表示正极完全脱锂，也没有析出金属锂。'],
 [5,'核对电量','只跟踪 1 mmol 可交换的锂，对应 96.485 C。这个数不代表电芯容量。'],
 [9,'放电','锂离子从石墨脱出后回到正极，外电路中的电子也改向左走。'],
 [12,'起点','开始一次完整的往返。留意电量以每一档各自的初态为基准。'],
 [17,'换向','先充电，再放电。离子和外电路电子都会在中途换向。'],
 [20,'回到原处','可交换的锂回到左侧。净转移电量为零，期间仍有电荷通过。']
]
// Keep the endpoint pose across each mode change. Never rewind the
// charging trace under the charge label.
export function rockingScan(mode,e){
 return mode===0?e(1,3)-e(22,23):mode===1?e(7,9):.5*(e(15,17)+e(18,20))
}
function rocking(i,{z:{f}}){
 if(i<40){
  // Rightmost mobile ion in each gallery leaves first. Preserve order
  // within each row on either side of the membrane when scrubbing.
  const j=i%5,k=(i-j)/5
  const x1=-1.082-.323*k,x2=3.343-.323*k
  const u=Math.max(0,Math.min(1,(f*10.78-i*.2)/2.98))
  const t=u*u*(3-2*u)
  return [x1+(x2-x1)*t,-.422+.419*j,.306,0,1.867]
 }
 if(i<55){
  // 40 passes of the midpoint per full transfer, matching the 40 mobile
  // markers. End fade hides recirculation at the current collectors.
  const s=((i-40+.5+40*f)/15)%1
  return [-3.718+7.436*s,2.194,.176,1,1.273*Math.min(1,45*s,45*(1-s))]
 }
 // Smaller immobile representatives remain in the oxide host.
 const j=(i-55)%5,k=Math.floor((i-55)/5)
 return [-1.251-.481*k,-.422+.419*j,-.204,0,1.224]
}

export const onsetStops=[
 [0,'电解水','铂电极浸在 0.5 mol/L 硫酸溶液中。左阳极析氧，右阴极析氢。'],
 [1.6,'起点','电压升到表列的 1.67 V。折线模型忽略起点以前的微小电流。'],
 [2,'析气','在相同温度和压力下，右侧的氢气体积是左侧氧气的两倍。'],
 [3,'平台','把平台假定为 60 mA。5 Ω 时，电压升到 1.97 V 就达到平台。'],
 [9,'10 Ω','增大有效电阻，直线段变缓。达到同一平台需要更高的电压。'],
 [12,'归零','降低电压，观察气泡和电流如何同时减少。'],
 [17,'20 Ω','电压到 2.50 V 时电流为 41.5 mA，本次扫描达不到假定的平台。'],
 [19,'截距','比较三档直线段向下延伸的交点。斜率不同，分解电压相同。']
]
export function onsetScan(e){
 const rise=t=>.668*e(t,t+.6)+.332*e(t+.6,t+1.45)
 return rise(1)-e(4,6)+rise(7)-e(10,12)+rise(15)-e(20,22)
}
// Every streamlet consists of equal volumes O2, H2, H2. All three
// members have the same birth, surface exit and speed. No gas collection
// history is assumed: this is an instantaneous rate display.
function bubbles(i,T,{z}){
 if(i>=75)return [0,0,0,2,0]
 const j=Math.floor(i/3),lane=i%3
 const share=Math.min(1,Math.max(0,25*z.I/60-(j*11%25)))
 const drift=(j/25+.43*T+.013)%1
 const x=lane===0?-.811+.139*Math.sin(3.7*j):.811+(lane===1?-.105:.105)+.067*Math.sin(3.94*j)
 const r=1.328*Math.cbrt(share)*Math.min(1,14*drift,14*(1-drift))
 return [x+.026*Math.sin(9*drift+j*1.331),-1.071+1.749*drift,.255+.047*Math.sin(2.712*j),2,r]
}

export const polarStops=[
 [0,'两条回路','左对电极和右锌阴极组成工作回路。辅助回路比较锌阴极与甘汞参比电极的电势。'],
 [2,'界面消耗','橙点表示界面附近的锌离子，黑点表示体相中的锌离子。阴极还原持续消耗界面附近的锌离子。'],
 [3,'静置','电流密度为 9 mA/cm² 时，模型给出的界面活度只有体相的十分之一。'],
 [4,'负移','横轴为电流密度，纵轴为锌电极电势。阴极电势负移，阴极超电势按正值表示。'],
 [9,'慢搅','传质加快，相同电流密度下，界面锌离子消耗得到更多补充。'],
 [12,'换档','电流归零时，三个搅拌档的锌电极电势相同。'],
 [17,'快搅','同样在 9 mA/cm²，界面与体相的活度比升到 0.64，浓差极化减弱。'],
 [19,'适用范围','只比较浓差极化，忽略电化学极化。三档极限电流密度是教学假设。']
]
// Integrate the speed ramps, so reversing the film restores the exact
// shaft position. The demonstration speeds are not experimental RPM.
export function stirring(t,S){
 if(S)return (48/53)*t*S.amount
 const ramp=(a,b)=>t<a?0:t>b?t-(a+b)/2:(t-a)**2/(2*(b-a))
 return (48/53)*(ramp(6,7)+ramp(12,14)-2*ramp(22,24))
}
function polarField(i,T,{z,turns}){
 if(i===0)return [-3.524+2.333*z.u,-.232+1.855*z.b,1.036,0,2.025]
 if(i<26){
  const u=(i-1)/24
  const E=-.762+.02958*Math.log10(1-9*u/z.lim)
  return [-3.524+2.333*u,-.232+1.855*(E+.795)/.035,.967,2,.743]
 }
 if(i<50){
  const a=2.399963*i+turns*.289+.113*Math.cos(.716*T+i)
  const r=.234+.293*((i*.33677)%1)
  return [.932+r*Math.cos(a),-1.064+1.428*((i*.61803)%1)+.058*Math.sin(.799*T+i),r*Math.sin(a),2,1.205]
 }
 // Near the working electrode the visible population scales with a_s/a_b.
 const j=i-50,w=Math.max(0,Math.min(1,30*z.f-j*13%30))
 return [1.583+j%3*.068+.018*Math.sin(j*1.299+T),-1.048+1.444*((j*.61803)%1)+.035*Math.sin(.88*T+j),
 .436*Math.cos(j*.914+.088*T),0,1.208*Math.cbrt(w)]
}

export const orderStops=[
 [0,'先看高低','银色球为氢分子示意，右侧为锌晶格。沿电势轴向下，先遇到的还原过程优先。'],
 [2,'两线并列','两条析出电势线重合。只看这两个数，不能判定哪种产物优先，更不能断定两者速率相同。'],
 [3,'改变顺序','氢超电势增大，氢的析出电势降低。锌的线在上面时，锌优先。'],
 [8,'假想对照','pH 6 时，需要约 0.407 V 的氢超电势才使两线重合。'],
 [12,'教材条件','改用接近中性的假设。取锌离子活度为 1，忽略水解等副反应和锌的超电势。'],
 [16,'分界','pH 7 时氢线降到锌线的分界值约为 0.348 V。'],
 [17,'析锌优先','氢超电势为 0.7 V 时，氢的析出电势约 −1.114 V。锌的 −0.762 V 更高。'],
 [19,'只判先后','灯光只标出按电势比较得到的优先项，不能用来估计反应速率。']
]
export function orderScan(crossing,e){
 const rise=t=>crossing*e(t,t+.82)+(1-crossing)*e(t+1.18,t+2)
 return rise(1)-e(4,6)+rise(7)-e(10,12)+rise(15)-e(20,22)
}
// Status lights only. Both fields illuminate at the common threshold.
function lamps(i,{z}){
 const left=i<40,theta=((i%40)/39-.5)*3.691
 const active=z.winner==='并列'||left===(z.winner==='H₂')
 return [(left?-2.782:2.782)+1.138*Math.sin(theta),.633+1.138*Math.cos(theta),.888,active?0:2,.97]
}
