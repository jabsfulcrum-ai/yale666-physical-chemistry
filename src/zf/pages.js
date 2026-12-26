const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZF,modes=["300K","600K","1200K"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'特征温度 '+z.theta+' K　/　相邻布居比 '+fm(z.r,5))
}
function lab(){
 return box(status('观察','振动能级布居梯',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="振动能级布居梯"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选振动特征温度 θ')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节浴温 T')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('以振动基态为能量零点。线稿把量子数不小于五的布居合并，计算包含全部能级。'))
}

const predictions=[["能级拉开能使振动热能下降吗？","能","同温下热激发受到抑制。",12],["升温能使振动贡献逼近经典结果吗？","能","θ/T 足够小时热能接近 RT。",13],["平移能量零点能改变各级布居吗？","不能","共同权重因子会消去。",8]]
const quizzes=[["振动冻结意味着零点能消失。",false,"冻结只涉及热激发。",12],["线性分子转动充分激发时每摩尔转动能为 RT。",true,"两个转动自由度各贡献半个 RT。",10],["指数写成 βε 时，β 应取正数。",false,"正温下 β 等于 −1/(kT)。",18]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("温度 / K");;show(zfPop(600,i),["U = Σ nᵢ εᵢ","nᵢ = Ngᵢ exp(−εᵢ/kT)/q","q = Σ gᵢ exp(−εᵢ/kT)","U/N = Σ (nᵢ/N) εᵢ"],["对所有能级求和。","代入平衡布居。","同一能级所有状态都要计入。","得到单粒子的平均能量。"]);break}
 case 5:{options(...["低能级","高能级"]);const e=i?600:300,g=graph('玻尔兹曼权重','T / K','权重',100,900,0,1);show(g.draw(g.series(t=>Math.exp(-e/t),signal),'ε/k = '+e+' K'),["w = exp(−ε/kT)","d(−ε/kT)/dT = ε/(kT²)","dw/dT = εw/(kT²)","∂q/∂T = Σ gᵢ εᵢ wᵢ/(kT²)"],["取一个能级。","固定能量。","链式求导。","固定体积逐项求和。"]);break}
 case 6:{value("温度 / K");const r=Math.exp(-600/i),E=8.314462618*600*r/(1+r);show(bars('二能级分布',['基态','激发态'],[1/(1+r),r/(1+r)],1,'简并度均为一，能隙为 600k K',4,1),[('q = '+fm(1+r,4)),"U = NkT²(∂q/∂T)/q","U = NkT²(∂ln q/∂T)",('Uₘ = '+fm(E,2)+' J/mol')],["两级能量取零和 600k K。","从求导式中移项。","固定体积求偏导。","也等于 600R 乘激发态布居分数。"]);break}
 case 7:{options(...["平动","内部运动"]);;show(flow(COPY[p-1].title,["独立运动分解","配分函数相乘","取对数变求和","分别求温度导数"],n),["q = qₜ qᵣ qᵥ qₑ qₙ","ln q = Σ ln qᵢ","Uᵢ = NkT² ∂ln qᵢ/∂T","U = Uₜ + Uᵣ + Uᵥ + Uₑ + Uₙ"],["只在运动可分离时。","这里 i 表示不同运动。",(i?'内部项通常只依赖温度。':'平动项还与体积有关。'),"各项应采用相容的能量零点。"]);break}
 case 8:{options(...["基态作零点","势阱底作零点"]);const E=distZF(600,300).E,c=8.314462618*.3;show(bars('振动贡献',['热激发','零点能'],[E,i*c],3,'单位 kJ/mol，特征温度 600 K',3,i),["q = exp(−ε₀/kT) q⁰","U₀ = Nε₀","U⁰ = U − U₀",('读数 '+fm(E+i*c,4)+' kJ/mol')],["只把基态能提出。","所有粒子的共同基态能。","零点平移不改变布居。","温度固定为 300 K。"]);break}
 case 9:{value("温度 / K");const g=graph('三维平动','T / K','kJ/mol',100,1000,0,13,3),f=t=>.012471693927*t;show(g.draw(g.series(f)+g.point(i,f(i)),'每个方向贡献 RT/2'),["qₜ = V(2πmkT/h²)³ᐟ²","∂ln qₜ/∂T = 3/(2T)","Uₜ = 3NkT/2",('Uₜ,ₘ = '+fm(f(i),3)+' kJ/mol')],["宏观容器的连续近似。","体积和质量不变。","乘回 NkT²。","取一摩尔。"]);break}
 case 10:{options(...["非对称","对称"]);const s=1+i;show(bars('转动配分函数',['σ = 1','σ = 2'],[150,75],160,'θᵣ = 2 K，T = 300 K',0,i),["qᵣ ≈ T/(σθᵣ)",('qᵣ = '+150/s),"d ln qᵣ/dT = 1/T","Uᵣ = NkT"],["线性转子高温近似。","改变对称数。","常因子在导数中消失。","一摩尔取 RT。"]);break}
 case 11:{value("温度 / K");const a=distZF(600,i);show(zfPop(600,i),["r = exp(−θ/T)","qᵥ⁰ = 1/(1 − r)","Uᵥ⁰ = Nkθ r/(1 − r)",('振动热能 '+fm(a.E,4)+' kJ/mol')],["相邻能级布居比。","等比级数求和。","对负的 ln(1 − r) 求导。","代入特征温度 600 K。"]);break}
 case 12:{value("温度 / K");const a=distZF(1200,i);show(zfThermal(1200,i),[('θ/T = '+fm(a.x,3)),('基态占 '+fm(100*(1-a.r),3)+'%'),"Uᵥ⁰/(NkT) = x/(exp x − 1)",('与经典值之比 '+fm(a.x*a.n,5))],["记 x 为特征温度除以温度。","从几何分布读取。","指数增长快于 x。","低温侧趋于零。"]);break}
 case 13:{value("比值 x");const g=graph('高温极限','θ / T','与 RT 之比',0,2,0,1),f=x=>x?x/Math.expm1(x):1;show(g.draw(g.series(f)+g.point(i,f(i)),'向左移动，观察经典极限'),["x = θ/T","exp x = 1 + x + x²/2 + …","exp x − 1 ≈ x",('能量比 '+fm(f(i),5))],["高温对应小 x。","按 x 的幂展开。","略去二阶及更高项。","趋于一，恢复 RT。"]);break}
 case 14:{options(...["单原子","振动冻结","振动开放"]);;show(bars('各项贡献',['平动','转动','振动'],[1.5,+!!i,+(i===2)],1.5,'单位 RT，忽略电子和核激发',1,i),["平动 3RT/2",(i?'转动 RT':'转动项为零'),(i===2?'振动约 RT':'振动热能忽略'),('Uₘ − U₀,ₘ ≈ '+(1.5+i)+' RT')],["三维平动。","线性分子加两个转动自由度。","一个振动模式有动能和势能。","各分项相加。"]);break}
 case 15:{value("温度 / K");const f=t=>2.5+distZF(600,t).n*600/t,g=graph('双原子气体','T / K','热能 / RT',100,1000,2.5,3.5,3);show(g.draw(g.series(f)+g.point(i,f(i)),'特征温度 600 K，转动充分开放'),["x = 600 K / T","Uᵥ⁰ = NkT x/(exp x − 1)","U⁰ = 5NkT/2 + Uᵥ⁰",('热能比 '+fm(f(i),4))],["计算量子效应的强弱。","振动部分单独处理。","加入平动和转动。","分母取 NkT。"]);break}
 case 16:{options(...["衰减","增长"]);const g=graph('试探权重','能量 / kT','相对权重',0,2,0,8);show(g.draw(g.series(x=>Math.exp((2*i-1)*x),signal),i?'增长的权重不能归一化':'衰减的权重可归一化'),["w ∝ exp(βε)","εₓ = m uₓ²/2",(i?'β > 0，积分发散':'β < 0，积分收敛'),"⟨εₓ⟩ = kT/2"],["这里指数前没有另写负号。","取一个平动方向。","权重积分要有限。","借助均分定理标定系数。"]);break}
 case 17:{value("参数 α");const g=graph('高斯权重','速度分量示意','权重',-4,4,0,1);show(g.draw(g.series(x=>Math.exp(-i*x*x),signal),'横轴按固定速度单位缩放'),["α = −mβ/2","I = ∫ exp(−αu²) du","I = √(π/α)",('积分值 '+fm(Math.sqrt(Math.PI/i),4))],["正的衰减参数。","两端延伸到无穷。","使用高斯积分。","积分值按图中速度单位计算。"]);break}
 case 18:{options(...["教材记号","另一记号"]);;show(flow(COPY[p-1].title,["高斯积分对 α 求导","取相反数","除以原积分","与均分结果相等"],n),["∫ u² exp(−αu²) du = −I′","⟨u²⟩ = −I′/I = 1/(2α)","m⟨u²⟩/2 = kT/2",(i?'exp(−βε) 时 β = 1/kT':'exp(βε) 时 β = −1/kT')],["积分上下限保持不变。","用归一化常数相除。","平均动能也等于 m/(4α)。","两种写法的权重完全相同。"]);break}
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
 const pretty=s=>s.replace(/\^([−+0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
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
