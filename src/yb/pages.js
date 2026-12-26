const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=YB,modes=["1mm","0.5mm","2mm"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'深度 '+fm(z.h,2)+' mm　/　液体密度 1600 kg/m³')
}
function lab(){
 return box(status('观察','最大气泡压力仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="最大气泡压力仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','更换毛细管半径')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'浸入深度从五到十五毫米')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('三次独立比较，均停在半球峰值。表压以大气压为零，曲率附加压还要扣除静液压。'))
}

const predictions=[["气泡长过半球后，压力能开始下降吗？","能","曲率半径开始增大。",10],["同温小水滴能比平水面的饱和蒸气压更高吗？","能","凸面使平衡蒸气压升高。",13],["只凭超过沸点，能断言液体已在沸腾吗？","不能","缺少气核时可能过热。",17]]
const quizzes=[["液体中一个气泡的压差是四倍张力除以半径。",false,"单个界面只乘二。",6],["管内液面也可以低于管外。",true,"接触角大于直角时高度为负。",9],["过饱和溶液与普通晶体已处于稳定平衡。",false,"它仍有析晶倾向。",19]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["液滴","液中气泡"]);;show(bubbleB(1),[(i?'球心在气相':'球心在液相'),(i?'气压较大':'液压较大'),(i?'Δp = p_g − p_l':'Δp = p_l − p_g'),"Δp ≥ 0"],["按球面判断。","曲率中心侧较高。","按正值约定。","平面取零。"]);break}
 case 5:{value("底圆半径比");const g=graph('球冠力平衡','a/r','cos α',0,1,0,1);show(g.draw(g.series(x=>x)+g.point(i,i),'球半径 r 不变'),["F = 2πaγ cos α",('cos α = '+fm(i,1)),"Δp = F/(πa²)","Δp = 2γ/r"],["沿周长相加。","由直角三角形得到 a/r。","除以投影面积。","底圆半径约掉。"]);break}
 case 6:{options(...["液滴","液中气泡","肥皂泡"]);const g=i===2?4:2;show(bars('一毫米半径的压差',['单面','总计'],[60,g*30],120,'张力 30 mN/m，单位 Pa',0),["Δp₁ = 2γ/r",('界面数 '+g/2),('Δp = '+g+'γ/r'),(g*30+' Pa')],["每个球面单算。","薄泡近似两面半径相同。","各压差相加。","假想恒张力算例。"]);break}
 case 7:{value("半径 / mm");const g=graph('球滴','r / mm','Δp / Pa',.1,2,0,600,5,3);show(g.draw(g.series(x=>60/x)+g.point(i,60/i),'张力 30 mN/m'),["Δp r = 2γ",('r = '+fm(i,1)+' mm'),('Δp = '+fm(60/i,2)+' Pa'),"半径减半，压差加倍"],["恒张力。","半径取正。","单位同时含毫，比例抵消。","单个球面。"]);break}
 case 8:{value("管半径 / mm");const g=graph('完全润湿','管半径 / mm','h / mm',.1,2,0,150,5,3);show(g.draw(g.series(x=>144/9.8/x)+g.point(i,144/9.8/i),'γ = 72 mN/m，密度 1000 kg/m³'),["ρgh = 2γ/r","a = r cos θ","h = 2γ cos θ/(ρga)",('h = '+fm(144/9.8/i)+' mm')],["静压平衡。","a 是管半径。","弯月面近似为球面。","取零接触角，g 为 9.8。"]);break}
 case 9:{value("接触角 / °");const c=Math.cos(i*Math.PI/180);show(capB(i),[('cos θ = '+fm(c,4)),"h = 2γ cos θ/(ρga)",('h / h(0) = '+fm(c,4)),(i===90?'齐平':i<90?'上升':'下降')],["通过液体量角。","以向上为正。","管半径固定。","非润湿时下降。"]);break}
 case 10:{options(...["球冠","半球","过半球"]);const v=[.35,1,1.65][i];show(bubbleB(i),["R = (a² + s²)/(2s)",('冠高 s/a = '+v),('R/a = '+fm((1+v*v)/2/v,3)),"Δp = 2γ/R"],["a 为管半径。","沿轴从管口量。","半球时半径最小。","此时压差最大。"]);break}
 case 11:{value("深度 / mm");const z=model.state(0,(i-5)/10);show(bars('最大气泡压力',['静压','附加压','表压'],[z.hydro,z.dp,z.pmax],300,'单位 Pa　/　管半径 1 mm',2),[('p_max = '+fm(z.pmax,3)+' Pa'),('ρgh = '+fm(z.hydro,3)+' Pa'),"Δp = p_max − ρgh",('γ = Δp r/2 = '+fm(z.dp/2,3)+' mN/m')],["相对于大气压。","深度换成米。","扣除液柱。","半球半径等于管半径。"]);break}
 case 12:{options(...["面积","体积"]);;show(flow(COPY[p-1].title,["从平面移走 dn","球滴半径增加 dr","计算表面功","与化学势差相等"],n),[(i?'dV = 4πr²dr':'dA = 8πr dr'),"dn = 4πr²dr/Vₘ","γdA = dn RT ln(pᵣ/p)","RT ln(pᵣ/p) = 2γVₘ/r"],["对球体积或面积求微分。","除以液体摩尔体积。","理想蒸气给出对数项。","代入并约去共同因子。"]);break}
 case 13:{options(...["10 μm","1 μm","100 nm","10 nm"]);const v=[1.0001,1.001,1.011,1.114];show(bars('20 °C 水滴饱和压比',['10 μm','1 μm','100 nm','10 nm'],v,1.2,'表 10.2.1，按半径从大到小排列',4,i),["Vₘ = M/ρ","ln(pᵣ/p) = 2γVₘ/(rRT)",('饱和压比 '+v[i]),('升高 '+fm(100*(v[i]-1),2)+'%')],["液体摩尔体积。","凸滴取正号。","同温平面作分母。","尺寸越小提升越明显。"]);break}
 case 14:{options(...["凸面","平面","凹面"]);const a=1-i;show(capB([145,90,35][i]),[(['凸面','平面','凹面'][i]),(['半径增加','曲率为零','半径减小'][i]),(['对数为正','对数为零','对数为负'][i]),(['pᵣ ＞ p','pᵣ = p','pᵣ ＜ p'][i])],["按液体一侧看。","向曲面加液体。","曲率半径取正，凹面公式另带负号。","可润湿窄孔内可提前凝结。"]);break}
 case 15:{options(...["液滴","晶粒"]);;show(flow(COPY[p-1].title,["选取参考平面","指定摩尔体积","检查张力是否各向一致","评价小颗粒效应"],n),[(i?'固气界面':'液气界面'),"Vₘ = M/ρ","RT ln(pᵣ/p) ≈ 2γVₘ/r",(i?'需考虑晶面差异':'近似球面')],["按物相选数据。","密度取相应物质。","凸球面近似。","尺寸越小越要注意模型边界。"]);break}
 case 16:{options(...["无核","有核"]);;show(nucleiB(0),["固定温度","平面达到饱和","微滴所需 pᵣ 更高",(i?'依附凝结核长大':'可能出现过饱和')],["按图 10.2.6。","相对平面比较。","新液滴很小。","凝结核心降低困难。"]);break}
 case 17:{value("半径 / nm");const g=graph('水中气泡','半径 / nm','泡内压 / MPa',5,100,0,25,5,5),f=r=>117.82/r+.101325+.0001878;show(g.draw(g.series(f)+g.point(i,f(i)),'100 °C，液面下两厘米'),["p_atm = 101.325 kPa","ρgh ≈ 0.1878 kPa",('Δp = '+fm(117.82/i,4)+' MPa'),('泡内 '+fm(f(i),4)+' MPa')],["大气压。","液柱附加。","由 2γ/r 得曲率压差。","注意千帕与兆帕换算。"]);break}
 case 18:{options(...["无晶种","有晶种"]);;show(nucleiB(2),["冷却到凝固点","微晶蒸气压较高",(i?'已有晶体表面':'初始成核困难'),(i?'可沿晶种生长':'可能继续过冷')],["固定压力。","普通晶体先达平衡。","晶种提供界面。","还要考虑黏度。"]);break}
 case 19:{value("表中序号");const a=['PbI₂','石膏','Ag₂CrO₄','PbF₂','SrSO₃','BaSO₄','CaF₂'],b=[2,12,10,9,26,80,18],g=graph('溶解度增幅','序号','增幅 / %',1,7,0,80,6,4);show(g.draw(b.map((v,j)=>dot(g.X(j+1),g.Y(v),6,j===i-1?signal:ink,0)).join(''),'表 10.2.2　/　范围数据取上限绘点'),[(a[i-1]),('温度 '+[30,30,26,25,30,25,30][i-1]+' °C'),('直径 '+[.4,'0.2–0.5',.3,.3,.25,.1,.3][i-1]+' μm'),('增幅 '+(i===2?'4.4–12':b[i-1])+'%')],["普通晶体作参照。","逐项比较。","注意是直径。","石膏取二水硫酸钙。"]);break}
 case 20:{options(...["无晶种","有晶种"]);;show(nucleiB(3),["普通晶体饱和","对微晶仍未饱和",(i?'晶种提供生长表面':'溶液继续浓缩'),(i?'已有晶体长大':'可能同时形成许多微晶')],["同温比较。","图 10.2.9 的两个交点。","晶种应足够大。","过度成核不利于长大。"]);break}
 case 21:{options(...["蒸气","液体沸腾","液体凝固","溶液"]);;show(nucleiB(i),[(['过饱和蒸气','过热液体','过冷液体','过饱和溶液'][i]),('缺少 '+['液滴','气泡','晶核','晶种'][i]),"形成新相需要建立界面","成核后可能转向稳定态"],["先看原相。","再认新相。","小尺度表面贡献显著。","亚稳态的寿命由条件决定。"]);break}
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
