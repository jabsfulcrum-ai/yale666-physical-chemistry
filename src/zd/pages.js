const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZD,modes=["一重","二重","四重"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'激发级简并度 '+z.g+'　/　能隙除以 k 为 500 K')
}
function lab(){
 return box(status('观察','热平衡双能级台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="热平衡双能级台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变激发级简并度')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'把温度从 100 K 调到 1000 K')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('基态不简并。每一格代表一个量子态，激发概率把高能级所有态的概率相加。'))
}

const predictions=[["单个高能态的玻耳兹曼因子能超过单个低能态吗？","不能","在正温度下，因子随能量升高而减小。",4],["高能级合计的人数能更多吗？","能","足够大的简并度可以抵消能量劣势。",10],["只求两级人数比，能不算配分函数吗？","能","公共的归一化分母可以约掉。",9]]
const quizzes=[["逐态求和时还必须再乘一遍简并度。",false,"逐态求和已计入了每一个态。",7],["统一抬高能量零点不会改变归一化分布。",true,"共同因子在分子分母中相消。",11],["求出驻点就必然找到了最大值。",false,"应在允许的方向上检查曲率。",20]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("能量比 ε/kT");const g=graph('玻耳兹曼因子','ε / kT','相对权重',0,6,0,1,6,4);show(g.draw(g.series(x=>Math.exp(-x))+g.point(i,Math.exp(-i)),'先取基态能量为零'),["x = ε/(kT)","w = exp(−x)",('w = '+fm(Math.exp(-i),5)),"nⱼ = λwⱼ"],["不同能量先除以相同热能尺度。","无量纲因子。","x 增大一，权重乘以 1/e。","λ 是尚未确定的共同比例系数。"]);break}
 case 5:{options(...["一重","二重","四重"]);const a=2**i;show(levelD(a,500,false),["nⱼ = λ exp(−εⱼ/kT)",('g = '+a),"nᵢ = λgᵢ exp(−εᵢ/kT)",('激发级权重 '+fm(a/Math.E,4))],["先看一个量子态。","选中能级内部有这么多个等能态。","把同级的相等项相加。","在 500 K 时，每个激发态的权重是 1/e。"]);break}
 case 6:{options(...["一重","二重","四重"]);const a=2**i,q=1+a/Math.E;show(levelD(a,500,false),["Σ nᵢ = N","N = λΣ gᵢ exp(−εᵢ/kT)","λ = N/q",('λ/N = '+fm(1/q,5))],["粒子数守恒。","代入分布数。","把权重总和记为 q。","本例基态不简并，这也等于基态概率。"]);break}
 case 7:{options(...["一重","二重","四重"]);const a=2**i;show(levelD(a,500,false),["q = Σⱼ exp(−εⱼ/kT)","q = Σᵢ gᵢ exp(−εᵢ/kT)",('q = 1 + '+a+' exp(−1)'),('q = '+fm(1+a/Math.E,5))],["第一行按量子态求和。","第二行按能级求和。","基态权重为一。","同一个 q 得到两种等价表达式。"]);break}
 case 8:{options(...["一重","二重","四重"]);const a=2**i,q=1+a/Math.E,p=1/(Math.E*q);show(levelD(a,500,true),["nᵢ/N = gᵢ exp(−εᵢ/kT)/q",('每个激发态 '+fm(p,5)),('激发级 '+fm(p*a,5)),('平均人数 '+fm(1e4*p*a,1))],["归一化为粒子分数。","先除以 q。","再乘同级态数。","取 N 为一万，显示到小数点后一位。"]);break}
 case 9:{value("温度 / K");const g=graph('二重激发级','T / K','人数比',100,1000,0,1.4,3,4),f=t=>2*Math.exp(-500/t);show(g.draw(g.series(f)+g.point(i,f(i)),'纵轴为激发级人数除以基态人数'),["R = n₁/n₀","R = (g₁/g₀) exp(−Δε/kT)","R = 2 exp(−500/T)",('R = '+fm(f(i),5))],["先对两级作比。","指数相减，留下能量差。","本例取基态单重，激发级二重。","比值可以超过一。"]);break}
 case 10:{options(...["一重","二重","四重"]);const a=2**i,g=graph('两级等分条件','T / K','激发概率',100,1000,0,.8,3,4),f=t=>a/(a+Math.exp(500/t));show(g.draw(g.series(f,signal)+g.series(()=>.5,ink,1.5,'5 4'),'虚线为两级人数相等'),["g exp(−500/T) = 1","ln g = 500/T",(i?'T = 500 / ln '+a:'ln 1 = 0'),(i?'T = '+fm(500/Math.log(a),2)+' K':'没有有限正温解')],["基态权重为一。","两端取自然对数。","g 大于一时可除以其对数。","超过临界温度后激发级占多数。"]);break}
 case 11:{value("共同增加量 / kT");const q=1+2/Math.E;show(bars('共同平移前后',['原 q','新 q'],[q,q*Math.exp(-i)],2,'示例保持温度和能量间隔不变',5),["ε′ᵢ = εᵢ + c","q′ = exp(−c/kT) q",('q′ = '+fm(q*Math.exp(-i),5)),('激发概率 '+fm(1-1/q,5))],["每一级都加同一能量。","共同因子提出求和号。","改变参考能使 q 改变。","归一化后公共因子抵消。"]);break}
 case 12:{value("第二激发级人数");;show(constrainedD(4-i),["n₀ + n₁ + n₂ = 8","n₁ + 2n₂ = 8",('n₁ = '+(8-2*i)),('n₀ = n₂ = '+i)],["总人数固定。","用能量单位表示总能量。","先消去 n₁。","再由总人数求 n₀。"]);break}
 case 13:{options(...["粒子数","能量"]);;show(flow(COPY[p-1].title,["取目标函数 F","写出两个约束","引入两个待定系数","连同约束一起求解"],n),[(i?'φ₂ = Σ nᵢ εᵢ − U':'φ₁ = Σ nᵢ − N'),"Z = F + αφ₁ + βφ₂","∂Z/∂nᵢ = 0","φ₁ = φ₂ = 0"],["在允许的分布上，所选约束项为零。","把两项都加进去。","对每个变量列一式。","驻点仍须满足守恒。"]);break}
 case 14:{value("高与底边之比");const x=1/Math.sqrt(2+4*i);show(cuboidD(i),["V = xyz","2xy + 2yz + 2zx = a²",('取 x = y，z = '+fm(i,1)+'x'),('V/a³ = '+fm(i*x**3,6))],["正边长。","闭合箱体有六个面。","先在正方形底面一族中观察。","改变比例，注意接近一时的体积。"]);break}
 case 15:{options(...["对 x","对 y","对 z"]);const a=['x','y','z'],b=a[(i+1)%3],c=a[(i+2)%3];show(cuboidD(1),["G = 2(xy + yz + zx) − a²",(b+c+' + 2α('+b+' + '+c+') = 0'),"x = y = z","x = a/√6"],["目标为 xyz 加 αG。","切换变量可列齐三式。","各式乘回对应边长后两两相减。","代回固定表面积的约束。"]);break}
 case 16:{options(...["定域","稀薄离域"]);;show(flow(COPY[p-1].title,["固定 N、V、U","列分布微态数","取自然对数","在约束下使其最大"],n),[(i?'W ≈ Π(gᵢⁿⁱ/nᵢ!)':'W = N! Π(gᵢⁿⁱ/nᵢ!)'),(i?'常因子为 1':'常因子为 N!'),"F = ln W","最大化 F"],["指数为各级占据数。","与分布无关的系数不改变极值位置。","乘积化成和。","只比较满足守恒的分布。"]);break}
 case 17:{value("占据数 n");const exact=Array.from({length:i},(_,j)=>Math.log(j+1)).reduce((a,b)=>a+b,0),approx=i*Math.log(i)-i;show(bars('对数阶乘',['精确','近似'],[exact,Math.max(0,approx)],exact,'只比较大数近似保留的主项',3),["ln W = ln N! + Σ(nᵢ ln gᵢ − ln nᵢ!)","ln n! ≈ n ln n − n",('主项 '+fm(approx,4)),"ln W ≈ N ln N + Σ nᵢ ln(gᵢ/nᵢ)"],["先用定域计数式。","略去相对较小的对数项。","小 n 时近似较差。","用占据数之和为 N 消去一次项。"]);break}
 case 18:{options(...["粒子约束","能量约束"]);;show(flow(COPY[p-1].title,["合并目标和约束","分别对占据数求偏导","代入约束的偏导","整理对数项"],n),["Z = ln W + γφ₁ + βφ₂",(i?'∂φ₂/∂nᵢ = εᵢ':'∂φ₁/∂nᵢ = 1'),"ln gᵢ − ln nᵢ − 1 + γ + βεᵢ = 0","ln(nᵢ/gᵢ) = γ − 1 + βεᵢ"],["两个约束都保留。","切换查看各项的导数。","目标函数贡献前三项。","把常数 γ 减一记为 α。"]);break}
 case 19:{options(...["一重","二重","四重"]);const a=2**i;show(levelD(a,500,true),["nᵢ = exp(α) gᵢ exp(βεᵢ)","exp(α) = N / Σ gᵢ exp(βεᵢ)","β = −1/(kT)","nᵢ = N gᵢ exp(−εᵢ/kT)/q"],["先去对数。","用总粒子数确定常因子。","与温度的关系见后文。","左图给出在 500 K 时归一化的结果。"]);break}
 case 20:{value("占据数 n");const g=graph('对数目标曲率','占据数','二阶导数',1,10,-1,0,3,4);show(g.draw(g.series(x=>-1/x)+g.point(i,-1/i),'只考虑占据数为正的内部解'),["∂²ln W/∂nᵢ² = −1/nᵢ",('当前曲率 '+fm(-1/i,4)),"混合二阶导数为零","δ²ln W = −Σ (δnᵢ)²/nᵢ"],["常数项和一次项不贡献。","每个对角项为负。","各级之间没有交叉项。","任何非零的允许偏移都给出负的二阶变分。"]);break}
 case 21:{options(...["一重","二重","四重"]);const a=2**i,q=1+a/Math.E;show(levelD(a,500,true),[('g₁ = '+a),('q = '+fm(q,5)),('激发概率 '+fm(1-1/q,5)),(a>2?'激发级人数更多':'基态人数更多')],["固定 500 K。","分母含基态和所有激发态。","归一化后再比较。","只有本例的四重档超过了一半。"]);break}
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
