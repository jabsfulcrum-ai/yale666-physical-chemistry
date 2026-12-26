const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QA,modes=["相位0","相位π/2","相位π"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'θ = '+fm(z.u*90,1)+'°　/　单次示意只亮一个能级　/　均值按相对能量单位表示')
}
function lab(){
 return box(status('观察','两能级测量演示仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="两能级测量演示仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变两个概率幅的相对相位')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'混合角由零增加到九十度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('停在半程，比较三档相位。能量只有 1 和 4 两个可能值，灯的次序是可回放的抽样示意。'))
}

const predictions=[["能同时精确指定粒子的位置和同方向动量吗？","不能","这两个算符不对易，存在不确定度下限。",20],["能把波函数本身当作概率吗？","不能","平方模给出密度，积分才是概率。",7],["两个等概率能级能得到不属于能谱的平均值吗？","能","两个可能结果的加权平均可以在它们之间。",22]]
const quizzes=[["归一化波函数的平方模在全空间的积分为一。",true,"所有位置的总概率为一。",8],["乘以 x 和对 x 求导的先后次序可以随意交换。",false,"乘积求导会多出原函数。",14],["能量本征态下，能量期望值就是相应的本征值。",true,"作用能量算符后，本征值可以提出积分。",21]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("时间 / s");const f=x=>.5*x*x+.5*x,g=graph('恒力','t / s','位置 / m',0,4,0,10);show(g.draw(g.series(f)+g.point(i,f(i)),'初速度为 0.5 m/s'),["m d²x/dt² = F","p = Ft + p₀","x = Ft²/(2m) + p₀t/m + x₀",('x = '+fm(f(i))+' m')],["牛顿第二定律。","第一次积分给出动量。","将速度对时间积分。","代入初值，得到确定的位置。"]);break}
 case 5:{value("粒子数");;show(bars('状态分量',['位置','动量','合计'],[3*i,3*i,6*i],60,'分量个数',0),[('位置坐标 '+3*i+' 个'),('动量分量 '+3*i+' 个'),('合计 '+6*i+' 个'),"E = V + Σ pᵢ²/(2mᵢ)"],["位置向量每个有三个分量。","每个动量向量也有三个。","取无约束的经典系统。","这里 pᵢ² 表示第 i 个动量向量模的平方。"]);break}
 case 6:{options(...["一个粒子","两个粒子"]);;show(flow(COPY[p-1].title,["选择坐标表象","每个粒子三个坐标","再给出时间","状态用一个函数表示"],n),[('N = '+(i+1)),('空间坐标数 '+3*(i+1)),(i?'Ψ(t,r₁,r₂)':'Ψ(t,r₁)'),"ρ = Ψ* Ψ"],["暂不讨论自旋。","每一个 r 代表一组三个坐标。","复数函数同时依赖所有粒子坐标。","星号表示复共轭。"]);break}
 case 7:{value("区间上限");const p=i-Math.sin(2*Math.PI*i)/(2*Math.PI);show(probability(i),["ψ = √2 sin(πx)","ρ = 2 sin²(πx)","P = ∫ ρ dx　从 0 到 b",('P = '+fm(p,4))],["区间为零到一。","波峰处密度为二。","阴影面积随上限变化。","公式为 b − sin(2πb)/(2π)。"]);break}
 case 8:{value("系数 A");const g=graph('波函数','x','ψ',0,1,0,2);show(g.draw(g.series(x=>i*Math.sin(Math.PI*x))+g.series(x=>Math.SQRT2*Math.sin(Math.PI*x),signal),'橙线是归一化后的波形'),["ψ = A sin(πx)","∫ sin²(πx) dx = 1/2",('全区间积分 A²/2 = '+fm(i*i/2,3)),"A取正时应为 √2"],["限定在单位区间。","积分从零到一。","先算当前的平方模积分。","再除以范数，形状不变。"]);break}
 case 9:{options(...["0","π/2","π"]);const t=['1','i','−1'][i];show(phaseDisk(i),[('相位因子 c = '+t),"Ψ′ = c Ψ","Ψ′* Ψ′ = c* c Ψ* Ψ","ρ′ = ρ"],["把所有分量一起旋转。","c 与位置无关。","复共轭相乘留下模的平方。","整体相位与只改一个分量的相对相位不同。"]);break}
 case 10:{options(...["自由粒子","弹性势"]);;show(flow(COPY[p-1].title,["给定初态","构造动能算符","加入势能","按薛定谔方程演化"],n),["iℏ ∂Ψ/∂t = ĤΨ","Ĥ = −ℏ² ∂²/(2m ∂x²) + V",(i?'V = kx²/2':'V = 0'),"ℏ = h / (2π)"],["左边给出波函数的时间变化。","右边的算符作用在波函数上。","改变势能，相应的演化也会改变。","约化普朗克常量是基本尺度。"]);break}
 case 11:{options(...["0","π/2","π"]);;show(phaseDisk(i===1?1:i),["Ψ = T(t) ψ(r)","iℏ T′/T = (Ĥψ)/ψ = E","Ĥψ = Eψ","T(t) = exp(−iEt/ℏ)"],["要求哈密顿算符不显含时间。","在可除处，时间函数与空间函数独立，故等于常数。","空间方程决定允许能量。","图中选择时间因子的相位。其模始终为一。"]);break}
 case 12:{options(...["乘坐标","一阶导","二阶导"]);;show(operatorTest(i),["u = x²",(['X u = x u','D u = du/dx','D²u = D(Du)'][i]),(['X u = x³','D u = 2x','D²u = 2'][i]),"输入和输出都是函数"],["横轴表示同一个 x。","算符规定对输入做什么。","比较输出波形。","常数也是函数。"]);break}
 case 13:{options(...["求导","平方"]);;show(flow(COPY[p-1].title,["取 u = x 和 v = x²","先加再作用","分别作用再相加","比较两个结果"],n),[(i?'A(u) = u²':'A(u) = du/dx'),(i?'A(u+v) = (x+x²)²':'A(u+v) = 1+2x'),(i?'Au+Av = x²+x⁴':'Au+Av = 1+2x'),(i?'多出 2x³，非线性':'求导满足线性')],["这里先比较加法。","对整个和作用。","再分别作用。","一般还要求 A(cu+dv) = cAu+dAv。"]);break}
 case 14:{options(...["u = x","u = x²"]);;show(flow(COPY[p-1].title,["比较 DX 与 XD","展开乘积求导","再减去后一个结果","差是原函数"],n),["D(Xu) = u + xDu","X(Du) = xDu","(DX − XD)u = u",(i?'3x² − 2x² = x²':'2x − x = x')],["右侧的 X 先作用。","先求导就不会对外面的 x 求导。","两个次序差一个恒等算符。","切换例子验证差值。"]);break}
 case 15:{options(...["x 方向","y 方向","z 方向"]);const t='xyz'[i];show(flow(COPY[p-1].title,["选定分量","动量对应偏导","连续作用两次","除以两倍质量"],n),[('q = '+t),('p̂ = −iℏ ∂/∂'+t),('p̂² = −ℏ² ∂²/∂'+t+'²'),('动能项 −ℏ² ∂²/(2m ∂'+t+'²)')],["三个方向分别处理。","偏导时其余变量保持不变。","虚数单位的平方为负一。","各分量相加得到总动能。"]);break}
 case 16:{options(...["单粒子","多粒子"]);;show(flow(COPY[p-1].title,["先写经典能量","用动量算符替换","合并三个二阶偏导","加势能乘法项"],n),["H = K + V","∇² = ∂²/∂x² + ∂²/∂y² + ∂²/∂z²",(i?'K̂ = −Σ ℏ²∇ⱼ²/(2mⱼ)':'K̂ = −ℏ²∇²/(2m)'),"ĤΨ = K̂Ψ + VΨ"],["经典动能是动量平方除以两倍质量。","三个二阶偏导的和记为拉普拉斯算符。","多粒子时每个算符对自己的坐标作用。","总势能只加一次。"]);break}
 case 17:{options(...["x 分量","y 分量","z 分量"]);const t='xyzxy',a=t[i],b=t[i+1],c=t[i+2];show(flow(COPY[p-1].title,["位置叉乘动量","选定分量","动量改为偏导","保留左右次序"],n),["L = r × p",('L_'+a+' = '+b+'p_'+c+' − '+c+'p_'+b),('D_'+c+' = ∂/∂'+c),('L̂_'+a+' = −iℏ('+b+'D_'+c+' − '+c+'D_'+b+')')],["先按右手系确定叉积顺序。","下标循环轮换。","D 表示相应坐标偏导。","算符作用在其右侧的波函数上。"]);break}
 case 18:{options(...["n = 1","n = 2","n = 3"]);;show(eigenWave(i),[('u = sin('+(i+1)+'πx)'),"A = −d²/dx²",('Au = '+(i+1)**2+'π² u'),('λ = '+(i+1)**2+'π²')],["函数在两个端点为零。","取负二阶导。","输出正比于原函数。","本征值是常数，不是新函数。"]);break}
 case 19:{options(...["实数","正交"]);;show(flow(COPY[p-1].title,["用内积表示厄米条件","代入本征方程","比较两侧系数","应用归一或不同本征值"],n),["⟨u,Av⟩ = ⟨Au,v⟩",(i?'Au = λu，Av = μv':'取 v = u，Au = λu'),(i?'(μ − λ) ⟨u,v⟩ = 0':'λ⟨u,u⟩ = λ*⟨u,u⟩'),(i?'μ ≠ λ 时 ⟨u,v⟩ = 0':'λ = λ*')],["内积第一项取复共轭。","先检验单个本征值为实。","正交性推导用到本征值为实。","不同本征值的本征函数互相正交。"]);break}
 case 20:{options(...["位置与动量","角动量"]);;show(flow(COPY[p-1].title,["先选两个物理量","比较算符次序","看对易子是否为零","判断能否选共同本征态"],n),[(i?'A = L̂²，B = L̂_z':'A = X，B = p̂_x'),"[A,B] = AB − BA",(i?'[L̂²,L̂_z] = 0':'[X,p̂_x] = iℏ I'),(i?'可选共同本征态':'Δx Δp ≥ ℏ/2')],["按给定轴选取分量。","对易子为两种次序的差。","I 表示恒等算符。","不确定度是同一态下的统计散布。"]);break}
 case 21:{value("振幅倍数");;show(bars('范数怎样约掉',['分母','分子'],[i*i,4*i*i],36,'本征值取四',2),["⟨O⟩ = ∫ψ* Ôψ dτ / ∫ψ*ψ dτ","Ôψ = 4ψ",('分子与分母之比 '+fm(4*i*i)+' / '+fm(i*i)),"⟨O⟩ = 4"],["对全空间积分。","这里选取本征态。","改动振幅使两个积分乘相同倍数。","非零倍数不影响期望值。"]);break}
 case 22:{value("混合角 / °");const z=model.state(0,i/90);show(distribution(0,i/90),["ψ = c₁u₁ + c₂u₂",('P₁ = cos²θ = '+fm(z.p1,4)),('P₂ = sin²θ = '+fm(z.p2,4)),('⟨E⟩ = P₁ + 4P₂ = '+fm(z.mean,4))],["两本征态正交归一，系数平方模之和为一。","能量一对应第一项。","能量四对应第二项。","相位改变不影响这两个概率。"]);break}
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
