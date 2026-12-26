const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZA,modes=["平动","转动","振动"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'当前序号 '+z.n+'　/　能量单位 '+['h²/(8ma²)','h²/(8π²I)','hν'][S.amount])
}
function lab(){
 return box(status('观察','简并能级分选仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="简并能级分选仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择一种运动模型')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'按能量从低到高选择第零至第四级')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('同高短线表示不同量子态。每档各自选用能量单位，只在同一档内比较能级差。'))
}

const predictions=[["立方箱中交换两个不同的量子数，能保持能量不变吗？","能","三条边等长，平方和不变。",8],["固定非零 J，角动量投影能有多种吗？","能","从 −J 到 J，投影量子数共有 2J + 1 个取值。",13],["一维量子谐振子能在基态具有零能量吗？","不能","以势能最低点为零时，基态仍有半份 hν。",15]]
const quizzes=[["离域粒子之间的相互作用一定可忽略。",false,"离域讨论活动范围，独立性另需检查。",4],["立方势箱第一个激发能级的简并度为三。",true,"量子数组 (1, 1, 2) 有三种不同排列。",8],["常温下所有分子的振动能级都可看作连续。",false,"要检查能隙与 kT 的比值。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["晶体定点","理想气体","液体"]);;show(sites(i),[(['在固定区域附近运动','可遍及容器','可遍及液体'][i]),(i?'离域子':'定域子'),(i===2?'相互作用显著':'忽略相互作用'),(['独立定域子','独立离域子','相依离域子'][i])],["先看活动范围。","能按固定位置区分的是定域模型。","再看能否独立处理。","晶体这里只采用独立谐振近似。"]);break}
 case 5:{options(...["独立","相依"]);;show(sites(i?2:1),["εⱼ 为粒子 j 的能量","U₀ = Σ εⱼ",(i?'保留 Uₚ':'Uₚ ≈ 0'),(i?'U = U₀ + Uₚ':'U ≈ U₀')],["先列单粒子部分。","按粒子逐个求和。","相依模型保留相互作用总势能。","按条件选择模型。"]);break}
 case 6:{options(...["双原子","弯曲三原子","直线四原子"]);const a=i+2,b=i===1?3:2;show(dof(i),[('总数 3n = '+3*a),"平动 3",('转动 '+b),('振动 3n − 3 − '+b+' = '+(3*a-3-b))],["每个核有三个坐标。","质心占三个。","直线形只占两个转动自由度。","扣除平动和转动，得到独立振动数。"]);break}
 case 7:{value("第一边长度比");;show(bars('基态的三项能量',['x','y','z'],[1/i**2,1,1],1,'以原立方箱内一个方向的基态能量为单位',3,0),["A = h²/(8m)","εₜ = A(nₓ²/a² + nᵧ²/b² + n_z²/c²)","nₓ = nᵧ = n_z = 1",('相对能量 '+fm(2+1/i**2,3))],["提出共同因子。","三边为 a、b、c。","选最低态查看各项。","只把 a 乘以所选长度比。"]);break}
 case 8:{value("能级序号");const z=model.state(0,i/4);show(boxWays(i),["a = b = c","εₜ = h²Σnᵢ²/(8ma²)",('平方和 '+z.E),('简并度 '+z.g)],["选立方容器。","把边长提出求和号。","只取正整数三元组。","不同排列分别计数。"]);break}
 case 9:{value("体积倍数");const g=graph('基态能量','体积比','相对能量',1,8,0,1),f=x=>x**(-2/3);show(g.draw(g.series(f)+g.point(i,f(i)),'同一立方形状，固定粒子质量'),["V = a³","ε₀ = 3h²/(8mV²ᐟ³)","Δε = ε₁ − ε₀ = ε₀",('新旧能量比 '+fm(f(i),3))],["从边长换到体积。","取三个一。","第一个激发能量是基态的两倍。","容器越大，能级越密。"]);break}
 case 10:{options(...["基态","第一激发态"]);;show(boxWays(i),["V = RT/p = 0.02462 m³","m = M/N_A = 3.347 × 10⁻²⁷ kg",('平方和 '+(i?6:3)),('ε = '+(i?'11.624':'5.812')+' × 10⁻⁴⁰ J')],["一摩尔气体，压力换算为帕。","氢气摩尔质量为 2.0158 克每摩尔。","两档只差一个方向从一变为二。","用 h 等于 6.626 乘十的负三十四次方焦耳秒代入。"]);break}
 case 11:{value("温度 / K");const f=x=>5.812e-40/1.38065e-23/x*1e19,g=graph('能隙与热能之比','T / K','比值 × 10¹⁹',100,600,0,5,5,5);show(g.draw(g.series(f)+g.point(i,f(i)),'图中纵坐标把比值放大十的十九次方倍'),["k = R/N_A","Δε = 5.812 × 10⁻⁴⁰ J",('kT = '+fm(1.38065*i/100,3)+' × 10⁻²¹ J'),('Δε/kT = '+fm(f(i),3)+' × 10⁻¹⁹')],["玻耳兹曼常数取 1.38065 乘十的负二十三次方焦耳每开尔文。","激发能量减去基态能量。","绝对温度越高，热能尺度越大。","比值远小于一。"]);break}
 case 12:{value("键长比");const g=graph('转动能量单位','键长比','相对值',.5,2,0,4,3,4);show(g.draw(g.series(x=>1/x**2)+g.point(i,1/i**2),'同一对原子，固定质量'),["μ = m_A m_B/(m_A + m_B)","I = μd²","B = h²/(8π²I)",('B 比值 '+fm(1/i**2,3))],["先求折合质量。","d 为核间距离。","B 在这里用能量作单位。","新旧键长比的平方取倒数。"]);break}
 case 13:{value("角量子数 J");;show(levelsZA(1,i),["εᵣ = BJ(J + 1)",('εᵣ / B = '+i*(i+1)),('m 从 '+(-i)+' 到 '+i),('gᵣ = 2J + 1 = '+(2*i+1))],["非负整数 J 决定能量。","基态取零能。","每次增加一个整数。","投影值逐个对应量子态。"]);break}
 case 14:{value("下级 J");;show(levelsZA(1,i+1),["ε(J+1) = B(J+1)(J+2)","Δε = 2B(J+1)",('Δε / B = '+2*(i+1)),('上级简并度 '+(2*i+3))],["图里标出较高一级。","减去 BJ(J 加一)。","间隙随 J 线性增加。","能量间隔和态数分别计算。"]);break}
 case 15:{value("振动量子数 v");;show(levelsZA(2,i),["ν = √(k_f/μ)/(2π)","εᵥ = (v + 1/2)hν",('εᵥ / hν = '+(i+.5)),"gᵥ = 1"],["k_f 是振动的力常数。","v 从零开始。","相邻能量差为 hν。","这里仅讨论一个简谐模式。"]);break}
 case 16:{options(...["平动","转动","振动"]);const a=[1.403e-19,.01,10],g=graph('能隙量级','运动编号 1 至 3','lg(Δε/kT)',1,3,-20,5,2,5);show(g.draw(seq(3,j=>dot(g.X(j+1),g.Y(Math.log10(a[j])),j===i?8:5,j===i?signal:ink)),'依次为平动、转动、振动'),["比较 Δε/kT",(['平动约 1.4 × 10⁻¹⁹','转动约 10⁻²','振动约 10'][i]),('常用对数 '+fm(Math.log10(a[i]),2)),(i===2?'保留离散求和':'可考虑积分近似')],["先统一成无量纲数。","后两项仅示量级。","负号表示能隙小于热能尺度。","使用近似前还要核对条件。"]);break}
 case 17:{options(...["单态","二重简并","三重简并"]);;show(flow(COPY[p-1].title,["先检查激发能隙","若足够大，只留基态","数这个能级里的态",('示例简并度 '+(i+1))],n),["Δε ≫ kT","ε ≈ ε₀",('g₀ = '+(i+1)),('可选基态 '+(i+1)+' 个')],["先判断是否能忽略高能级。","基态能量不必为零。","三档是假设的基态简并度。","计数中仍须保留这一因子。"]);break}
 case 18:{options(...["J = 0","J = 1","J = 2"]);const g=2*i+1;show(bars('同一组合的态数',['平动','转动','振动','组合'],[3,g,1,3*g],15,'平动取立方箱第一激发级，振动取基态',0),["ε = εₜ + εᵣ + εᵥ + εₑ + εₙ","g = gₜ gᵣ gᵥ",('g = 3 × '+g+' × 1'),('可选 '+3*g+' 个态')],["近似独立时写成各运动能量之和。","示例另取电子和核基态简并度为一。","同一个转动态可以配三个平动态。","只针对指定组合。"]);break}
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
 const pretty=s=>s.replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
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
