const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EB,modes=["3 ∶ 1","1 ∶ 1","1 ∶ 3"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'通过 '+fm(z.q)+' F　/　阳离子迁移数 '+fm(z.t))
}
function lab(){
 return box(status('观察','三室离子迁移管',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="三室离子迁移管"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','阳、阴离子速度比')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'通过电量占 4 F 的比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('三段起初各有 6 mol。以惰性电极为例，约定两种离子分别在两极放电。'))
}

const predictions=[
 ['两种离子反向移动，能同时贡献电流吗？','能','电荷与速度的符号都相反。',4],
 ['只把电场加倍，能改变迁移数吗？','不能','线性响应下两种离子同时加快一倍。',7],
 ['通电后，能让中间区的盐量维持不变吗？','能','均匀溶液中，两侧边界的收支相抵。',9]]
const quizzes=[
 ['二元电解质中，阳离子速度为阴离子的 3 倍时，阳离子分担 75% 电流。',true,'速度之比为 3 ∶ 1。',6],
 ['阴极区少了 1 mol 盐，就说明只有 1 mol 电子通过。',false,'阳离子迁入能补充电极消耗。',9],
 ['银阳极区增加的银离子量等于电极溶解量。',false,'还应扣除从阳极区迁出的量。',11]]
const controlsByScene={4:'split',5:'ion',6:'speed',7:'field',8:'species',9:'zone',10:'region',11:'which',12:'which',13:'vol'}
function contents(p,i,n,options,value,show){
 const pair=()=>options('银离子','硝酸根'),init=1.007,end=1.390,q=.723,neg=(end-init)/q
 switch(p){
 case 4:{
 value('阳离子分担 / %')
 const t=i/100
 show(bars('分电流',['阳离子','阴离子'],[4*t,4*(1-t)],4,'电流 / A',2),['I = I₊ + I₋ = 4 A','t₊ = I₊ / I = '+fm(t),'t₋ = I₋ / I = '+fm(1-t),'t₊ + t₋ = 1'],['两种离子穿过同一截面。','分子与分母的单位相消。','同样可以用同一时间的电量之比。','两端极值是只有一种载流离子的极限示意。']);break}
 case 5:{
 options('原条件','面积加倍','场强加倍')
 const f=i?2:1
 show(flow('阳离子通过截面',['截面积 A × 速度 v₊','每秒扫过的体积','乘浓度得到每秒摩尔数','每摩尔携带 z₊ F 电荷'],n),['V / Δt = A v₊','n / Δt = A v₊ c₊','I₊ = A v₊ c₊ z₊ F','I₊ / I₊₀ = '+f],['截面垂直于运动方向。','体积和浓度使用配套单位。','负离子计算电流大小时取电荷数的绝对值。',i===1?'每秒穿过的离子数加倍。':i?'电迁移率不变时速度加倍。':'保持其他条件不变。']);break}
 case 6:{
 options('3 ∶ 1','1 ∶ 1','1 ∶ 3')
 let t=model.state(i,1).t
 show(bars('同一电场中的相对速度',['阳离子','阴离子'],[4*t,4*(1-t)],3,'速度 / 相对单位',0),['c₊ z₊ = c₋ |z₋|','I₊ / I₋ = v₊ / v₋','t₊ = v₊ / (v₊ + v₋)','t₊ = '+fm(t)+'，t₋ = '+fm(1-t)],['二元电解质宏观电中性。','面积、法拉第常量及电荷浓度约去。','分母是两种离子速度大小之和。','速度取决于温度、浓度、溶剂和水化。']);break}
 case 7:{
 value('电场强度 / (V/m)')
 show(bars('KCl　/　25 ℃　/　无限稀释',['K⁺','Cl⁻'],[7.62*i,7.92*i],40,'速度 / (10⁻⁸ m/s)',2),['u = v / E','v₊ = u₊ E，v₋ = u₋ E','t₊ = u₊ / (u₊ + u₋)','t₊ ≈ '+fm(7.62/15.54,3)],['电迁移率是单位场强对应的速度。','迁移率数值为 7.62 和 7.92，单位为 10⁻⁸ m²/(V·s)。','分子分母中的场强相消。','电流改变了，分担比例没变。']);break}
 case 8:{
 options('HCl','NaCl','KCl')
 const u=[36.30,5.19,7.62][i],t=u/(u+7.92)
 show(bars('极限迁移率',['阳离子','Cl⁻'],[u,7.92],38,'电迁移率 / (10⁻⁸ m²/(V·s))',2,0),['u₊ / u₋ = '+fm(u)+' / 7.92','t₊ = '+fm(u)+' / '+fm(u+7.92),'t₊ ≈ '+fm(t,3),'t₋ ≈ '+fm(1-t,3)],['只换阳离子，温度相同。','两种迁移率用相同单位。','氢离子的极限迁移率较大。','浓度增大时离子间作用增强，迁移率及其比值可能改变。']);break}
 case 9:{
 options('阴极区','中间区','阳极区')
 show(zones(i,1),['阳离子起初 6 mol',['电极消耗 4 mol','无电极反应','电极不消耗阳离子'][i],['迁入 3 mol','迁入 3，迁出 3 mol','迁出 3 mol'][i],['6 − 4 + 3 = 5 mol','6 + 3 − 3 = 6 mol','6 − 3 = 3 mol'][i]],['一价电解质，阳、阴离子各 6 mol。','惰性电极，分别发生离子放电。','阳离子分担 3/4 电流，向阴极迁移。','同区阴离子数相等，核对电中性。']);break}
 case 10:{
 options('阴极区','中间管','阳极区')
 show(tube(i),['通电前测初量','由 Q 求电极反应量','通电后分区测剩余量','末量 = 初量 + 反应净增 + 迁移净增'],['隔开各区，记录起始组成。','使用串联库仑计测电量。','选中的区域为'+['阴极区','中间管','阳极区'][i]+'。','正号为增加，负号为减少。']);break}
 case 11:
 pair()
 show(bars('阳极区　/　'+(i?'NO₃⁻':'Ag⁺'),['初量','末量','电极生成'],[init,end,i?0:q],1.5,'物质的量 / mmol',3,2),['水 23.14 g = 0.02314 kg','初量 ≈ 43.50 × 0.02314','初量 ≈ 1.007 mmol',i?'NO₃⁻ 不参与反应':'Ag → Ag⁺ + e⁻'],['假定水量不变。','每千克水含 43.50 mmol 硝酸银。','一价盐，正负离子的初量相同。',i?'增加的量来自迁入。':'阳极生成 0.723 mmol 银离子。']);break
 case 12:
 pair()
 show(bars('银盐溶液',['银离子','硝酸根'],[1-neg,neg],1,'迁移数',3,i),i?['硝酸根迁入阳极区','1.390 = 1.007 + 0.723 t₋','t₋ ≈ 0.530','t₊ ≈ 0.470']:['银离子迁出阳极区','1.390 = 1.007 + 0.723 (1 − t₊)','t₊ ≈ 0.470','t₋ ≈ 0.530'],['各项物质的量以 mmol 计。','先写反应项，再判断迁移项的符号。','用阳极区的收支求出迁移数。','换一种离子，结果应相互印证。']);break
 case 13:
 value('扫过体积 / mL')
 show(boundary(i),['n(e⁻) = Q / F = 1 mmol','V = A Δx = '+fm(i,1)+' mL','c V = '+fm(i*.1)+' mmol','t₊ = c V / n(e⁻) = '+fm(i*.1)],['指示液与待测液有共同阴离子。','较慢的指示阳离子紧随待测阳离子。','一价阳离子通过的量等于扫过体积中的含量。','固定总电量，测得的界面位移决定迁移数。']);break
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
