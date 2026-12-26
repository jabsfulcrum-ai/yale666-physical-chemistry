const LAB={...HJ,...{"topic":"2.10","source":"71–77","origin":"71–73","hero":"可逆过程与<br>可逆体积功","short":"可逆体积功","piston":true,"title":"分级膨胀缸","label":"卸载路径","modes":["一次","两次","可逆极限"],"labels":["V / V₀","外压 / p₀","输出功 / RT"],"scale":["外压 / p₀","输出功 / RT"],"first":1,"digits":3,"hint":"1 mol 理想气体　 /　恒温　 /　p₀V₀ = RT/3","action":"同样膨胀三倍，输出功相同吗","body":"从初态卸载，推到终点后锁定。换一条路径，检查输出功和外压。两次卸载在 1.5 倍体积处切换。","note":"体积作进度坐标。表盘显示卸载后的外压和对外输出功 −W。有限压差下不假定缸内均匀，示踪点仅示意。","ask":"表盘输出为正，书上膨胀功为何为负？","answer":"教材以环境对系统做功为正。膨胀时体积增加，系统对外输出的功为 −W。","ref":"图 2.10.1、2.10.2，式（2.10.1）至（2.10.5），例 2.10.1。","guess":"先猜哪条路径膨胀时输出最多，再想想压回去时需要付出多少。","review":"对比外压、摩擦和温度变化。每个结论都要说明对应的过程条件。","last":"气体回到原点，就算可逆吗","wrap":"把一次卸载、两次卸载和可逆极限都走一个来回。用系统与环境各留下什么变化解释结果。","motto":"系统复原，还要查环境。"}},MODES=LAB.modes
const predictions=[["只知道同一对始末态，能确定膨胀功吗？","不能","功还取决于沿途外压。",9],["只让系统回到初态，能断定过程可逆吗？","不能","还要检查环境能否一同复原。",11],["理想气体绝热压缩能升温吗？","能","只有体积功时，外界做功使热力学能增加。",18]],quizzes=[["同一对始末态，等温膨胀输出功必定相同。",false,"一次卸载和无限细分对应的面积不同。",9],["任意循环结束后系统热力学能的改变量都是零。",true,"热力学能是状态函数，循环净功仍可不为零。",11],["任意绝热过程都满足 p 乘 V 的 γ 次幂为常数。",false,"p 乘 V 的 γ 次幂为常数还需要可逆、理想气体与定热容等条件。",18]]
const keys=["d4","vol","vol","vol","vol","d9","d10","d11","ratio","ratio","ratio","ratio","ratio","press","press","press"],inputs=[["有限压差","无摩擦极限","有摩擦"],"体积 V/V₀","体积 V/V₀","体积 V/V₀","体积 V/V₀",["一次","两次","可逆极限"],["一次","两次","可逆极限"],["一次","两次","可逆极限"],"体积 V₂/V₁","体积 V₂/V₁","体积 V₂/V₁","体积 V₂/V₁","体积 V₂/V₁","终压","终压","终压"]
const panels=[
(i,n)=>[ladder(['观察系统内部','对比边界两侧','检查摩擦与耗散',['压差有限','准静态且无耗散','仍有摩擦'][i]],n),['推动力　p − p外',['Δp 有限','Δp → 0','摩擦耗散'][i],i===1?'微扰可使方向改变':'不能靠无穷小改动复原',i===1?'可逆极限':'不可逆'],['活塞移动要靠压力差。','可逆过程是推动力趋于零的极限。','还要使系统内部始终接近平衡。','真实过程只能逼近理想极限。']],
(i,n,F)=>[graph('平衡压力　/　p₀',1,3,i,t=>3/t,'体积 / V₀'),['3p₀V₀ = RT','pV = RT','p / p₀ = 3 / '+F(i),'平衡压比 = '+F(3/i,3)],['初态体积 V₀，外部两个负载各贡献 p₀。','一摩尔理想气体的平衡态方程。','用初态关系消去 RT。','V = 1.5V₀ 时 p = 2p₀，末态为 3V₀ 和 p₀。']],
(i,n,F)=>[workPlot(0,i),['p外 = p₀','W = −p₀(V − V₀)','W / RT = −(V/V₀ − 1)/3','W / RT = '+F((1-i)/3,4)],['过程开始时一次取下全部额外负载。','外压恒定，功是矩形面积取负号。','用 p₀V₀ = RT/3 消去初始参数。','拖到终点，得到 −2RT/3。表盘报的是相反数。']],
(i,n,F)=>[workPlot(1,i),['x = V/V₀ = '+F(i),'第一段宽度 '+F(Math.min(.5,i-1))+' V₀','第二段宽度 '+F(Math.max(0,i-1.5))+' V₀','W / RT = '+F(-(i-1+Math.min(.5,i-1))/3,4)],['体积用初始体积归一。','第一段高度为二，宽度最多为二分之一。','超过 1.5V₀ 才开始累计第二段。','终点面积为 2.5p₀V₀，功为 −5RT/6。']],
(i,n,F)=>[workPlot(2,i),['δW = −(p − ε)dV','ε → 0，δW可逆 = −p dV','W = −RT ∫ dV / V','W / RT = −ln '+F(i)+' = '+F(-Math.log(i),4)],['ε 表示无限小的正压差。','极限下外压与系统平衡压力可以互换。','从 V₀ 积到当前 V，代入 p = RT/V。','若体积为三倍，功为 −RT ln 3。']],
(i,n,F)=>[columns('终点输出功　/　RT',['一次','两次','极限'],[2/3,5/6,Math.log(3)],4,i),['一次　2/3','两次　5/6','极限　ln 3','所选输出 / RT = '+F([2/3,5/6,Math.log(3)][i],4)],['卸载越快不代表输出越大。','多出来的是第一个台阶增加的面积。','让每一步都尽可能克服较高的外压。','三种过程终点相同，输出功依次增加。']],
(i,n,F)=>[workPlot(i,1,true),['ΔV = −2V₀',['外压 3p₀','先 2p₀，后 3p₀','外压趋近 RT/V'][i],['W = 6p₀V₀','W = (2×1.5 + 3×0.5)p₀V₀','W = RT ln 3'][i],'W / RT = '+F([2,1.5,Math.log(3)][i],4)],['反向压缩过程中体积减小，功为正。','由右向左看外压曲线。','一次为大矩形，两次为台阶，极限为曲线积分。','同样条件下，可逆压缩所需输入功最少。']],
(i,n,F)=>{let a=[-2/3,-5/6,-Math.log(3)][i],b=[2,1.5,Math.log(3)][i];return [columns('系统收到的功　/　RT',['膨胀','压缩','净功'],[a,b,a+b],4),['W胀 / RT = '+F(a,4),'W压 / RT = '+F(b,4),'净功 / RT = '+F(a+b,4),'Q循环 / RT = '+F(-a-b,4)],['两段都按系统收到的功记号。','压缩耗功取正。','前两档分别剩下 4RT/3 和 2RT/3。','循环 ΔU 为零，Q = −W。只在可逆原路返回时两项都归零。']]},
(i,n,F)=>[graph('等温可逆功　/　nRT',1,4,i,v=>-Math.log(v),'体积比',3),['W = −∫ p dV','= −nRT ∫ dV/V','= nRT ln(V₁/V₂)','W/(nRT) = ln(p₂/p₁) = '+F(-Math.log(i),3)],['只考虑可逆体积功。','温度恒定、气体量不变。','上下限给出无量纲比值。','因 p₁V₁ = p₂V₂，两个对数的真数相等。']],
(i,n,F)=>[graph('绝热可逆温度比　/　γ = 1.4',1,4,i,v=>v**(-.4),'体积比',3),['δQ = 0，dU = δW','nC_V dT = −nRT dV/V','C_V dT/T = −R dV/V','T₂/T₁ = '+F(i**(-.4),3)],['封闭系统，只做体积功。','C_V 在本节简记摩尔定容热容。右边已使用可逆条件。','约去 n 并除以绝对温度。','曲线取定热容双原子气体。下一幕求解左侧。']],
(i,n,F)=>[ladder(['两端分别积分','定热容移出积分','引入 γ = Cₚ / Cᵥ','取指数消去对数'],n),['C_V ln(T₂/T₁) = R ln(V₁/V₂)','C_p − C_V = R','R/C_V = γ − 1','T₂/T₁ = (V₁/V₂)^{γ−1} = '+F(i**(-.4),3)],['定热容时积分得到对数。','这是理想气体的摩尔热容关系。','两边同除以定容热容。','仍取 γ = 1.4。代入体积比验证温度比。']],
(i,n,F)=>[graph('压比　/　实线绝热，虚线等温',1,4,i,v=>v**(-1.4),'体积比',3,v=>1/v),['TV^{γ−1} = 常数','pV^{γ} = 常数','T₂/T₁ = (p₂/p₁)^{(γ−1)/γ}','p₂/p₁ = '+F(i**(-1.4),3)],['将上一幕温度比整理到等式两边。','用 T = pV/(nR) 消去温度。','再消去体积，可直接由压比求温比。','γ = 1.4 时，两条曲线在起点重合。']],
(i,n,F)=>[graph('绝热可逆功　/　nRT₁',1,4,i,v=>(v**(-.4)-1)/.4,'体积比',3),['p = p₁(V₁/V)^{γ}','W = (p₂V₂ − p₁V₁)/(γ − 1)','= nC_V(T₂ − T₁)','W / (nRT₁) = '+F((i**(-.4)-1)/.4,3)],['代入 −∫p dV，积分区间是 V₁ 至 V₂。','幂函数积分带来分母 γ − 1。','改用状态方程及 R/(γ − 1) = C_V。','即使不是可逆过程，绝热且只有体积功时仍有 W = ΔU。']],
(i,n,F,M)=>{let z=M.comp(i);return [graph('末温　/　K',50,400,i,v=>M.comp(v).t,'终压 / kPa'),['T₁ = p₁V₁ / (nR)','T₁ = '+F(z.T)+' K','T₂ / T₁ = (p₂/p₁)^{2/7}','T₂ = '+F(z.t)+' K'],['例 2.10.1。摩尔定容热容取 5R/2。','R = 8.314 J/(mol·K)。','定压热容为 7R/2，所以指数为 2/7。','压缩升温。将终压退回初压，温度也应回到起点。']]},
(i,n,F,M)=>{let z=M.comp(i);return [columns('能量　/　J',['功','ΔU','ΔH'],[z.w,z.w,z.h],0),['ΔT = '+F(z.t-z.T)+' K','ΔU = 4 × 2.5R × ΔT','W = ΔU = '+F(z.w,0)+' J','ΔH = 1.4 ΔU = '+F(z.h,0)+' J'],['温差从同一组未舍入状态量算出。','每摩尔热力学能变化乘以气体总量。','绝热条件给出 Q = 0，功为正。','定压热容与定容热容之比为 1.4，不表示过程恒压。']]},
(i,n,F,M)=>{let z=M.comp(i);return [graph('末体积　/　L',50,400,i,p=>M.comp(p).v,'终压 / kPa'),['V₂ = 160(50/p₂)^{5/7} L','V₂ = '+F(z.v)+' L','W = (p₂V₂ − 8000) / 0.4','W = '+F((i*z.v-8000)/.4,0)+' J'],['式中压力按 kPa 输入。','压比增大，体积变小。','计算时保留末体积原值。','200 kPa 时约 9720 J，两条路径的计算相符。']]}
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
