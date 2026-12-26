const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KE,modes=["先快","先慢","等速"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','连串反应取样台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="连串反应取样台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','比较两步速率常数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节取样时刻')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('初始 A 为 1 mol/L。三档的 k₁、k₂ 依次为 6 和 1、1 和 6、1 和 1，单位均为 s⁻¹。'))
}

const predictions=[["可逆反应能在 A 未耗尽时平衡吗？","能","正逆速率相等。",4],["等一级平行反应能只靠延时提高产物比吗？","不能","两路产物比恒定。",10],["中间物能先增后减吗？","能","其消耗逐渐超过生成。",17]]
const quizzes=[["一级对行的平衡偏差按两常数之差衰减。",false,"应取两者之和。",5],["连串反应的初始产物 C 生成速率为零。",true,"初始没有 B。",13],["两步常数相等时中间物浓度会发散。",false,"此时改用等速积分式。",15]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["1 s⁻¹","2 s⁻¹","4 s⁻¹"]);const a=[1,2,4][i];show(revKE(i,1),["A ⇌ B","A + B = A₀","−A′ = k₁A − k₋₁B",('Kc = '+a)],["以字母简记浓度。","一比一转化。","逆向要扣掉。","平衡时两向速率相同。"]);break}
 case 5:{value("时刻 / s");const d=2*Math.exp(-3*i)/3;show(revKE(1,i),["k₁Aₑ = k₋₁Bₑ","ΔA = A − Aₑ","−ΔA′ = (k₁+k₋₁)ΔA",('偏差 '+fm(d,4)+' mol/L')],["平衡时净速率为零。","减去平衡值。","得到一级衰减。","正逆常数取二和一。"]);break}
 case 6:{options(...["等速","二比一","四比一"]);const a=[1,2,4][i],t=Math.LN2/(a+1);show(revKE(i,t),["ln(ΔA₀/ΔA) = (k₁+k₋₁)t",('Aₑ = '+fm(1/(1+a),3)),('中点浓度 '+fm((1+1/(1+a))/2,3)),('减半时间 '+fm(t,4)+' s')],["从纯 A 开始。","总浓度为一。","取起点与平衡值的平均。","用 ln 2 除以两常数之和。"]);break}
 case 7:{value("水的相对浓度");;show(bars('速率收支',['正向','逆向','净值'],[1,i,1-i],1,'各常数和其他浓度按归一值一示意',2,2),["C + B ⇌ D + H₂O","v正 = k₂[C][B]","v逆 = k₋₂[D][H₂O]",('净速率 '+fm(1-i))],["产物也参与逆向。","本例正向固定。","逆向随水浓度变。","比较两条路径的差。"]);break}
 case 8:{options(...["低转化","高转化"]);const b=i?.65:.1,g=graph('净速率示意','升温参数','相对速率',0,1,-1,3),f=t=>(1+t*2)*(1-b-b*Math.exp(3*t)/20);show(g.draw(g.series(f)+g.series(()=>0,rule),'示意用 k₁ = 1+2t，K = 20 exp(−3t)'),["v = k₁(A − B/K)",('B = '+b),"升温时 k₁ 增大","升温时放热反应 K 减小"],["总浓度取一。","固定转化率比较。","正向贡献增大。","逆向扣减也可能增大。"]);break}
 case 9:{options(...["同速","二比一","三比一"]);;show(parKE(i,1),["B′ = k₁A","C′ = k₂A","A+B+C = A₀",('−A′ = '+(i+2)+'A')],["第一路生成 B。","第二路生成 C。","一比一物料守恒。","第二路常数固定为每秒一。"]);break}
 case 10:{value("取样时刻 / s");const b=(1-Math.exp(-3*i))/3;show(parKE(1,i),["A = A₀ exp(−3t)",('B = '+fm(2*b,4)),('C = '+fm(b,4)),"B/C = k₁/k₂ = 2"],["初始 A 为一。","总产物的三分之二。","另一路占三分之一。","只延长时间不能改变这一比值。"]);break}
 case 11:{value("产物比 B/C");const b=3/(1+i);show(bars('支路常数',['到 B','到 C'],[3-b,b],3,'单位 s⁻¹',3,0),["s = k₁+k₂ = 3 s⁻¹",('r = B/C = '+fm(i,1)),('k₂ = s/(1+r) = '+fm(b,3)),('k₁ = '+fm(3-b,3))],["对 ln A 求斜率。","同一时刻量两种产物。","解联立式。","和仍然为三。"]);break}
 case 12:{options(...["主路势垒高","主路势垒低"]);const g=graph('速率比变化','T / K','相对比值',300,500,.4,2,4),f=t=>Math.exp((i?-1:1)*4000/8.314*(1/300-1/t));show(g.draw(g.series(f)+g.point(300,1),'主副路能差绝对值 4 kJ/mol，按 300 K 比值归一'),["r = k₁/k₂","ln r = ln(A₁/A₂) − ΔE/RT",(i?'ΔE < 0':'ΔE > 0'),(i?'升温使 r 下降':'升温使 r 上升')],["两路同级数。","指前因子比取常数。","能差用主路减副路。","比较相对优势。"]);break}
 case 13:{options(...["先快","先慢","等速"]);const z=model.state(i,.25);show(consecKE(i,1),["A′ = −k₁A","B′ = k₁A − k₂B","C′ = k₂B",('一秒时 B′ = '+fm(z.k1*z.A-z.k2*z.B,4))],["第一步单独积分。","两路作差。","第二步是唯一来源。","单位 mol/(L s)。"]);break}
 case 14:{options(...["先快","先慢"]);;show(consecKE(i,.5),["A = A₀ exp(−k₁t)","B′ + k₂B = k₁A","(B exp(k₂t))′ = k₁A₀ exp(dt)","B = k₁[A − A₀ exp(−k₂t)]/d"],["先求已知来源。","把损失项移到左边。","乘积求导可核验。","对时间积分再除回指数。"]);break}
 case 15:{value("时间 / s");;show(consecKE(2,i),["(B exp(kt))′ = kA₀","B exp(kt) = kA₀t","B = kA₀t exp(−kt)",('B = '+fm(i*Math.exp(-i),4)+' mol/L')],["令两常数相等。","零时刻 B 为零。","除回积分因子。","在一秒附近找峰值。"]);break}
 case 16:{options(...["先快","先慢"]);const z=model.state(i,.25);show(consecKE(i,1),[('A = '+fm(z.A,4)),('B = '+fm(z.B,4)),"C = A₀ − A − B",('C = '+fm(z.C,4))],["在一秒取样。","两档比较中间物。","守恒式适用于等速情形。","浓度单位 mol/L。"]);break}
 case 17:{options(...["先快","先慢","等速"]);const t=model.state(i,0).tmax,z=model.state(i,t/4);show(consecKE(i,t),["B′ = 0，k₁A = k₂B",(i===2?'t峰 = 1/k':'t峰 = ln(k₂/k₁)/(k₂−k₁)'),('峰时 '+fm(t,4)+' s'),('峰高 '+fm(z.B,4)+' mol/L')],["只在峰顶瞬间相等。","由两指数相消得到。","不能直接令分母为零。","教材式 11.5.20。"]);break}
 case 18:{options(...["峰前","峰时","峰后"]);const t=model.state(0,0).tmax*[.25,1,5][i],z=model.state(0,t/4);show(bars('取样时刻',['原料 A','目标 B','产物 C'],[z.A,z.B,z.C],1,'单位 mol/L，采用先快档',4,1),[('时间 '+fm(t,3)+' s'),('转化率 '+fm(100*(1-z.A))+'%'),('B 收率 '+fm(z.B*100)+'%'),(['继续积累','达到最大','正在损失'][i])],["比较三次取样。","按原料消耗算。","按 B 生成量算。","目标决定何时结束。"]);break}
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
