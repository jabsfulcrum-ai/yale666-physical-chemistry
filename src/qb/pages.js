const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QB,modes=["基态","第二态","第三态"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'n = '+z.n+'　/　箱宽比 '+fm(z.L,2)+'　/　内部节点 '+(z.n-1)+' 个')
}
function lab(){
 return box(status('观察','势箱驻波演示台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="势箱驻波演示台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','切换驻波的半波数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'箱宽从参考值增至两倍')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('上排看波函数，下排看概率密度。拖动右壁比较不同宽度下的定态，能量以参考箱的基态为单位。'))
}

const predictions=[["箱内势能为零，粒子能取零能量吗？","不能","零能解无法同时满足两端为零和归一化。",7],["波函数取负值，概率密度也能为负吗？","不能","概率密度等于波函数的模平方，最小为零。",9],["一个能量能对应多个独立状态吗？","能","立方箱的第一激发能级有三重简并。",16]]
const quizzes=[["固定量子数，箱宽加倍，动能减半。",false,"能量与箱宽平方成反比，降至四分之一。",12],["第三态在箱内有两个节点。",true,"三个半波之间有两个内部零点。",9],["数平动状态时，同能量的独立态只算一次。",false,"独立状态要分别计入。",19]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["窄箱","宽箱"]);;show(trace(1,i+1),["0 < x < a","V = 0","箱外 V → ∞","ψ(0) = ψ(a) = 0"],["坐标原点放在左壁。","箱底为能量零点。","箱外波函数为零。","两端也为零。"]);break}
 case 5:{options(...["一个半波","两个半波"]);;show(trace(i+1),["H = p²/(2m) + V","p̂ = −iℏ d/dx","−ℏ²ψ″/(2m) = Eψ","ψ″ + k²ψ = 0"],["写出经典哈密顿量。","代入动量算符。","箱内势能为零。","取 k = √(2mE)/ℏ。"]);break}
 case 6:{options(...["复指数","三角函数"]);;show(flow(COPY[p-1].title,["两种通解","代入左端坐标","消去一个系数","只剩正弦项"],n),[(i?'ψ = C sin(kx) + D cos(kx)':'ψ = A exp(ikx) + B exp(−ikx)'),(i?'ψ(0) = D':'ψ(0) = A + B'),(i?'D = 0':'B = −A'),(i?'ψ = C sin(kx)':'ψ = 2iA sin(kx)')],["两种表示等价。","左壁要求零值。","只剩一个独立系数。","振幅还有待归一化。"]);break}
 case 7:{options(...["1","1.5","2"]);const t=1+i/2;show(trace(t),["ψ(a) = C sin(ka)",('ka = '+t+'π'),('sin(ka) = '+(i===1?'−1':'0')),(i===1?'舍去此解':'k = nπ/a，n ≥ 1')],["振幅不能全为零。","用半波数试探。","检验右壁。","复指数形式等价于 exp(2ika) = 1，且 k 非零。"]);break}
 case 8:{value("箱宽比");;show(trace(2,i),["ψ = C sin(nπx/a)","∫ sin²(nπx/a) dx = a/2","C²a/2 = 1",('C = √(2/a) ≈ '+fm(Math.sqrt(2/i),3))],["取实数正振幅。","积分从零到 a。","总概率等于一。","长度以参考箱宽为单位。"]);break}
 case 9:{options(...["第一态","第二态","第三态"]);;show(trace(i+1),[('n = '+(i+1)),"ψ = √(2/a) sin(nπx/a)","ρ = ψ* ψ",('内部节点数 '+i)],["从左向右数半波。","观察正负交替。","平方模去掉符号。","零点满足 x = ja/n，j 从 1 到 n − 1。"]);break}
 case 10:{value("探测比例");const f=t=>t-Math.sin(4*Math.PI*t)/(4*Math.PI),g=graph('累积概率','b / a','P',0,1,0,1);show(g.draw(g.series(f)+g.point(i,f(i)),'斜率与探测终点处的密度成正比'),["t = b/a","ρ = (2/a) sin²(2πx/a)","P = t − sin(4πt)/(4π)",('P = '+fm(f(i),4))],["探测从零到 b。","选取第二态。","利用二倍角公式积分。","向右扩展区间，概率不会减少。"]);break}
 case 11:{options(...["第一态","第二态","第三态"]);;show(level(i+1,1),["E = ℏ²k²/(2m)","k = nπ/a","E = n²h²/(8ma²)",('E / E₁ = '+(i+1)**2)],["能量取决于波数平方。","代入边界条件。","约去 π。","能量从一个单位起跳。"]);break}
 case 12:{value("箱宽比");;show(level(2,i),["ΔE = E₃ − E₂","3² − 2² = 5","ΔE = 5h²/(8ma²)",('相对能隙 '+fm(5/i**2,3))],["选第二态到第三态。","一般式为 2n + 1。","保留共同因子。","单位固定为参考箱基态能量。"]);break}
 case 13:{options(...["沿 x","沿 y","沿 z"]);const s=['X','Y','Z'][i];show(cube([0,1,2].map(j=>1+(i===j))),["ψ = XYZ",('该方向二阶导项 ∝ '+s+'″'),('除以 ψ 后得到 '+s+'″/'+s),"E = E_x + E_y + E_z"],["每个因子只含一个坐标。","另两个因子不变。","每项乘 −ℏ²/(2m) 后等于分能量。","坐标彼此独立。"]);break}
 case 14:{options(...["沿 x","沿 y","沿 z"]);const q=['x','y','z'][i],a=['a','b','c'][i];show(cube([1,1,1]),[('选取 '+q+' 方向'),('边长 '+a+'，量子数取 1'),('因子 √(2/'+a+') sin(π'+q+'/'+a+')'),"ψ = XYZ"],["以三维基态为例。","两个端点的函数值为零。","每一维分别归一化。","三个振幅相乘得到 √(8/abc)。"]);break}
 case 15:{options(...["111","211","221"]);const v=[1+(i>0),1+(i>1),1];show(cube(v),["E₀ = h²/(8ma²)","E/E₀ = n₁² + n₂² + n₃²",('平方和 '+v.map(x=>x*x).join(' + ')),('E/E₀ = '+(3+3*i))],["此处 E₀ 是一维基准。","立方体三条边等长。","代入三元组。","长方体应把各项分别除以对应边长的平方再乘 h²/(8m)。"]);break}
 case 16:{value("横向伸长比");const a=4/i**2+2,b=1/i**2+5;show(bars('三个独立态',['211','121','112'],[a,b,b],6,'相对能量',3,0),[('x 轴长度比 '+fm(i,2)),('E(211) = '+fm(a,3)),('E(121) = E(112) = '+fm(b,3)),(i===1?'三重简并':'这一组三态分为两组')],["其余两边不变。","第一项随长度改变。","交换 y 和 z 没有影响。","只比较列出的三个态。"]);break}
 case 17:{options(...["可分离","有耦合"]);;show(flow(COPY[p-1].title,["检查变量依赖","试写乘积","看能否拆成两项","确认适用条件"],n),[(i?'H = H₁ + H₂ + λxy':'H = H₁ + H₂'),"ψ = u(x)v(y)",(i?'多出 λxy 项':'Hψ = E₁uv + E₂uv'),(i?'不能按原坐标直接分离':'E = E₁ + E₂')],["两项分别只含各自变量，耦合档 λ 非零。","尝试构造乘积态。","逐项作用。","只有分离后才能这样直接相加。"]);break}
 case 18:{value("温度 / K");const f=t=>1.5*1.3807*t/100,g=graph('氩原子','T / K','平均能量 / 10⁻²¹ J',100,500,0,12);show(g.draw(g.series(f)+g.point(i,f(i)),'单原子理想气体的平动平均能量'),["m = M / N_A","m ≈ 6.634 × 10⁻²⁶ kg","⟨E⟩ = 3kT/2",('上限 '+fm(f(i),3)+' × 10⁻²¹ J')],["摩尔质量用 kg/mol。","取氩的摩尔质量 0.039948 kg/mol。","k 是玻尔兹曼常数。","固定温度确定计数上限。"]);break}
 case 19:{value("示意半径");let count=0;for(let a=1;a<=i;a++)for(let b=1;b<=i;b++)for(let c=1;c<=i;c++)if(a*a+b*b+c*c<=i*i)count++;show(octant(i),["E ≤ 3kT/2","n₁² + n₂² + n₃² ≤ r²","r² = 12ma²kT/h²",('示意球内合计 '+count+' 态')],["选定能量上限。","代入立方箱能量。","三维半径为无量纲数。","图示一个截面，数值统计所有正整数层。"]);break}
 case 20:{value("温度 / K");const r=t=>.1*Math.sqrt(12*6.634e-26*1.3807e-23*t)/6.626e-34/1e9,f=t=>Math.PI*r(t)**3/600,g=graph('格点体积估算','T / K','状态数 / 10²⁹',100,500,0,8);show(g.draw(g.series(f)+g.point(i,f(i)),'容积不变，状态数近似正比于 T 的 3/2 次方'),["r = a√(12mkT)/h",('r ≈ '+fm(r(i),3)+' × 10⁹'),"M ≈ (4πr³/3) / 8",('M ≈ '+fm(f(i),3)+' × 10²⁹')],["使用一升立方容器。","半径用量子数计。","只保留正八分球。","格点很密时才适合用体积代替数点。"]);break}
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
