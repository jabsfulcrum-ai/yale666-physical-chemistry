const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=OA,modes=["原速", "速率加倍", "速率减半"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'恒温定容　/　自拟反应　/　橙点为 B')
}
function lab(){
 return box(status('观察','恒温反应池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="恒温反应池"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','正逆速率常数同倍变化')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'时间占 100 s 的比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('锁定 1/4 时刻，再切档。起点只有 A。显示的是自拟动力学模型，示踪点只看趋势。'))
}

const predictions=[
 ['只看一个反应放热多少，能断定它有多快吗？','不能','实际还需速率资料。',6],
 ['正逆反应同时加快一倍，能在同样时间得到更多 B 吗？','能','从纯 A 开始，有限的正时间内更接近平衡。',9],
 ['只把正逆速率常数同时加倍，能提高最终平衡转化率吗？','不能','平衡比没有改变。',7]
]
const quizzes=[
 ['从纯 A 开始，同一时刻得到更多 B，说明平衡转化率更高。',false,'可能只是更早接近平衡。',9],
 ['达到动态平衡时，正逆反应都仍可进行。',true,'宏观不变要求净速率为零。',8],
 ['扩大独立抽样的样本量，比例的典型波动会减小。',true,'标准差随样本量的平方根反比下降。',11]
]
const controlsByScene={4:'field',5:'history',6:'extent',7:'start',8:'time',9:'time',10:'gap',11:'sample',12:'view'}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{
 options('冶金','电池','制药')
 const a=[['矿石中的氧化物','还原成金属','达到怎样的产率','测平衡组成'],['两种电极材料','发生氧化还原','能输出多少电功','测可逆电压'],['药物与溶剂','晶体逐渐溶解','多快能溶解','测浓度随时间的变化']][i]
 show(industry(i,n),a,['认清组成和性质。','找出物质变化的过程。','同一过程可以问不同问题。','把问题落实到能测的量。']);break}
 case 5:{
 options('蒸汽机','分子运动','交流')
 const a=[['煤炭燃烧','热与功互换','热力学发展','能量怎样转化'],['气体实验','原子分子学说','分子运动论','宏观读数从何而来'],['长期积累','学科逐渐成形','1887 年创刊','《物理化学杂志》']][i]
 show(historyArt(i,n),a,['积累经验和数据。','理论逐步形成。',i===2?'奥斯特瓦尔德和范托夫联合创办。':'新的理论又能指导实践。','教材以 1887 年创刊作为学科建立的标志。']);break}
 case 6:{
 value('净转化量 / mol')
 const Q=20*i
 show(bars('能量的去向',['内能减少','环境吸热'],[Q,Q],20,'能量大小 / kJ',2),['转化 '+fm(i)+' mol','ΔU = −20 × '+fm(i)+' kJ','Q = ΔU = '+fm(-Q)+' kJ','环境得到 '+fm(Q)+' kJ'],['自拟例题，系统吸热取正。','每摩尔内能变化为 −20 kJ。','恒容，无其他功，按第一定律计算。','能量守恒式中没有时间，快慢另问。']);break}
 case 7:{
 value('起始 B 摩尔分数')
 show(populations(i),['平衡时　n_B = 3 n_A','n = n_A + n_B = 4 n_A','平衡 B 占 3 / 4 = 75%',i===.75?'恰好平衡':i<.75?'B 净增加':'B 净减少'],['给定温度和理想混合物平衡比。','每消耗一个 A 便生成一个 B，总量不变。','第二定律给出方向和限度的判据。这里用已知平衡比判断。','拖到平衡位置两侧，比较净反应方向。']);break}
 case 8:{
 value('原速反应时间 / s')
 const x=model.state(0,i/100).x,f=.03*(1-x),r=.01*x
 show(rates(i),['x_B = '+fm(x,4),'正向　0.030(1 − x_B)','逆向　0.010 x_B','净变化率 '+fm(f-r,6)+' s⁻¹'],['自拟一级反应，x_B 表示 B 的摩尔分数。','正向归一化速率为 '+fm(f,6)+' 每秒。','逆向归一化速率为 '+fm(r,6)+' 每秒。','随时间延长，正逆速率趋近相同的非零值。']);break}
 case 9:{
 value('反应时间 / s')
 const read=m=>fm(100*model.state(m,i/100).x,3)+'%'
 show(conversion(i,n),['减半　'+read(2),'原速　'+read(0),'加倍　'+read(1),'平衡极限均为 75%'],['从纯 A 出发，正逆速率常数同时缩小。','按原速比较。读数来自连续模型。','只改变接近平衡的快慢。','有限时间仍与极限有差距。显示值经过舍入。']);break}
 case 10:{
 options('小间隔','双倍','三倍')
 show(levels(i,n),['ΔE = E₂ − E₁','ΔE = hν','ν = ΔE / h','频率比　'+(i+1)+' ∶ 1'],['能级间隔用最小档作参照。','光子被吸收，粒子跃迁到高能级。','h 是普朗克常量。','频率可测，因而可反推能级差。']);break}
 case 11:{
 options('10 个','100 个','1000 个')
 const N=[10,100,1000],err=t=>Math.sqrt(.75*.25/t)*100
 show(bars('重复独立抽样',['10','100','1000'],N.map(err),14,'比例标准差 / 百分点',2,i),['B 的概率 p = 0.75','独立样本 N = '+N[i],'方差 = p(1 − p) / N','标准差 '+fm(err(N[i]),2)+' 个百分点'],['自拟抽样例子，各次独立且概率相同。','横条表示同一总体不同样本量下的波动。','这里计算样本比例的方差。','统计力学联系微观与宏观。宏观系统常有约 10²³ 个粒子。']);break}
 case 12:{
 options('限度','快慢','结构','统计')
 const a=[['终态组成','平衡测量','方向和限度','化学热力学'],['反应进度','分时取样','变化速率','化学动力学'],['能级差','光谱测量','微观结构','量子力学'],['粒子状态','占据概率','宏观平均','统计力学']][i]
 show(quadrants(i,n),a,['先确定研究对象。','仪器让原来看不见的变化留下证据。','同一系统允许不同尺度的解释。','理论指导应用，生产和测量也推动理论发展。']);break}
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
