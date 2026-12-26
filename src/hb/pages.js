const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const fm=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('-','−')
const labels=["吸热 / J", "对外功 / J", "内能增量 / J"],modes=["600 J", "1200 J", "1800 J"]
function live(u){
 const z=HB.state(S.amount,u),a=S.lock&&HB.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+labels.map((l,j)=>kpi(l,z.vals[j])).join('')+'</div>'+hint(a?'锁定 '+modes[S.lock.amount]+'　'+a.read:'本次　/　'+modes[S.amount]+'　　读数随进度更新')
}
function lab(){
 return box(status('观察','热功平衡缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="热功平衡缸示意"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('条件','切换对照组')+choice(modes.map((v,i)=>[i,v]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'演示进度，无量纲')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('加热量的五分之二用于对外做功，余下的能量增加内能。此比例只针对本装置。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 switch(p){
 case 4:{
 show("第 37 页　/　实验",bars('能量变化　/　J',['热源','重物','气体'],[-i,.4*i,.6*i],n),[`热源　${i?-i:0} J`,`重物　+${F(.4*i,1)} J`,`气体　+${F(.6*i,1)} J`,`三项相加 = 0`],[`把气缸看成隔离整体的一部分。`,`重物上升，重力势能增加。`,`热源的损失扣去重物得到的能量，才是气体的增加量。`,`没有任何能量从这个整体之外输入。`],range("热源供能"));break}
 case 5:{const val=["吸热", "膨胀做功", "压缩得功"][i];
 show("第 37 页　/　实验",[`选定气体`,`追踪方向`,`分清热和功`,`写入正负号`],[`${val}`,`能量${i===1?"传出":"传入"}`,`${["Q = +100 J","W = −100 J","W = +100 J"][i]}`,`${i===1?"支出取负":"收入取正"}`],[`闭口系统没有物质随进出而携带能量。`,`区分温差引起的传热与做功。`,`功包含体积功和非体积功。`,`本书规定，环境对系统做功为正。`],pick("吸热","膨胀做功","压缩得功"));break}
 case 6:{
 show("第 37–38 页　/　收支",bars('封闭系统　/　J',['Q','W','ΔU'],[500,-i,500-i],Math.min(n,2)),[`U₂ = U₁ + Q + W`,`ΔU = U₂ − U₁`,`ΔU = 500 − ${i}`,`ΔU = ${F(500-i,0)} J`],[`没有物料进出。把传入的热和功加到初始内能上。`,`两边减掉同一个初值。无需知道内能的绝对值。`,`对外输出的功，在本书记号下为负。`,`${i>500?"多做的功由内能补足。":i===500?"收支相抵，内能不变。":"收入大于支出，内能增加。"}`],range("对外做功"));break}
 case 7:{
 show("第 38 页　/　收支",bars('同一内能差　/　J',['Q','W','总计'],[i,300-i,300],n),[`dU = δQ + δW`,`ΔU = ∫ δQ + ∫ δW`,`W = ΔU − Q`,`W = 300 − ${i} = ${300-i} J`],[`先看无穷小的一步，等式两边都是能量。`,`各项沿同一实际路径累加。`,`改变路径时，热和功可以一增一减。`,`给定始末态，只能固定两者之和。`],range("吸收热量"));break}
 case 8:{
 show("第 37 页　/　收支",bars('每轮收支　/　J',['Q','W','ΔU'],[i,-i,0],n),[`循环　ΔU = 0`,`0 = Q + W`,`W = −${i} J`,`Q = ${i} J`],[`循环中所有状态函数恢复原值。`,`功是各阶段所有功的代数和。`,`假定没有其他输入功。`,`净吸热必须补足净输出。这只是能量条件，能否实现还要看第二定律。`],range("净输出功"));break}
 case 9:{const val=["旋塞关闭", "打开后平衡"][i];
 show("第 38 页　/　焦耳实验",bulbs(i),[`${val}`,`气体占据 ${i?"两球":"左球"}`,`p外 = 0`,`W = −∫ 0 dV = 0`],[`把两球内的全部气体作为系统。`,`左、右球体积相等。气体在平衡前经历非均匀阶段。`,`气体自身压力不等于它所克服的外压。`,`体积增大也可以不做功。`],pick("旋塞关闭","打开后平衡"));break}
 case 10:{
 show("第 38 页　/　焦耳实验",graph('水浴温升　/　示意','Q浴','ΔT',x=>x,i/60),[`Q浴 = ${i} J`,`ΔT浴 = Q浴 / C浴`,`ΔT浴 = ${F(i/4200,5)} K`,`读数约 ${F(i/4200)} K`],[`这是单独设计的分辨率例子，并非历史实验数据。`,`忽略热容随温度的微小改变。`,`若只有气体和水浴交换热，气体传出的热与水浴所得相同。`,`未观察到温差，不能证明真实传热精确为零。`],range("水浴得热"));break}
 case 11:{const val=["理想气体", "真实气体"][i];
 show("第 38 页　/　焦耳实验",[`固定量和组成`,`改变分子间距`,`比较等温内能`,`判断能否简化`],[`${val}`,`${i?"分子间有相互作用":"忽略分子间相互作用"}`,`${i?"(∂U/∂V)_T 未必为零":"(∂U/∂V)_T = 0"}`,`${i?"U = U(T,V)":"U = U(T)"}`],[`先区分理想模型和仪表读数。`,`理想模型中，没有随分子间距改变的作用势能。`,`等温时，改变体积不改变理想气体内能。`,`理想气体绝热自由膨胀时，Q 和 W 都为零，故内能与温度均不变。`],pick("理想气体","真实气体"));break}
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

const predictions=[["系统吸热时，内能能减少吗？", "能", "对外做功超过吸热时，差额来自内能。", 6], ["气体体积增加，体积功能为零吗？", "能", "向真空膨胀不受外压阻碍，体积功为零。", 9], ["温度计不动，能断定没有传热吗？", "不能", "微小温差可能低于仪器分辨率。", 10]],quizzes=[["封闭系统吸热时，内能必定增加。", false, "对外做功超过吸热时，差额来自内能。", 6], ["向真空膨胀时，系统必定对外做功。", false, "向真空膨胀不受外压阻碍，体积功为零。", 9], ["仪表读数不变，仍可能发生微量传热。", true, "微小温差可能低于仪器分辨率。", 10]],keyFor=p=>({"4": "d4", "5": "d5", "6": "d6", "7": "d7", "8": "d8", "9": "d9", "10": "d10", "11": "d11"})[p]

