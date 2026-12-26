const LAB={...HG,...{"topic":"2.7","source":"57–61","origin":"57–58","hero":"化学反应焓","title":"反应进度池","label":"合成氨计量式的倍数","modes":["原式","半倍","两倍"],"labels":["耗氮 / mol","进度 / mol","产氨 / mol"],"scale":["进度 / mol","产氨 / mol"],"first":1,"digits":3,"hint":"原式　N₂ + 3H₂ → 2NH₃","action":"氮耗尽时，进度一定是一吗","body":"初始有 1 mol 氮和 3 mol 氢。滑到终点，锁定后把反应式减半。哪个表的读数变了？","note":"按物料衡算演示合成氨反应，滑杆只表示所选转化量。终点是计量上限，不代表平衡产率或反应速率。","ask":"为什么产氨量没有变？","answer":"改变的是一份反应的写法。原子守恒，实际消耗和生成量不变。","ref":"式（2.7.1a–b）至（2.7.5）。","guess":"先想清楚反应式怎样写、标准态规定了什么，以及气体总量是否改变。","review":"将反应式、标准压力和气体计量数分别代回去检验。","last":"反应热究竟跟什么一起变","wrap":"从消耗量反推反应进度，再说明为什么报告摩尔反应焓时要把反应式一起写上。","motto":"定计量式，查气态物种。"}},MODES=LAB.modes
const predictions=[["只凭耗氮量，能唯一确定合成氨反应的进度吗？","不能","先给出计量式，再除以对应计量数。",6],["能在 500 K 讨论标准态吗？","能","标准压力是 100 kPa，温度另行给定。",9],["气体计量数之和为零时，能有恒压热等于恒容热吗？","能","在理想气体、等温和只有体积功的条件下成立。",12]],quizzes=[["同一反应式中用氢或氮算出的反应进度相同。",true,"用各自带符号的变化量除以带符号的计量数。",6],["标准态的温度只能是 298.15 K。",false,"每个温度都可规定标准态。",9],["液态水也要计入气体计量数之和。",false,"只计气体，不能把液态水的系数加进去。",12]]
const keys=["d4","extent","extent","d7","d8","temperature","d10","d11","d12","temperature","d14"],inputs=[["氮气","氢气","氨"],"反应进度 ξ","反应进度 ξ","微小进度",["原式","半倍","两倍"],"温度 T",["理想气体","修正甲","修正乙"],["恒压","恒容","终态修正"],["液态水","水蒸气","固盐分解"],"温度 T",["产水蒸气","产液态水"]]
const panels=[
(i,n)=>[columns('化学计量数',['N₂','H₂','NH₃'],[-1,-3,2],0,i),['N₂ + 3H₂ → 2NH₃','0 = 2NH₃ − N₂ − 3H₂','0 = Σ ν_B B','ν('+['N₂','H₂','NH₃'][i]+') = '+['−1','−3','+2'][i]],['原式生成两份氨。','把反应物移到右侧，符号变负。','把每个物种 B 与计量数的乘积相加。','正向反应中，生成物增加，反应物减少。']],
(i,n,F)=>[columns('变化量　/　mol',['氮','氢','氨'],[-i,-3*i,2*i]),['dξ = dn_B / ν_B','ξ = (n_B − n_B₀) / ν_B','ξ = '+F(-3*i)+' / (−3) mol','ξ = '+F(2*i)+' / 2 mol = '+F(i)+' mol'],['单一反应中各物种按固定比例改变。','从初始进度零积分到当前状态。','氢的变化和计量数都为负。','按氨复算，与氮和氢完全一致。']],
(i,n,F)=>[columns('反应进度　/　mol',['原式','半倍','两倍'],[i,2*i,i/2],3),['Δn(N₂) = '+F(-i)+' mol','ν = −1，ξ = '+F(i)+' mol','ν = −½，ξ = '+F(2*i)+' mol','ν = −2，ξ = '+F(i/2,3)+' mol'],['仍是同一过程。','原式一份消耗一摩尔氮。','半份反应只消耗半摩尔氮，所以份数加倍。','计量式放大几倍，进度就缩小几倍。']],
(i,n,F)=>[graph('局部线性示例　/　J',0,10,i,x=>-92.22*x,'进度 / mmol'),['dH = Σ H_B dn_B','dn_B = ν_B dξ','dH / dξ = Σ ν_B H_B','ΔH ≈ '+F(-92.22*i)+' J'],['固定温度和压力，按当前组成取各项偏摩尔焓。','由反应进度定义代换。','括号内的和就是摩尔反应焓。','自拟局部近似取 −92.22 kJ/mol，进度用 mmol。']],
(i,n,F)=>{const k=[1,.5,2][i];return [columns('每摩尔反应焓　/　kJ·mol⁻¹',['原式','半倍','两倍'],[-92.22,-46.11,-184.44],2,i),['ν(N₂) = '+F(-k),'ξ = '+F(1/k)+' mol','Δ_rH_m = '+F(-92.22*k)+' kJ/mol','ΔH = −92.22 kJ'],['按生成两摩尔氨的原式缩放。','同样消耗一摩尔氮。','每生成一摩尔气态氨，标准反应焓为 −46.11 kJ/mol。','进度乘以相应摩尔反应焓，两个缩放正好抵消。']]},
(i,n)=>[ladder(['选定温度 '+i+' K','标准压力 100 kPa','指定纯物质及相态','气体取理想气体参考态'],n),['T = '+i+' K','p° = 100 kPa','液体或固体取纯态','气体取纯理想气体态'],['这里改变温度不改变标准压力。','标准态是热力学比较基准。','要注明晶型、相态和温度。','气体即便在此温压下不理想，也可定义理想参考态。']],
(i,n,F)=>{let a=[0,3,-2][i],b=[0,-1,1][i];return [columns('自拟修正　/　kJ·mol⁻¹',['反应物','产物','净修正'],[a,b,b-a]),['Δ_rH°_m = Σ ν_B H°_B','标准反应焓 + ΔH₂','= ΔH₁ + 实际反应焓','实际 − 标准 = '+F(b-a,0)+' kJ/mol'],['各标准态摩尔焓只随温度变化。','先在标准态反应，再将产物调到实际状态。','另一路径先把反应物调到实际状态，再反应。','实际值减标准值等于产物修正减反应物修正。']]},
(i,n)=>[cycle('共同起点','恒容终点','恒压终点','Qᵥ','Qₚ','等温',i),['Q_p = ΔH','Q_V = ΔU_V','ΔU_p = ΔU_V + ΔU_T','Q_p − Q_V = pΔV + ΔU_T'],['以下都按一摩尔进度，只考虑体积功。','恒容反应与恒压反应的终态可能不同。','ΔU_T 是从恒容终点到恒压终点的等温修正。','恒压时 ΔH = ΔU_p + pΔV，代入再相减。']],
(i,n)=>{const a=i===2?0:3,b=[0,2,3][i];return [columns('气态系数　/　无量纲',['反应物','生成物','代数和'],[-a,b,b-a],0),[['2H₂ + O₂ → 2H₂O(l)','2H₂ + O₂ → 2H₂O(g)','NH₂COONH₄(s) → 2NH₃ + CO₂'][i],'气态反应物合计 '+(a?'−3':'0'),'气态生成物合计 '+b,'Δν_g = '+(b-a)],['未注明的物种均为气体。','反应物计量数取负号。','液态水不计，水蒸气才计。','固体反应物即使大量消耗，也不直接计入气体系数。']]},
(i,n,F,M)=>[graph('Δν = −3 时热量差　/　kJ·mol⁻¹',298,700,i,t=>M.delta(-3,t),'温度 / K'),['ΔU_T ≈ 0','pΔV ≈ Δν_g RT','Q_p − Q_V ≈ −3RT','= '+F(M.delta(-3,i))+' kJ/mol'],['理想气体的热力学能不随压力变化。凝聚相的压力修正忽略。','忽略凝聚相体积，气体体积由状态方程给出。','以生成液态水的氢氧反应为例。','R 取 8.314 J/(mol·K)。负号表示恒压热更小。']],
(i,n,F,M)=>[columns('气态计量数',['氧气','CO₂','水','合计'],[-7.5,6,i?0:3,i?-1.5:1.5],1),['C₆H₆(l) + 7.5O₂','→ 6CO₂ + 3H₂O'+(i?'(l)':'(g)'),'Δν_g = '+(i?'−1.5':'1.5'),'差值 ≈ '+F(M.delta(i?-1.5:1.5,298.15))+' kJ/mol'],['以下按 298.15 K 理想气体近似对照两种物态。','液态苯不计入气相。','若水为液态，只有六摩尔二氧化碳计入生成物。','恒压热减恒容热。气态物种总量不变时该近似给零。']]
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
