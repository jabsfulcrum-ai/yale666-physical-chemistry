const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UC,modes=["25nm","50nm","100nm"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'粒子半径 '+z.r+' nm　/　单轴均方根位移 '+fm(z.rms,3)+' μm')
}
function lab(){
 return box(status('观察','布朗位移观测仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="布朗位移观测仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择球形粒子的半径')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'观测时长')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('水浴 298.15 K，黏度 0.001 Pa·s。折线连接离散采样点，各档共用模拟增量，右表为理论统计值。'))
}

const predictions=[["粒子沿一条轴运动，能折返并越过起点吗？","能","布朗运动的方向会随机改变。",4],["时间增至四倍，单轴均方根位移能增至四倍吗？","不能","它与时间的平方根成正比，只增至两倍。",5],["沉降平衡时，底部浓度能更高吗？","能","向上的扩散抵消了向下的沉降。",12]]
const quizzes=[["浓度梯度为零，热运动就停止。",false,"只是没有扩散净通量。",7],["同温同介质下球粒半径加倍，扩散系数减半。",true,"D 与半径成反比。",8],["用球形公式一定得到未溶剂化的真实半径。",false,"所得是水动力学等效半径。",11]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["25nm","50nm","100nm"]);;show(trackUC(i,.75),["记录初位置","间隔取样","向固定轴投影","Δx = x末 − x初"],["按同一时钟采样。","二维图只是一种投影。","可向任一边。","端点差与走过的路程不同。"]);break}
 case 5:{value("时长 / s");const z=model.state(1,i/10);show(rmsUC(i,1),["⟨Δx⟩ = 0","⟨Δx²⟩ = RTt/(3Lπηr)","xᵣₘₛ = √⟨Δx²⟩",('典型位移 '+fm(z.rms)+' μm')],["无漂移，取总体平均。","单轴统计。","恢复长度量纲。","固定半径 50 nm。"]);break}
 case 6:{options(...["54nm","104nm"]);const a=i?[2.9,2.9]:[5.3,5.4];show(goldUC(i),["Δt = 4.44 s",('直径 '+(i?104:54)+' nm'),('实测 '+a[0]+' μm'),('理论 '+a[1]+' μm')],["表中第三行。","半径为直径的一半。","点为测量值。","线依次连接表中理论值。"]);break}
 case 7:{options(...["左浓","均匀","右浓"]);;show(flow(COPY[p-1].title,["固定横截面积 A","取向右为正",(['梯度为负','梯度为零','梯度为正'][i]),(['向右净扩散','无净扩散','向左净扩散'][i])],n),["J = −D dc/dx","dn/dt = JA","D 的单位 m²/s",(['dn/dt 为正','dn/dt 为零','dn/dt 为负'][i])],["菲克第一定律。","通量乘面积。","D 取正值。","没有整体对流。"]);break}
 case 8:{options(...["25nm","50nm","100nm"]);const z=model.state(i,1);show(bars('同温同黏度',['25 nm','50 nm','100 nm'],[0,1,2].map(m=>model.state(m,1).D),9,'D / (μm²/s)',3,i),["阻力系数 6πηr","k = R / L","D = kT/(6πηr)",('D = '+fm(z.D,3)+' μm²/s')],["低雷诺数球粒。","将摩尔量改为单粒量。","模型温度 298.15 K。","平方米换成平方微米。"]);break}
 case 9:{value("时长 / s");const z=model.state(0,i/10);show(rmsUC(i,0),["⟨Δx²⟩ = 2Dt",('均方位移 '+fm(z.rms**2)+' μm²'),"D = ⟨Δx²⟩/(2t)",('D = '+fm(z.rms**2/(2*i),3)+' μm²/s')],["对比两式。","半径 25 nm。","两边除以两倍时间。","取理论均方值作自检。"]);break}
 case 10:{options(...["25nm","50nm","100nm"]);const z=model.state(i,1),m=4*Math.PI/3*2000*(z.r*1e-9)**3;show(massUC(i),["r = RT/(6LπηD)",('r = '+z.r+' nm'),"m = 4πρr³/3",('m = '+fm(m*1e18,3)+' × 10⁻¹⁸ kg')],["反解半径。","换算时 D 用国际单位。","例取 ρ 为 2000 kg/m³。","保持单位一致。"]);break}
 case 11:{options(...["25nm","50nm","100nm"]);const z=model.state(i,1),M=4*Math.PI/3*2000*(z.r*1e-9)**3*6.02214e23;show(massUC(i),["M = Lm","M = (4πρL/3)r³","M ∝ D⁻³",('M ≈ '+fm(M/1e6,3)+' × 10⁶ kg/mol')],["每摩尔有 L 个粒子。","代回球体体积。","保持温度、密度与黏度。","沿用上幕假想均一球粒。"]);break}
 case 12:{options(...["较重","等密度","较轻"]);;show(profileUC(1-i,1),["Δρ = ρ − ρ₀",(['沉降向下','浮力抵消重力','上浮'][i]),(['扩散向上','分布均匀','扩散向下'][i]),"J总 = 0"],["比较粒子与介质密度。","判断有效重力。","浓度梯度驱动扩散。","动态平衡。"]);break}
 case 13:{value("无量纲高度");;show(profileUC(1,i),["M′ = M(1 − ρ₀/ρ)","d ln C = −M′g dh/(RT)","ln(C₂/C₁) = −M′gΔh/(RT)",('C₂ / C₁ = '+fm(Math.exp(-i),4))],["考虑浮力。","等温稀体系。","从下层积分到上层。","横轴以 M′gΔh/(RT) 表示高度。"]);break}
 case 14:{options(...["一倍","两倍","四倍"]);;show(profileUC(2**i,Math.LN2/2**i),["C₂/C₁ = 1/2","M′gΔh = RT ln 2","Δh ∝ 1/M′",('半减高度比 '+fm(1/2**i))],["以较重粒子为例。","取对数。","同温同重力。","相对于首档。"]);break}
 case 15:{value("高度差 / m");const k=.032*9.81/(8.314*298.15);show(constUC(i),["p₂/p₁ = C₂/C₁","ln(p₂/p₁) = −MgΔh/(RT)","M = 0.032 kg/mol",('氧分压比 '+fm(Math.exp(-k*i),4))],["等温理想气体。","氧气单独计算分压。","25 ℃。","约升高 5.47 km 减半。"]);break}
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
