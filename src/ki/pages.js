const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KI,modes=["60","70","80"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'单分子　/　ΔG‡ = '+z.G+' kJ/mol　/　κ = 1')
}
function lab(){
 return box(status('观察','鞍点势垒扫描架',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="鞍点势垒扫描架"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','活化吉布斯函数，千焦每摩尔')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'温度由二百八十升至四百开尔文')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('各档假定 ΔG‡ 在温区内不变。右表取以每秒为单位的速率常数的常用对数。双分子情形另行推导。'))
}

const predictions=[["能把鞍点当成各方向都最高的点吗？","不能","横向是局部低点。",6],["能直接给单分子式和双分子式的速率常数同一种单位吗？","不能","后者多一个浓度倒数。",15],["活化焓相同，能否仅因活化熵不同而速率不同？","能","指数因子随活化熵变化。",17]]
const quizzes=[["过渡态是一个能长期积累的稳定中间体。",false,"它处在不稳定方向的极大处。",9],["准平衡常数已除去沿反应坐标的振动贡献。",true,"该自由度单独用于求通量。",14],["任何反应都能用活化焓加两个 RT 得活化能。",false,"本节该式对应双分子气相情形。",18]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["弯曲","直线"]);;show(geomI(i),["r₁ = r_AB","r₂ = r_BC",(i?'θ = π':'θ ＜ π'),(i?'E = E(r₁,r₂)':'E = E(r₁,r₂,θ)')],["第一段距离。","第二段距离。","夹角在 B。","固定夹角降低维数。"]);break}
 case 5:{options(...["入口","鞍点","出口"]);;show(pathI(2*i),[(['A + BC','[A⋯B⋯C]‡','AB + C'][i]),(['r_AB 较大','两键都弱','r_AB 接近平衡值'][i]),(['r_BC 接近平衡值','r_BC 增大','r_BC 较大'][i]),"沿谷底连接"],["先认原子。","看新键。","看旧键。","这是示意路径。"]);break}
 case 6:{options(...["纵向","横向"]);const g=graph('鞍点附近','相对位移','相对势能',-1,1,-1,1),f=x=>(i?1:-1)*x*x;show(g.draw(g.series(f)+g.point(0,0),'局部二次近似，鞍点取为零'),["原点一阶导数为零",(i?'横向曲率为正':'路径曲率为负'),(i?'横向是谷底':'沿途是峰顶'),"合起来为鞍点"],["平衡力为零。","看二阶变化。","区分方向。","两幅图共用一点。"]);break}
 case 7:{value("路径格");;show(pathI(i),["A + BC","A⋯B 开始靠近","[A⋯B⋯C]‡","AB + C"],["入口。","旧键受扰。","鞍点。","形成产物。"]);break}
 case 8:{options(...["正向","逆向"]);const g=graph('能峰示意','反应坐标','E / (kJ/mol)',0,1,-20,80,4,5),f=x=>x<.5?80*Math.sin(Math.PI*x)**2:100*Math.sin(Math.PI*x)**2-20;show(g.draw(g.series(f)+g.point(i,f(i)),'取入口为零，产物低 20 kJ/mol'),[('起点 '+(-20*i)),"峰顶 80",('能垒 '+(80+20*i)+' kJ/mol'),"正向垒 − 逆向垒 = −20 kJ/mol"],["按方向选择。","同一个峰。","峰顶减起点。","差等于两端能差。"]);break}
 case 9:{options(...["氢分子","过渡构型"]);;show(bars('核间距',['H₂','D⋯H','H⋯H'],[.074,.093,.093],.1,'单位 nm',3,i),["H—H = 0.074 nm","D⋯H⋯H 两段均约 0.093 nm","差值 0.019 nm","相对增加约 26%"],["正常键。","过渡构型。","近似比较。","键长拉长。"]);break}
 case 10:{options(...["对称","不对称"]);;show(stretchI(i),[(i?'一伸一缩':'同时伸缩'),(i?'沿反应方向':'垂直于反应方向'),(i?'离开鞍点':'横向受限'),"仅一个不稳定自由度"],["比较两段键长。","分解位移。","看曲率。","在单鞍点模型中。"]);break}
 case 11:{options(...["理想通过","部分返回"]);const a=i?.6:1;show(bars('单位尝试的有效比例',['尝试','通过'],[1,a],1,'传递系数示意',2),["c‡ = K_c c_A c_B","v = κνc‡","k = κνK_c",('κ = '+a)],["先快速平衡。","乘前进频率。","提出反应物浓度。","下文采用一。"]);break}
 case 12:{options(...["分子能量","摩尔能量"]);;show(flow(COPY[p-1].title,["按同一零点计能","比较状态数","换算粒子与摩尔","组成浓度平衡常数"],n),[(i?'E₀/(RT)':'Δε₀/(kᴮT)'),"E₀ = LΔε₀","Q = q‡/(q_A q_B)","K_c = L Q exp(−E₀/RT)"],["两种写法等价。","R 等于 L 乘玻尔兹曼常数。","取单位体积配分函数。","此时还含反应坐标。"]);break}
 case 13:{value("小量 x");const a=1/(1-Math.exp(-i)),b=1/i;show(bars('振动因子',['原式','近似'],[a,b],a,'x = hν/(kᴮT)',3),["f = 1/(1 − e⁻ˣ)","e⁻ˣ ≈ 1 − x","f ≈ kᴮT/(hν)",('低估 '+fm((1-b/a)*100,2)+'%')],["弱振动极限。","一阶展开。","代回。","比较相对误差。"]);break}
 case 14:{value("温度 / K");const f=x=>.02083662*x,g=graph('频率因子','T / K','ν / THz',280,400,0,10);show(g.draw(g.series(f)+g.point(i,f(i)),'1 THz = 10¹² Hz'),["q‡ = f q‡′","K_c = f K_c‡","k = ν f K_c‡",('νf ≈ '+fm(f(i),4)+' THz')],["分离一个因子。","剩下准平衡常数。","乘频率。","得到 kᴮT/h。"]);break}
 case 15:{options(...["单分子","双分子"]);;show(flow(COPY[p-1].title,["各浓度除以标准浓度","组成无量纲常数","还原浓度形式","检查速率常数单位"],n),[(i?'A + B ⇌ X‡':'A ⇌ X‡'),(i?'K° = c‡c°/(c_A c_B)':'K° = c‡/c_A'),(i?'K_c‡ = K°/c°':'K_c‡ = K°'),(i?'k 的单位 L/(mol s)':'k 的单位 s⁻¹')],["忽略逆产物通量。","标准化。","配合浓度速率式。","浓度按摩尔每升。"]);break}
 case 16:{value("温度 / K");const z=model.state(1,(i-280)/120);show(rateI(i,70),["ΔG‡ = −RT ln K°","K° = exp(−ΔG‡/RT)","k = (kᴮT/h) K°",('k = '+z.k.toExponential(3)+' s⁻¹')],["以七十千焦每摩尔为例。","指数用焦耳。","单分子形式。","对照装置。"]);break}
 case 17:{value("活化熵绝对值");const g=graph('活化熵效应','−ΔS‡ / (J/mol K)','lg 速率比',0,150,-9,0,5,3),f=x=>-x/8.314/Math.LN10;show(g.draw(g.series(f)+g.point(i,f(i)),'温度和活化焓相同，以活化熵为零作参照'),["ΔG‡ = ΔH‡ − TΔS‡","K° = exp(ΔS‡/R) exp(−ΔH‡/RT)",('ΔS‡ = '+(-i)+' J/(mol K)'),('速率比 '+(10**f(i)).toExponential(3))],["拆开自由能。","注意熵项正号。","选择负熵变。","取比值。"]);break}
 case 18:{options(...["单分子","双分子"]);const a=8.314*300/1000;show(bars('300 K 的修正',['RT','2RT'],[a,2*a],5,'单位 kJ/mol',3,i),["Eₐ = RT² d ln k/dT",(i?'T/c° ∝ T²':'频率因子 ∝ T'),(i?'Eₐ = ΔH‡ + 2RT':'Eₐ = ΔH‡ + RT'),('修正 '+fm((1+i)*a,3)+' kJ/mol')],["对速率常数取温度斜率。","固定气体标准压力。","传递系数不随温度变。","注意反应分子数。"]);break}
 case 19:{value("熵损失 / J每molK");const a=Math.exp(-i/8.314);show(flow('与碰撞理论比较',['活化焓换成活化能','提出阿伦尼乌斯指数项','比较指前因子','估计取向效应'],n),["k = A exp(−Eₐ/RT)","A = (kᴮT/hc°) e² exp(ΔS‡/R)","A = P z_AB",('熵因子 '+a.toExponential(3))],["双分子气相。","用两个 RT 的修正。","对照碰撞形式。","熵因子只估量级。"]);break}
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
