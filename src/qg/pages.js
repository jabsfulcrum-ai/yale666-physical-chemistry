const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QG,modes=["纯转动","P支","R支"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'下态 J = '+z.J+'　/　ΔJ = '+(z.dJ>0?'+1':'−1')+'　/　Δv = '+z.dv)
}
function lab(){
 return box(status('观察','分子谱线扫描仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分子谱线扫描仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择谱带分支')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'选择下态转动量子数 J')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('示意 B = 10 cm⁻¹，振动基频对应 3000 cm⁻¹。三档共用 J = 1 至 8，允许的 J = 0 起始线也画出。只比较线位。'))
}

const predictions=[["转动能级不等距，谱线还能等距吗？","能","相邻能级差是 J 的一次函数。",9],["只凭能量差能断定带心有线吗？","不能","还须允许 ΔJ 等于零。",17],["换同位素能让振动谱线移动吗？","能","折合质量进入固有频率。",12]]
const quizzes=[["同核双原子分子没有振动能级。",false,"电偶极跃迁禁戒不代表能级消失。",7],["在本模型中，P(1) 和 R(0) 相距 4B。",true,"两者各离带心 2B。",18],["第一泛音一定精确等于基频的两倍。",false,"非谐效应会改变能级间距。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["转动","振动","电子"]);const d=['微波及远红外','红外','可见及紫外'][i];show(photonMap(i),["ε ≈ εₑ + εᵥ + εⱼ",(['1 至 400','400 至 10⁴','10⁴ 至 10⁵'][i]+' cm⁻¹'),(d),(['同一振动态内','常伴随转动','常伴随振动和转动'][i])],["先将三种运动分开。","教材表 8.7.1 的典型波数。","区域边界并不绝对。","宽谱带内常有更细的结构。"]);break}
 case 5:{value("波数 / cm⁻¹");const f=x=>.01196265656*x,g=graph('摩尔光子能量','波数 / cm⁻¹','kJ/mol',0,10000,0,120);show(g.draw(g.series(f)+g.point(i,f(i)),'1 cm⁻¹ 对应约 11.96 J/mol'),["ΔE = hν = hcν̄",('波长 '+fm(1e4/i,3)+' μm'),('ν = '+fm(i*.0299792458,3)+' THz'),('NₐΔE = '+fm(f(i),3)+' kJ/mol')],["光子能量等于能级差。","波数用每厘米，换微米需乘一万。","光速取 2.9979 乘十的十次方厘米每秒。","最后乘阿伏伽德罗常数。"]);break}
 case 6:{options(...["振动","转动"]);;show(flow(COPY[p-1].title,["先求电子能量","加核间排斥得到势能","解核运动方程",(i?'固定键长，取转子':'平衡位置附近，取谐振子')],n),["U(R) = Eₑ(R) + V核","(T̂核 + U) ψ = ε ψ","εᵥ = (v + 1/2)hν₀","εⱼ = ℏ²J(J+1)/(2I)"],["沿用上节的能量约定。","核动能算符逐个对核坐标作二阶微分。","从势阱最低处起算。","忽略耦合时两项直接相加。"]);break}
 case 7:{options(...["压缩","平衡","伸长"]);;show(dipoleMO(i),["M = ∫ ψ终* μ ψ初 dτ","跃迁概率 ∝ M 的模平方","转动需要永久偶极矩","伸缩需要偶极矩改变"],["μ 是电偶极矩。","在电偶极近似下判断。","这里限定双原子分子。","谐振子基频吸收要求平衡位置的偶极矩一阶导数不为零。"]);break}
 case 8:{value("下态 J");;show(transitionMO(0,i),["εⱼ / hc = BJ(J+1)",('下态 '+10*i*(i+1)+' cm⁻¹'),('上态 '+10*(i+1)*(i+2)+' cm⁻¹'),('差值 '+20*(i+1)+' cm⁻¹')],["B 取 10 cm⁻¹。","能量除以 hc 得到项值。","把 J 换为 J 加一。","相减后得到吸收波数。"]);break}
 case 9:{value("下态 J");;show(band(0,i),["B = h/(8π²Ic)","ν̄ = 2B(J+1)",('本线 '+20*(i+1)+' cm⁻¹'),('下一条 '+20*(i+2)+' cm⁻¹')],["I 为相对于质心的转动惯量。","上态与下态的项值相减。","起点固定在 2B。","本例相邻线距恒为 20 cm⁻¹。"]);break}
 case 10:{value("线距 / cm⁻¹");const f=x=>Math.sqrt(6.62607015e-34/(4*Math.PI**2*299792458*x*100*1.6605390666e-27))*1e12,g=graph('由线距推键长','线距 / cm⁻¹','键长 / pm',10,40,80,200,3);show(g.draw(g.series(f)+g.point(i,f(i)),'折合质量固定，间距越宽，键长越短'),[('B = '+fm(i/2)+' cm⁻¹'),"I = h/(8π²cB)","I = μr²",('r = '+fm(f(i),2)+' pm')],["先取线距的一半。","用国际单位时 B 乘 100 化为每米。","μ 是折合质量。","平方根取正值。"]);break}
 case 11:{value("下态 v");const E=v=>3000*(v+.5);show(bars('振动项值',['v = '+i,'v = '+(i+1)],[E(i),E(i+1)],14000,'单位 cm⁻¹',0,1),["εᵥ = (v + 1/2)hν₀",('下态 '+E(i)+' cm⁻¹'),('上态 '+E(i+1)+' cm⁻¹'),"ν̄₀ = ν₀/c = 3000 cm⁻¹"],["振动基频记作 ν₀。","下态项值包含半份零点能。","上态 v 增加一。","换一个初态再相减。"]);break}
 case 12:{options(...["轻轻","轻重","重重"]);const m=[.5,2/3,1][i],f=[1,Math.sqrt(.75),Math.SQRT1_2];show(bars('频率比',['轻轻','轻重','重重'],f,1,'以两个轻原子为基准',3,i),["μ = m₁m₂/(m₁ + m₂)",('相对折合质量 '+fm(m,4)),"ν₀ = √(k/μ)/(2π)",('频率比 '+fm(f[i],4))],["轻原子质量设为一，重原子为二。","先合并两个原子的惯性。","力常数取相同值。","两种频率相除可消去力常数。"]);break}
 case 13:{options(...["基频","第一泛音","第二泛音"]);;show(vibMO(i+1),[('Δv = '+(i+1)),(i?'线性偶极谐振模型禁戒':'线性偶极谐振模型允许'),(i?'非谐时可能出现':'基频通常较强'),(i?'波数约为 '+(i+1)+'ν̄₀':'ν̄ = ν̄₀')],["固定初态为零。","相邻能级间的跃迁最常见。","还可有偶极矩的非线性贡献。","泛音不必恰好为整数倍。"]);break}
 case 14:{options(...["P 支","R 支"]);const j=2,d=i?1:-1;show(transitionMO(i?2:1,j),["Δv = +1",('J = 2 → '+(2+d)),('转动项变化 '+(i?'+60':'−40')+' cm⁻¹'),('总波数 '+(i?3060:2960)+' cm⁻¹')],["振动项增加 3000 cm⁻¹。","按所选分支改变 J。","两个转动项分别取上、下态数值。","振动与转动两项相加。"]);break}
 case 15:{value("下态 J");;show(band(1,i),["J′ = J − 1","Δν̄ = B[J(J−1) − J(J+1)]","ν̄ = ν̄₀ − 2BJ",('P('+i+') = '+(3000-20*i)+' cm⁻¹')],["P 支下态不含零。","先计算转动贡献。","加上振动带心。","J 越大，线位越向左。"]);break}
 case 16:{value("下态 J");;show(band(2,i),["J′ = J + 1","Δν̄ = B[(J+1)(J+2) − J(J+1)]","ν̄ = ν̄₀ + 2B(J+1)",('R('+i+') = '+(3020+20*i)+' cm⁻¹')],["这里允许从零开始。","两项有公因子 J 加一。","带心要再加一份转动差。","J 越大，线位越向右。"]);break}
 case 17:{options(...["普通模型","允许 Q 支"]);;show(i?transitionMO(3,2):band(2,0),["Δv = +1",(i?'ΔJ = 0':'ΔJ = ±1'),(i?'J′ = J':'P 与 R 两支'),(i?'B 相同时落在带心':'带心没有线')],["只讨论基频附近。","切换不同的选择定则。","判断能否保持 J 不变。","允许 Q 支的情形只示意一种跃迁。"]);break}
 case 18:{options(...["两态 B 相同","上态 B 减小"]);const b=10-i,p=j=>3000+b*j*(j-1)-10*j*(j+1),r=j=>3000+b*(j+1)*(j+2)-10*j*(j+1),X=t=>310+(t-3000)*1.22;show(plate('两态的转动常数',mark(310,51,'下态 B = 10　　上态 B = '+b+' cm⁻¹')+line(50,245,572,245)+line(310,87,310,245,1.4,'4 4')+seq(7,j=>line(X(p(j+1)),135,X(p(j+1)),245,2)+line(X(r(j)),135,X(r(j)),245,2,'',signal))+mark(310,285,'3000 cm⁻¹')+mark(310,335,'观察两支的线间距怎样变化')),["ν̄ = ν̄₀ + B′J′(J′+1) − BJ(J+1)",('P(1) = '+p(1)+' cm⁻¹'),('R(0) = '+r(0)+' cm⁻¹'),('中央间距 '+(r(0)-p(1))+' cm⁻¹')],["各态分别用自己的转动常数。","零转动的上态贡献为零。","零转动的下态贡献为零。",(i?'两条内侧线的中点略偏离带心。':'同支间隔为 20，中央间隔为 40。')]);break}
 case 19:{options(...["转动","振动","自旋"]);const c=['转动惯量','键的力常数','磁场中的能级分裂'][i];show(flow(COPY[p-1].title,["选取探测频段","确定允许跃迁","识别谱线位置",(c)],n),[(['微波或远红外','红外','微波或射频'][i]),"ΔE = hν",(['B = h/(8π²Ic)','k = 4π²μν₀²','ΔE 随磁场变化'][i]),(c)],["不同频段可探测不同运动。","先把光子和能级差对应起来。","还要使用具体模型。","由测量结果反推结构信息。"]);break}
 case 20:{options(...["基态","激发后"]);const q=boxMO(i);show(q.art,["Eₙ = n²h²/(8mL²)","ΔE = (25 − 16)h²/(8mL²)",('ΔE = '+fm(q.dl*1e19,3)+' × 10⁻¹⁹ J'),('λ = hc/ΔE ≈ '+fm(q.nm,0)+' nm')],["一维无限深势箱。","只有一个电子从四到五。","代入电子质量和箱长。","约 460 nm，处在可见光区。"]);break}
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
