const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KJ,modes=["1","5","10"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'笼内竞争　/　反应 '+z.kr+'　逃逸 '+fm(z.ke,2))
}
function lab(){
 return box(status('观察','溶剂笼竞争仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="溶剂笼竞争仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','笼内反应速率常数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'逃逸速率常数由零点五到二十')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('同一时间单位下的假想一级竞争。P 只表示已遭遇的一对分子在逃逸前反应的概率。'))
}

const predictions=[["能把一次遭遇中的每次碰撞都当成独立遭遇吗？","不能","同一对分子可多次接触。",4],["等大中性球的扩散控制式能约去半径吗？","能","接触距离与扩散系数中的半径相消。",9],["能断言惰性盐总会使反应加快吗？","不能","异号离子的斜率为负。",15]]
const quizzes=[["在同一温度和粒径下，黏度越低扩散越快。",true,"扩散系数与黏度成反比。",8],["稳定反应物比稳定过渡态更多会降低势垒。",false,"起点降得更多，势垒升高。",12],["一个反应物中性时，极限式的直线斜率为零。",true,"电荷数乘积为零。",14]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["分离","遭遇"]);;show(cageJ(i),[(i?'A、B 进入同一笼':'A、B 分处两笼'),"A + B ⇌ {A⋯B}","{A⋯B} → 产物","也可能扩散离开"],["先看位置。","形成遭遇对。","笼内反应。","逃逸后可再遇。"]);break}
 case 5:{value("逃逸速率常数");const y=5/(5+i);show(bars('分支概率',['反应','逃逸'],[y,1-y],1,'笼内反应速率常数为五',3),["总消失常数 = kᵣ + kₑ","平均等待时间 = 1/(kᵣ + kₑ)","P = kᵣ/(kᵣ + kₑ)",('P = '+fm(y,4))],["两条独立一级去路。","同一单位。","取反应那一支。","概率和为一。"]);break}
 case 6:{options(...["扩散控制","活化控制"]);const a=i?.01:100;show(bars('相同遭遇频率下',['反应','逃逸'],[a/(1+a),1/(1+a)],1,'分支概率',3),[('kᵣ/kₑ = '+a),(i?'P 接近零':'P 接近一'),"总速率 ≈ 遭遇速率 × P",(i?'多次遭遇才反应':'等待相遇')],["比较两个过程。","读概率。","遭遇对近似稳态。","识别慢过程。"]);break}
 case 7:{value("右端浓度");const g=graph('稳态示例','x / mm','c / (mol/m³)',0,1,0,10),f=x=>5+(i-5)*x;show(g.draw(g.series(f)+g.point(1,i),'D = 10⁻⁹ m²/s'),["J = (dn/dt)/A","J = −D dc/dx",('梯度 '+1000*(i-5)+' mol/m⁴'),('J = '+(5-i)+' μmol/(m² s)')],["单位面积。","向右为正。","毫米化米。","正负表示方向。"]);break}
 case 8:{value("黏度 / mPa·s");const g=graph('球形粒子','η / (mPa s)','D / (10⁻⁹ m²/s)',.5,3,0,1.5,5,3),f=x=>1.380649e-23*298.15/(6*Math.PI*x*.3e-12)*1e9;show(g.draw(g.series(f)+g.point(i,f(i)),'半径 0.3 nm，温度 298.15 K'),["D = RT/(6πLηr)","R/L = kᴮ",('η = '+fm(i,2)+' mPa·s'),('D = '+fm(f(i),4)+' × 10⁻⁹ m²/s')],["爱因斯坦–斯托克斯式。","改用单粒子常数。","黏度换算为帕秒。","看反比。"]);break}
 case 9:{value("黏度 / mPa·s");const f=x=>8*8.314*298.15/(3*x)*.001,g=graph('扩散控制','η / (mPa s)','k / (10⁹ L/mol s)',.5,3,0,14,5,2);show(g.draw(g.series(f)+g.point(i,f(i)),'中性等大球，静电因子为一'),["k = 4πL(D_A + D_B)r_AB f","r_AB = 2r，D_A + D_B = 2D","k = 8RT/(3η)",('k = '+fm(f(i),3)+' × 10⁹ L/(mol s)')],["异号吸引可令 f 大于一。","取等大球。","消去半径。","回到黏度为零点八九的一档。"]);break}
 case 10:{value("表中行号");const x=['气相','四氯化碳','三氯甲烷','二氯乙烷','硝基甲烷','溴'],a=[3.38,4.69,3.72,4.79,3.13,4.27];show(bars('N₂O₅ 分解',x,a,5,'k / (10⁻⁵ s⁻¹)',2,i-1),[(x[i-1]),('lg A = '+[13.6,13.6,13.6,13.6,13.5,13.3][i-1]),('Eₐ = '+[103.3,101.3,102.5,102.1,102.5,100.4][i-1]+' kJ/mol'),('相对气相 '+fm(a[i-1]/a[0],3))],["按表中顺序。","A 用每秒。","对比能垒。","同一温度。"]);break}
 case 11:{options(...["二硫化碳","硝基苯"]);const y=i?2:85.2;show(bars('甲苯溴代',['侧链','苯环'],[y,100-y],100,'产物比例 / %',1,i),[('侧链 '+y+'%'),('苯环 '+(100-y)+'%'),('环与侧链之比 '+fm((100-y)/y,2)),(i?'苯环为主':'侧链为主')],["看甲基。","合并环上异构体。","比较两路。","溶剂改变选择性。"]);break}
 case 12:{options(...["反应物","过渡态"]);const x=i?-10:10;show(bars('示例势垒',['原来','溶剂化'],[60,60+x],80,'单位 kJ/mol',1),["ΔG‡ = G‡ − G_R",(i?'过渡态降低十':'反应物降低十'),('势垒变化 '+x+' kJ/mol'),(i?'速率提高':'速率降低')],["同一参照。","假定仅一端稳定。","差值变化。","其余条件固定。"]);break}
 case 13:{options(...["同号","异号"]);;show(flow(COPY[p-1].title,["电荷守恒","用活度写准平衡","还原到浓度","留下活度因子比"],n),[(i?'(+1) + (−1) = 0':'(+1) + (+1) = +2'),"aⱼ = γⱼcⱼ/c°","K‡ = a‡/(a_A a_B)","k = (νK‡/c°)γ_Aγ_B/γ‡"],["活化络合物带总电荷。","采用浓度标度。","比较活度。","乘过峰频率。"]);break}
 case 14:{options(...["同号","异号","中性"]);const x=[1,-1,0][i];show(saltJ(x),["lg γⱼ = −Azⱼ²√I","z‡² = z_A² + z_B² + 2z_A · z_B","lg(k/k₀) = 2Az_A · z_B√I",('电荷乘积 '+x)],["稀溶液极限。","展开平方。","消去同类项。","判断斜率。"]);break}
 case 15:{value("图线编号");const x=[4,2,1,0,-1,-2][i-1];show(saltJ(x),[('z_A · z_B = '+x),"A ≈ 0.51",('斜率 '+fm(1.02*x,2)),(x===0?'水平':x>0?'速率随盐增加而升高':'速率随盐增加而降低')],["按图中顺序。","水中约二十五摄氏度。","横轴取离子强度平方根。","限于稀端。"]);break}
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
