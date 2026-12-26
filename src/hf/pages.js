const LAB={...HF,...{"topic":"2.6","source":"53–56","origin":"55–56","short":"溶解与混合","hero":"溶解焓、稀释焓<br>与混合焓","title":"稀释量热池","label":"初始水酸摩尔比","modes":["2 比 1","4 比 1","8 比 1"],"labels":["水酸摩尔比","溶解焓 / kJ·mol⁻¹","放热量 / kJ"],"scale":["水酸比","放热 / kJ"],"first":0,"digits":2,"hint":"每份含 1 mol 硫酸　 /　25 °C　 /　101.325 kPa","action":"同样多的水，放热量相同吗","body":"选定起始组成，对照多含 8 mol 水的终态。锁定终点后，改选另一种起始组成。","note":"按例 2.6.1 计算不同组成的平衡态。动画仅作热力学比较，不表示实际配液操作或加料顺序。","ask":"为什么稀释后放热量为正？","answer":"系统的稀释焓为负。表盘显示环境收到的热量，取系统恒压热的相反数。","ref":"图 2.6.1、2.6.2，例 2.6.1。经验式仅用于本题，曲线示例另标。","guess":"把终态组成、每摩尔的基准和热量符号分别想一遍。","review":"先说出哪两种状态相减，再检查分母是什么物质的量。","last":"同一杯溶液，三种焓怎么选","wrap":"用纯物质、原有溶液和最终混合物重新描述三个过程，核对你的初猜。","motto":"先选始末态，再定分母。"}},MODES=LAB.modes
const predictions=[["只知道溶质和溶剂名称，能确定溶解热吗？","不能","还要指定温度、压力、终态组成和溶质量。",5],["能用两次溶解焓相减得到稀释焓吗？","能","选相同温压、相同溶质基准，用末态减初态。",10],["能把理想气体混合看成零混合焓的过程吗？","能","定温定压混合，理想气体焓只取决于温度和各物质的量。",13]],quizzes=[["温压相同，溶质相同，每摩尔溶解焓就相同。",false,"水酸比不同，终态就不同。",5],["对 1 mol 溶质，末态溶解焓减初态溶解焓就是稀释焓。",true,"纯溶剂和纯溶质的基准在两条路径中一致。",10],["任何两种液体混合都放热。",false,"测得的混合焓有正有负，理想液态混合物为零。",13]]
const keys=["d4","d5","d6","mass","mass","mass","d10","d11","d12","d13"],inputs=["溶剂 A","水酸摩尔比 r","酸量 b","硫酸质量分数","硫酸质量分数","硫酸质量分数","初始水酸比","新增水量","水酸比 r","B 的摩尔分数"]
const panels=[
(i,n,F)=>[columns('物质的量　 /　 mol',['B','A','总量'],[1,i,i+1],0),['n_B = 1 mol','n_A = '+i+' mol','x_B = 1 / (1 + '+i+')','x_B = '+F(1/(1+i),4)],['从纯物质出发，达到指定组成。','溶剂的量决定最终的稀释程度。','溶质物质的量除以总量，摩尔分数无单位。','恒温恒压且仅有体积功，系统吸热为正。']],
(i,n,F,M)=>[graph('硫酸溶解焓　/　kJ·mol⁻¹',1,40,i,M.h,'水酸比 r'),['r = n(水) / n(酸)','h(r) = −74.73r / (r + 1.789)','h = '+F(M.h(i))+' kJ/mol','h(∞) → −74.73 kJ/mol'],['温度 25 °C，压力 101.325 kPa。','h 代表摩尔积分溶解焓，横轴用线性刻度。','随水量增大，等量水对应的额外放热变少。','无限稀释的极限是有限值。不同溶质极限不同。']],
(i,n,F,M)=>{const h=M.h(10/i);return [graph('总溶解焓　 /　 kJ',0,4,i,b=>b?-747.3*b/(10+1.789*b):0,'酸量 b / mol'),['H溶 = b h(10/b)','H溶 / b = '+F(h)+' kJ/mol','dH溶 / db = h × 10/(10 + 1.789b)','斜率 = '+F(h*10/(10+1.789*i))+' kJ/mol'],['b 以 mol 计。曲线过原点。','原点到当前点连线的斜率是积分溶解焓。','固定温压和水量，求当前点的切线斜率。','微小加入时组成近乎不变，这就是微分溶解焓。']]},
(i,n,F)=>{const m=20000/i-200;return [columns('质量　/　g',['酸','水','溶液'],[200,m,200+m],1),['w = '+i+'%','w = 200 / (200 + m)','m = 200(1/w − 1)','m = '+F(m,1)+' g'],['以纯硫酸质量为分子。','分母含水和酸，m 用克表示。','把百分数化为小数，再移项。','下一幕沿用这个组成。']]},
(i,n,F,M)=>{let a=200/98,b=(20000/i-200)/18;return [columns('物质的量　/　mol',['水','酸'],[b,a]),['n(水) = '+F(b)+' mol','n(酸) = 200 / 98 mol','r = n(水) / n(酸)','r = '+F(M.ratio(i))],['用水的质量除以 18 g/mol。','用 200 g 除以 98 g/mol。','上下同时除以酸的物质的量。','按 1 mol 酸归一，这才是经验式中的水量。']]},
(i,n,F,M)=>{let r=M.ratio(i),h=M.h(r),q=200*h/98;return [graph('200 g 酸的总热量　/　kJ',20,80,i,x=>200*M.h(M.ratio(x))/98,'酸质量百分数'),['r = '+F(r),'h = '+F(h)+' kJ/mol','Q_p = (200 / 98) h','Q_p = '+F(q,1)+' kJ'],['沿用同一份溶液的组成。','代入经验式，先求每摩尔溶质的热。','此处仅有体积功，系统恒压热等于总焓变。','负号表示系统放热。中间值保留全精度。']]},
(i,n,F,M)=>[cycle('1 mol 酸与 16 mol 水','溶液与余水','最终溶液','h₁','h₂','Δh',n),['h₁ = '+F(M.h(i))+' kJ/mol','h₂ = '+F(M.h(16))+' kJ/mol','h₁ + Δh = h₂','Δh = '+F(M.h(16)-M.h(i))+' kJ/mol'],['保留 '+(16-i)+' mol 纯水待比较。','另一条路径直接达到终态。','两条路径总焓变相同。','稀释焓取末态减初态。初末组成相同时为零。']],
(i,n,F,M)=>{let r=[2,4,8][S.amount],a=M.h(r),b=M.h(r+i);return [columns('1 mol 酸　/　kJ',['初态','末态','差值'],[a,b,b-a]),['r₁ = '+r+'，r₂ = '+F(r+i,1),'h₁ = '+F(a)+' kJ/mol','h₂ = '+F(b)+' kJ/mol','放热量 = '+F(a-b)+' kJ'],['初始比例跟随第三幕档位。','初态已经释放过一部分热。','按终态比例算从纯物质出发的总焓变。','只计差额。环境所得与系统所失正好相反。']]},
(i,n,F,M)=>[columns('摩尔焓变　/　kJ·mol⁻¹',['溶解','混合'],[M.h(i),M.h(i)/(1+i)]),['n = '+(i+1)+' mol','ΔH = '+F(M.h(i))+' kJ','混合焓按总量折算','ΔH / n = '+F(M.h(i)/(1+i))+' kJ/mol'],['同温同压下的两种纯液体。','总焓变与上面的溶解过程相同。','每摩尔混合物要除以酸和水的总物质的量。','混合物的摩尔混合焓等于溶解焓乘酸的摩尔分数。']],
(i,n,F)=>{let t=i*(1-i);return [graph('示意混合焓　/　J·mol⁻¹',0,1,i,x=>84*x*(1-x),'实线 x',1,x=>-200*x*(1-x)),['x_A = '+F(1-i),'理想混合　ΔH = 0','实线　'+F(84*t,1)+' J/mol','虚线　'+F(-200*t,1)+' J/mol'],['端点只剩一种纯物质。','理想气体和理想液态混合物的混合焓为零。','实线类比乙醇与正丙醇。仅示意正负和端点。','虚线类比乙醇与异丙醇。曲线为自拟，非实验拟合。']]}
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
