const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['B 较易挥发，部分汽化后移走蒸气，余液能更富 A 吗？','能','气相比原料富 B，留下的液相中 B 占比降低。',7],
 ['把蒸气全部冷凝，能让这批冷凝液比原蒸气更富 B 吗？','不能','没有分出去另一股，全部冷凝液保留了原蒸气的组成。',9],
 ['恒压下，普通精馏能将恒沸混合物分成两个纯组分吗？','不能','恒沸时气液同组成，分相不能带来富集。',12]
]
const quizzes=[
 ['两相等物质的量，液相含 B 40%，气相含 B 60%，原料中 B 占 50%。',true,'两相等量，原料中 B 的摩尔分数等于两读数的均值。',6],
 ['部分冷凝后移走液滴，余下蒸气中易挥发组分的量和纯度都增加。',false,'液滴也带走一部分易挥发组分，气相纯度提高，留下的量反而减少。',10],
 ['定压下只有一个最高恒沸点，普通精馏时塔底可趋近恒沸组成。',true,'最高恒沸物难挥发，沿液体支路趋近它。',13]
]
const keyFor=p=>['d4','d5','d6','d7','d7','d9','d7','d11','d12','d13'][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=VB,modes=['B 占 25%','B 占 50%','B 占 75%']
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'定压　/　同一级　/　B 的摩尔分数')
}
function lab(){
 return box(status('观察','精馏塔',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="精馏塔"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','原料组成')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'汽化进度，气相占比从 10% 至 90%')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('β 按物质的量计。切到线稿，沿曲线找出同一时刻的 x 和 y。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,D=v=>F(v,3),P=v=>F(100*v,2)+'%'
 const f=model.state(S.amount,S.phase),{x,y,z,beta}=f,r=S.d7/100,{ll,gg}=model.stages(z,beta,r)
 let title=COPY[p-1].en,art,rows,notes,extra
 const show=(pic,...eq)=>{art=pic;rows=eq}
 const knob=label=>param(k,label,10**-limits[k][2])
 const options=(...s)=>choice(s.map((v,j)=>[j,v]),k,i)
 switch(p){
 case 4:{
 extra=options('系统点 M','液相 L','气相 G')
 notes=['橙点 a 位于泡点线下，此时只有液相。','两相还没分开，恒压加热时总组成不变。','在同一温度向左找泡点线，向右找露点线。','切换三个点。M 在两端之间，富 B 的是气相。']
 show(trajectory('M',n,f,r,i),'a　z = '+D(z),'M₁　t₁ = '+F(f.t)+' °C','L₁　x₁ = '+D(x)+'　G₁　y₁ = '+D(y),'x₁ < z < y₁')
 break}
 case 5:{
 const X=.4,g=h=>i*h/(1+(i-1)*h),Y=g(X)
 extra=knob('相对挥发度 α')
 notes=['自拟例固定 x = 0.40。液、气中 A 的分数各用 1 减去 B 的分数。','把气相的 B 与 A 之比，除以液相的 B 与 A 之比。','交叉相乘并把含 y 的项移到左边。','除以括号得 y。比较 α = 1 和实验档 2.25。']
 show(relation(g,X,'定压示例　/　α = '+F(i)),'x = 0.40，y 待求','α = [y/(1−y)] / [x/(1−x)]','y[1 + (α−1)x] = αx','y = '+D(Y)+(i===1?' = x':' > x'))
 break}
 case 6:{
 const l=i*(1-beta),g=i*beta
 extra=knob('原料总量 F / mol')
 notes=['每一股都用物质的量乘以 B 的摩尔分数。','气相有 βF mol，其余留在液体里。','每一股中的 B 都要计入。按未舍入值求和。','等式同除 F 得总组成。表中的末位可能受舍入影响。']
 show(splitBar('第一级衡算　/　mol',l,g,x*l,y*g,'液相','气相'),'Fz = '+D(i*z)+' mol','L = (1−β)F，G = βF','Lx + Gy = '+D(l*x+g*y)+' mol','z = (1−β)x + βy = '+D(z))
 break}
 case 7:{
 extra=knob('后两级气相占比 / %')
 notes=['从第一级的系统点往左读。B 较易挥发。','液相中 B 变少。分走蒸气，只留下这份液体。','从 L₁ 竖直向上加热至 M₂。再横移到 L₂。','重复一次。温度逐级升高，液相中 A 逐级富集。']
 show(trajectory('L',n,f,r),'x₀ = z = '+D(z),...ll.map((v,j)=>'x'+['₁','₂','₃'][j]+' = '+D(v.x)+'　'+F(v.t)+' °C'))
 break}
 case 8:{
 extra=knob('后两级气相占比 / %')
 notes=['回到最初的系统点，向右找到第一级蒸气。','分走液体，只让 G₁ 降温。','从 G₁ 竖直向下到 M₂′。沿水平线向右读 G₂′。','移出冷凝液，再降温。留下的蒸气逐次富集 B。']
 show(trajectory('G',n,f,r),'z = '+D(z),...gg.map((v,j)=>'y'+['₁','₂′','₃′'][j]+' = '+D(v.y)+'　'+F(v.t)+' °C'))
 break}
 case 9:{
 extra=knob('本次冷凝比例 / %')
 const c=i/100,v=model.split(y,1-c),gas=1-c
 notes=['取第一级蒸气中的 1 mol 做独立对照。','原蒸气分为液滴和余气，按两相物质的量计。','比较液滴和原蒸气中 B 的比例。',i===100?'已无气相。总量衡算决定全凝液组成。':'分走液滴，剩下的蒸气才更富 B。再把冷凝比例调至 100%。']
 show(splitBar('冷凝前后　/　mol',c,gas,c*v.x,gas*v.y,'冷凝液','余气'),'原料　y₁ = '+D(y),'余气　'+D(gas)+' mol','冷凝液　x = '+D(v.x),i===100?'x = y₁，气相消失':'余气　y = '+D(v.y)+' > y₁')
 break}
 case 10:{
 extra=knob('后两级气相占比 / %')
 const a=S.d6*beta*r*r,Y=gg[2].y
 notes=['以第 6 幕为基准。把每股气体中的 B 除以最初的 B，得到回收率。','第一次只保留气相。','后两次各保留 '+i+'% 的气体，两次都要乘这个比例。','纯度看末股中 B 的比例，回收率看原有的 B 还剩多少。']
 show(fractions(f,r,n),'原料含 B　'+D(S.d6*z)+' mol','首股气量　'+D(S.d6*beta)+' mol','末股气量　'+D(a)+' mol','纯度 '+P(Y)+'　回收率 '+P(a*Y/(S.d6*z)))
 break}
 case 11:{
 extra=options('气路','液路','气液逆流')
 notes=['恒压下，塔内沿高度通常越往上温度越低。','塔板上气液接触。切换气路、液路，观察逆向运动。','塔顶总蒸气经全凝后分流，部分回塔。','再沸器提供上升蒸气，釜底采出富 A 的液体。']
 show(tower(i,n),'原料从塔中部进入','气上升　液下流','塔顶冷凝液 = 回流 + 采出','塔底液体部分汽化')
 break}
 case 12:{
 extra=knob('液相中 B 占比 / %')
 const g=x=>model.azeo(x),a=i/100,b=g(a)
 notes=['独立示意。曲线上每一点给出同一级的 x 和 y。','比较曲线与对角线。橙点标记当前的组成对。','曲线在内点与对角线相交，气液组成相同。','定压下，从恒沸物开始，部分汽化或部分冷凝都不能改变组成。']
 show(relation(g,a,'最低恒沸型　/　示意',true),'液相　x = '+D(a),'气相　y = '+D(b),'y − x = '+D(b-a),i===60?'x = y，不能再富集':i<60?'y > x，气相富 B':'y < x，气相富 A')
 break}
 case 13:{
 extra=options('最低 · 左','最低 · 右','最高 · 左','最高 · 右')
 const low=i<2,side=i%2,a=side?.8:.3,g=x=>model.azeo(x,low?1:-1),pure=side?'纯 B':'纯 A'
 notes=['左、右表示原料在恒沸组成的哪一侧。','先看横、纵坐标。气相更靠近哪个端点？','越易挥发，越趋向塔顶。','两种产物中至多一个为纯组分。试着换到另一侧。']
 show(relation(g,a,(low?'最低':'最高')+'恒沸型　/　示意',true),'原料在恒沸点'+(side?'右侧':'左侧'),g(a)>a?'y > x，气相富 B':'y < x，气相富 A','塔顶趋向'+(low?'恒沸物':pure),'塔底趋向'+(low?pure:'恒沸物'))
 break}
 }
 const note=notes[n]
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
