const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KH,modes=["正碰","斜碰","错开"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','碰撞截面演示台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="碰撞截面演示台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变横向偏距')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'将 A 沿水平轨道向前推进')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('两个硬球的半径均为 0.2 nm，三档偏距分别为 0、0.3、0.5 nm。轨迹只演示几何接触，位移进度不换算成时间。'))
}

const predictions=[["b 大于两球半径之和还能接触吗？","不能","相对轨迹落在碰撞截面外。",4],["碰撞次数能多于反应次数吗？","能","碰撞还要满足能量条件。",13],["经验因子 P 能超过一吗？","能","硬球模型可能低估碰撞机会。",20]]
const quizzes=[["升温四倍会让平均相对速率变为四倍。",false,"理想模型下变为两倍。",10],["同种分子碰撞要避免重复计数。",true,"同一对可从两端各数一次。",11],["简单碰撞模型中 Eₐ 与 Ec 严格相等。",false,"两者相差 RT/2。",18]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["正碰","斜碰","错开"]);const z=model.state(i,1);show(contactKH(i,1),["d = rₐ + rᵦ = 0.4 nm",('b = '+fm(z.offset,1)+' nm'),"x² + b² = d²",(z.hit?'首次接触 x = '+fm(z.x,3)+' nm':'b > d，无接触点')],["固定一个球。","量轨道到球心的距离。","接触时用直角三角形。","从左侧接近取负根。"]);break}
 case 5:{value("A 半径 / nm");const d=.2+i,r=d*210;show(plate('迎面看截面',dot(310,158,r,soft,2)+dot(310,158,42,paper,2)+mark(310,164,'B')+line(310,132,310+r,132,2,'',signal)+mark(310,334,'σ = '+fm(Math.PI*d*d,4)+' nm²')),[('rₐ = '+fm(i)+' nm'),('d = '+fm(d)+' nm'),"σ = πd²",('σ = '+fm(Math.PI*d*d,4)+' nm²')],["从正前方看。","固定另一半径。","圆盘面积。","一平方纳米为 10⁻¹⁸ 平方米。"]);break}
 case 6:{value("时间间隔 / ps");const l=.5*i,w=185*l;show(plate('扫掠圆柱',rect(110,98,w,148,soft,2)+seq(2,j=>'<ellipse cx="'+(110+w*j)+'" cy="172" rx="22" ry="74" fill="none" stroke="currentColor" stroke-width="2"/>')+arrow(110,286,110+w,286)+mark(306,334,'扫过长度 '+fm(l,2)+' nm')),["σ = 0.503 nm²","u = 0.5 nm/ps",('uΔt = '+fm(l)+' nm'),('体积 = '+fm(.16*Math.PI*l,4)+' nm³')],["接触截面取未舍入值。","换算长度和时间单位。","先算前进距离。","再乘截面。"]);break}
 case 7:{value("数密度 / 10²⁴ m⁻³");const g=graph('单个 A','Cᵦ / 10²⁴ m⁻³','频率 / 10⁸ s⁻¹',0,4,0,12),f=x=>.8*Math.PI*x;show(g.draw(g.series(f)+g.point(i,f(i)),'单位时间扫过的体积固定'),["N碰 ≈ σuΔt Cᵦ","Z单 = σu Cᵦ","σu ≈ 2.513 × 10⁻¹⁶ m³/s",('频率 '+fm(f(i),3)+' × 10⁸ s⁻¹')],["先算一段时间。","除以这段时间。","截面乘速率。","数密度翻倍，频率翻倍。"]);break}
 case 8:{options(...["原浓度","两倍","三倍"]);const r=i+1;show(bars('相对变化',['Cₐ','Z单','Z'],[r,r,r*r],9,'按初始值归一',0,2),["Z = Z单 Cₐ","Z = σu CₐCᵦ","单位 m⁻³ s⁻¹",('碰撞数变为 '+r*r+' 倍')],["每个分子的机会。","乘上有多少个分子。","单位体积、单位时间。","这是两个数密度的乘积。"]);break}
 case 9:{value("B 摩尔质量 / g·mol⁻¹");const f=x=>20*x/(20+x),g=graph('约化摩尔质量','B 的摩尔质量','Mμ / g·mol⁻¹',0,100,0,20);show(g.draw(g.series(f)+g.point(i,f(i)),'两轴均用 g/mol'),["μ = mₐmᵦ/(mₐ+mᵦ)","1/μ = 1/mₐ + 1/mᵦ","Mμ = L μ",('Mμ = '+fm(f(i),3)+' g/mol')],["单分子用 kg。","改写成倒数。","同乘阿伏加德罗常数。","小于任一摩尔质量。"]);break}
 case 10:{value("温度 / K");const g=graph('热运动','T / K','平均相对速率 / m·s⁻¹',100,900,0,1600);show(g.draw(g.series(t=>speedKH(t))+g.point(i,speedKH(i)),'温度变为四倍时速率只加倍'),["u = √(8kᵦT/πμ)","u = √(8RT/πMμ)",('u = '+fm(speedKH(i),1)+' m/s'),"Z = σu CₐCᵦ"],["这里 u 表示平均值。","摩尔质量用 kg/mol。","用平均相对速率。","再代回碰撞数。"]);break}
 case 11:{options(...["异种","同种"]);const p=i?50:100;show(bars('事件与消耗',['候选','碰撞','反应','耗 A'],[100,p,p/10,10],100,'仅用于说明计数',0,1),[(i?'d = 2rₐ':'d = rₐ + rᵦ'),('不同碰撞 '+p),('成功事件 '+p/10),(i?'A 消耗 = 2 × 5':'A 消耗 = 1 × 10')],["先确定种类。","同种去重。","按一成筛选。","按每次消耗数计算。"]);break}
 case 12:{options(...["正碰","斜碰"]);const z=model.state(i,1),r=1-(z.offset/z.d)**2;show(contactKH(i,1),["sin θ = b/d","u法 = u cos θ","ε = μu法²/2",('可用比例 '+fm(100*r)+'%')],["由接触三角形得到。","投影到连心线。","用相对运动的约化质量。","相对总动能的比例。"]);break}
 case 13:{value("临界能与 RT 之比");;show(ratioKH(i),["Ec = L εc","R = L kᵦ","q = exp(−Ec/RT)",('每百万次约 '+Math.round(1e6*Math.exp(-i))+' 次')],["从单次换到每摩尔。","分母同样换算。","对碰撞按能量筛选。","暂不考虑分子取向。"]);break}
 case 14:{value("温度 / K");const f=x=>Math.sqrt(x/300)*Math.exp(15000/8.314*(1/300-1/x)),g=graph('相对消耗速率','T / K','速率比',300,600,0,32,3);show(g.draw(g.series(f)+g.point(i,f(i)),'以 300 K 归一'),["−Cₐ′ = Zq","Z = σu CₐCᵦ","q = exp(−Ec/RT)",('相对速率 '+fm(f(i),3))],["一次事件消耗一份。","温度通过 u 影响碰撞数。","合格比例也随温度变化。","同种情形按前面的计数原则。"]);break}
 case 15:{options(...["碰撞事件","消耗 A"]);;show(bars('同种计数系数',['事件','耗 A'],[8,16],16,'公共因子按图下公式提出',0,i),["σ = 4πrₐ²，μ = mₐ/2","u = 4√(kᵦT/πmₐ)","F = rₐ²√(πkᵦT/mₐ) Cₐ²q",(i?'−Cₐ′ = 16F':'成功事件数 = 8F')],["半径和与约化质量。","代入平均速率。","提出公共因子。","区分事件与分子消耗。"]);break}
 case 16:{value("温度 / K");const z=6.02214076e23*Math.PI*1.6e-19*speedKH(i);show(freqKH(i),["Cₐ = Lcₐ，Cᵦ = Lcᵦ","−cₐ′ = Lσu q cₐcᵦ","z = Lσu = Z/(Lcₐcᵦ)",('z ≈ '+fm(z/1e8,3)+' × 10⁸')],["L 是阿伏加德罗常数。","除去左边的 L。","与碰撞数区分。","这里 z 的单位为 m³/(mol s)。"]);break}
 case 17:{options(...["原曲线","除以根号 T"]);const f=x=>15000/8.314*(1/300-x/1000)+(i?0:.5*Math.log(1000/(300*x))),g=graph('温度作图','1000 K / T','相对值的自然对数',1,4,-2,5,3,7);show(g.draw(g.series(f)+g.point(10/3,0),i?'对 k/√T 归一后取对数':'对 k 归一后取对数'),["z ∝ √T","k = z exp(−Ec/RT)","ln k = 常数 + ½ ln T − Ec/RT",(i?'扣除 ½ ln T':'含有 ½ ln T')],["硬球截面取常数。","乘以合格分数。","对乘积取对数。","改变作图量看差别。"]);break}
 case 18:{value("温度 / K");const d=8.314*i/2000;show(bars('能量比较',['Ec','RT/2','Eₐ'],[15,d,15+d],20,'单位 kJ/mol',3,2),["d ln z/dT = 1/(2T)","d ln q/dT = Ec/(RT²)","Eₐ = Ec + RT/2",('差值 '+fm(d,3)+' kJ/mol')],["来自平均速率。","来自碰撞筛选。","两式相加乘 RT²。","量纲都是摩尔能量。"]);break}
 case 19:{options(...["NOCl","NO₂","ClO"]);const a=[1,.2,.063][i],z=[6.3,4,2.5][i];show(bars('指前部分',['A','z'],[a,z],7,'表 11.8.1 前三行',3,0),[(['2 NOCl → 2 NO + Cl₂','2 NO₂ → 2 NO + O₂','2 ClO → Cl₂ + O₂'][i]),('A = '+a+' × 10¹⁰'),('z = '+z+' × 10¹⁰'),('P = A/z ≈ '+fm(a/z,4))],["按同一反应比较。","实验得到。","简单碰撞理论计算。","相同单位相除。"]);break}
 case 20:{options(...["钾与溴","氢与乙烯"]);const a=i?1.24e6:1e12,z=i?7.3e11:2.1e11;show(bars('常用对数比较',['lg A','lg z'],[Math.log10(a),Math.log10(z)],12,'先用 dm³/(mol s) 表示，再取对数',3,0),[(i?'H₂ + C₂H₄ → C₂H₆':'K + Br₂ → KBr + Br·'),(i?'A = 1.24 × 10⁶':'A = 1.0 × 10¹²'),(i?'z = 7.3 × 10¹¹':'z = 2.1 × 10¹¹'),(i?'P ≈ 1.7 × 10⁻⁶':'P ≈ 4.8')],["表 11.8.1 后两行。","指前因子。","硬球预测。","P 是经验比值。"]);break}
 case 21:{options(...["几何","能量","实验"]);const t=['σ = πd²','q = exp(−Ec/RT)','P = A/z'][i];show(flow(COPY[p-1].title,["数密度决定可相遇对象","截面与速率决定碰撞数","法向能量筛选活化碰撞",(t)],n),["Z = σu CₐCᵦ","z = Lσu","k碰 = zq",(['由半径估算 σ','Ec 需另行确定','A 来自实验'][i])],["单位体积每秒计数。","切换到摩尔单位。","仅按能量筛选。","区分几何预测与实验输入。"]);break}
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
