const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=OC,modes=["用 kPa", "用 Pa", "用 bar"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'恒温定容　/　理想气体　/　固定刻度')
}
function lab(){
 return box(status('观察','恒温充气压力计',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="恒温充气压力计"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','切换压力表示单位')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'充气进度，压力由 80 至 120 kPa')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('半程为 100 kPa。切换表示单位时，两个表盘的刻度不变。示踪点数随气体的量变化。'))
}

const predictions=[
 ['换一个更大的压力单位，能让表示同一压力的数值变小吗？','能','单位扩大千倍，数值缩小到原来的千分之一。',6],
 ['能把带 Pa 的压力直接放入自然对数吗？','不能','先除以固定的正参考压力。',8],
 ['把横轴数值放大千倍，还能不改公式直接代入原斜率换算式吗？','不能','须把横轴比例补回来。',15]
]
const quizzes=[
 ['同一压力满足 p / Pa = 101325 及 p / kPa = 101.325。',true,'两个数值分别对应不同的压力单位。',6],
 ['25 ℃ 和 100 kPa 下，摩尔体积可直接用 8.314 × 25 / 100 L/mol 算。',false,'温度必须先换成 298.15 K。',12],
 ['把 ln(p / kPa) 改写为 ln(p / Pa)，直线斜率也会增加。',false,'两者相差常量，斜率不变。',9]
]
const controlsByScene={4:'units',5:'notation',6:'basis',7:'basis',8:'ref',9:'ratio',10:'coord',11:'basis',12:'temp',13:'temp',14:'scaleX',15:'scaleX'}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{
 options('压力','能量','功率')
 const a=[['压力 = 力 / 面积','Pa = N / m²','N = kg · m · s⁻²','Pa = kg · m⁻¹ · s⁻²'],['功 = 恒力 × 同向位移','J = N · m','N = kg · m · s⁻²','J = kg · m² · s⁻²'],['平均功率 = 功 / 时间','W = J / s','J = kg · m² · s⁻²','W = kg · m² · s⁻³']][i]
 show(flow('从导出单位回到基本单位',a,n),a,['先写物理关系。','把量换成相应单位。','从牛顿或焦耳进一步拆解。','SI 有 7 个基本单位。基本单位名称见讲稿。']);break}
 case 5:{
 options('压力','时间','电导')
 const a=[['p 表示压力','Pa 表示帕斯卡','1 kPa = 1000 Pa','p = 101325 Pa'],['t 表示时间','s 表示秒','1 min = 60 s','t = 60 s'],['G 表示电导','S 表示西门子','1 mS = 0.001 S','G = 1 mS']][i]
 show(notation(i),a,['量符号一般使用斜体。','单位符号用正体，人名来源的单位符号首字母大写。','前缀的大小写也有意义。','量与单位之间用数值相乘。符号 pH 按教材用正体。']);break}
 case 6:{
 options('kPa','Pa','bar')
 const q=['101.325','101325','1.01325'][i],u=model.unit[i]
 show(rulers(i),['A = {A} · [A]','[p] = '+u,'p / '+u+' = '+q,'p = '+q+' '+u],['量等于对应的数值乘单位。','方括号表示所选单位。bar 只作额外比较。','左边是同量纲相除的比值。','1 bar 等于 100 kPa。三种表示的压力相同。']);break}
 case 7:{
 options('kPa','Pa','bar')
 const u=model.unit[i],q=100*model.factor[i]
 show(pressureAxis(i),['T、V 固定，理想气体','n / n₀ = 1','p / '+u+' = '+q,'p = '+q+' '+u],['定温定容时，压力与物质的量成正比。','橙点对应基准气体量。','纵坐标是无量纲的数。','定量图轴注明量与单位的比值。纯示意图可只标量符号。']);break}
 case 8:{
 options('基准 1 kPa','基准 1 Pa')
 const q=i?101325:101.325
 show(logcurve(i),['p = 101325 Pa','p₀ = 1 '+(i?'Pa':'kPa'),'p / p₀ = '+q,'ln(p / p₀) = '+fm(Math.log(q),5)],['同一压力，选择不同正参考量。','压力单位也可作为参考量。','相除先消去单位。','两种结果相差 ln 1000。教材常简写为 ln p。']);break}
 case 9:{
 value('末压与初压之比')
 show(bars('在两套刻度下求比值',['千帕比','帕比'],[i,i],2,'同单位的末压数值 / 初压数值',2),['p₂ / p₁ = '+fm(i),'ln(p₂/p₀) − ln(p₁/p₀)','= ln(p₂/p₁) = '+fm(Math.log(i),4),'d ln(p/p₀) = dp / p'],['选正压力，参考量保持不变。','把对数差合成一个对数。','两次所用基准相同才能约去。','对正压力取微分，固定的参考因子随之约去。']);break}
 case 10:{
 options('温度 T','倒数 1/T')
 const a=i?['设 H 为摩尔汽化焓','H 近似不随温度变','d(1/T) = −dT / T²','积分得直线']:['饱和蒸气压 p','汽相近似理想','忽略液体摩尔体积','温度使用 K']
 show(i?slope(0):flow('近似条件',a,n),['H 表示摩尔汽化焓','d ln(p/p₀) / dT = H / (RT²)','d ln(p/p₀) = −(H/R) d(1/T)','ln(p/p₀) = −H/(RT) + C'],['这里只在本节用 H 简记摩尔汽化焓。','克劳修斯–克拉佩龙方程，p₀ 为固定参考压力。','负号来自温度倒数的微分。','在所选温区将 H 视作常量。换压力基准只会改变 C。']);break}
 case 11:{
 options('kPa','Pa','bar')
 const a=['100 kPa','100000 Pa','1 bar'][i],r=['8.314 L·kPa','8.314 Pa·m³','0.08314 L·bar'][i]
 show(flow('压力、体积和能量的单位', ['1 J = 1 Pa·m³','1 kPa = 1000 Pa','1 L = 0.001 m³','1 L·kPa = 1 J'],n),['V_m = RT / p','p = '+a,'R = '+r+' / (mol·K)',i===1?'V_m 用 m³/mol':'V_m 用 L/mol'],['理想气体的量方程不随单位改变。','同一压力的不同数值。','R 取教材的四位有效数字。','纯数值公式只有在约定单位下才能直接使用。']);break}
 case 12:{
 value('摄氏温度 / ℃')
 show(temperature(i),['t / ℃ = '+fm(i),'T / K = t / ℃ + 273.15','T = '+fm(i+273.15)+' K','ΔT / K = Δt / ℃'],['温度用两种刻度表示。','摄氏零点对应 273.15 K。','理想气体的量方程用热力学温度。','相减后常数抵消，温差不加 273.15。']);break}
 case 13:{
 value('摄氏温度 / ℃')
 const T=273.15+i,V=model.R*T/100
 show(mVolume(i),['V_m = RT / p','p = 100 × 10³ Pa','V_m = '+fm(V/10,3)+' × 10⁻² m³/mol','V_m = '+fm(V,2)+' L/mol'],['温度沿用上幕，为 '+fm(T)+' K。','R 用 8.314 J/(mol·K)，K 约去。','焦耳除以帕斯卡，留下立方米。保留四位有效数字。','立方米换升，数值乘 1000。']);break}
 case 14:{
 options('K / T','1000 K / T')
 show(slope(i),['x = '+(i?'1000 K / T':'K / T'),'Δx = '+(i?'2':'0.002'),'Δy = −2 − 8 = −10','m = Δy / Δx = '+(i?'−5':'−5000')],['温度取 500 K 与 250 K。','从左往右做差。','示例直线纵截距设为 18。','横轴数值放大千倍，数值斜率变为原来的千分之一。']);break}
 case 15:{
 options('K / T','1000 K / T')
 const d=i?1000:1
 show(slope(i),['m = '+(i?'−5':'−5000'),'m = −H / (R × '+d+' K)','H = −m × '+d+' K × R','H = 41570 J/mol'],['H 仍表示摩尔汽化焓。','横轴取 '+d+' K 除以 T，m 是数值斜率。','代入 R = 8.314 J/(mol·K)，开尔文约去。','换刻度后应得到相同的汽化焓。此为自拟案例。']);break}
 }
}
const keyFor=p=>controlsByScene[p]
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],title=COPY[p-1].en
 let art,rows,extra,notes
 const show=(graphic,terms,expl)=>{art=graphic;rows=terms;notes=expl}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 const value=label=>extra=param(k,label,10**-limits[k][2])
 contents(p,i,n,options,value,show)
 const pretty=s=>s.replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   const unit=/^(Pa|kPa|bar|J|kJ|mol|kg|K|m|m³|L|N|W|s|Hz|S|pH|ln|exp|THz)$/.test(v)
   const term=unit?'<span class="u">'+v+'</span>':pretty(v)
   return j===n?seg(v+count,term):term
  }).join('')
  return mathBlock(row.length>19?'<span class="'+(row.length>31?'eq-tiny':row.length>25?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
