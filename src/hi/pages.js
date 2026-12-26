const LAB={...HI,...{"topic":"2.9","source":"69–71","origin":"69–71","hero":"离子的标准<br>摩尔生成焓","short":"离子生成焓","title":"电解质量热池","label":"起始物质","modes":["HCl(g)","KCl(s)","LiCl(s)"],"labels":["溶质 / mol","溶解焓 / kJ·mol⁻¹","恒压热 / kJ"],"scale":["溶质 / mol","热量 / kJ"],"first":0,"digits":2,"hint":"298.15 K　 /　标准压力　 /　无限稀释极限","action":"同样生成氯离子，热量相同吗","body":"比较三种电解质各一摩尔的溶解热。锁定一组，再观察哪种需要从环境吸热。","note":"各状态按无限稀释的极限值计算。示踪点不按离子个数绘制。只表示相同温压下的热效应。","ask":"为什么从 HCl 换成 KCl，热量变号？","answer":"初态物质和生成的阳离子都发生了改变。溶解热包含整个过程，不能只归给其中一种离子。","ref":"表 2.9.1，例 2.9.1。改变离子基准是自拟对照，默认值仍按标准约定。","guess":"从成对离子能否拆开测量出发，判断哪些量来自实验，哪些量来自约定。","review":"把约定值、可测的离子组合和溶解过程区分开。","last":"看不见的零点怎样消掉","wrap":"换一个假想零点，检查氯化物的溶解焓和中和反应焓。再说说哪些数字真正变了。","motto":"先保电中性，再用约定。"}},MODES=LAB.modes
const predictions=[["能从一份盐的溶解热直接读出单个离子的生成焓吗？","不能","还需要原物质的生成焓和一个离子基准。",6],["能规定无限稀释水溶液中氢离子的生成焓为零吗？","能","这正是教材采用的相对基准。",7],["同一反应换用另一套自洽的离子基准，能改变反应焓吗？","不能","若电荷守恒，各项随电荷产生的修正总和为零。",11]],quizzes=[["离子对的生成焓等于盐的溶解焓。",false,"还要加上起始盐的生成焓。",6],["氢离子的零值证明它与水没有相互作用。",false,"零只定义相对参考点。",7],["每个离子都加同一个非零常数，反应焓一定不变。",false,"要按带符号的电荷数平移，不能对所有离子同号平移。",11]]
const keys=["d4","d5","d6","d7","d8","d9","d10","d11"],inputs=[["有限浓度","无限稀释"],"HCl 的量",["约定值","假设 +20","假设 −20"],["氢离子","氯离子"],["HCl(g)","KCl(s)","LiCl(s)"],["例题计算","表列值"],"中和进度",["标准基准","平移 +10","平移 −10"]]
const panels=[
(i,n)=>[ladder(['HCl(g) 与水','解离并水合','H⁺ 与 Cl⁻',i?'无限稀释极限':'需注明最终组成'],n),['HCl(g) + nH₂O(l)','→ H⁺(aq) + Cl⁻(aq) + nH₂O',i?'n → ∞':'n 有限',i?'Δ_solH°_m = −74.77 kJ/mol':'溶解焓随终态组成改变'],['各物质以 298.15 K 为基准。','正负离子一同出现。','无限稀释时，溶剂背景在两端可看作相同。','表中的数值对应极限，不能直接套给任意浓度。']],
(i,n,F)=>[cycle('氢气与氯气','HCl(g)','水溶液离子对','生成','总和','溶解',n),['½H₂ + ½Cl₂ → HCl(g)','HCl(g) → H⁺(aq) + Cl⁻(aq)','−92.31 − 74.77 = −167.08','总焓变 = '+F(-167.08*i)+' kJ'],['第一步每摩尔生成焓 −92.31 kJ。','第二步每摩尔溶解焓 −74.77 kJ。','气态 HCl 消去，得到每摩尔离子对的生成焓。','乘以生成离子对的物质的量。']],
(i,n,F)=>{const c=[0,20,-20][i];return [columns('生成焓　/　kJ·mol⁻¹',['H⁺','Cl⁻','和'],[c,-167.08-c,-167.08]),['h(H⁺) + h(Cl⁻) = −167.08','设 h(H⁺) = '+F(c),'h(Cl⁻) = '+F(-167.08-c),'两者之和 = −167.08'],['h 表示无限稀释水溶液离子的标准摩尔生成焓。','后两档仅用于数学比较。','一项增加，另一项就要等量减少。','实验给出的组合值不随拆分改变。']]},
(i,n)=>[columns('标准相对值　/　kJ·mol⁻¹',['氢离子','氯离子'],[0,-167.08],2,i),['T = 298.15 K','h(H⁺, aq, ∞) ≡ 0','h(Cl⁻) = −167.08 − 0',i?'h(Cl⁻) = −167.08 kJ/mol':'h(H⁺) = 0（约定）'],['标准压力下，采用无限稀释的参考态。','氢离子为零是人为约定。','离子对的和已由实验与生成焓给出。','以后查到的单离子数值都要使用一致的参考。']],
(i,n,F,M)=>{const g=M.solid[i],s=M.sol[i],c=g+s+167.08;return [columns('生成路径　/　kJ·mol⁻¹',['原物质','溶解','离子对','阳离子'],[g,s,g+s,c]),['生成原物质　'+F(g),'溶解焓　'+F(s),'两离子之和　'+F(g+s),'h('+['H⁺','K⁺','Li⁺'][i]+') = '+F(c)],['原物质的物态与表中一致。','吸热为正，放热为负。','两步相加得到从单质生成一对离子的焓变。','扣除 −167.08。注意减去负数要加。']]},
(i,n)=>[ladder(['LiCl(s)　−408.6','溶解　−37.0','Cl⁻　−167.08',i?'表列　−278.47':'例题　−278.5'],n),['−408.6 − 37.0 = −445.6','−445.6 − (−167.08)','= −278.52 kJ/mol',i?'表列 −278.47 kJ/mol':'按题意约 −278.5 kJ/mol'],['题设固体生成焓只给一位小数。','减去氯离子的焓。','这是保留两位小数的中间结果。','表列和例算都舍入到 −278.5 kJ/mol。']],
(i,n,F)=>[columns('单位进度　/　kJ·mol⁻¹',['水','扣 OH⁻','净值'],[-285.83,230.015,-55.815],3),['H⁺ + OH⁻ → H₂O(l)','−285.830 − (−230.015) − 0','Δ_rH°_m = −55.815 kJ/mol','Q_p ≈ '+F(-55.815*i,1)+' J'],['自拟算例，298.15 K，不另计混合热。','取液态水数据和表中氢氧根数据。','一摩尔氢离子配一摩尔氢氧根。','按毫摩尔计时，乘以每摩尔的千焦数所得单位是焦。']],
(i,n,F)=>{let c=[0,10,-10][i],a=-543+2*c,b=-167.08-c;return [columns('组合焓　/　kJ·mol⁻¹',['Ca²⁺','2Cl⁻','总和'],[a,2*b,a+2*b]),['h′ = h + z × '+(c<0?'(−10)':c),'h′(Ca²⁺) = '+F(a),'2h′(Cl⁻) = '+F(2*b),'总和 = '+F(a+2*b)+' kJ/mol'],['z 是带符号的电荷数。','钙离子的电荷数为正二。','两份氯离子的电荷数合计为负二。','电荷守恒使参考值抵消。此处算的是离子组合，未减固体生成焓。']]}
]
const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const keyFor=p=>p>=4&&p<=PLAN.total-2?keys[p-4]:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
function live(u){
 const z=LAB.state(S.amount,u),a=S.lock&&LAB.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+LAB.labels.map((s,j)=>kpi(s,fm(z.data[j],LAB.digits))).join('')+'</div>'+hint(a?'锁定　'+MODES[S.lock.amount]+'　'+a.data.map(x=>fm(x,LAB.digits)).join('　/　'):LAB.hint)
}
function lab(){
 return box(status('观察',LAB.title,btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="'+LAB.title+'"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('对照',LAB.label)+choice(MODES.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,LAB.action)+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint(LAB.note))
}
function lessonPage(p,figureOnly=false){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,M=LAB,j=p-4
 const [art,rows,notes]=panels[j](i,n,F,M)
 if(figureOnly)return art
 const [lo,hi,d,unit]=limits[k],label=inputs[j]
 const extra=Array.isArray(label)?choice(label.map((s,index)=>[index,s]),k,i):param(k,label,10**-d)
 const pretty=s=>s.replace(/_((?:sol|[fr])(?=[HC])|[A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?String(row).split(/(C₆H₆|C₂H₅OH|C₈H₈|C₄H₅N|H₂SO₄|H₂O|CH₄|CO₂|NH₂COONH₄|NH₃|N₂|H₂|O₂|Cl₂|Br₂|LiCl|KCl|HCl|OH⁻|H⁺|Cl⁻|Ca²⁺|\^\{[^}]+\}|Δ_(?:sol|[rf])[HC]°?(?:_[mp])?|[ΔA-Za-zξνγΣ∫]+°?(?:_[A-Za-z₀-₉]+)?)/g).map((v,t)=>{
    if(t%2===0)return pretty(v)
    const count=seen.get(v)||0;seen.set(v,count+1)
    return seg(v+count,pretty(v))
  }).join(''):pretty(String(row))
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),COPY[p-1].en,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
