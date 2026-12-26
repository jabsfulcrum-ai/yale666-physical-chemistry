const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['第一泡蒸气中，苯的摩尔分数能超过原液吗？','能','同温下苯的饱和蒸气压更高，第一泡富含苯。',11],
 ['系统点靠近液相端时，气相能占一半以上吗？','不能','气相占比等于液相端到系统点的距离除以结线全长。',15],
 ['这缸混合物恒压沸腾时，温度还能继续上升吗？','能','密闭加热时液相逐渐贫苯，泡点随之上升。',23]]
const quizzes=[
 ['同温同压下，平衡蒸气比液体更富含苯。',true,'这里两组分都存在，苯的饱和蒸气压高于总压。',8],
 ['结线上 M 越靠近液相端，气相所占的比例越大。',false,'气相对应的对侧臂 LM 变短，气相占比降低。',15],
 ['恒压下，从第一泡到最后一滴，系统的总组成发生改变。',false,'密闭系统没有物料进出。变化的是相组成和相量。',23]]
const keyFor=p=>p>=4&&p<=24?'d'+p:null
const fm=(v,d=2)=>v==null?'—':(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
const f3=v=>fm(v,3),pct=v=>fm(v*100,1)+'%'
function live(u){
 const m=VE.state(S.amount,u),a=S.lock&&VE.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('压力 / kPa',f3(m.p))+kpi('气相占比',pct(m.q))+kpi('相区',m.region)+'</div>'+hint(a?'锁定 '+f3(a.p)+' kPa　z = '+fm(a.z)+'　气相占比 '+pct(a.q):'苯的摩尔分数　液 x = '+f3(m.x)+'　气 y = '+f3(m.y))
}
function lab(){
 return box(status('观察','恒温气液平衡缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="等温减压与气化率"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('配料','100 ℃　/　苯的总摩尔分数 z')+choice([[0,'0.30'],[1,'0.50'],[2,'0.70']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('液体','phase:0')+btn('泡点','phase:0.15')+btn('两相','phase:0.5')+btn('露点','phase:0.85')+btn('蒸气','phase:1')+'</div>'+slider('phase',0,1,.0001,'等温减压')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('橙点代表苯，黑点代表甲苯。气相体积缩小显示，气相占比按物质的量计算。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const A=VE.A,B=VE.B,P=VE.P
 const xRange=()=>range('液相 x'),zRange=()=>range('总组成 z')
 const key='实线为泡点线，虚线为露点线。'
 switch(p){
 case 4:{
 show('温度、压力与组成',spacePlot(i),
 ['F = C − Φ + 2','C = 2，F = 4 − Φ','单相 F = 3，两相 F = 2',['T，p，x','固定 T　→　p–x','固定 p　→　T–x'][i]],
 ['Φ 表示相数，C 表示独立组分数。','单相需要温度、压力和一个组成变量。','两相平衡带来约束，自由度减少一个。','固定一个变量后，单相还剩两个自由度，两相只剩一个。'],pick('相空间','恒温','恒压'));break}
 case 5:{
 const m=VE.point(.5,116)
 show('三个分母',phasePlot(m),
 ['A　甲苯，B　苯','x = n_BL / n_L = '+f3(m.x),'y = n_BG / n_G = '+f3(m.y),'z = n_B / n = '+f3(m.z)],
 ['液体完全互溶，本节近似为理想混合物。','液相单独计数，分母是液相总物质的量。','蒸气按理想气体处理，分母是气相总物质的量。',['L 点读液相组成。','M 点读整缸组成，对应教材的 xM。','G 点读气相组成。'][i]+' 横轴都以苯为准。'],pick('液相 L','整缸 M','气相 G'));rows[0]=['L　→　x','M　→　z','G　→　y'][i];break}
 case 6:case 7:{
 const a=A*(1-i),b=B*i
 show(p===6?'两种分压　/　kPa':'式（6.3.1）　/　kPa',partialPlot(i,n,p),
 p===6?['p_A = 74.17 (1−x)','p_B = 180.1 x','p = p_A + p_B','p = '+f3(a)+' + '+f3(b)]:['p = p_A* (1−x) + p_B* x','p = p_A* + (p_B*−p_A*) x','p = 74.17 + 105.93 x','p = '+f3(a+b)+' kPa'],
 p===6?['甲苯的液相摩尔分数是 1−x。','苯的分压与它的液相摩尔分数成正比，图中用虚线表示。','按道尔顿定律，总压等于两项分压之和。','两项相加得 '+f3(a+b)+' kPa。']:['星号表示同温下纯物质的饱和蒸气压。','整理后，截距属于纯甲苯，斜率是两种饱和蒸气压之差。','沿橙色直线移动，横坐标读液相组成。','把 x 分别调到 0、1，检查两个纯物质端点。'],xRange());break}
 case 8:{
 const b=VE.bubble(i),m=VE.point(i,b)
 show('式（6.3.2a、b）',phasePlot(m),
 ['y_A = p_A* (1−x) / p','y_B = p_B* x / p','p_B* / p = '+f3(B/b),'y = '+f3(m.y)+'，x = '+f3(i)],
 ['分压除以总压得到气相摩尔分数。','以下简记 y_B 为 y。','只要存在甲苯，苯的饱和蒸气压就高于总压。',i===0||i===1?'纯物质端点，两相组成相同。':'由 y / x > 1 可知，气相中的苯占比更高。'],xRange());break}
 case 9:{
 const d=VE.dew(i)
 show('从道尔顿定律反推',phasePlot(VE.point(i,d)),
 ['x = p y / p_B*','1−x = p (1−y) / p_A*','1/p = (1−y)/p_A* + y/p_B*','p = '+f3(d)+' kPa'],
 ['把气相中苯的分压用两种方法写出。','同样处理甲苯。','两式相加，利用液相摩尔分数之和为一。','压力的倒数随 y 线性变化，所以露点压力是曲线。'],range('气相 y'));break}
 case 10:{
 const m=VE.point(.5,i)
 show('图 6.3.3　/　z = 0.50',phasePlot(m),
 ['p_泡 = '+f3(m.pb)+' kPa','p_露 = '+f3(m.pd)+' kPa','p = '+fm(i,1)+' kPa',m.region+'　n_G / n = '+pct(m.q)],
 [key,'设定总组成就能求出两个边界压力。','高于泡点压力为液相，低于露点压力为气相。','在两条线之间，气液两相同时存在。'],range('压力 p'));break}
 case 11:case 13:{
 const first=p===11,v=first?VE.bubble(i):VE.dew(i),m=VE.point(i,v)
 show(first?'L₁ → G₁　/　第一泡':'G₃ → L₃　/　最后一滴',phasePlot(m),
 first?['x = z = '+f3(i),'p = 74.17 + 105.93 x','p = '+f3(v)+' kPa','y = 180.1 x/p = '+f3(m.y)]:['y = z = '+f3(i),'1/p = (1−y)/74.17 + y/180.1','p = '+f3(v)+' kPa','x = p y/180.1 = '+f3(m.x)],
 first?['第一泡的量趋近零，原液组成就是总组成。','用泡点线求出开始汽化的压力。','沿结线水平向右，保持压力不变。','气相含苯 '+pct(m.y)+'，高于原液。']:['最后一滴消失后，整缸都是蒸气。','气相组成已知，改用露点压力公式。','从 G₃ 向左找液相线。','最后一滴含苯 '+pct(m.x)+'，比整缸比例低。'],zRange());break}
 case 12:case 14:case 15:{
 const {x,y}=VE.pair(116),q=i,z=x+(y-x)*q
 show(p===12?'116 kPa　/　结线':p===14?'式（6.3.3）　/　守恒':'结线两侧的臂',p===12?phasePlot(VE.point(z,116)):lever(z,q,x,y),
 p===12?['L　x = '+f3(x),'G　y = '+f3(y),'M　z = '+f3(z),'x ≤ z ≤ y']:p===14?['n = n_L + n_G','n z = n_L x + n_G y','n_L (z−x) = n_G (y−z)','n_L · LM = n_G · MG']:['LG = y−x = '+f3(y-x),'LM = z−x = '+f3(z-x),'n_G / n = LM/LG = '+f3(q),'n_L / n = MG/LG = '+f3(1-q)],
 p===12?['100 ℃、116 kPa 下，实线交点给出液相组成。','虚线交点给出气相组成。','水平结线上的总组成可变，但平衡相点固定。','移动 M，观察右侧表达式中的哪一项改变。']:p===14?['总物质的量等于各相的量之和。','按两相分别计算苯的量，合起来等于整缸苯的量。','把第一式代入第二式，将含同一相量的项合并。','组成差就是结线上的距离。支点靠近哪一端，哪一相的量就大。']:['结线跨越两个不同的组成。','液相端到系统点的距离是气相对应的臂。','气相占比从 0 增至 1，支点从 L 移到 G。','液相占比和气相占比相加恒为一。'],range('LM / LG'));break}
 case 16:{
 const x=.2,y=.7,z=[.3,.45,.6][i],q=(z-x)/(y-x),mass=i===2
 show('示例　/　总量取一',lever(z,q,x,y,mass),
 [mass?'w_L = 0.20，w_G = 0.70':'x = 0.20，y = 0.70',(mass?'w':'z')+' = '+fm(z),'LM / LG = '+fm(q),(mass?'m_G = ':'n_G = ')+fm(q)+(mass?' kg':' mol')],
 ['这组自拟结线只说明计量基准。','给定总组成和单位总量。','先用对侧线段比求气相占比。',mass?'横轴用质量分数，得到气相质量。':'横轴用摩尔分数，得到气相物质的量。'],pick('摩尔 0.30','摩尔 0.45','质量 0.60'));break}
 case 17:{
 const m=VE.state(1,.15+.7*i)
 show('表 6.3.1　/　减压进度',phasePlot(m),['n = 1 mol，z = 0.500','x = '+f3(m.x)+'，y = '+f3(m.y),'n_L = '+f3(1-m.q)+' mol','n_G = '+f3(m.q)+' mol'],
 ['封闭无反应，系统总量和总组成保持不变。','降压时两相的苯含量都降低，端点取极限值。','液体逐渐汽化，液相的量减少。','气相的量增加。核对 x n_L + y n_G = 0.500 mol。'],range('减压进度'));break}
 case 18:{
 const t=VE.temp(i)
 show('101.325 kPa　/　两个端点',phasePlot(VE.atT(i,t),true),
 ['t_A* = 110.63 ℃','t_B* = 80.09 ℃','80.09 < t_泡 < 110.63','t_泡 ≈ '+F(t)+' ℃'],
 ['左端纯甲苯，正常沸点较高。','右端纯苯，正常沸点较低。','本例混合液的沸点处在两个纯物质沸点之间。','混合物温度按两点蒸气压模型估算，详见 R 依据。'],zRange());break}
 case 19:case 20:{
 const [a,b]=VE.sat(i),{x,y}=VE.pair(P,a,b)
 show(p===19?'式（6.3.4a、b）　/　kPa':'图 6.3.4a　/　计算示意',phasePlot(VE.atT((x+y)/2,i),true,p===20?'build':'both',n),
 p===19?['p_A* ≈ '+F(a)+'，p_B* ≈ '+F(b),'101.325 = p_A* + (p_B*−p_A*) x','x = (p−p_A*)/(p_B*−p_A*) = '+f3(x),'y = p_B* x / p = '+f3(y)]:['t = '+F(i)+' ℃','L ('+f3(x)+'，'+F(i)+')','G ('+f3(y)+'，'+F(i)+')','x ≤ y'],
 p===19?[i===100?'直接使用教材 100 ℃ 的两个蒸气压。':'由两点拟合模型估计选定温度下的蒸气压。','在此温度下反求满足外压的液相组成。','移项后除以饱和蒸气压之差。','同温同压的蒸气中苯的摩尔分数为 '+f3(y)+'。']:['先在一个温度标出一对相点，M 取两端中点。','重复计算，实心点为液相，空心点为气相。','连接液相点得到下方泡点线。','连接气相点得到上方露点线。散点由模型计算，并非实测。'],range('温度'));break}
 case 21:case 22:{
 const heat=p===21,t=VE.temp(i,!heat),m=VE.atT(i,t)
 show(heat?'恒压升温　/　L₁ → G₁':'恒压降温　/　G₂ → L₂',phasePlot(m,true),
 heat?['x = z = '+f3(i),'p_泡(t₁, x) = 101.325 kPa','t₁ ≈ '+F(t)+' ℃','y = p_B*(t₁) x / p ≈ '+f3(m.y)]:['y = z = '+f3(i),'p_露(t₂, y) = 101.325 kPa','t₂ ≈ '+F(t)+' ℃','x = p y / p_B*(t₂) ≈ '+f3(m.x)],
 heat?['低温一侧只有液体。','沿竖线上移，在实线处开始沸腾。','估计泡点温度，水平向右寻找气相点。','第一泡蒸气比原液富含苯。']:['从高温侧的蒸气开始降温。','沿竖线下移，先遇到虚线。','估计露点温度，水平向左找到液相点。','第一滴液体所含甲苯的比例更高。'],zRange());break}
 case 23:{
 const m=VE.atT(.4,i)
 show('密闭升温　/　z = 0.40',phasePlot(m,true),['t₁ ≈ '+F(VE.temp(.4))+' ℃','t₂ ≈ '+F(VE.temp(.4,true))+' ℃','x = '+f3(m.x)+'，y = '+f3(m.y),m.region+'　n_G / n = '+pct(m.q)],
 ['温度低于泡点，全为液体。','温度高于露点，全为蒸气。','两相间的结线随温度移动，横坐标读各相组成。横线符号表示该相不存在。',m.q>0&&m.q<1?'此时沸腾仍在继续。继续升温，更多液体转为蒸气。':'把温度调到 100 ℃，观察两相的比例。'],range('温度'));break}
 case 24:{
 const m=VE.atT(.4,100)
 show('100 ℃　/　101.325 kPa',i===2?lever(.4,m.q,m.x,m.y):phasePlot(m,!!i),
 ['z = 0.400','x = '+f3(m.x)+'，y = '+f3(m.y),'n_G / n = (z−x)/(y−x)','n_G / n ≈ '+pct(m.q)],
 ['选定同样的温度、压力和总组成。','在压力图和温度图中分别读出同一对相点。','两相共存，应用杠杆规则。','总量一摩尔时，约有 '+f3(m.q)+' mol 蒸气。'],pick('等温图','等压图','杠杆'));break}
 }
 const pretty=s=>s.replace(/_([A-Za-z]+|泡|露)/g,'<sub>$1</sub>').replaceAll('*','<sup>∗</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(n_L|n_G|p_A|p_B|LM|MG|LG|x|y|z)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
