const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QC,modes=["1kg","2kg","4kg"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'周期 '+fm(Math.PI*Math.sqrt(z.m),3)+' s　/　已过 '+fm(z.u*Math.PI*Math.sqrt(z.m),3)+' s　/　总能量 20 mJ')
}
function lab(){
 return box(status('观察','弹簧振子能量台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="弹簧振子能量台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','更换滑块质量')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'沿一个完整振动周期移动')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('固定劲度系数 4 N/m、振幅 10 cm。每次都演示一个周期，各档实际用时请读周期表。'))
}

const predictions=[["滑块在哪里速率最大？","平衡点","这里势能最小，动能最大。",6],["弹簧不变，滑块质量变成四倍，周期怎样变？","加倍","周期与质量的平方根成正比。",5],["谐振子相邻能级间距相同吗？","相同","间隔都为 hν₀。",13]]
const quizzes=[["经典弹簧的机械能与振幅成正比。",false,"机械能正比于振幅的平方。",7],["量子谐振子的基态有一个节点。",false,"基态量子数为零，没有节点。",14],["经典转折点外可以有非零概率密度。",true,"波函数在禁区逐渐衰减。",15]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("位移 / cm");const f=x=>-.04*x,g=graph('回复力','x / cm','F / N',-10,10,-.4,.4);show(g.draw(g.series(f)+g.point(i,f(i)),'直线斜率为负，位移先换成米'),["F = −kx","m x″ = −kx",('x = '+fm(i/100,3)+' m'),('F = '+fm(f(i),3)+' N')],["k 取 4 N/m。","应用牛顿第二定律。","从平衡位置量起。","正值指向右侧。"]);break}
 case 5:{options(...["1 kg","2 kg","4 kg"]);const m=2**i;show(osc(.25,m),["x = A sin(ωt + φ)","x″ = −ω²x","ω = √(k/m) = 2πν₀",('周期 '+fm(Math.PI*Math.sqrt(m),3)+' s')],["初相位由初始条件决定。","两次求导。","比较运动方程的系数。","周期为 2π/ω。"]);break}
 case 6:{value("周期比例");const f=t=>20*Math.sin(2*Math.PI*t)**2,g=graph('能量交换','周期比例','能量 / mJ',0,1,0,24);show(g.draw(g.series(f,signal)+g.series(t=>20-f(t))+g.series(t=>20,rule)+g.point(i,f(i)),'橙线表示势能，另一条波形表示动能'),["V = kx²/2","T = mẋ²/2",('V = '+fm(f(i))+' mJ'),('T = '+fm(20-f(i))+' mJ')],["平衡位势能为零。","速度与位移相差四分之一周期。","势能正比于正弦平方。","动能正比于余弦平方。"]);break}
 case 7:{value("振幅 / cm");const f=x=>.2*x*x,g=graph('机械能','A / cm','E / mJ',0,20,0,80);show(g.draw(g.series(f)+g.point(i,f(i)),'振幅与单个时刻的位移是两个量'),["E = T + V","E = kA²(cos²ωt + sin²ωt)/2","E = kA²/2",('E = '+fm(f(i))+' mJ')],["无耗散时守恒。","代入运动方程的解。","平方和恒为一。","固定 k 为 4 N/m。"]);break}
 case 8:{options(...["经典","量子"]);;show(flow(COPY[p-1].title,["动能与势能","代入动量","写出方程","明确求解目标"],n),["H = p²/(2m) + kx²/2",(i?'p̂ = −iℏ d/dx':'p = mẋ'),(i?'−ℏ²ψ″/(2m) + Vψ = Eψ':'m x″ = −kx'),(i?'求 ψ 和 E':'求 x(t)')],["势能相同。","位置表象下动量变成算符。","量子方程针对定态。","两种解描述不同物理量。"]);break}
 case 9:{options(...["基态","第一激发态","第二激发态"]);;show(spectrum(i),["ℓ = √(ℏ/(mω))","ξ = x/ℓ","K = 2E/(ℏω)","ψ″ = (ξ² − K)ψ"],["尺度 ℓ 有长度量纲。","对 x 求两次导数多出 1/ℓ²。","定义无量纲能量参数。","此处改为对 ξ 求导，橙线标出所选能级。"]);break}
 case 10:{value("坐标 ξ");const f=x=>Math.exp(-x*x/2),g=graph('高斯因子','ξ','相对振幅',-4,4,0,1);show(g.draw(g.series(f)+g.point(i,f(i)),'远离中心后高斯因子迅速减小'),["ξ² ≫ K","ψ″ ≈ ξ²ψ","ψ = H exp(−ξ²/2)",('衰减因子 '+fm(f(i),5))],["只在足够远处作近似。","比较最高次项。","把剩余形状交给 H。","此处只画高斯部分。"]);break}
 case 11:{options(...["v = 0","v = 1","v = 2"]);;show(spectrum(i,1),["H″ − 2ξH′ + (K − 1)H = 0","K − 1 = 2v",('K = '+(2*i+1)),('E / hν₀ = '+(i+.5))],["将乘积代入并约去指数项。","最高次项必须相消。","非负整数 v 给出允许的 K。","用 K 的定义换回能量。"]);break}
 case 12:{value("阶数 v");const h=['1','2ξ','4ξ² − 2','8ξ³ − 12ξ','16ξ⁴ − 48ξ² + 12'];show(spectrum(i,1),["H₀ = 1，H₁ = 2ξ","H(n+1) = 2ξH(n) − 2nH(n−1)",('H('+i+') = '+h[i]),"ψ = N H exp(−ξ²/2)"],["括号里的整数表示阶数。","导数关系为 H′(n) = 2nH(n−1)。","逐阶代入。","按 ξ 归一化时，N 为 π 的负四分之一次方除以 √(2 的 v 次方乘 v!)。"]);break}
 case 13:{value("量子数 v");;show(spectrum(i),["E = (v + 1/2)hν₀",('本级 '+(i+.5)+' hν₀'),('上一级 '+(i+1.5)+' hν₀'),"ΔE = hν₀"],["振动量子数从零起。","最低能量不为零。","量子数加一。","间隔与量子数无关。"]);break}
 case 14:{value("量子数 v");;show(spectrum(i,1),[('v = '+i),(i%2?'ψ(−ξ) = −ψ(ξ)':'ψ(−ξ) = ψ(ξ)'),('节点数 '+i),"ρ(−ξ) = ρ(ξ)"],["观察图中的过零点。","奇数态反对称，偶数态对称。","不计远处的渐近衰减。","取平方模后左右对称。"]);break}
 case 15:{value("量子数 v");;show(spectrum(i,2),["V / hν₀ = ξ²/2","E / hν₀ = v + 1/2",('转折点 ξ = ±'+fm(Math.sqrt(2*i+1),3)),"ρ = ψ* ψ"],["势能为抛物线。","选定一个定态。","令势能等于总能量。","观察虚线外的曲线与横轴之间的面积。"]);break}
 case 16:{options(...["轻轻","轻重","重重"]);const a=[1,1,2][i],b=[1,2,2][i],m=a*b/(a+b);show(bars('相对振动频率',['轻轻','轻重','重重'],[1,Math.sqrt(.75),Math.SQRT1_2],1,'轻原子质量取一，重原子取二',3,i),["x = r − rₑ","μ = m₁m₂/(m₁ + m₂)",('折合质量 '+fm(m,4)),('频率比 '+fm(Math.sqrt(.5/m),4))],["rₑ 是平衡键长。","只讨论两原子的相对振动。","质量采用同一相对单位。","用 ν₀ = √(k/μ)/(2π)，以两个轻原子为基准。"]);break}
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
  const text=row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
