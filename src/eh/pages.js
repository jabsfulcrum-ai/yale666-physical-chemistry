const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EH,modes=["AgNO₃","等迁移","阳离子快"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'25 ℃　/　右侧为基准　/　'+(Math.abs(z.E)<1e-9?'液接电势为零':z.E>0?'右侧电势高':'左侧电势高'))
}
function lab(){
 return box(status('观察','液接电势测量池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="液接电势测量池"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变阳离子迁移数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'平均离子活度之比从 1 降至 0.1')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('右侧平均离子活度为一。用相同电解质的两种浓度形成接界，后两档是假想对照。'))
}

const predictions=[["标准氢电极能作为零点吗？","能","相对电势以它为基准。",5],["只用两种盐的浓度就能准确算出例题电动势吗？","不能","活度因子有明显差异。",12],["同种盐的两种浓度能形成液接电势吗？","能","阴阳离子扩散速度可能不同。",17]]
const quizzes=[["锌在放电时被氧化，所以查表值必须先变号再做右减左。",false,"两边统一使用还原电势。",13],["盐酸中两离子活度乘积等于平均活度的平方。",true,"一价一比一电解质符合该定义。",15],["饱和氯化钾盐桥适用于硝酸银溶液。",false,"银离子会和氯离子反应。",21]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["金属","锌极","液接","铜极"]);;show(interfaces(i),["Cu → Zn","Zn → ZnSO₄","ZnSO₄ → CuSO₄","E = Δφ₁ + Δφ₂ + Δφ₃ + Δφ₄"],["从铜引线出发。","由锌进入电解质。","两液接触处也有贡献。","最后跨到铜电极，四段求和。"]);break}
 case 5:{options(...["锌","铜"]);const v=i?.337:-.762;show(flow(COPY[p-1].title,["标准氢电极放左侧","待测电极放右侧","读出右减左","还原电势有正负"],n),["E_L° = 0 V",(i?'Cu²⁺ + 2e⁻ → Cu':'Zn²⁺ + 2e⁻ → Zn'),"E° = E_R° − E_L°",('E° = '+fm(v,3)+' V')],["任意温度均这样定零。","统一写成得电子的方向。","所有参与物质均取标准态。","负值表示所写方向在标准态下非自发。"]);break}
 case 6:{value("lg a(Zn²⁺)");const f=x=>-.762+RTf/2*Math.LN10*x,g=graph('锌电极','lg a(Zn²⁺)','E / V',-4,0,-.9,-.75);show(g.draw(g.series(f)+g.point(i,f(i)),'25 ℃'),["Zn²⁺ + 2e⁻ → Zn","J = 1 / a(Zn²⁺)","E = E° + RT ln a(Zn²⁺)/(2F)",('E = '+fm(f(i),5)+' V')],["两个电子。","纯锌活度为一。","锌离子活度在分母。","活度变小，对数项变得更负。"]);break}
 case 7:{options(...["一倍","两倍"]);const m=i+1;show(flow(COPY[p-1].title,["按还原方向写","确定电子数","生成物除以反应物","代入电势"],n),[(i?'2O + 2e⁻ → 2R':'O + e⁻ → R'),('z = '+m),(i?'J = a(R)² / a(O)²':'J = a(R) / a(O)'),"E = E° − RT ln J / (zF)"],["这里 O 和 R 代表氧化态与还原态。","取配平后的电子数。","反应物活度在分母。","计量数改变时，ln J 与 z 成比例。"]);break}
 case 8:{value("压力 / kPa");const f=x=>1.3579+RTf/2*Math.log(x/100),g=graph('氯气','p / kPa','E / V',10,200,1.32,1.37,5);show(g.draw(g.series(f)+g.point(i,f(i)),'氯离子活度为一'),["Cl₂ + 2e⁻ → 2Cl⁻","J = a(Cl⁻)² / (p / p°)",('p / p° = '+fm(i/100)),('E = '+fm(f(i),5)+' V')],["气体在反应物一侧。","分压相对标准压力表示。","标准压力为 100 kPa。","提高氯气压力有利于还原。"]);break}
 case 9:{value("pH");const f=x=>-8/5*RTf*Math.LN10*x,g=graph('酸性体系','pH','ΔE / V',0,2,-.2,0);show(g.draw(g.series(f)+g.point(i,f(i)),'相对 pH = 0 的变化'),["MnO₄⁻ + 8H⁺ + 5e⁻","→ Mn²⁺ + 4H₂O","ΔE = −8 RT ln(10) pH / (5F)",('ΔE = '+fm(f(i),4)+' V')],["配平电荷。","氧和氢也守恒。","氢离子活度的常用对数等于负的 pH。","其余条件不变，pH 每升一单位，电势降低约 95 mV。"]);break}
 case 10:{value("电对编号");const [pair,e]=potentials[i-1];show(lookup(i),[('第'+(i<=29?'一':i<=36?'二':'三')+'类电极'),(pair),('E° = '+e+' V'),(e===0?'与参比相同':e>0?'标准电势高于零':'标准电势低于零')],["表 7.7.1 的 44 个电对。","氧化态和还原态按照还原方向排列。","数值相对标准氢电极。","实际电极电势还要考虑活度。"]);break}
 case 11:{options(...["锌与氢","铜与氢","锌与铜"]);const l=[-.762,0,-.762][i],r=[0,.337,.337][i];show(flow(COPY[p-1].title,["左极氧化","右极还原","查还原电势","相减判断方向"],n),[('E_L° = '+fm(l,3)+' V'),('E_R° = '+fm(r,3)+' V'),"E° = E_R° − E_L°",('E° = '+fm(r-l,3)+' V')],["按所选顺序写左右。","右侧还原电势较高。","不能先把左极数值变号。","按此图式标准电动势为正。"]);break}
 case 12:{options(...["修正活度","忽略因子"]);const a=i?.001:.000734,b=i?1:.047,e=1.099-RTf/2*Math.log(a/b);show(bars('计算对照',['标准','当前'],[1.099,e],1.25,'V',4),["E° = 0.337 − (−0.762)",('J = '+a+' / '+b),"E = E° − RT ln J / (2F)",('E = '+fm(e,4)+' V')],["标准电动势为 1.099 V。",(i?'直接用浓度比作比较。':'锌盐用 0.734，铜盐用 0.047。'),"反应商为锌离子活度除以铜离子活度。",(i?'这是忽略因子造成的偏差。':'教材的近似值为 1.1524 V。')]);break}
 case 13:{options(...["锌极","铜极"]);const l=-.762+RTf/2*Math.log(.000734),r=.337+RTf/2*Math.log(.047);show(lookup(i?18:8),[(i?'a(Cu²⁺) ≈ 0.047':'a(Zn²⁺) ≈ 0.000734'),"Eᵢ = Eᵢ° + RT ln aᵢ / (2F)",('Eᵢ = '+fm(i?r:l,4)+' V'),('E = E_R − E_L = '+fm(r-l,4)+' V')],["先看当前选择的一极。","两种纯金属的活度都取一。","留意负号。","右侧铜极减去左侧锌极。"]);break}
 case 14:{options(...["左极","右极"]);;show(flow(COPY[p-1].title,["共用盐酸","配平一摩尔电子","约去电子","标准值相减"],n),[(i?'AgCl + e⁻ → Ag + Cl⁻':'½ H₂ → H⁺ + e⁻'),"½ H₂ + AgCl → Ag + H⁺ + Cl⁻","E° = 0.22216 − 0","E° = 0.22216 V"],["切换左右看两极。","氢离子和氯离子都在产物一侧。","氢电极标准电势为零。","实际电动势仍需活度修正。"]);break}
 case 15:{options(...["查表","忽略因子"]);const a=i?.1:.0796,v=.22216-2*RTf*Math.log(a);show(bars('氢与氯化银',['标准','当前'],[.22216,v],.4,'V',4),["J = a(H⁺) a(Cl⁻) = a±²",('a± = '+fm(a,4)),"E = E° − 2 RT ln a± / F",('E = '+fm(v,4)+' V')],["气体相对压力为一。",(i?'对照中取活度因子为一。':'0.796 乘以 0.1。'),"平方变成对数前的二。",(i?'比较修正项的差异。':'与教材 0.3522 V 相符。')]);break}
 case 16:{value("电动势 / V");const f=x=>10*Math.exp((.22216-x)/(2*RTf)),g=graph('反解','E / V','γ±',.34,.36,.6,1.1);show(g.draw(g.series(f)+g.point(i,f(i)),'b = 0.1 mol/kg'),["ln a± = (E° − E) F / (2RT)",('a± = '+fm(f(i)/10,5)),"γ± = a± / (b / b°)",('γ± = '+fm(f(i),4))],["将电动势移项。","取指数得到平均活度。","除以无量纲浓度。","在原题读数附近核对表值。"]);break}
 case 17:{options(...["初始","稳定"]);;show(diffusion(i),["浓侧 → 稀侧","氢离子先行","稀侧正，浓侧负",(i?'通量相等，净电流为零':'电场开始建立')],["两种离子都在扩散。","氢离子迁移更快。","电势差反过来影响扩散。","电场减慢氢离子，促进氯离子。"]);break}
 case 18:{options(...["阳离子","阴离子"]);const t=i?.53:.47;show(flow(COPY[p-1].title,["正电荷向右转移","按迁移数分配","按方向求化学势差","加和两项"],n),[(i?'NO₃⁻ 从右向左':'Ag⁺ 从左向右'),('转移量 '+fm(t,3)+' mol'),(i?'ΔG₋ = t₋ RT ln(a₋₁/a₋₂)':'ΔG₊ = t₊ RT ln(a₊₂/a₊₁)'),"ΔG = ΔG₊ + ΔG₋"],["这里按一摩尔正电荷作账。","一价离子的迁移量由迁移数确定。","先写终态活度再除以始态。","阴离子方向相反，不能把两个对数直接写成一样。"]);break}
 case 19:{options(...["硝酸银","等迁移","阳离子快"]);const z=model.state(i,1);show(junctionPlot(i,1),["ΔG = (t₊ − t₋) RT ln(a₂/a₁)","ΔG = −F E液接","E液接 = (t₊ − t₋) RT ln(a₁/a₂)/F",('E液接 = '+fm(z.E,4)+' mV')],["a₁ 和 a₂ 在此表示两侧平均离子活度。","取一摩尔单位正电荷。","负号并入对数，交换分子分母。","取左比右为 0.10。"]);break}
 case 20:{options(...["原题","交换左右"]);const e=model.state(0,1).E*(i?-1:1);show(flow(COPY[p-1].title,["迁移数之差","平均活度之比","乘以 RT / F","以毫伏检查"],n),["t₊ − t₋ = 0.470 − 0.530",('ln(a₁/a₂) = '+fm((i?1:-1)*Math.LN10,4)),('E液接 = '+fm(e/1000,4)+' V'),('E液接 ≈ '+fm(e,3)+' mV')],["两种迁移数之和为一。","交换两液使对数变号。","教材保留到万分之一伏。","单位换算使用未舍入的数值。"]);break}
 case 21:{options(...["无反应体系","硝酸银"]);;show(flow(COPY[p-1].title,["先检查相容性","再比较迁移数","提高盐桥浓度","降低接界误差"],n),["KCl → K⁺ + Cl⁻",(i?'Ag⁺ + Cl⁻ → AgCl↓':'与待测液无反应'),(i?'会改变银离子活度':'钾离子和氯离子迁移数接近'),(i?'须另选相容的盐桥':'可考虑浓 KCl 盐桥')],["盐桥有两端，都要核对。","先排除沉淀等反应。","若发生反应，迁移数再接近也不能用。","盐桥降低影响，仍须评估残余误差。"]);break}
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
