const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KO,modes=["0.1","1","5"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'B 分压 '+z.pb+' bar　/　归一速率 '+fm(z.rate,4))
}
function lab(){
 return box(status('观察','双组分吸附反应床',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双组分吸附反应床"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','B 的分压，巴')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'A 的分压从零到十巴')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('两种吸附系数均为 1 bar⁻¹，产物吸附忽略，吸附和解吸近似平衡，表面反应控制。按覆盖率乘积计算相对速率。'))
}

const predictions=[["单一吸附式能给出不同表观级数吗？","能","低压与饱和端不同。",12],["能把颗粒内扩散和外部扩散都忽略而不检查吗？","不能","要分别改变粒径和流速检验。",9],["固定 B 分压后，提高 A 分压能否让速率下降？","能","过量 A 会挤占 B 的位置。",17]]
const quizzes=[["解离吸附的空位因子必定只取一次方。",false,"本例需要两个空位。",13],["固定 B 时，双组分示例的峰顶满足 A 覆盖率为一半。",true,"代入 x = 1 + y 即得。",17],["表观活化能一定等于纯表面反应活化能。",false,"吸附平衡也有温度效应。",20]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["氢","一氧化碳","含孤对电子"]);;show(flow(COPY[p-1].title,["识别吸附键","计算占位","查看分子是否解离","判断对原有键的影响"],n),[(['H₂ + 2M → 2MH','CO 跨接两个 M','H₂S 与 M 配位'][i]),(['两个位置','两个位置','示意一个位置'][i]),(i?'分子可保持完整':'H—H 键断裂'),"化学吸附改变电子分布"],["按教材示意。","数位置。","看原键。","与物理吸附区别。"]);break}
 case 5:{value("被封位置");;show(bars('八个活性位置',['被封','可用'],[i,8-i],8,'位置数',0),[('被封 '+i+' 个'),('可用 '+(8-i)+' 个'),('可用比例 '+fm((8-i)/8,3)),"还要检查相邻关系"],["假设八个关键位。","扣掉被封部分。","按活性位计。","不一定与速率成正比。"]);break}
 case 6:{options(...["物理","化学"]);;show(bars('核间距',['物理','化学'],[.32,.16],.4,'单位 nm',2,i),["r_Ni = 0.125 nm","r_H = 0.035 nm",(i?'直接相加':'另加 2 × 0.08 nm'),(i?'约 0.16 nm':'约 0.32 nm')],["取镍半径。","取氢半径。","物理吸附有额外距离。","看接近程度。"]);break}
 case 7:{options(...["物理吸附","过渡区","化学吸附"]);;show(flow(COPY[p-1].title,["H₂ 远离表面","分子进入浅谷","与化学吸附路径交会","氢原子分别成键"],n),["H₂ 解离约需 434 kJ/mol",(['分子间作用','越过局部活化垒','Ni—H 成键'][i]),"低覆盖吸附焓约 −125 kJ/mol","实际途径无需先完全解离"],["孤立分子。","沿面靠近。","以远处分子为参照。","同步断键和成键。"]);break}
 case 8:{value("步骤");const a=['外扩散','内扩散','吸附','表面反应','解吸','内扩散','外扩散'][i-1];show(flow(COPY[p-1].title,["气体主体到外表面","孔内扩散到内表面","吸附、反应、解吸","沿孔道和气膜返回"],n),[('第 '+i+' 步'),(a),(i===4?'反应物转为产物':i<4?'反应物进入':'产物离开'),"稳态净通量匹配"],["依次查看。","辨认位置。","检查方向。","按计量折算。"]);break}
 case 9:{options(...["流速","粒度"]);;show(flow(COPY[p-1].title,["固定温度和主体组成","只改变一种外部条件","记录单位质量速率","寻找速率稳定区"],n),[(i?'逐步减小粒径':'逐步提高气流速度'),"若速率增大",(i?'检查内扩散':'检查外扩散'),"直到变化不明显"],["保持其余一致。","观察响应。","定位阻力。","换条件后再查。"]);break}
 case 10:{options(...["扩散快","吸附快"]);;show(flow(COPY[p-1].title,["排除内外扩散","用本体分压","建立吸附平衡","用覆盖率算反应"],n),[(i?'吸附与解吸近似平衡':'表面分压接近本体'),"产物及时离开","表面反应慢","v ≈ v表面"],["检查前提。","忽略产物占位。","保留慢步。","求本征式。"]);break}
 case 11:{value("吸附乘积");const g=graph('单分子反应','x = b<tspan dy="4" font-size="70%">A</tspan><tspan dy="-4"> p</tspan><tspan dy="4" font-size="70%">A</tspan>','v / kₛ',0,10,0,1,5,4),f=x=>x/(1+x);show(g.draw(g.series(f)+g.point(i,f(i)),'A* → B* 为慢步'),["A + * ⇌ A*","θ_A = x/(1 + x)","−dp_A/dt = kₛθ_A",('v/kₛ = '+fm(f(i),4))],["一个空位。","平衡覆盖。","忽略 B 的吸附。","速率与覆盖率成正比。"]);break}
 case 12:{value("吸附乘积");const g=graph('局部级数','x = b<tspan dy="4" font-size="70%">A</tspan><tspan dy="-4"> p</tspan><tspan dy="4" font-size="70%">A</tspan>','n',0,10,0,1,5,4),f=x=>1/(1+x);show(g.draw(g.series(f)+g.point(i,f(i)),'低压接近一，高压趋近零'),["n = d ln v/d ln p_A","n = 1 − x/(1 + x)","n = 1/(1 + x)",('局部级数 '+fm(f(i),3))],["定义。","分别求导。","整理。","随压力变化。"]);break}
 case 13:{value("乘积 Kp");const a=Math.sqrt(i);show(bars('成对条件',['原子位','空位'],[a/(1+a),1/(1+a)],1,'位置分数',3,0),["B₂ + 2M ⇌ 2BM","k₁p(1 − θ)² = k₋₁θ²","θ/(1 − θ) = √(Kp)",('θ = '+fm(a/(1+a),4))],["两个位置。","两向相等。","取正根。","K 为常数之比。"]);break}
 case 14:{value("无量纲压力");const g=graph('两种吸附','无量纲压力 x','覆盖率',0,4,0,1),f=x=>x/(1+x);show(g.draw(g.series(f)+g.series(x=>f(Math.sqrt(x)),signal)+g.point(i,f(Math.sqrt(i))),'橙线为解离吸附'),["完整吸附 x/(1 + x)","解离吸附 √x/(1 + √x)",('完整 '+fm(f(i),4)),('解离 '+fm(f(Math.sqrt(i)),4))],["同一横坐标。","比较形式。","看低压端。","一处相交。"]);break}
 case 15:{value("A 分压 / bar");;show(sitesO(i,1),["x = b_A p_A，y = b_B p_B","θ空 + θ_A + θ_B = 1","θ空 = 1/(1 + x + y)",('空位分数 '+fm(1/(2+i),4))],["吸附强度。","共同位置。","平衡代入。","取 y 等于一。"]);break}
 case 16:{value("A 分压 / bar");;show(rateO(i,1),["θ_A = x/(1 + x + y)","θ_B = y/(1 + x + y)","v/kₛ = xy/(1 + x + y)²",('覆盖率乘积 '+fm(i/(2+i)**2,4))],["A 占位。","B 竞争。","相乘。","取 y 等于一。"]);break}
 case 17:{options(...["低档","中档","高档"]);const y=[.1,1,5][i];show(rateO(1+y,y),["F = xy/(1 + x + y)²","dF/dx = y(1 + y − x)/(1 + x + y)³",('峰位 x = 1 + y = '+(1+y)),"θ_A = 1/2"],["固定正的 y。","求导。","由正转负。","代回覆盖率。"]);break}
 case 18:{value("A 分压 / bar");const y=[.1,1,5],v=y.map(b=>i*b/(1+i+b)**2);show(bars('三种 B 分压',['0.1 bar','1 bar','5 bar'],v,.25,'归一速率',4,v.indexOf(Math.max(...v))),[('A 分压 '+i+' bar'),('低档 '+fm(v[0],4)),('中档 '+fm(v[1],4)),('高档 '+fm(v[2],4))],["横向比较。","峰位一又十分之一。","峰位二。","峰位六。"]);break}
 case 19:{options(...["表面反应","吸附"]);;show(flow(COPY[p-1].title,["分子系数拆成三项","取对数","对温度求导","合并能量"],n),["k = kₛ b_A b_B","ln k = ln kₛ + ln b_A + ln b_B",(i?'d ln b/dT = Q/(RT²)':'d ln kₛ/dT = Eₛ/(RT²)'),"Eₐ = Eₛ + Q_A + Q_B"],["式中分子系数。","乘积变加和。","选择一类导数。","吸附放热取负。"]);break}
 case 20:{value("A 吸附热绝对值");const g=graph('低覆盖近似','−Q<tspan dy="4" font-size="70%">A</tspan><tspan dy="-4"> /</tspan> (kJ/mol)','Eₐ / (kJ/mol)',0,50,0,60,5,3),f=x=>60-x;show(g.draw(g.series(f)+g.point(i,f(i)),'表面活化能 80，B 吸附热 −20 kJ/mol'),["Eₛ = 80 kJ/mol","Q_B = −20 kJ/mol",('Q_A = '+(-i)+' kJ/mol'),('Eₐ = '+(60-i)+' kJ/mol')],["模型参数。","带符号。","加上 A。","不含高覆盖分母效应。"]);break}
 case 21:{options(...["活性位置","中毒","烧结"]);;show(flow(COPY[p-1].title,["表面位置并不等价","部分位置化学吸附强","有效中心数变化","实际活性改变"],n),[(['棱角处配位不足','杂质牢固占位','微晶接合长大'][i]),"有效位置只占一部分","吸附改变反应物成键","几何选择性还需更多证据"],["按泰勒图景。","区分总面积。","解释活化。","知道局限。"]);break}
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
