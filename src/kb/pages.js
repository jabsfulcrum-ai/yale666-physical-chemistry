const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KB,modes=["零级","一级","二级"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','积分速率对照仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="积分速率对照仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择反应级数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节时间')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('初始浓度为 1 mol/L，k 的数值都取 0.1，量纲随级数改变。'))
}

const predictions=[["零级浓度能直线下降吗？","能","每秒减少量相同。",4],["一级半衰期能随初浓度增大而延长吗？","不能","它只依赖速率常数。",6],["二级反应能用倒数拟合吗？","能","倒数随时间线性增加。",9]]
const quizzes=[["例一可直接用初始氧气体积除以当前体积。",false,"必须从终值作差。",7],["例二的合并常数包含二的 1.5 次方。",true,"来源于 B 的分压。",12],["n 等于一可直接代入幂积分通式。",false,"出现零分母。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("时间 / s");;show(decayKB(0,i),["−dc/dt = k","c₀ − c = kt",('c = '+fm(1-.1*i)+' mol/L'),"t₁/₂ = c₀/(2k)"],["速率与浓度无关。","两边作定积分。","每秒减少 0.1 mol/L。","令剩余浓度为一半。"]);break}
 case 5:{options(...["浓度","对数"]);const g=graph('一级反应','t / s',i?'ln(c/c₀)':'c/c₀',0,10,i?-1:0,i?0:1,5);show(g.draw(g.series(t=>i?-.1*t:Math.exp(-.1*t),signal),'比较两种纵坐标'),["−dc/c = kₐ dt","ln(c₀/c) = kₐt","ln(c/c₀) = −kₐt","c = c₀ exp(−kₐt)"],["保持温度不变。","代入起点和终点。","斜率为负。","取指数返回浓度。"]);break}
 case 6:{value("转化率");const g=graph('一级反应','转化率','t / s',0,.99,0,50,3,5),f=x=>-10*Math.log1p(-x);show(g.draw(g.series(f)+g.point(i,f(i)),'完全转化对应时间趋于无穷'),["x = 1 − c/c₀","kₐt = −ln(1 − x)",('时间 '+fm(f(i),3)+' s'),"t₁/₂ = ln 2 / kₐ"],["先求剩余比例。","浓度基准消去。","kₐ 取 0.1 每秒。","令 x 为一半。"]);break}
 case 7:{options(...["起点","2400秒","终点"]);const a=[10.75,29.65,45.5];show(bars('氧气体积',['起点','2400 s','终点'],a,50,'单位 cm³',2,i),["N₂O₅ → 2NO₂ + O₂/2",('读数 '+fm(a[i])+' cm³'),('还能放出 '+fm(45.5-a[i])+' cm³'),"c₀/cₜ = (V∞−V₀)/(V∞−Vₜ)"],["只计逸出的氧气。","初始读数不能忽略。","按终值作差。","计量因子约去。"]);break}
 case 8:{value("时间 / s");const k=Math.log(34.75/15.85)/2400,f=t=>45.5-34.75*Math.exp(-k*t),g=graph('量气曲线','t / s','cm³',0,6000,0,50,4,5);show(g.draw(g.series(f)+g.point(i,f(i)),'由读数和终值反推'),["kₐ = ln(34.75/15.85)/2400",('kₐ = '+fm(k,7)+' s⁻¹'),('半衰期 '+fm(Math.LN2/k,0)+' s'),('预测读数 '+fm(f(i))+' cm³')],["时间换成秒。","自然对数。","用 ln 2 除以 kₐ。","换回体积。"]);break}
 case 9:{options(...["浓度","倒数"]);const g=graph('二级反应','t / s',i?'c₀/c':'c/c₀',0,10,0,2,5);show(g.draw(g.series(t=>i?1+.1*t:1/(1+.1*t)),'倒数线斜率含初浓度因子'),["−dc/c² = kₐ dt","1/c − 1/c₀ = kₐt","x/[c₀(1 − x)] = kₐt","t₁/₂ = 1/(kₐc₀)"],["按消耗定义。","积分注意负号。","换成转化率。","取一半。"]);break}
 case 10:{options(...["计量比","非计量比"]);;show(flow(COPY[p-1].title,["写物料衡算","消去 B","分离变量","检查分母是否为零"],n),["−A′ = akAB","B = (bA + D)/a",(i?'−A′ = kA(bA + D)':'−A′ = bkA²'),(i?'kt = ln(BA₀/AB₀)/D':'1/A − 1/A₀ = bkt')],["分级数各一。","由消耗比得到。","剩一个变量。","非计量时用部分分式积分。"]);break}
 case 11:{options(...["起点","1000秒"]);const a=i?.5:1.12;show(bars('分压组成',['A','B','Z'],[a,2*a,1.12-a],2.4,'单位 kPa',2,0),["pA₀ = 3.36/3 = 1.12 kPa","pB = 2pA，pZ = pA₀ − pA","p = 2pA + pA₀",('pA = '+fm(a)+' kPa')],["最初只有两种气体。","物料衡算。","相加得到总压。","千秒后总压为 2.12 kPa。"]);break}
 case 12:{options(...["分压","浓度"]);const k=(2-1/1.12)/1000,f=x=>1/(1/1.12+k*x),g=graph('A 的分压','t / s','kPa',0,1000,0,1.2);show(g.draw(g.series(f)+g.point(1000,.5),'以分压基准积分'),["k′ₚ = 0.001107 kPa⁻¹ s⁻¹","kₚ = k′ₚ/2¹·⁵",(i?'kₐ ≈ 1.302 L/(mol s)':'kₚ ≈ 0.0003914 /(kPa s)'),('半衰期 '+fm(1/(k*1.12),1)+' s')],["倒数差除以千秒。","去掉比例因子。","RT 用 kPa L/mol。","半衰期用合并常数。"]);break}
 case 13:{options(...["半级","二级","三级"]);const m=[-.5,1,2][i];show(flow(COPY[p-1].title,["提取浓度的幂","令 m = n − 1","代入初末浓度","令剩余为一半"],n),["−dc/cⁿ = kₐ dt","(c⁻ᵐ − c₀⁻ᵐ)/m = kₐt","t₁/₂ = (2ᵐ−1)/(mkₐc₀ᵐ)",('m = '+m)],["n 不等于一。","统一浓度单位。","取 c 等于 c₀ 的一半。","分数级也适用。"]);break}
 case 14:{options(...["零级","一级","二级","三级"]);;show(halfKB(i),[('级数 '+i),(['画 c','画 ln(c/c₀)','画 1/c','画 1/c²'][i]),(['斜率 −kₐ','斜率 −kₐ','斜率 kₐ','斜率 2kₐ'][i]),('初浓度翻倍后比值 '+2**(1-i))],["单一幂次。","横轴均取时间。","检查正负号。","半衰期正比于初浓度的 1−n 次方。"]);break}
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
