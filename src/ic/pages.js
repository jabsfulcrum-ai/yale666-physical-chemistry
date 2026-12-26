const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const predictions=[["能让水面上的蒸发和凝结同时进行，水量保持不变吗？","能","两种速率相等时，宏观上不再增减。",4],["能把气体在恒温下压小，压力却不增加吗？","能","临界温度以下的汽液共存段，压缩改变相量。",11],["能在高于临界温度时只加压使气体出现液面吗？","不能","超过临界温度，等温压缩不再穿越汽液共存段。",15]]
const quizzes=[["同温下，密闭容器里有纯水和水蒸气共存，压缩到原体积一半，平衡蒸气压必翻倍。",false,"只要仍有两相，压缩会引起凝结，平衡蒸气压由温度决定。",7],["沸腾条件是液体的饱和蒸气压达到外压。",true,"忽略液柱及气泡曲率修正，再比较相应温度下的两种压力。",6],["超过临界压力就一定是超临界流体。",false,"还要检查温度也高于临界温度。",16]]
const keyFor=p=>["d4","d5","d6","d7","d8","d9","d10","d11","d12","d13","d14","d15","d16"][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=IC,R=model.R,modes=["低于临界","临界温度","高于临界"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'模型演示　/　体积相对临界体积　/　液相按物质的量计')
}
function lab(){
 return box(status('观察','临界观察管',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="临界观察管"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','等温压缩')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'压缩行程')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('拖动滑杆，比较起点与终点。换档后再试一次，留意哪一个量不变。'))
}

function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 switch(p){
 case 4:{
 extra=choice([[0,"稀薄"],[1,"平衡"],[2,"过饱和"]],k,i); notes=["恒温密闭，初始液相足够多。","回到液面的分子数随蒸气密度变化。","两向速率之差决定气相量的净变化。","最终两向速率相等，此时的压力叫饱和蒸气压。"];
 show(vapor(i,n===3),['蒸气不足','蒸气饱和','蒸气过量'][i],['蒸发较快','速率相等','凝结较快'][i],['蒸气量增加','蒸气量不变','蒸气量减少'][i],'平衡时　p = p*(T)');break}
 case 5:{
 extra=choice([[0,"20 °C"],[1,"40 °C"],[2,"60 °C"]],k,i); notes=["三种液体处于各自的容器。","指定物质后，饱和蒸气压随温度变化。","固定同一温度，比较不同物质。","此温区苯的饱和蒸气压最高，柱图读数取三位小数。"];
 show(tableP(i),'温度 '+[20,40,60][i]+' °C','p*(水) = '+[2.338,7.376,19.916][i]+' kPa','p*(乙醇) = '+[5.671,17.395,46.008][i]+' kPa','p*(苯) = '+[9.9712,24.411,51.993][i]+' kPa');break}
 case 6:{
 extra=choice([[0,"水"],[1,"乙醇"],[2,"苯"]],k,i); notes=["蒸发只涉及表面的分子。","沸腾还要让内部的蒸气泡能存在并长大。","忽略液柱和曲率影响，平衡时蒸气压等于外压。","指定外压为一个标准大气压，所得为正常沸点。"];
 show(columns('正常沸点　/　°C',['水','乙醇','苯'],[100,78.4,80.1],i,1),'液面　随时可蒸发','内部　气泡须能维持','p*(T) = 101.325 kPa','正常沸点 '+[100,78.4,80.1][i]+' °C');break}
 case 7:{
 extra=param(k,"气相空间 / L",10**-limits[k][2]); notes=["选择 4 L 作为起点，再调至 2 L。","在低压下用理想气体近似估算蒸气量。","可容纳的饱和蒸气量减半，其余回到液相。","反向扩容会净蒸发，两相共存期间压力不变。"];
 show(graph('20 °C　/　水与水蒸气共存','V','p',0,8,0,4,v=>2.338,i,null,'L　/　kPa'),'p* = 2.338 kPa','n(气) ≈ p*V / RT','= '+F(2338*i/(293.15*R),3)+' mmol','平衡压力仍为 2.338 kPa');break}
 case 8:{
 extra=param(k,"水蒸气分压 / Pa",10**-limits[k][2]); notes=["忽略不凝气体溶解及其压力修正。","分子用水蒸气分压，不能代入空气总压。","相对湿度为一半时，水蒸气分压也只有饱和值的一半。","调至右端，再冷却就可能出现液滴。"];
 show(graph('20 °C　/　空气对水平衡的影响忽略','Pa','%',0,2400,0,104,x=>100*x/2338,i),'p*(水) = 2338 Pa','相对湿度 = p(水) / p* × 100%','= '+i+' / 2338 × 100%','= '+F(100*i/2338,1)+'%');break}
 case 9:{
 extra=choice([[0,"升华"],[1,"凝华"],[2,"平衡"]],k,i); notes=["选择固相稳定且不经液相的条件。","升华不要求先熔化。","比较同温蒸气的分压与升华压。","平衡时两种方向的转移仍在进行。"];
 show(['固相','跨越界面','气相','检查净转移'],'固体 ⇌ 蒸气','平衡压力记作升华压',['p < 升华压','p > 升华压','p = 升华压'][i],['净升华','净凝华','动态平衡'][i]);break}
 case 10:{
 extra=choice([[0,"温度"],[1,"压力"],[2,"摩尔体积"]],k,i); notes=["升高两相共存温度，液相与气相的性质差别变小。","饱和曲线在临界温度终止。","相应压力是临界压力。","图上横纵坐标都按临界值归一，临界点坐标为一和一。"];
 show(pv(1,2/2.42),'汽液密度趋于相等','T_c ≈ 304.2 K','p_c ≈ 7.375 MPa',['T_c　液化温度上限','p_c　临界等温线拐点压力','Vₘ,c　临界摩尔体积'][i]);break}
 case 11:{
 extra=param(k,"压缩进度",10**-limits[k][2]); notes=["这里沿模型等温线压缩，横轴从右向左读。","单一气相先增压，直到出现第一滴液体。","在平衡平台上继续压缩，压力不变。","平台两端分别是饱和蒸气与饱和液体。"];
 const z=model.state(0,i/100);show(pv(0,i/100),'V / V_c = '+F(z.V,3),'p = '+F(z.p/1000,3)+' MPa','p* ≈ 4.772 MPa',z.l===0?'单一气相':z.l===1?'单一液相':'汽液共存');break}
 case 12:{
 extra=param(k,"液相摩尔百分数",10**-limits[k][2]); notes=["两相的物质的量相加守恒。","总容积是两相各自容积之和。","模型中气液两端体积约为临界值的 2.349 和 0.603 倍。","平台两端按另一相刚出现或刚消失的极限理解。"];
 const y=i/100,V=.603401903178*y+2.3488423762*(1-y);show(pv(0,(3-V)/2.42),'n(g) + n(l) = 1 mol','V = n(g)Vₘ(g) + n(l)Vₘ(l)','V / V_c = '+F(V,3),'液体占容积 '+F(100*.603401903178*y/V,1)+'%');break}
 case 13:{
 extra=choice([[0,"0.90 倍"],[1,"0.95 倍"],[2,"临界温度"]],k,i); notes=["在同一模型下逐步提高温度。","饱和蒸气密度升高。","饱和液体膨胀，摩尔体积增大。","升到临界点，两端合并，差值用所示近似值计算。"];
 const a=[2.349,1.727,1][i],b=[.603,.684,1][i];show(columns('范德华模型　/　临界体积为 1',['汽端','液端','跨度'],[a,b,a-b],2,3),'T / T_c = '+[.9,.95,1][i],'Vᵣ(g) ≈ '+a,'Vᵣ(l) ≈ '+b,'差值 ≈ '+F(a-b,3));break}
 case 14:{
 extra=choice([[0,"左侧"],[1,"临界点"],[2,"右侧"]],k,i); notes=["固定临界温度沿线移动观察点。","以下导数仅指临界点。","水平切线意味着一阶导数为零。","拐点处二阶导数为零，这两条条件可用于下一节求临界参数。"];
 const x=[.8,1,1.3][i];show(pv(1,(3-x)/2.42),'T = T_c','拐点　Vₘ = Vₘ,c','(∂p / ∂Vₘ)ₜ = 0','(∂²p / ∂Vₘ²)ₜ = 0');break}
 case 15:{
 extra=choice([[0,"低于临界"],[1,"临界温度"],[2,"高于临界"]],k,i); notes=["每一档都代表另一条等温线。","比较有没有一段体积改变而压力不变。","只有低温档出现两种不同的共存相。","高温下仍能把流体压得很密。"];
 show(pv(i,2/2.42),'T / T_c = '+[.9,1,1.1][i],['平台有两个端点','两端合为一点','无汽液平台'][i],['两相体积不同','汽液差别消失','连续压缩'][i],['出现液面','临界状态','不能靠加压液化'][i]);break}
 case 16:{
 extra=choice([[0,"低温高压"],[1,"高温低压"],[2,"高温高压"]],k,i); notes=["这里取纯物质作判断。","压力和温度都要用绝对量。","超临界区内没有分开的汽相和液相。","较高密度和良好扩散能力有利于萃取，示例不指定工艺参数。"];
 show(['先查温度','再查压力','判断区域','调压改变溶解能力'],'T / T_c = '+[.95,1.1,1.1][i],'p / p_c = '+[1.2,.8,1.2][i],['低于临界温度','低于临界压力','两项均超过临界值'][i],['压缩液体','气体','超临界流体'][i]);break}
 }
 note=notes[n]
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
