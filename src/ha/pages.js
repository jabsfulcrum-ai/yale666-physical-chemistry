const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const fm=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('-','−')
const labels=["温度 / K", "外压 / kPa", "体积 / L"],modes=["100 kPa", "120 kPa", "150 kPa"]
function live(u){
 const z=HA.state(S.amount,u),a=S.lock&&HA.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+labels.map((l,j)=>kpi(l,z.vals[j])).join('')+'</div>'+hint(a?'锁定 '+modes[S.lock.amount]+'　'+a.read:'本次　/　'+modes[S.amount]+'　　读数随进度更新')
}
function lab(){
 return box(status('观察','等压加热缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="等压加热缸示意"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('条件','切换对照组')+choice(modes.map((v,i)=>[i,v]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'演示进度，无量纲')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('橙色刻度跟踪温度。气体没有进出，热量和功却可以穿过边界。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 switch(p){
 case 4:{const val=["绝热刚壁", "可动活塞", "开阀进气"][i];
 show("第 32–33 页　/　实验",[`${val}`,`追踪物质`,`追踪能量`,`按交换方式分类`],[`系统　缸内物质`,`物质　${i===2?"可进入":"不交换"}`,`能量　${["不交换","可交换","随物料进入"][i]}`,`${["隔离","封闭","敞开"][i]}系统`],[`先把边界画清楚，周围与它相互作用的部分才算环境。`,`检查有没有物质穿过边界。`,`第一档封死且无其他功。后两档可传递能量。`,`把系统和它能影响的全部环境合起来，可视为一个隔离整体。`],pick("绝热刚壁","可动活塞","开阀进气"));break}
 case 5:{
 show("第 33 页　/　实验",bars('两段温差　/　K',['第一段','第二段','总计'],[i-300,400-i,100],Math.min(n,2)),[`ΔT₁ = ${i} − 300 = ${i-300} K`,`ΔT₂ = 400 − ${i} = ${400-i} K`,`ΔT = ΔT₁ + ΔT₂`,`ΔT = 400 − 300 = 100 K`],[`温度是状态函数。用末态值减初态值。`,`注意第二段的正负号。`,`任一状态函数 X 都有 ΔX = X₂ − X₁。`,`无穷小变化写成全微分 dX。热力学能、焓和熵也是状态函数。`],range("中间温度"));break}
 case 6:{
 show("第 34 页　/　状态",graph('定压　/　1 mol','T','V',x=>(2+x)/3,(i-300)/150),[`pV = nRT`,`V = nRT / p`,`V = 8.31446 × ${i} / 100`,`V = ${F(i*HA.R/100)} L`],[`先约定系统的组成和物质的量固定。`,`压力和温度一旦指定，体积就由状态方程决定。`,`采用 kPa 和 L，因 1 kPa·L = 1 J。`,`图线截取 300 至 450 K 的一段。`],range("气温"));break}
 case 7:{
 show("第 34 页　/　状态",plate('等分',rect(65,80,490,200,'none',2)+seq(i,j=>rect(65+j*490/i,80,490/i,200,j?'url(#hatch)':signal,1))+mark(310,330,'每份 300 K　/　'+F(24/i)+' L')),[`n = 1 / ${i} mol`,`V = 24 / ${i} = ${F(24/i)} L`,`V_m = V / n`,`V_m = 24 L/mol`],[`物质的量、体积和热力学能具有加和性，是广度量。`,`每份体积按相同比例缩小。`,`温度和压力是强度量，各份温度不能相加。`,`摩尔体积与密度同样是强度量。`],range("等分数"));break}
 case 8:{const val=["稳态导热", "汽液共存", "反应容器"][i];
 show("第 34 页　/　状态",[`检查各相温度`,`检查压力`,`检查相间转移`,`检查化学反应`],[`${val}`,`${["两端温度不等","各相温度相等","各处温度相等"][i]}`,`${["有持续热流","相间无净转移","反应进度不再改变"][i]}`,`${i?"仍需其余条件同时满足":"不满足热平衡"}`],[`隔离后各相性质也应保持不变。`,`热平衡要求无温差，忽略外场等作用时力平衡要求压力一致。`,`相平衡无净相间迁移，化学平衡无净反应。`,`后两者合称物质平衡。平衡不要求微观运动停止。`],pick("稳态导热","汽液共存","反应容器"));break}
 case 9:{const val=["恒温恒压", "恒容绝热", "循环"][i];
 show("第 34 页　/　状态",[`圈出系统`,`辨认约束`,`能量能否通过`,`哪些量必定不变`],[`${val}`,`${["T = T环 = 常数","V = 常数","终态回到初态"][i]}`,`${["p = p外 = 常数","Q = 0","X₂ = X₁"][i]}`,`${["仍允许体积变化","仍允许非体积功","ΔX = 0"][i]}`],[`每一档分别核对所列的过程条件。`,`恒温、恒容与循环对不同的物理量作限定。`,`恒压和绝热也可以分别单独指定。`,`循环只要求回到原态，沿途仍可能做功、传热。`],pick("恒温恒压","恒容绝热","循环"));break}
 case 10:{
 show("第 35 页　/　功和热",work(100,i/10,'膨胀 '+F(.1*i)+' L'),[`F = p外 A = 1000 N`,`Δl = ${F(i/100,3)} m`,`ΔV = A Δl = ${F(.1*i,2)} L`,`W = −F Δl = ${F(-10*i,1)} J`],[`先把 kPa 换成 Pa。活塞无质量、无摩擦。`,`把厘米换成米。`,`活塞扫过圆柱体，体积增量等于底面积乘位移。`,`系统对环境做功为负，环境对系统做功为正。`],range("外移距离"));break}
 case 11:{
 show("第 35 页　/　功和热",work(i,1,'1 L → 2 L'),[`δW = −p外 dV`,`W = −∫ p外 dV`,`W = −p外 (V₂ − V₁)`,`W = ${i?-i:0} J`],[`每一次微小膨胀都要克服当时的外压。`,`积分上下限是初体积和末体积。`,`恒外压才可以把外压提到积分号外。`,`若改为等量压缩，体积变化反号。向真空膨胀时外压为零。`],range("环境压力"));break}
 case 12:{const val=["真空", "恒外压"][i];
 show("第 35–36 页　/　功和热",work(i?50.663:0,1,val+'　/　相同始末态'),[`p₁ = 101.325 kPa`,`p₂ ≈ 50.663 kPa`,`p外 = ${i?50.663:0} kPa`,`W ≈ ${i?"−1135":0} J`],[`两条路径采用相同的初态。`,`最终重新达到相同温度和压力，体积约增加 22.414 L。`,`真空路径由挡板限制末体积。`,`功是路径函数，不写 ΔW。图中直线画的是外压。`],pick("真空","恒外压"));break}
 case 13:{const val=["热浴供热", "向外散热", "通电加热"][i];
 show("第 36 页　/　功和热",[`系统包含谁`,`什么穿过边界`,`是否由温差传递`,`从系统看正负`],[`${val}`,`${["热浴温度较高","环境温度较低","导线跨过边界"][i]}`,`${["吸热","放热","环境做电功"][i]}`,`${["Q > 0","Q < 0","W′ > 0"][i]}`],[`把电阻丝和气体一起算进系统。`,`检查越过边界时的传递方式。`,`电功和表面功都属于非体积功。`,`微量热和功分别写 δQ、δW。它们没有对应的状态增量。`],pick("热浴供热","向外散热","通电加热"));break}
 case 14:{const val=["整缸加速", "整缸升高", "绝热搅拌"][i];
 show("第 36–37 页　/　内能",[`全部能量`,`去掉整体运动`,`去掉外场势能`,`剩下热力学能`],[`E = E动 + E势 + U`,`${val}`,`${["整体动能增加","外场势能增加","内部能量增加"][i]}`,`${i===2?"ΔU = W绝热":"内部状态未改，ΔU = 0"}`],[`总能量还包括系统整体的动能和外场势能。`,`前两种变化假定不改变内部状态。`,`第三档搅拌后回到静止，忽略宏观动能和势能变化。`,`焦耳实验说明，相同始末态间的绝热功相同。`],pick("整缸加速","整缸升高","绝热搅拌"));break}
 case 15:{const val=["恒容", "恒温", "一般变化"][i];
 show("第 37 页　/　内能",[`温度 T、体积 V`,`固定体积`,`固定温度`,`${val}`],[`U = U(T,V)`,`A = (∂U/∂T)_V dT`,`B = (∂U/∂V)_T dV`,`dU = ${["A","B","A + B"][i]}`],[`同一单相区域，忽略其他外场。`,`下标 V 表示求导时固定体积。`,`下标 T 表示求导时固定温度。`,`恒容时 dV 为零，恒温时 dT 为零。一般变化需要两项。`],pick("恒容","恒温","一般变化"));break}
 }
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(Δ?[A-Za-z]+(?:_[A-Za-z₀-₉]+)?[₀-₉]*|_[A-Za-z₀-₉]+|δ|ξ|Δ)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}

const predictions=[["把活塞缸密封后，能继续向外做功吗？", "能", "活塞能移动，封闭只排除了物质交换。", 4], ["只凭初态和末态，能确定体积功吗？", "不能", "真空与恒外压膨胀的始末态相同，功不同。", 12], ["只把气缸整体举高，能让内能增加吗？", "不能", "内部状态不变时，增加的是整体外场势能。", 14]],quizzes=[["密封气体必定与环境隔离。", false, "活塞能移动，封闭只排除了物质交换。", 4], ["初、末体积相同的两条路径，做功可能不同。", true, "真空与恒外压膨胀的始末态相同，功不同。", 12], ["整缸升高就一定使气体内能增加。", false, "内部状态不变时，增加的是整体外场势能。", 14]],keyFor=p=>({"4": "d4", "5": "d5", "6": "d6", "7": "d7", "8": "d8", "9": "d9", "10": "d10", "11": "d11", "12": "d12", "13": "d13", "14": "d14", "15": "d15"})[p]

