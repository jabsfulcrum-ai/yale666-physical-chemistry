const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const predictions=[["能把等物质的量的氮和氧说成等质量吗？","不能","质量还要乘各自的摩尔质量。",5],["能让氧气单独占满原容器来得到它的分压吗？","能","对理想混合气，保留原温度和总体积即可。",10],["能把两份理想气体在相同温压下的体积直接相加吗？","能","混合后也保持同温同压且不反应，物质的量相加。",13]]
const quizzes=[["等物质的量混合氮气和氧气，平均摩尔质量约为 30 g/mol。",true,"摩尔分数各为一半，分别乘摩尔质量再相加。",8],["只要分压相加等于总压，就能确认混合气是理想的。",false,"按摩尔分数定义分压，求和恒成立。",9],["氧占 20% 的理想混合气中，氧分子只在五分之一容器内运动。",false,"分体积来自假想分离，真实混合时各组分共享全部空间。",15]]
const keyFor=p=>["d4","d4","d4","d4","d4","d4","d4","d11","d11","d4","d4","d15"][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=IB,R=model.R,modes=["氧 20%","氧 50%","氧 80%"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'氧含量按物质的量计　/　总体积 24 → 12 L')
}
function lab(){
 return box(status('观察','双气源混合缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双气源混合缸"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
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
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["气相摩尔分数常记作 y，也可写作 x。","用氧气的物质的量除以总量。","二元混合物只需给一个独立分数。","将两项相加检查是否归一。"];
 const x=i/100;show(splitGas(x),'n = n(O₂) + n(N₂)','y(O₂) = n(O₂) / n = '+F(x),'y(N₂) = 1 − y(O₂) = '+F(1-x),'Σ yᵢ = 1');break}
 case 5:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["氧气与氮气分别乘各自的摩尔质量。","相加得到这瓶气的总质量。","分母必须是总质量。","比较上一幕氧气的摩尔分数，观察质量加权的结果。"];
 const x=i/100,o=x*32,b=(1-x)*28;show(columns('质量　/　g',['O₂','N₂','合计'],[o,b,o+b],0),'m(O₂) = 32 × '+F(x)+' g','m(N₂) = 28 × '+F(1-x)+' g','w(O₂) = m(O₂) / m','= '+F(o/(o+b),4));break}
 case 6:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["星号表示相同温度和压力下的纯组分。","体积分数以各纯气体的体积和为分母。","理想气体的摩尔体积相同，公因子可以约去。","对真实气体，上一步未必成立。"];
 const x=i/100;show(splitGas(x,2),'Vᵢ* = nᵢ Vₘᵢ*','φᵢ = Vᵢ* / Σ Vⱼ*','理想气体　Vₘᵢ* = RT / p','φ(O₂) = y(O₂) = '+F(x));break}
 case 7:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["两种气体不反应，物质的量直接相加。","每种分子都在整个容器内运动。","温度和体积固定，只看总物质的量。","改变氧气比例的同时保持总量，总压不变。"];
 const x=i/100;show(splitGas(x),'n = '+F(x)+' + '+F(1-x)+' mol','pV = (Σ nᵢ)RT','p = nRT / V','p = '+F(R*300/24)+' kPa');break}
 case 8:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["总质量和总物质的量各自求和。","把总量移进求和号，各项得到摩尔分数。","加权后应落在两个纯组分的摩尔质量之间。","于是总量也可由 m 除以平均摩尔质量求出。"];
 const x=i/100;show(graph('氮氧混合气　/　g·mol⁻¹','y','M',0,1,28,32,y=>28+4*y,x,null,'横轴为氧气摩尔分数'),'M̄ = m / n = Σ(nᵢ Mᵢ) / n','= Σ(yᵢ Mᵢ)','= 32 × '+F(x)+' + 28 × '+F(1-x),'M̄ = '+F(28+4*x)+' g/mol');break}
 case 9:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["这是分压的定义，适用于任意气体混合物。","将摩尔分数乘总压。","总压与求和指标无关，可移出求和号。","摩尔分数和为一，因此求和等于总压。"];
 show(columns('压力　/　kPa',['氧气','氮气','总压'],[i,100-i,100],n===0?0:n===1?1:2,0),'pᵢ ≡ yᵢ p','p(O₂) = '+i+' kPa','Σ pᵢ = p Σ yᵢ','= p = 100 kPa');break}
 case 10:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["第一步只用分压定义。","第二步才引入理想气体方程。","消去总物质的量后，得到单独占有总体积时的压力。","这就是道尔顿定律的物理解释。"];
 const x=i/100;show(splitGas(x,n>1?1:0),'pᵢ = (nᵢ / n) p','p = nRT / V','pᵢ = nᵢ RT / V','p(O₂) = '+F(x*R*300/24)+' kPa');break}
 case 11:{
 extra=param(k,"干气需求 / mol",10**-limits[k][2]); notes=["干气视为一个整体，干气分压等于总压减水汽分压。","保留三位小数供后面计算。","同一混合物中两组分分压之比等于物质的量之比。","目标调回 1000 mol，所需湿气约含 31.30 mol 水汽。"];
 const w=i*3.167/101.198;show(columns('物质的量　/　mol',['干气','水汽','湿气'],[i,w,i+w],1),'p(干) = 104.365 − 3.167','= 101.198 kPa','n(水) / n(干) = 3.167 / 101.198','n(水) = '+F(w,2)+' mol');break}
 case 12:{
 extra=param(k,"干气需求 / mol",10**-limits[k][2]); notes=["用干气的量就配干气分压。","水汽的量只能配水汽分压。","用总量则配总压，千帕与升配套。","最后从升换成立方米，1000 mol 干气对应约 24.65 m³。"];
 const h=i*3.167/101.198,v=i*R*300/101.198/1000;show(columns('按三种口径计算总体积　/　m³',['干气','水汽','湿气'],[v,h*R*.3/3.167,(i+h)*R*.3/104.365],Math.min(n,2)),'V = n(干)RT / p(干)','= n(水)RT / p(水)','= n(湿)RT / p','V = '+F(v)+' m³');break}
 case 13:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["固定温度、压力，取总量 1 mol。","将 n 写成总和并分配公因子。","每项都是一份纯气体在混合物温压下的体积。","混合时体积可加，这就是阿马加定律。"];
 const x=i/100;show(splitGas(x,n===3?0:2),'V = nRT / p','= Σ(nᵢRT / p)','= Σ Vᵢ*','V = 24.942 L');break}
 case 14:{
 extra=param(k,"氧气摩尔百分数",10**-limits[k][2]); notes=["纯气体的压力取混合物总压。","混合物使用总物质的量。","两式相除，同温同压项消掉。","体积份额等于摩尔份额，前提是理想混合气。"];
 const x=i/100;show(columns('体积　/　L',['氧气','氮气','总量'],[x*24.942,(1-x)*24.942,24.942],0,3),'Vᵢ* = nᵢ RT / p','V = nRT / p','Vᵢ* / V = nᵢ / n','V*(O₂) = '+F(x*24.942,3)+' L');break}
 case 15:{
 extra=choice([[0,"混合"],[1,"定容分离"],[2,"定压分离"]],k,i); notes=["组成沿用前面氮氧混合气的设定。","定容时对比分压与总压。","定压时对比分体积与总体积。","真实气体在足够低压时也可近似采用上述关系。"];
 const x=S.d4/100;show(splitGas(x,i),'yᵢ = nᵢ / n','= pᵢ / p','= Vᵢ* / V','氧气的三种比值 = '+F(x));break}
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
