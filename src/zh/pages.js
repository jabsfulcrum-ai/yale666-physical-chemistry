const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZH,modes=["150K","300K","600K"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'晶格特征温度 '+z.theta+' K　/　摩尔定容热容 '+fm(z.Cv,3)+' J/(mol K)')
}
function lab(){
 return box(status('观察','晶格热容振动架',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="晶格热容振动架"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选振子特征温度 θ')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'改变晶格温度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('每个原子按三个相同频率的独立谐振子处理。线稿条长表示各方向热容与 R 的比值。'))
}

const predictions=[["统一改能量零点能改变定容热容吗？","不能","常数偏移求导后消失。",9],["能由自由能的体积斜率求出压力吗？","能","取亥姆霍兹函数等温负斜率。",5],["一个振动模式能贡献一整个 R 吗？","能","高温下动能和势能各一半。",12]]
const quizzes=[["定域和离域粒子的 A 表达式完全相同。",false,"两种计数有不同的常数项。",4],["400 K 时一氧化碳振动已贡献一个 R。",false,"θ/T 为 7.71，振动仍难激发。",14],["原子晶体充分热激发时摩尔定容热容接近 3R。",true,"每个原子有三个振动方向。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["定域","离域"]);;show(flow(COPY[p-1].title,["从 A = U − TS 出发","代入对应熵式","消去相同的 U","保留对数与计数常项"],n),["A = U − TS",(i?'TS = NkT ln(q/N) + U + NkT':'TS = NkT ln q + U'),(i?'A = −NkT ln(q/N) − NkT':'A = −NkT ln q'),(i?'A = −NkT ln(eq/N)':'A = −NkT ln q')],["控制温度与体积。","区分计数。","两边同时作差。","离域多出常因子 e/N。"]);break}
 case 5:{value("体积比");const g=graph('等温膨胀','V / V₀','ΔA / NkT',1,4,-1.5,0,3,3),f=x=>-Math.log(x);show(g.draw(g.series(f)+g.point(i,f(i)),'自由能随体积增大而降低'),["p = −(∂A/∂V)ₜ","p = NkT ∂ln q/∂V","q ∝ V，p = NkT/V",('压力比 '+fm(1/i,4))],["固定温度。","代入两种 A 得同一形式。","理想气体内部配分函数不依赖体积。","以初压作基准。"]);break}
 case 6:{options(...["焓","吉布斯函数"]);;show(flow(COPY[p-1].title,["求热力学能 U","求压力 p","乘以体积 V",(i?'补进 A':'补进 U')],n),["U = NkT² ∂ln q/∂T","pV = NkTV ∂ln q/∂V",(i?'G = A + pV':'H = U + pV'),(i?'理想气体 G = A + NkT':'理想气体 H = U + NkT')],["先固定体积。","另一个偏导固定温度。","调用热力学定义。","最后才代入理想气体条件。"]);break}
 case 7:{value("上移量 / NkT");;show(bars('能量零点上移',['U','H','A','G'],[i,i,i,i],3,'单位 NkT，各项均画改变量',2,0),[('ΔU/(NkT) = '+fm(i,1)),"ΔS = 0，Δp = 0","ΔA = ΔU","ΔH = ΔG = ΔU"],["温度和体积保持不变。","统一平移保持布居和压力。","熵项不变。","体积功项也不变。"]);break}
 case 8:{options(...["熵","亥姆霍兹","吉布斯"]);const d=['S = Nk ln q + U/T','A = −NkT ln q','G = −NkT ln q + pV'][i];show(flow(COPY[p-1].title,["定域配分函数","乘以自然常数 e","除以粒子数 N","代入同一位置"],n),[(d),"q → eq/N","ln(eq/N) = ln(q/N) + 1",(['S = Nk ln(q/N) + Nk + U/T','A = −NkT ln(q/N) − NkT','G = −NkT ln(q/N) − NkT + pV'][i])],["读表 9.8.1 的定域列。","计数修正。","将常数一提出。","转到离域列。"]);break}
 case 9:{options(...["原零点","上移常数"]);const g=graph('常数平移','T / K','能量示意',0,500,0,8),f=x=>.01*x+2*i;show(g.draw(g.series(x=>.01*x,ink,1.3,'5 4')+g.series(f,signal),'两条线始终平行'),["Uₘ = RT² ∂ln q/∂T","Cᵥ,ₘ = (∂Uₘ/∂T)ᵥ","令 f = ln q","Cᵥ,ₘ = R(2Tf′ + T²f″)"],["固定体积。","温度无关的常数项消失。","撇号表示等容温度导数。","对乘积的两项分别求导。"]);break}
 case 10:{options(...["平动","转动","振动"]);;show(gasZH(2),["Cᵥ = Σ Cᵥ,ᵢ","Cᵥ,ₜ = 3R/2","Cᵥ,ᵣ = R",(['平动有三个方向','线性转子有两个自由度','振动上限为 R'][i])],["这里均取一摩尔。","平动能为 3RT/2。","充分开放的线性转动能为 RT。","图示充分激发极限。"]);break}
 case 11:{value("比值 x");const g=graph('单模式热容','θ / T','Cᵥ / R',0,10,0,1,5);show(g.draw(g.series(x=>x?vHeat(x):1)+g.point(i,vHeat(i)),'向左移动表示升温'),["Uᵥ,ₘ⁰ = Rθ/(exp x − 1)","dx/dT = −θ/T²","Cᵥ,ᵥ/R = x² exp x/(exp x − 1)²",('热容比 '+fm(vHeat(i),5))],["先从基态起算。","对 x 用链式法则。","两个负号相抵。","单位取 R。"]);break}
 case 12:{options(...["低温","高温"]);const x=i?.1:12;show(bars("两端极限",["低温","高温"],[vHeat(12),vHeat(.1)],1,"单位 R",5,i),["U = Rθ/(exp x − 1)",(i?'exp x − 1 ≈ x':'exp x − 1 ≈ exp x'),(i?'Cᵥ/R → 1':'Cᵥ/R ≈ x² exp(−x)'),('Cᵥ/R = '+fm(vHeat(x),5))],["单模式原式。","分别在两端展开。","取极限前保留主导项。",('示意 x = '+x+'。')]);break}
 case 13:{options(...["单原子","振动冻结","振动开放"]);;show(gasZH(i),["Cᵥ,ₜ = 3R/2",(i?'转动热容 R':'无转动贡献'),(i===2?'振动热容 R':'振动贡献忽略'),('合计 '+(1.5+i)+' R')],["平动使用连续近似。","双原子分子按转动充分开放。","振动效应取两端极限。","理想气体。"]);break}
 case 14:{value("温度 / K");const q=COheat(i);show(bars('CO 热容分项',['平动','转动','振动'],[1.5,1,q.v],1.5,'单位 R，振动按量子公式',5,2),[('θᵣ/T = '+fm(2.766/i,6)),('θᵥ/T = '+fm(q.x,4)),('振动热容 '+fm(q.v,5)+' R'),('合计 '+fm(q.a,3)+' J/(mol K)')],["转动充分开放。","振动未充分开放。","代入振动热容表达式。","保留更多位复算，教材取 2.5267R。"]);break}
 case 15:{value("温度 / K");const q=COheat(i);show(chartCO(i),[('统计值 '+fm(q.a,4)),"C经验 = 18.223 + aT − bT²",('经验值 '+fm(q.b,4)),('相对偏差 '+fm((q.a/q.b-1)*100,4)+'%')],["这里用未舍入的统计值。","T 取开尔文数值，a 为 0.007683，b 为 0.000001172。","单位 J/(mol K)。","教材先舍入分项，末位会略有不同。"]);break}
 case 16:{options(...["一轴","两轴","三轴"]);;show(bars('高温下每摩尔贡献',['x','y','z'],[1,+(i>0),+(i>1)],1,'逐轴计入，单位 R',1,i),["一个振子有两个平方项","每项贡献 R/2",('已计 '+(i+1)+' 个方向'),('合计 '+fm((i+1)*Rzh,3)+' J/(mol K)')],["动能和势能。","经典均分成立时。","三个方向独立。","三个方向合计接近 24.94。"]);break}
 case 17:{options(...["150 K","300 K","600 K"]);const t=[150,300,600][i];show(crystalZH(t,300),[('θ = '+t+' K'),('300 K 时 x = '+fm(t/300)),"Cᵥ,ₘ = 3R x² exp x/(exp x − 1)²",('Cᵥ,ₘ/R = '+fm(3*vHeat(t/300),4))],["固定观察温度。","改变能级间隔。","三个等频振子求和。","相同温度不等于相同激发程度。"]);break}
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
 const pretty=s=>s.replace(/\^([−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
