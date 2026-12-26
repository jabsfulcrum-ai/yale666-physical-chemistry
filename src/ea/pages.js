const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EA,modes=["1 A","0.5 A","2 A"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'Q = I t　/　已通电 '+fm(z.t,1)+' s　/　效率 100%')
}
function lab(){
 return box(status('观察','串联银铜库仑计',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="串联银铜库仑计"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','两槽的共同电流')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'时间占 48242.5 秒的比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('总时长 48 242.5 s。镀层放大示意，比较两槽请读表。'))
}

const predictions=[
 ['能仅凭正负号认出阳极吗？','不能','阳极发生氧化，正负号还取决于电池类型。',5],
 ['串联时，能把总电量平分给两槽吗？','不能','两槽各通过同样多的电量。',11],
 ['相同电量能让银的析出摩尔数达到铜的两倍吗？','能','银离子和二价铜离子分别需要 1、2 个电子。取电流效率 100%。',12]
]
const quizzes=[
 ['水电解时，放出氧气的电极是正极。',true,'水在阳极失电子。电解池的阳极接电源正极。',6],
 ['把铜的半反应整体除以二，实际析出的铜也减半。',false,'反应进度同时增大一倍，乘积不变。',12],
 ['串联通入 0.5 F，无副反应时能得到 0.5 mol 铜。',false,'每摩尔铜需两摩尔电子，只能得到 0.25 mol 铜。',11]
]
const controlsByScene={4:'device',5:'side',6:'direction',7:'where',8:'charge',9:'charge',10:'charge',11:'charge',12:'norm',13:'metal',14:'eff'}
function contents(p,i,n,options,value,show){
 const both=()=>options('原电池','电解池'),q=()=>value('电量 / F'),e=()=>fm(i,2),c=()=>fm(i/2,3)
 switch(p){
 case 4:
 both()
 show(cellArt(i,n),i?['输入电功','水发生分解','H₂O → H₂ + ½ O₂','电能 → 化学能']:['氢与氧反应','带动外电路负载','H₂ + ½ O₂ → H₂O','化学能 → 电能'],['观察装置上方的外电路。',i?'外电源驱动非自发反应。':'适当条件下反应可自发进行。','先验算氢、氧原子数。',i?'电镀和电池充电都用到这种转换。':'氢氧燃料电池可以持续补充反应物。']);break
 case 5:
 both()
 show(electrodePair(i,n),['失电子 → 氧化','得电子 → 还原','阳极 '+(i?'正极　析氧':'负极　耗氢'),'阴极 '+(i?'负极　析氢':'正极　耗氧')],['阳极上电子离开反应物。','阴极上反应物接受电子。','电势高的一极称正极。','同一名称对应相同的反应类型。切换后检查极性。']);break
 case 6:
 options('生成水','分解水')
 show(halfCell(i,n),i?['H₂O → ½ O₂ + 2H⁺ + 2e⁻','2H⁺ + 2e⁻ → H₂','消去 2H⁺ 和 2e⁻','H₂O → H₂ + ½ O₂']:['H₂ → 2H⁺ + 2e⁻','½ O₂ + 2H⁺ + 2e⁻ → H₂O','消去 2H⁺ 和 2e⁻','H₂ + ½ O₂ → H₂O'],['先写阳极，电子列在右侧。','再写阴极，电子列在左侧。','两个半反应相加，删去等量的共同项。','原子数和总电荷都守恒。']);break
 case 7:
 options('导线','溶液','界面')
 show(conduction(i,n),[['第一类导体','电子定向移动','常见金属升温','电导通常减小'],['第二类导体','阳离子向阴极','阴离子向阳极','升温时电导常增大'],['两类导体相接','Ag⁺ 到达阴极','Ag⁺ + e⁻ → Ag','金属沉积']][i],[['以金属为例。','电子带负电。','固定导体的尺寸。','金属内部导电通常不改变组成。'],['电解质溶液或熔体。','图中阴极位于右侧。','负电荷向左也贡献向右的电流。','电导随温度的变化与离子迁移能力等有关。'],['这里看银槽的阴极。','离子在液相中移动。','电子来自金属一侧。','界面上的反应把两种导电过程联系起来。']][i]);break
 case 8:{
 q()
 const a=['e ≈ 1.602 × 10⁻¹⁹ C','F = N_A e ≈ 96485 C/mol','Q = '+fm(i*model.F,2)+' C','n(e⁻) = Q / F = '+e()+' mol']
 show(flow('一摩尔电子带多少电荷', ['单个电子的电荷量绝对值','乘以阿伏伽德罗常量','测量通过的电量','用电量除以法拉第常量'],n),a,['用正数表示电荷量的大小。','计算时使用未舍入常量，例题中 F 取近似值。','滑尺上 1 F 指一摩尔电子的电量。','教材式 7.1.1 写作 Q = n(e⁻) F。']);break}
 case 9:
 q()
 show(bars('同一电量，两种计数',['电子','进度'],[i,i/2],1,'物质的量与反应进度 / mol',3),['Cu²⁺ + 2e⁻ → Cu','n(e⁻) = z ξ，z = 2','Q = n(e⁻) F = z F ξ','ξ = Q / (2 F) = '+c()+' mol'],['先按所写的反应式数电子。','每反应一份就要两份电子。','代入电量关系，得到教材式 7.1.2。','同一条关系也适用于原电池。']);break
 case 10:
 q()
 show(deposits(i,0),['Ag⁺ + e⁻ → Ag','ξ = Q / F = '+e()+' mol','Δn(Ag) = '+e()+' mol','Δn(Ag⁺) = '+fm(-i)+' mol'],['银离子的电荷数为一。','这里的 z 等于 1。','生成物的化学计量数为 +1。','只看阴极反应，银离子的化学计量数为 −1。']);break
 case 11:
 q()
 show(deposits(i,1),['Cu²⁺ + 2e⁻ → Cu','ξ = Q / (2 F) = '+c()+' mol','Δn(Cu) = '+c()+' mol','Δn(Ag) = 2 Δn(Cu)'],['阴极每生成一个铜原子需要两个电子。','铜槽和银槽通过的电量相同。','铜的计量数为 +1。','两种金属分别按物质的量比较，未比较质量。']);break
 case 12:{
 options('整数式','整体减半')
 const z=i?1:2
 show(bars('同样通过 96 485 C',['z','ξ / mol','ν(Cu)','铜 / mol'],[z,1/z,z/2,.5],2,'各行按左侧标出的单位读数',2,n),[i?'½ Cu²⁺ + e⁻ → ½ Cu':'Cu²⁺ + 2e⁻ → Cu','z = '+z+'，ν(Cu) = '+z/2,'ξ = 1 / '+z+' mol','Δn(Cu) = ν(Cu) ξ = 0.5 mol'],['所有系数按同一倍数缩放。','同时读出电子数和铜的化学计量数。','电量固定，反应进度与 z 成反比。','两个变化正好抵消。该结果与反应式的写法无关。']);break}
 case 13:{
 options('银','铜')
 const M=i?63.55:107.87,z=i+1,r=1/M,Q=r*z*model.F
 show(flow('称得阴极增重 1.000 g',['用增重除以摩尔质量','得到沉积金属的物质的量','按半反应换成电子的物质的量','乘以法拉第常量'],n),['M = '+M+' g/mol','n = 1.000 / '+M+' mol','n(e⁻) = '+z+' n','Q ≈ '+fm(Q,1)+' C'],['假定称量前后电极干燥且沉积物纯净。','金属析出量约为 '+fm(r,6)+' mol。','按每摩尔金属需要的电子数换算。','利用析出量测电量的装置称为库仑计。']);break}
 case 14:
 value('铜沉积电流效率 / %')
 show(bars('电子分给了哪些反应',['沉积铜','其他'],[i/100,1-i/100],1,'各反应转移的电子 / mol',2,0),['Q = 1 F，η = '+i+'%','Q(铜) = η Q','n(Cu) = η Q / (2 F)','n(Cu) = '+fm(i/200,3)+' mol'],['总电量对应一摩尔电子。','用于沉积铜的电量只占其中一部分。','每摩尔铜仍需两摩尔电子。','把效率调到 100%，检查能否回到教材结果。']);break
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
