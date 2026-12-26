const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=YC,modes=["原值","一半","两倍"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'b = '+fm(z.K,6)+' kPa⁻¹　/　饱和量 41.84 L/kg')
}
function lab(){
 return box(status('观察','单层吸附观测仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="单层吸附观测仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','吸附系数相对于原例的倍数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'平衡压力从零到一百千帕')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('第一档用例 10.3.1 的参数，其他档只改吸附系数。80 个位置用于示意，不代表真实分子总数。'))
}

const predictions=[["加倍压力能保证吸附量加倍吗？","不能","只有低覆盖率等条件下才近似成正比。",12],["吸附平衡时分子还能离开表面吗？","能","脱附与吸附等速。",10],["第一层还没满，第二层能开始吸附吗？","能","BET 允许不同位置具有不同层数。",16]]
const quizzes=[["朗缪尔式在 bp 等于一时给出半覆盖。",true,"分子是一，分母是二。",11],["BET 曲线所有压力点都同样适合测面积。",false,"高压凝结等效应会引入偏差。",18],["吸附量固定，升温时平衡压力增大对应放热。",true,"分子对数比为正，倒温差为负。",22]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["物理","化学"]);;show(bedC(i?0:1),[(i?'化学键':'范德华力'),(i?'通常单层':'单层或多层'),(i?'选择性较强':'选择性较弱'),(i?'较难脱附':'较易脱附')],["按主导作用分类。","能否继续堆叠。","化学吸附有成键要求。","物理吸附热通常接近液化热，化学吸附热可近反应热。"]);break}
 case 5:{value("样品质量 / g");const g=graph('吸附量','质量 / g','L/kg',5,50,0,20,5,4);show(g.draw(g.series(x=>100/x)+g.point(i,100/i),'示例气体折合 0.1 L'),["nᵃ = n/m","Vᵃ = V/m",('m = '+fm(i/1000,3)+' kg'),('Vᵃ = '+fm(100/i)+' L/kg')],["按物质的量。","按标准体积。","克换千克。","仅示单位换算。"]);break}
 case 6:{options(...["等温","等压","等量"]);;show(flow(COPY[p-1].title,["选一个不变量","调第二个变量","读出第三个量",(['吸附等温线','吸附等压线','吸附等量线'][i])],n),[(['T 固定','p 固定','Vᵃ 固定'][i]),(['改变 p','改变 T','改变 T'][i]),(['读 Vᵃ','读 Vᵃ','读 p'][i]),(['Vᵃ = f(p)','Vᵃ = f(T)','p = f(T)'][i])],["给定材料。","逐点调节。","达到平衡再读。","关注横坐标。"]);break}
 case 7:{options(...["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ"]);;show(typesC(i),[(['低压陡升','先快后缓','向上弯曲','先升后缓','低压吸附弱'][i]),(i?'可有多层':'单层平台模型'),(i>2?'还要考虑孔内凝结':'先查看低压端'),('第 '+(i+1)+' 类')],["先读曲线开端。","按本节模型。","中高压需核对孔结构。","图示不作拟合依据。"]);break}
 case 8:{value("指数 n");const g=graph('经验式对数图','lg p','lg Vᵃ',-2,2,-2,2);show(g.draw(g.series(x=>i*x,signal),'取经验常数 k 的数值为一'),["Vᵃ = k pⁿ","lg Vᵃ = lg k + n lg p",('斜率 '+fm(i,1)),"截距 lg k"],["典型指数介于零和一。","在固定单位下取常用对数。","指数越大越敏感。","常温和压力范围有限。"]);break}
 case 9:{options(...["单层","叠层"]);;show(bedC(i),["每个位置等价","每处至多一分子","忽略横向作用",(i?'叠层超出假设':'可建立单层模型')],["吸附能力相同。","位点有限。","与相邻占据无关。","检查是否满足前提。"]);break}
 case 10:{value("乘积 bp");const g=graph('相对速率','覆盖率 θ','速率比值',0,1,0,3),a=i/(1+i);show(g.draw(g.series(x=>i*(1-x))+g.series(x=>x,signal)+g.point(a,a),'橙线为脱附，速率以脱附常数乘位点数为单位'),["空位数 (1 − θ)N","v₁ = k₁p(1 − θ)N","v₂ = k₋₁θN","v₁ = v₂"],["未被占据的位置。","气体压力决定撞击机会。","已占位数决定脱附。","交点对应平衡。"]);break}
 case 11:{value("乘积 bp");const g=graph('单层等温式','bp','θ',0,5,0,1,5,4);show(g.draw(g.series(x=>x/(1+x))+g.point(i,i/(1+i)),'半覆盖时 bp 等于一'),["b = k₁/k₋₁","bp(1 − θ) = θ","θ = bp/(1 + bp)",('θ = '+fm(i/(1+i),4))],["单位为压力倒数。","消去总位置数。","移项。","读交点。"]);break}
 case 12:{options(...["低压","过渡","高压"]);const x=[.01,1,100][i];show(bars('覆盖率',['覆盖','空位'],[x/(1+x),1/(1+x)],1,'两者之和为一',5),["Vᵃ = Vₘᵃ θ",('bp = '+x),('θ = '+fm(x/(1+x),5)),(['Vᵃ ≈ Vₘᵃ bp','Vᵃ = Vₘᵃ/2','Vᵃ ≈ Vₘᵃ'][i])],["饱和单层量乘覆盖率。","无量纲。","保留完整式。","两端分别取极限。"]);break}
 case 13:{value("测点");const p=pc[i-1],v=vc[i-1],m=41.84*.01837*p/(1+.01837*p);show(dataC(i-1,false),[('p = '+p+' kPa'),('Vᵃ = '+v+' L/kg'),('模型 '+fm(m,3)+' L/kg'),('实测减模型 '+fm(v-m,3))],["实测平衡压力。","标准体积。","按后页参数回算。","模型与实测有偏差。"]);break}
 case 14:{value("测点");;show(dataC(i-1),["p/Vᵃ = 1/(bVₘᵃ) + p/Vₘᵃ",('实测比值 '+fm(pc[i-1]/vc[i-1],3)),"Vₘᵃ = 1/0.0239 ≈ 41.84","b ≈ 0.01837 kPa⁻¹"],["纵坐标单位为千帕千克每升。","从原始数据换算。","斜率为单层容量的倒数。","截距 1.301，取其与单层容量乘积的倒数。"]);break}
 case 15:{value("分子截面 / nm²");const g=graph('比表面积','分子截面 / nm²','m²/g',.1,.5,0,600);show(g.draw(g.series(x=>1124*x)+g.point(i,i*1124),'示例面积只用于演示换算'),["n = pV/(RT)","n ≈ 1.867 mol","N ≈ 1.124 × 10²⁴",('aₛ = '+fm(1124*i,2)+' m²/g')],["一千克材料饱和吸附 41.84 升。","按标准状况计算。","乘阿伏加德罗常数。","每平方米等于十的十八次方平方纳米。"]);break}
 case 16:{options(...["单层","多层","孔内"]);;show(bedC(i),["第一层接触固体","上层接触吸附质","每层吸附与脱附平衡",(['单层模型','BET 多层模型','需检查凝结'][i])],["第一层吸附热有别。","后续各层近似取凝结热。","允许上下层同时存在。","检查孔结构。"]);break}
 case 17:{value("相对压力");const g=graph('BET 等温线','相对压力 x','Vᵃ / Vₘᵃ',0,.9,0,10),f=x=>betC(x,50);show(g.draw(g.series(f)+g.point(i,f(i)),'示例取 c = 50'),["x = p/p*","D = (1 − x)[1 + (c − 1)x]","Vᵃ/Vₘᵃ = cx/D",('容量比 '+fm(f(i),4))],["用饱和压作分母。","先组分母。","允许多层。","超过一表示总量多于单层容量。"]);break}
 case 18:{value("常数 c");const f=x=>(1+(i-1)*x)/(40*i),g=graph('BET 直线','相对压力','变换值 / (kg/L)',0,.4,0,.016);show(g.draw(g.series(f)+g.point(.2,f(.2)),'示例单层容量 40 L/kg'),["y = x/[Vᵃ(1 − x)]",('截距 A = '+fm(f(0),6)),('斜率 B = '+fm(f(1)-f(0),6)),"Vₘᵃ = 1/(A + B)"],["相对压力作横轴。","A 为一除以 c 与单层容量的乘积。","B 为 c 减一再乘 A。","还可求 c 等于一加 B 除以 A。"]);break}
 case 19:{value("相对压力");const a=betC(i,100)*(1-i);show(bars('单点法相对估计',['真值','估计'],[1,a],1,'示例 c = 100',4),["cx ≫ 1 − x","Vᵃ/Vₘᵃ ≈ 1/(1 − x)","Vₘᵃ ≈ Vᵃ(1 − x)",('低估 '+fm((1-a)*100)+'%')],["先查忽略项。","约去共同因子。","由一点估计。","低相对压力可能偏差大。"]);break}
 case 20:{options(...["自发","平衡"]);;show(flow(COPY[p-1].title,["气体进入表面","运动受限","判断熵变","由自由能判焓变"],n),["ΔS ＜ 0","ΔG = ΔH − TΔS",(i?'ΔG = 0':'ΔG ＜ 0'),"ΔH ＜ 0"],["通常气体吸附情形。","恒温。","区分过程阶段。","温度为正，吸附放热。"]);break}
 case 21:{options(...["熵差","体积差"]);;show(flow(COPY[p-1].title,["两相平衡","沿等量线微变","代入熵差与体积差","得到压力随温度的变化"],n),["dG_a = dG_g","dp/dT = ΔS/ΔV",(i?'ΔV ≈ −RT/p':'ΔS = ΔHₘ/T'),"d ln p/dT = −ΔHₘ/(RT²)"],["用摩尔量表示。","差值按吸附相减气相。","两档各给一个代换。","固定吸附量。"]);break}
 case 22:{value("第二压力 / kPa");const f=x=>8.314*Math.log(x/10)/(1/320-1/300)/1000,g=graph('固定吸附量','p₂ / kPa','ΔHₘ / (kJ/mol)',10,30,-45,0,4,3);show(g.draw(g.series(f)+g.point(i,f(i)),'T₁ = 300 K，T₂ = 320 K'),["ln(p₂/p₁) = ΔHₘ(1/T₂ − 1/T₁)/R",('对数比 '+fm(Math.log(i/10),4)),"倒温差为负",('ΔHₘ = '+fm(f(i),3)+' kJ/mol')],["在窄温区积分。","第一压力十千帕。","升温意味着倒数降低。","放热为负，放热量取其绝对值。"]);break}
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
