const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const fm=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('-','−')
const labels=["温度 / K", "压力 / kPa", "吸热 / J"],modes=["恒容加热", "恒压加热", "恒压通电"]
function live(u){
 const z=HC.state(S.amount,u),a=S.lock&&HC.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+labels.map((l,j)=>kpi(l,z.vals[j])).join('')+'</div>'+hint(a?'锁定 '+modes[S.lock.amount]+'　'+a.read:'本次　/　'+modes[S.amount]+'　　读数随进度更新')
}
function lab(){
 return box(status('观察','焓变对照缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="焓变对照缸示意"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('条件','切换对照组')+choice(modes.map((v,i)=>[i,v]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'演示进度，无量纲')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('温度从 300 K 起算。比较三档的压力、活塞位置和吸热量。'))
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
 show("第 39 页　/　实验",bars('能量　/　J',['Q','W′','ΔU'],[500,i,500+i],Math.min(n,2)),[`ΔU = Q + W体 + W′`,`dV = 0，W体 = 0`,`ΔU = 500 + ${i}`,`ΔU = ${500+i} J`],[`在封闭系统中把功分成两类。`,`只要全程体积固定，体积功就为零。`,`搅拌轴从外界输入能量，记作正功。`,`${i?"还要减去输入的搅拌功才能求热。":"没有非体积功，此时 Qᵥ = ΔU。"}`],range("输入搅拌功"));break}
 case 5:{const val=["吸热", "放热", "绝热"][i];
 show("第 39 页　/　实验",[`${val}`,`固定容积`,`排除其他功`,`读出内能差`],[`δQ_V = dU`,`∫ δQ_V = ∫ dU`,`Q_V = U₂ − U₁`,`ΔU = ${[500,-500,0][i]} J`],[`全过程恒容、没有其他功。`,`从初态沿实际过程积到末态。`,`左边是量热读数，右边是内能的变化。`,`绝热档还排除了传热，所以内能不变。`],pick("吸热","放热","绝热"));break}
 case 6:{
 show("第 39 页　/　焓",work(100,i/6,'体积增加 '+F(i,1)+' L'),[`W体 = −∫ p外 dV`,`p外 = p₁ = p₂ = p`,`W体 = p₁V₁ − p₂V₂`,`W体 = ${F(-100*i,0)} J`],[`刚才消失的体积功现在需要计入。`,`恒压时可把压力提到积分号外。`,`把括号展开，将初态量和末态量分开。`,`每膨胀 1 L，系统向外做功 100 J。斜线面积表示大小。`],range("体积增加"));break}
 case 7:{
 show("第 39 页　/　焓",bars('能量　/　J',['ΔU','pΔV','ΔH'],[900,100*i,900+100*i],Math.min(n,2)),[`Q_p = ΔU − W体`,`Q_p = U₂ − U₁ + p₂V₂ − p₁V₁`,`Q_p = (U₂ + p₂V₂) − (U₁ + p₁V₁)`,`Q_p = ${F(900+100*i,0)} J`],[`没有非体积功，先把体积功移到右边。`,`注意负号分到括号中两项。`,`把同一状态的量合并，定义 H = U + pV。`,`恒压无其他功时，恒压热等于焓增量。微小时 δQₚ = dH。`],range("体积增加"));break}
 case 8:{
 show("第 39–40 页　/　焓",bars('系统　/　kJ',['U','pV','H'],[2*i,i,3*i],Math.min(n,2)),[`U = ${2*i} kJ`,`pV = 100 × ${10*i} J`,`H = U + pV`,`H = ${3*i} kJ`],[`各份选用同一内能参考点。`,`体积加倍时，压力不加倍。`,`U、p、V 都是状态函数，所以 H 也是。`,`焓是广度量。实验通常求焓差，无须确定绝对值。`],range("样品份数"));break}
 case 9:{const val=["全程恒压", "端点等压", "外压波动"][i];
 show("第 40 页　/　焓",[`核对端点压力`,`检查外压是否恒定`,`计算实际体积功`,`确认等式适用范围`],[`${val}`,`p₁ = p₂ = p₀`,`${i===2?"W = −∫ p外 dV":"W = −p₀ ΔV"}`,`${i===2?"Q 未必等于 ΔH":"Q = ΔH"}`],[`令 p₀ 为端点压力。`,`第二档仅要求系统在两个端点与同一恒定外压相等。`,`第一、二档的外压都始终为常量，积分仍可简化。`,`第二档中连接端点的有限量关系成立，不代表沿途处处 δQ = dH。`],pick("全程恒压","端点等压","外压波动"));break}
 case 10:{
 show("第 40 页　/　焓",bars('能量　/　J',['Q','W′','ΔH'],[900-i,i,900],Math.min(n,2)),[`ΔU = Q − pΔV + W′`,`ΔH = ΔU + pΔV`,`ΔH = Q + W′`,`Q = 900 − ${i} = ${900-i} J`],[`电阻丝在系统内，电源在系统外。`,`因为恒压，pV 的差就是 pΔV。`,`体积功抵消，电功仍在。`,`把滑杆推到最右，与实验的通电档对照。`],range("输入电功"));break}
 case 11:{const val=["直接燃烧", "分成两步"][i];
 show("第 40–41 页　/　盖斯定律",hess(i),[`C(石墨) + O₂(g)`,`${i?"CO(g) + ½ O₂(g)":"直接氧化"}`,`CO₂(g)`,`${i?"ΔH₂ + ΔH₃":"ΔH₁"}`],[`固定温度和压力，不做其他功。`,`分步时，先消耗半摩尔氧气生成一摩尔一氧化碳。`,`后一段再把一氧化碳氧化为二氧化碳。`,`两条路径的焓变相同，ΔH₁ = ΔH₂ + ΔH₃。`],pick("直接燃烧","分成两步"));break}
 case 12:{const val=["正向", "逆向", "正向两倍"][i];const f=[1,-1,2][i]
 show("第 41 页　/　盖斯定律",bars('反应焓变　/　kJ',['总计','生成 CO','氧化 CO'],[-393.5*f,-110.5*f,-283*f],n),[`ΔH₁ = ΔH₂ + ΔH₃`,`ΔH₂ = ΔH₁ − ΔH₃`,`ΔH₂ = −393.5 − (−283.0)`,`${val}　${F(-110.5*f,1)} kJ`],[`对应石墨燃烧、生成 CO、CO 燃烧。`,`把后一段从总变化中扣除。`,`生成一摩尔 CO 时，焓变约为 −110.5 kJ。`,`反向取相反数，倍乘则按同一倍数缩放。`],pick("正向","逆向","正向两倍"));break}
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

const predictions=[["只把体积固定，能保证 Q = ΔU 吗？", "不能", "搅拌器也能做功，还须排除非体积功。", 4], ["途中气体压力有波动，热量还能等于焓变吗？", "能", "无其他功，若两端压力都等于沿途恒定外压，有限量等式仍成立。", 9], ["能用两次燃烧测出生成 CO 的反应焓吗？", "能", "从石墨完全燃烧的焓变中扣掉 CO 燃烧一段即可。", 12]],quizzes=[["刚性容器内允许搅拌，仍总有 Q = ΔU。", false, "搅拌器也能做功，还须排除非体积功。", 4], ["只要两端压力相同，外压怎么变都无妨。", false, "无其他功，若两端压力都等于沿途恒定外压，有限量等式仍成立。", 9], ["石墨燃烧焓减 CO 燃烧焓，得到生成 CO 的焓变。", true, "从石墨完全燃烧的焓变中扣掉 CO 燃烧一段即可。", 12]],keyFor=p=>({"4": "d4", "5": "d5", "6": "d6", "7": "d6", "8": "d8", "9": "d9", "10": "d10", "11": "d11", "12": "d12"})[p]

