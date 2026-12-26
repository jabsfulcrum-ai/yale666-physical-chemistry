const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QD,modes=["1∶1","1∶2","1∶4"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'取向 '+fm(360*u,1)+'°　/　折合质量 '+fm(z.mu,3)+'　/　两臂之和为 d')
}
function lab(){
 return box(status('观察','质心刚性转台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="质心刚性转台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','第一球质量取一，调节第二球质量')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'连杆绕质心改变取向')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('看右侧直尺上的支点，再转动连杆。两球间距固定，球心代表质点。取向的变化只演示几何关系。'))
}

const predictions=[["两球质量不等，质心更靠近哪一端？","重端","两臂长度之比与质量之比互为倒数。",4],["刚性转子最低转动能是多少？","零","J 从零开始，常数角向波函数是允许的解。",16],["转动能级等间距吗？","不等距","间隔随 J 线性增大。",17]]
const quizzes=[["两球质量相同，折合质量是单球质量的一半。",true,"将两个相同质量代入折合质量公式。",5],["把间距加倍，同一对能级的间隔加倍。",false,"惯量增至四倍，能隙只剩四分之一。",17],["J 为二时有五个不同的能量值。",false,"一个能量值对应五个不同的转动态。",18]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["1∶1","1∶2","1∶4"]);const z=model.state(i,0);show(rotorPlate(i),["x = x₂ − x₁","M = m₁ + m₂","X = (m₁x₁ + m₂x₂)/M",('X / d = '+fm(z.r1,3))],["先沿两球连线选择坐标轴。","总质量是两球质量之和。","质心坐标是质量加权的平均位置。","代入 x₁ = 0，x₂ = d。"]);break}
 case 5:{options(...["1∶1","1∶2","1∶4"]);const z=model.state(i,0);show(rotorPlate(i),["v₁ = V − m₂v/M","v₂ = V + m₁v/M","T = MV²/2 + μv²/2",('μ = m₁m₂/M = '+fm(z.mu,3))],["V 是质心速度，v 是第二球相对第一球的速度。","由质心定义和相对速度反解。","分别平方并乘各自质量的一半，相加。","整理相对速度平方项得到折合质量。"]);break}
 case 6:{options(...["整体","相对"]);;show(flow(COPY[p-1].title,["从两个质点的动能出发","换到质心与相对坐标","按变量拆成两组","选取对应的本征函数"],n),["H = H₁ + H₂",(i?'H₂ = −ℏ²∇ᵣ²/(2μ) + V(r)':'H₁ = −ℏ²∇ᴿ²/(2M)'),"Ψ = Φ(R)ψ(r)","E = E₁ + E₂"],["R 与 r 均表示向量。","无外场，势能只依赖相对坐标。","每个算符只作用于自己的变量。","两部分的能量可以相加。"]);break}
 case 7:{value("方位角 / °");;show(orient(60,i),["r² = x² + y² + z²","V = V(r)",('φ = '+i+'°'),"r 固定，V 不变"],["此处 r 表示距离。","中心势不依赖角度。","转动方向，半径保持不变。","图中各个方位位于同一等势球面。"]);break}
 case 8:{value("极角 / °");const t=i*Math.PI/180;show(orient(i,30),["x = r sinθ cosφ","y = r sinθ sinφ","z = r cosθ",('z / r = '+fm(Math.cos(t),3))],["先把连杆投影到水平面。","方位角固定为三十度。","高度由极角决定。","过赤道后高度变负。"]);break}
 case 9:{options(...["径向","极角","方位角"]);;show(orient(55,40),["∇² = Dᵣ + Λ/r²","Dᵣ = (1/r²)∂ᵣ(r²∂ᵣ)","Λ = A + B",(i===0?'r > 0':i===1?'A = ∂θ(sinθ ∂θ)/sinθ':'B = ∂φ²/sin²θ')],["角向部分记为 Λ。","径向项中括号内先求一次导数。","把两个角度的贡献分别记为 A 和 B。","∂θ 与 ∂φ 表示对相应角度求偏导。"]);break}
 case 10:{options(...["径向","角向"]);;show(flow(COPY[p-1].title,["试用乘积形式","代入中心力场方程","把角度移到右侧","两边都等于常数 λ"],n),["ψ = R(r)Y(θ,φ)","−ℏ²∇²ψ/(2μ) + Vψ = Eψ","r²DᵣR/R + 2μr²(E−V)/ℏ² = −ΛY/Y",(i?'−ΛY = λY':'(r²R′)′/R + 2μr²(E−V)/ℏ² = λ')],["R 在这里代表径向函数。","应用乘积形式。","除以 RY，整理含角度的项。","切换两档，核对分离常数出现的位置。"]);break}
 case 11:{value("角量子数 J");;show(levels(i),["−ΛY = λY","λ = J(J + 1)",('λ = '+i*(i+1)),('m 从 −'+i+' 到 '+i)],["角度方程与势能的形式无关。","满足球面边界条件的解要求 J 为非负整数。","图中用以后将得到的转子能量标示 λ。","相邻 m 相差一。"]);break}
 case 12:{options(...["m = −1","m = 0","m = 1"]);;show(harmonic(1,Math.abs(i-1)),["Y = Θ(θ) exp(imφ)","exp(2πim) = 1",('m = '+(i-1)),(i===1?'4πρ = 3 cos²θ':'4πρ = 3 sin²θ/2')],["极角部分含连带勒让德函数及归一化系数。","绕轴一周，波函数单值。","固定 J 为一。","相位因子的平方模为一。"]);break}
 case 13:{options(...["零","一","二"]);;show(harmonic(2,i),["J = 2",('磁量子数绝对值 '+i),(['4πρ = 5(3cos²θ − 1)²/4','4πρ = 15sin²θ cos²θ/2','4πρ = 15sin⁴θ/8'][i]),"dP = ρ sinθ dθ dφ"],["固定同一个能级。","正负 m 的密度相同。","密度由归一化球谐函数的平方模给出。","体积元在单位球面上变成立体角元。"]);break}
 case 14:{value("角量子数 J");;show(flow(COPY[p-1].title,["角量子数从零起","按字母顺序查表","磁量子数取整数","只计角向状态"],n),[('J = '+i),('对应字母 '+['s','p','d','f','g','h','i','k'][i]),('m 的绝对值不超过 '+i),('函数数目 '+(2*i+1))],["先选一个非负整数。","按表 8.4.2，i 后面跳过 j。","磁量子数正负配对，另有零。","每个 m 对应一个独立的球谐函数。"]);break}
 case 15:{options(...["1∶1","1∶2","1∶4"]);const z=model.state(i,0);show(rotorPlate(i),["r₁ + r₂ = d","m₁r₁ = m₂r₂","I = m₁r₁² + m₂r₂²",('I = μd² = '+fm(z.I,3))],["两臂之和固定。","质心的定义。","分别算两端对转动惯量的贡献。","消去两臂，示例取 d 为一。"]);break}
 case 16:{value("转动量子数 J");;show(levels(i),["H = −ℏ²Λ/(2I)","−ΛY = J(J + 1)Y","E = ℏ²J(J + 1)/(2I)",('E / B = '+i*(i+1))],["固定距离，把常数势能取为零。","使用角度方程。","比较能量本征方程的系数。","此处 B 表示能量单位 ℏ²/(2I)。"]);break}
 case 17:{options(...["1∶1","1∶2","1∶4"]);const z=model.state(i,0);show(levels(1,z.I/.5),["ΔE = E(J+1) − E(J)","(J+1)(J+2) − J(J+1) = 2(J+1)","ΔE = ℏ²(J+1)/I",('第一道能隙比 '+fm(.5/z.I,3))],["比较同一转子相邻两级。","消去共同项。","间隔随 J 增大。","取 J 为零，与两球等重时的间隔相比。"]);break}
 case 18:{value("转动量子数 J");;show(levels(i),[('J = '+i),('最小 m = '+(-i)),('最大 m = '+i),('g = 2J + 1 = '+(2*i+1))],["图中的橙线只代表一个能量。","从负 J 开始。","逐一加到正 J。","两个端点都要计入。"]);break}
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
 const pretty=s=>s.replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
