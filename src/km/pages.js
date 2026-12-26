const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KM,modes=["0","10","20"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'两向等量降低 '+z.drop+' kJ/mol　/　倍率 '+fm(z.factor,2))
}
function lab(){
 return box(status('观察','双程能垒比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双程能垒比较仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','两向能垒降低值，千焦每摩尔')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'温度三百至六百开尔文')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('原正、逆向能垒分别为 80、100 kJ/mol。示例设指前因子相同且不变，降垒值相同；实际催化可能有多步路径。'))
}

const predictions=[["催化剂能参与中间步骤吗？","能","循环结束时再生。",6],["催化剂能在固定温度改变同一反应的标准平衡常数吗？","不能","标准反应吉布斯函数不变。",9],["能从选择性百分之百推出转化率百分之百吗？","不能","选择性以已转化量作分母。",12]]
const quizzes=[["自催化反应速率可能先增加后降低。",true,"生成物促进反应，反应物随后减少。",5],["多步机理的表观活化能必等于各正向能垒之和。",false,"还要考虑逆向步骤。",17],["甲酸分解表中锗的相对速率是玻璃的一万倍。",true,"不能仅看活化能。",19]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["同相","异相","器壁"]);;show(flow(COPY[p-1].title,["确定催化剂","确定反应物","区分所在相",(['单相催化','多相催化','器壁催化'][i])],n),[(['液相中的酸','金属表面','玻璃表面'][i]),(['酯水解','气体反应','气相反应'][i]),(i?'存在相界面':'同一液相'),(i?'关注有效面积':'关注浓度')],["先找物种。","看作用对象。","按相分类。","明确测量条件。"]);break}
 case 5:{value("转化比例");const g=graph('自催化示例','转化比例 x','相对速率',0,1,0,.3,4,3),f=x=>(1-x)*(.05+x);show(g.draw(g.series(f)+g.point(i,f(i)),'A + P → 2P，初始 P 与 A 之比 0.05'),["A 剩余比例 1 − x","P 相对量 0.05 + x","v ∝ (1 − x)(0.05 + x)",('相对速率 '+fm(f(i),4))],["反应物减少。","产物增加。","简单速率式。","出现峰值。"]);break}
 case 6:{options(...["第一步","第二步"]);;show(flow(COPY[p-1].title,["NO 被氧化","NO₂ 传递氧","NO 再生","相加消去中间项"],n),["2NO + O₂ → 2NO₂","NO₂ + SO₂ → NO + SO₃",(i?'第二步取两次':'第一步取一次'),"2SO₂ + O₂ → 2SO₃"],["消耗催化剂。","再生催化剂。","统一计量。","总反应不含 NO。"]);break}
 case 7:{options(...["内能","焓","自由能"]);const a=['U','H','G'][i];show(flow(COPY[p-1].title,["相同始态","选择不同途径","相同终态","状态函数变化相同"],n),[('比较 '+a),('Δ'+a+' = 终值 − 初值'),"催化剂恢复原状",(i===1?'同温压下反应焓不变':'同一始末态变化量不变')],["选状态函数。","与路径无关。","纳入整个系统。","比较同一反应进度。"]);break}
 case 8:{value("倍率");const g=graph('A ⇌ B','相对时间','B 的比例',0,4,0,1),f=(x,a)=>.75*(1-Math.exp(-a*x));show(g.draw(g.series(x=>f(x,1))+g.series(x=>f(x,i),signal),'正逆常数原为 0.75 和 0.25，橙色为提速后'),["k正/k逆 = 3","B 平衡比例 = 3/4",('总衰减常数 '+i),('时间常数 '+fm(1/i,3))],["同一时间单位。","极限组成。","正逆速率常数相加。","速度不同，终点相同。"]);break}
 case 9:{options(...["不降低","降十","降二十"]);const a=i*10;show(barrierM(a),[('正向能垒 '+(80-a)),('逆向能垒 '+(100-a)),"E正 − E逆 = −20 kJ/mol","k正/k逆 = exp(20000/RT)"],["单位千焦每摩尔。","同量降低。","两端能差不变。","指前因子相同。"]);break}
 case 10:{value("温度 / K");const g=graph('降垒 20 kJ/mol','T / K','倍率',300,600,0,3200),f=x=>Math.exp(20000/(8.31446*x));show(g.draw(g.series(f)+g.point(i,f(i)),'正逆倍率相同'),["k = A exp(−E/RT)","k′ = A exp[−(E − ΔE)/RT]","k′/k = exp(ΔE/RT)",('倍率 '+fm(f(i),2))],["同温比较。","只改变能垒。","约去 A。","比较低温和高温。"]);break}
 case 11:{options(...["环氧乙烷","乙醛","完全氧化"]);const x=[6.204,18.799,130.602];show(bars('乙烯氧化',['环氧乙烷','乙醛','完全氧化'],x,140,'lg K°，250 °C',2,i),[(['C₂H₄ + ½O₂ → 环氧乙烷','C₂H₄ + ½O₂ → 乙醛','C₂H₄ + 3O₂ → 2CO₂ + 2H₂O'][i]),('K° = '+['1.6 × 10⁶','6.3 × 10¹⁸','4.0 × 10¹³⁰'][i]),(['银催化剂','钯催化剂','热力学驱动力很大'][i]),"还需比较各支路速率"],["同一原料。","查平衡常数。","各有特点。","区分动力学。"]);break}
 case 12:{value("目标耗料 / mol");;show(bars('原料分配',['投料','转化','目标'],[100,80,i],100,'单位 mol',1),["转化率 = 80/100",('目标耗料 '+i+' mol'),('选择性 '+fm(100*i/80,2)+'%'),('原料基准收率 '+i+'%')],["已反应部分。","按计量折回。","除以已转化量。","除以总投料量。"]);break}
 case 13:{options(...["慢","相等","快"]);const b=[.25,1,3][i],f=x=>b===1?x*Math.exp(-x):(Math.exp(-x)-Math.exp(-b*x))/(b-1),g=graph('一级连串','相对时间','B 的相对量',0,6,0,1);show(g.draw(g.series(f,signal),'初态全为 A，第一步常数取一'),["A → B → C",('k₂/k₁ = '+b),"dc_B/dt = k₁c_A − k₂c_B","峰值处两项相等"],["目标在中间。","改变第二步。","写收支。","比较峰高。"]);break}
 case 14:{options(...["结合","转化"]);;show(flow(COPY[p-1].title,["A 和 K 结合","形成 AK","AK 与 B 反应","K 返回"],n),["A + K ⇌ AK","AK + B → AB + K",(i?'第二步再生 K':'第一步消耗 K'),"A + B → AB"],["快速平衡。","较慢。","看催化剂。","相加消去两项。"]);break}
 case 15:{value("平衡常数 / L每mol");const x=i*.1*.02;show(bars('浓度',['游离 A','游离 K','AK'],[.1,.02,x],.1,'单位 mol/L',3),["k₁c_A · c_K ≈ k₋₁c_AK","K_c = k₁/k₋₁","c_AK = K_c c_A · c_K",('c_AK = '+fm(x,4)+' mol/L')],["准平衡。","正逆之比。","固定两种游离浓度。","求中间体。"]);break}
 case 16:{value("游离 K / mmol每升");const f=x=>.02*x,g=graph('表观二级常数','游离 K / (mmol/L)','k / (L/mol s)',0,50,0,1,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'K<tspan dy="4" font-size="70%">c</tspan><tspan dy="-4"> = 2 L/mol</tspan>，k₂ = 10 L/(mol s)'),["v = k₂c_AK c_B","v = k₂K_c c_K c_A c_B","k = k₂K_c c_K",('k = '+fm(f(i),3)+' L/(mol s)')],["慢步。","代入中间体。","合并。","先换成摩尔每升。"]);break}
 case 17:{options(...["正向","逆向"]);;show(profileM(10),["k = k₂k₁c_K/k₋₁","A = A₂A₁/A₋₁",(i?'分母贡献 −E₋₁':'分子贡献 E₁ + E₂'),"E = E₁ − E₋₁ + E₂"],["代入各步常数。","合并指前项。","处理指数。","只适用该机理。"]);break}
 case 18:{value("谷深 / kJ每mol");;show(profileM(i),["E₁ = 25 kJ/mol",('E₋₁ = '+(25+i)+' kJ/mol'),('E₂ = '+(45+i)+' kJ/mol'),"E = 45 kJ/mol"],["第一峰不动。","谷越深返回越难。","局部第二垒也增加。","区分局部垒与表观垒。"]);break}
 case 19:{value("表中行号");const a=['玻璃','金','银','铂','锗'],b=[1,40,40,2000,1e4];show(bars('甲酸分解',a,b.map(Math.log10),4,'lg 相对速率',2,i-1),["HCOOH → H₂ + CO₂",(a[i-1]),('Eₐ = '+[102,98,130,92,104][i-1]+' kJ/mol'),('相对速率 '+b[i-1])],["同一反应。","换表面。","读活化能。","玻璃为一。"]);break}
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
 const pretty=s=>s.replace(/\^(νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/(\^(?:νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)|[A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
