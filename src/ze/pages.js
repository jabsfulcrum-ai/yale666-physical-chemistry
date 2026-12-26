const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZE,modes=["NO","Cl₂","I₂"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'振动特征温度 '+z.theta+' K　/　基态概率 '+fm(100/z.q0,3)+'%')
}
function lab(){
 return box(status('观察','振动配分温标仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="振动配分温标仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择双原子分子')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'温度从 200 K 调到 600 K')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('停在四分之一处比较 300 K。qᵥ 保留零点能，qᵥ⁰ 把振动基态取作零，两者表示同一套振动能级。'))
}

const predictions=[["改取基态为零，能改变粒子的平衡占据比例吗？","不能","同一个平移因子在分子和分母中抵消。",7],["同核双原子的转动能直接套用异核高温式吗？","不能","还要除以对称数二。",15],["一个振动模式的配分函数能小于一吗？","能","保留零点能时，低温下每项都可能很小。",20]]
const quizzes=[["独立运动的配分函数相加得到总配分函数。",false,"能量相加，指数因子相乘，各项独立求和。",5],["宏观容器中的平动配分函数与体积成正比。",true,"三方向的长度相乘得到体积。",10],["电子处在基态时，基态取零的电子配分函数必为一。",false,"还要看电子基态的简并度。",22]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23","24":"set24"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["0.5 kT","1 kT","2 kT"]);const x=[.5,1,2][i],a=1+Math.exp(-x),b=1+Math.exp(-.5)+Math.exp(-1);show(factorE(i),["ε = ε_A + ε_B","g = g_A g_B",('q_A = '+fm(a,4)+'，q_B = '+fm(b,4)),('q = '+fm(a*b,4))],["第一种运动的激发能可以改变。","独立选择的态数相乘。","分别求两组权重的和。","可直接对照图中的六项。"]);break}
 case 5:{options(...["平动","转动","振动"]);;show(flow(COPY[p-1].title,["总能量分解","简并度分解","各指标独立求和","五个配分函数相乘"],n),["ε = εₜ + εᵣ + εᵥ + εₑ + εₙ","g = gₜ gᵣ gᵥ gₑ gₙ",(['qₜ = Σ gₜ exp(−εₜ/kT)','qᵣ = Σ gᵣ exp(−εᵣ/kT)','qᵥ = Σ gᵥ exp(−εᵥ/kT)'][i]),"q = qₜ qᵣ qᵥ qₑ qₙ"],["忽略各类运动的耦合。","只数当前组合。","依次对各运动自己的能级求和。","多重求和按分配律拆成乘积。"]);break}
 case 6:{value("基态能量比");const g=graph('能量参照','ε₀ / kT','q / q⁰',0,5,0,1,5,4);show(g.draw(g.series(t=>Math.exp(-t))+g.point(i,Math.exp(-i)),'图中只示基态能量非负的情形'),["εᵢ⁰ = εᵢ − ε₀","q = exp(−ε₀/kT) q⁰","q⁰ = exp(ε₀/kT) q",('q / q⁰ = '+fm(Math.exp(-i),5))],["所有能量减同一常数。","把原能量写成相对能量加基态能。","移项得到反向换算。","原基态能为零时两者相等。"]);break}
 case 7:{value("温度 / K");const a=6.626e-34*5.602e13/(2*1.381e-23),f=t=>Math.exp(a/t),g=graph('NO 频率数据','T / K','qᵥ⁰ / qᵥ',250,500,0,225,5,3);show(g.draw(g.series(f)+g.point(i,f(i)),'例 9.5.1　/　按给定常数直接计算'),["εᵥ₀ = hν/2",('εᵥ₀ / kT = '+fm(a/i,4)),('qᵥ⁰ / qᵥ = '+fm(f(i),1)),"wᵢ⁰/q⁰ = wᵢ/q"],["谐振子基态有半份能量。","频率用每秒，温度用开尔文。","教材把中间指数舍入到 4.480，给出约 88.2。","wᵢ 代表含简并度的权重。"]);break}
 case 8:{options(...["x 方向","y 方向","z 方向"]);const a='abc'[i];show(flow(COPY[p-1].title,["从三元组开始","能量按三方向相加","把指数写成三个因子","每个正整数独立求和"],n),["qₜ = Σ exp(−εₜ/kT)",('A² = h²/(8mkT'+a+'²)'),('q_'+('xyz'[i])+' = Σ exp(−A²n²)'),"qₜ = q_x q_y q_z"],["此处按态求和。","a、b、c 分别为三个边长。","n 从一加到无穷。","可分别进行一维近似。"]);break}
 case 9:{value("参数 A");const sum=Array.from({length:150},(_,j)=>Math.exp(-((i*(j+1))**2))).reduce((x,y)=>x+y,0);show(gaussianE(i),["q_x = Σ exp(−A²n²)",('离散和 '+fm(sum,5)),"q_x ≈ ∫₀^∞ exp(−A²n²) dn",('积分 '+fm(Math.sqrt(Math.PI)/2/i,5))],["此处第一项 n 等于一。","示例累加到一百五十项。","A 很小时，漏算或多算的端点贡献相对较小。","高斯积分给出根号 π 除以 2A。"]);break}
 case 10:{value("体积比");const g=graph('平动配分函数','体积比','相对值',.5,3,0,3,5,3);show(g.draw(g.series(x=>x)+g.point(i,i),'保持温度和粒子质量不变'),["q_x ≈ a√(2πmkT)/h","qₜ = q_x q_y q_z","qₜ ≈ V(2πmkT/h²)³ᐟ²",('新旧比值 '+fm(i))],["把 A 的表达式代回。","三个方向的公式相似。","a、b、c 的乘积为 V。","只把体积乘所选倍数。"]);break}
 case 11:{value("温度 / K");const f=t=>1e-32*(2*3.14*6.634e-26*1.381e-23*t/(6.626e-34)**2)**1.5,g=graph('氩原子的平动','T / K','qₜ / 10²⁶',200,500,0,6,3,3);show(g.draw(g.series(f)+g.point(i,f(i)),'固定体积 10⁻⁶ m³'),["m = M/N_A = 6.634 × 10⁻²⁶ kg",('qₜ = '+fm(f(i),3)+' × 10²⁶'),"fₜ = qₜ¹ᐟ³",('fₜ = '+fm(Math.cbrt(f(i)*100),3)+' × 10⁸')],["按 39.948 克每摩尔换算。","圆周率按原例取 3.14。","三个自由度取几何平均。","与教材末位的微小差别来自舍入。"]);break}
 case 12:{value("温度比 T/Θᵣ");;show(rotorE(i),["Θᵣ = h²/(8π²Ik)","g_J = 2J + 1","w_J = g_J exp[−Θᵣ J(J+1)/T]","qᵣ = Σ w_J"],["Θᵣ 的量纲为温度。","考虑角动量取向。","随 J 增大，指数衰减逐渐占优势。","从 J 等于零算起。"]);break}
 case 13:{value("表中序号");const a=specE[i-1];show(tableE(i-1),[('所选 '+a[0]),('Θᵣ = '+a[1]+' K'),('Θᵥ = '+a[2]+' K'),('T/Θᵣ = '+fm(300/a[1],2))],["按原表顺序。","数值小有利于采用高温近似。","比较振动特征温度与实际温度。","这里只固定实际温度为 300 K。"]);break}
 case 14:{value("温度比 T/Θᵣ");const q=Array.from({length:180},(_,j)=>(2*j+1)*Math.exp(-j*(j+1)/i)).reduce((a,b)=>a+b,0);show(rotorE(i),[('量子求和 '+fm(q,5)),"x = J(J + 1)","dx = (2J + 1) dJ",('积分 T / Θᵣ = '+i)],["数值取前一百八十项。","仅在线形刚性转子高温近似下换成积分。","把简并度吸收入 dx。","指数函数从零积到无穷。"]);break}
 case 15:{options(...["CO","N₂"]);;show(symE(i),[('σ = '+(i+1)),"qᵣ ≈ T/(σΘᵣ)","qᵣ ≈ 8π²IkT/(σh²)","fᵣ = √qᵣ"],["先判能重合几次。","除去等价取向。","代回特征温度。","对两个转动自由度取几何平均。"]);break}
 case 16:{value("温度 / K");const f=t=>t/5.78,g=graph('氮分子的转动','T / K','qᵣ',200,400,0,80);show(g.draw(g.series(f)+g.point(i,f(i)),'按题给转动惯量取 Θᵣ 约 2.89 K'),["Θᵣ = h²/(8π²Ik) ≈ 2.89 K","σ = 2",('qᵣ ≈ '+fm(f(i),3)),('fᵣ ≈ '+fm(Math.sqrt(f(i)),3))],["给定转动惯量先换算特征温度。","氮气是同核双原子分子。","温度远高于特征温度。","配分函数无量纲。"]);break}
 case 17:{options(...["NO","Cl₂","I₂"]);const t=[2699,798,307][i];show(vibrE(t,300),["Θᵥ = hν/k","εᵥ = (v + 1/2)hν","qᵥ = Σ exp[−(v + 1/2)Θᵥ/T]",('首项 '+fm(Math.exp(-t/600),6))],["温度固定为 300 K。","振动量子数从零开始。","各级不简并。","取出所有项都有的因子。"]);break}
 case 18:{value("温度 / K");const x=Math.exp(-798/i);show(vibrE(798,i),[('x = exp(−Θᵥ/T) = '+fm(x,5)),"S = 1 + x + x² + …","(1 − x)S = 1",('qᵥ = √x/(1 − x) = '+fm(Math.sqrt(x)/(1-x),5))],["以氯分子为例。","把首项单独提出。","相邻两项错位相减。","放回首项根号 x。"]);break}
 case 19:{options(...["NO","Cl₂","I₂"]);const t=[2699,798,307][i],x=Math.exp(-t/300);show(vibrE(t,300),["qᵥ⁰ = exp(Θᵥ/2T) qᵥ","qᵥ⁰ = 1/(1 − x)",('qᵥ⁰ = '+fm(1/(1-x),6)),('基态概率 '+fm(100*(1-x),3)+'%')],["消去半个振动量子。","x 为相邻项的比。","各项从一开始累加。","以一除以新的配分函数。"]);break}
 case 20:{value("温度 / K");const x=Math.exp(-2699/i);show(vibrE(2699,i),[('Θᵥ/T = '+fm(2699/i,5)),('qᵥ = '+fm(Math.sqrt(x)/(1-x),7)),('qᵥ⁰ = '+fm(1/(1-x),7)),('激发概率 '+fm(x*100,5)+'%')],["按本例给定的特征温度。","保留振动零点能。","基态作零。","从一减去基态概率。"]);break}
 case 21:{options(...["NO","Cl₂","I₂"]);const t=[2699,798,307],f=v=>Math.exp(-v/300);show(bars('振动激发概率',['NO','Cl₂','I₂'],t.map(f),.4,'300 K，按表中振动特征温度计算',6,i),[('Θᵥ = '+t[i]+' K'),('x = '+fm(f(t[i]),6)),('基态 '+fm(1-f(t[i]),6)),('激发 '+fm(f(t[i]),6))],["比较不同的双原子分子。","相邻项之比。","零振动态概率。","所有激发振动态概率之和。"]);break}
 case 22:{options(...["非简并","O₂","NO"]);const a=[1,3,2][i];show(bars('电子基态简并度',['单重','O₂','NO'],[1,3,2],3,'仅保留电子基态的模型',0,i),["qₑ ≈ g₀ exp(−ε₀/kT)","qₑ⁰ ≈ g₀",('g₀ = '+a),('qₑ⁰ ≈ '+a)],["省略高激发项。","以电子基态为零。","区分物种。","若有低激发态可占据须扩大求和。"]);break}
 case 23:{options(...["单重","二重","四重"]);;show(flow(COPY[p-1].title,["只保留核基态","保留统计权重","重设能量零点","得到常数因子"],n),[('示例 g₀ = '+2**i),"qₙ ≈ g₀ exp(−ε₀/kT)","qₙ⁰ ≈ g₀",('核因子约为 '+2**i)],["示例为假设的核基态简并度。","ε₀ 在这里指核基态能量。","只保留简并度。","只在核激发可忽略时成立。"]);break}
 case 24:{value("运动序号");const a=i-1;show(flow(COPY[p-1].title,["平动与转动","振动","电子与核","全部相乘"],n),[('当前 '+['平动','转动','振动','电子','核'][a]),(['宏观体积','线形高温','一维谐振子','仅电子基态','仅核基态'][a]),(['V(2πmkT/h²)³ᐟ²','T/(σΘᵣ)','1/[1 − exp(−Θᵥ/T)]','电子基态简并度','核基态简并度'][a]),"q⁰ = qₜ⁰ qᵣ⁰ qᵥ⁰ qₑ⁰ qₙ⁰"],["按表 9.5.2 的次序切换。","先查假设。","第三行统一取相应基态作零。","最后还需检查各运动是否可以独立近似。"]);break}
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
