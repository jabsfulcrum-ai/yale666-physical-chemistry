const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['给普通冰加压，能使熔点升高吗？','不能','熔化时体积缩小，加压有利于液态水。',8],
 ['在高原上，水能在低于 100 °C 时沸腾吗？','能','外压降低，饱和蒸气压在较低温度就达到外压。',14],
 ['同温下，单独给液汞加压，能使它的饱和蒸气压升高吗？','能','液相摩尔体积虽小，压力响应仍为正。',19]]
const quizzes=[
 ['纯物质两相平衡时，两相的吉布斯函数总量一定相等。',false,'两相的摩尔吉布斯函数相等。各自乘上物质的量，总量就可能不同。',4],
 ['只要建立气液平衡，就能把蒸发焓看成常数。',false,'窄温区内才常用这一额外近似。',11],
 ['恒温下只给液相增压，蒸气压增量可以远小于液相压增量。',true,'远离临界时，液相与气相摩尔体积比很小。',17]]
const keyFor=p=>({3:'amount',7:'rev',8:'ice',9:'ratio',12:'temp',13:'tb',14:'boil',15:'unit',17:'ratio',18:'mp',19:'mp',20:'rad'})[p]
function live(u){
 const {p,t,tb}=CP.cell(S.amount,u),a=S.lock&&CP.cell(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('水温',(t-273.15).toFixed(2)+' °C')+kpi('饱和蒸气压',p.toFixed(3)+' kPa')+kpi('与外压之差',(p-S.amount).toFixed(2)+' kPa')+'</div>'+hint((Math.abs(tb-t)<.005?'两压相等，达到沸点':t<tb?'还未达到该外压下的沸点':'已超过该外压下的沸点')+(a?'　/　锁定值 '+a.p.toFixed(2)+' kPa':''))
}
function lab(){
 return box(status('观察','密闭测压室',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="水蒸气压测定仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','水　/　气液共存')+param('amount','外压',.005)+
 '<div class="cn-phase"><div>'+btn('80 °C','phase:0')+btn('对准沸点','phase:'+((CP.boil(S.amount)-353.15)/20))+btn('100 °C','phase:1')+'</div>'+slider('phase',0,1,.0001,'水浴温度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续升温 ▷':'开始升温 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('外压标记只作比较。密闭室测纯水饱和蒸气压，量程 0 至 110 kPa。用恒蒸发焓近似估算。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),D=(x,d=2)=>x.toFixed(d).replace('-','−'),{T,R,P,H,vi,vl,dv,ice,boil,vap,vm,mercury,drop}=CP
 const t=S.temp+273.15,r=S.ratio/100,m=S.mp,pr=S.boil,x=S.ice
 let title,art,rows,note,tagNo=''
 function show(t,img,y,w,ref=''){title=t;art=img;rows=y;note=w[n];tagNo=ref}
 const water=(temp)=>chart('水　 /　 气液平衡','T','p',(temp-353.15)/20,u=>vap(353.15+20*u)/110,D(temp-273.15)+' °C　 /　 '+D(vap(temp))+' kPa')
 switch(p){
 case 4:show('相平衡判据',phases(n),['α ⇌ β　　T、p 固定','dnβ = −dnα','dG = (Gₘβ − Gₘα) dnβ','Gₘα = Gₘβ'],['限定纯物质、只做体积功，忽略界面项。α、β 也可代表两种晶型。','令少量物质转入 β。总物质的量不变。','总 G 由各相物质的量乘各自摩尔 G 后相加。','两相都存在时，平衡处任一微小转移的一阶变化为零。']);break
 case 5:show('图 3.8.1　/　相邻平衡',phases(n),['Gₘα = Gₘβ','Gₘα + dGₘα = Gₘβ + dGₘβ','dGₘα = dGₘβ','−Sα dT + Vα dp = −Sβ dT + Vβ dp'],['同一温度、同一压力下比较两个相。','沿共存线移到 T + dT、p + dp，新点仍满足平衡条件。','减去原来的等式。两个增量相同，不要求各自为零。','对两相分别代入 §3.7 的基本方程。这里 S、V 均为摩尔量。']);break
 case 6:show('克拉佩龙方程',pt(n),['(Vβ − Vα) dp = (Sβ − Sα) dT','dp/dT = ΔSₘ / ΔVₘ','ΔGₘ = 0 ⇒ ΔSₘ = ΔHₘ/T','dp/dT = ΔHₘ / (T ΔVₘ)'],['把压强项移到左侧，温度项移到右侧。两边都按 β 减 α。','ΔVₘ 非零时可求斜率。单位 J/(K·m³) 即 Pa/K。','同温同压下，ΔGₘ = ΔHₘ − TΔSₘ。','没有引入理想气体近似。熔化、汽化、升华或晶型转变都可用。'],'1a');break
 case 7:{
 const a=S.rev?-1:1
 show('例 3.8.1　/　体积差',bars(S.rev?'水 → 冰':'冰 → 水',[['冰',vi],['液态水',vl],['终相减初相',a*dv]],'cm³/mol',n),['Vₘ = M/ρ　　M = 18.015 g/mol','V冰 = '+D(vi,3)+'，V水 = '+D(vl,3),'ΔVₘ = '+D(a*dv,3)+' cm³/mol','dT/dp = T ΔVₘ / ΔHₘ'],['100 kPa、0 °C。冰和水的密度分别是 0.9168 和 0.9998 g/cm³。','取相同物质的量，比较两相占据的体积，单位 cm³/mol。','换算到 m³/mol 需乘 10⁻⁶。试试切换方向。','取式 1a 的倒数。此方向 ΔHₘ = '+D(a*6008,0)+' J/mol，斜率为负。'],'1b');break}
 case 8:show('例 3.8.1　/　冰的熔点',chart('冰与水　 /　 熔点随压力变化','p','T',(x-.1)/14.9,u=>(ice(.1+14.9*u)-271.9)/1.3,D(x,1)+' MPa　 /　 '+D(ice(x))+' K'),['dT/T = (ΔVₘ/ΔHₘ) dp','ln(T₂/T₁) = ΔVₘ Δp / ΔHₘ','ln(T₂/T₁) = '+D(dv*(x-.1)/6008,6),'t₂ = '+D(ice(x)-273.15)+' °C'],['假定 ΔVₘ 和 ΔHₘ 在本区间不变。','从 273.15 K、0.100 MPa 积到目标压力。','压差 '+D(x-.1,1)+' MPa。1 MPa·cm³ = 1 J，指数无量纲。','取指数还原温度。15 MPa 时教材先取比值 0.996，得 272.06 K（−1.09 °C）。此处保留中间精度。']);break
 case 9:show('汽化　/　先比较体积',bars('以气相体积为 100',[['蒸气',100],['液体',S.ratio],['汽化体积差',100-S.ratio]],'相对体积',n),['液体 ⇌ 蒸气','ΔVₘ = Vg − Vl','ΔVₘ / Vg = '+D(1-r,3),'dp/dT = ΔHₘ / (T ΔVₘ)'],['这里 Vg、Vl 分别表示气、液摩尔体积，ΔHₘ 表示摩尔蒸发焓。','用体积比滑杆模拟两相逐渐接近。','若把 ΔVₘ 当成 Vg，斜率会低估 '+D(S.ratio,1)+'%。','本式仍严格。只有 Vl 远小于 Vg 时才可略去 Vl，临界附近不宜这样处理。'],'2');break
 case 10:show('克劳修斯–克拉佩龙方程',water(353.15+n*20/3),['ΔVₘ ≈ Vg','Vg ≈ RT/p','dp/dT ≈ p ΔHₘ / (RT²)','d ln p/dT ≈ ΔHₘ / (RT²)'],['远低于临界温度时先忽略凝聚相体积。','再假定蒸气为理想气体。','把 Vg 代回式 2，分母两个 T 相乘。','两边除以 p。这里 ln p 代表 ln(p/p₀)，p₀ 是固定参考压力。升华时改用升华焓。'],'3');break
 case 11:show('窄温区积分',water(353.15+n*20/3),['d ln p = (ΔHₘ/R) dT/T²','∫ T⁻² dT = −1/T + 常数','ln p = −ΔHₘ/(RT) + C','ln(p₂/p₁) = (ΔHₘ/R)(1/T₁ − 1/T₂)'],['在前述近似模型内分离变量。','再限定窄温区，视蒸发焓为常数，移到积分号外。','式（3.8.4）。C 随所选压力单位而变。','两点相减消去 C。升温时倒数减小，右边为正，蒸气压上升。'],'5');break
 case 12:show('斜率法　/　反算',semilog(t),['x = 1/T，y = ln(p/kPa)','斜率 k = (y₂ − y₁)/(x₂ − x₁)','k = '+D(Math.log(vap(t)/P)/(1/t-1/T),1)+' K','ΔHₘ = −R k = 40.668 kJ/mol'],['固定第一点 373.15 K、101.325 kPa。第二点由水的模型生成。','第二点温度越低，横坐标越大。直线截距为 C。','用两点计算斜率。多点实验可以先作线性拟合。','用相同模型生成并反算，检验符号和单位。真实测量会有散布。']);break
 case 13:show('特鲁顿规则　/　经验估算',bars('摩尔蒸发熵',[['非极性液体估值',88],['水在正常沸点',H/T],['差值',H/T-88]],'J/(mol·K)',n),['ΔSₘ = ΔHₘ / T<sub>b</sub>','ΔSₘ ≈ 88 J/(mol·K)','ΔHₘ ≈ '+D(.088*S.tb,2)+' kJ/mol','水　40668 / 373.15 ≈ 109'],['T<sub>b</sub> 是正常沸点，在 101.325 kPa 下取值。','一些非极性液体在正常沸点附近有这样的经验规律。','对假想非极性液体，用输入的沸点乘以 88。','水的蒸发熵明显偏大，下面直接用题给的蒸发焓。']);break
 case 14:show('例 3.8.2　/　高原沸点',water(boil(pr)),['p饱(T₂) = '+D(pr,3)+' kPa','ln(p₂/p₁) = '+D(Math.log(pr/P),5),'1/T₂ = 1/T₁ − (R/ΔHₘ) ln(p₂/p₁)','T₂ = '+D(boil(pr))+' K　/　'+D(boil(pr)-273.15)+' °C'],['取沸腾条件，忽略液柱高度和气泡曲率。','以 373.15 K、101.325 kPa 作参照。','蒸发焓取 40668 J/mol，R = 8.314 J/(mol·K)。','先取倒数，再减 273.15。教材给定西藏某地气压为 78.50 kPa。']);break
 case 15:show('安托万方程',chart('经验拟合　 /　 温区示意','t','lg p',n/3,u=>.1+1.25*u/(1+u*.5),'仅示曲线形状，未代入物质常数'),['ΔHₘ = f(T)','lg p = A − B/(t + C)','lg(p/Pa) = lg(p/kPa) + 3',S.unit?'A(Pa) = A(kPa) + 3':'A(kPa) = A(Pa) − 3'],['宽温区要考虑焓的温度依赖，可用物性数据积分，工程上也常用拟合式。','式（3.8.6）。lg 以 10 为底。A、B、C 成套使用，先查适用温区和温标。','只改变压力单位，数值相差一千倍。','温标不变时，换压力单位只改变 A。不能把 ln 与 lg 混用。']);break
 case 16:show('★ 图 3.8.2　/　两种压力',membrane(n),['T 固定，p(l) 与 p(g) 可不同','Gₘ(g) = Gₘ(l)','Gₘ(g) + dGₘ(g) = Gₘ(l) + dGₘ(l)','dGₘ(g) = dGₘ(l)'],['半透膜允许物质通过，能承受两侧压差。活塞位置变化为示意。','液相承受外压，气相是纯蒸气。两相达到物质交换平衡。','只改变液相所受压力，等待气相达到新的平衡。','新旧等式相减。这里保持温度不变，区别于沿通常共存线变温。']);break
 case 17:show('★ 恒温响应',bars('压力增量　/　体积比示意',[['液相增压',100],['气相响应',S.ratio]],'归一化增量',n),['dGₘ = −Sₘ dT + Vₘ dp','dT = 0 ⇒ dGₘ = Vₘ dp','Vg dp(g) = Vl dp(l)','dp(g)/dp(l) = Vl/Vg = '+D(r,3)],['摩尔体积用各相实际状态下的值。','恒温消去第一项。','代入两相的增量等式，保留两种不同的压力。','比值为正。远离临界通常很小，两相体积接近时增压效应明显。'],'7');break
 case 18:show('★ 从体积比到压力比',chart('液汞　 /　 100 °C','p(l)','p(g)',m/10,u=>(mercury(10*u)-36.39)/2,D(mercury(m))+' Pa'),['Vg ≈ RT/p(g)','dp(g)/p(g) = Vl dp(l)/(RT)','d ln p(g)/dp(l) = Vl/(RT)','ln(pg₂/pg₁) = Vl (pl₂ − pl₁)/(RT)'],['气相近似理想。液体和蒸气使用同一温度。','把气相压力移到左边，液相压力留在右边。','式（3.8.8）。Vl 代表液态摩尔体积。','再近似液体不可压缩。分别对两侧压力积分，左边取比，右边取差。'],'9');break
 case 19:show('例 3.8.3　/　液汞',bars('100 °C　 /　 饱和蒸气压',[['起点',36.4],['加压后',mercury(m)],['增加',mercury(m)-36.4]],'Pa',n),['Vl = 200.59 / 13.352 cm³/mol','Vl ≈ 15.023 × 10⁻⁶ m³/mol','ln(pg₂/36.40 Pa) = '+D(Math.log(mercury(m)/36.4),6),'pg₂ = '+D(mercury(m))+' Pa'],['摩尔质量用 g/mol，密度用 g/cm³。初始两侧都是 36.40 Pa。','温度取 373.15 K。','液相的末压先从 MPa 换成 Pa，再减去初压。','取指数再乘初压。1 MPa 对应 36.58 Pa，10 MPa 对应 38.21 Pa。']);break
 case 20:show('★ 从平面到液滴',chart('凸液面　 /　 定温示意','r','增幅',(S.rad-10)/490,u=>(drop(10+490*u)-1)*8,'半径 '+S.rad+' nm　 /　 相对增幅 '+D((drop(S.rad)-1)*100)+'%'),['Δp = 2γ/r','ln(p滴/p平) = Vl Δp/(RT)','ln(p滴/p平) = 2γ Vl/(rRT)','p滴/p平 = '+D(drop(S.rad),5)],['球形凸液面内压较高。γ 为表面张力，r 是半径。','忽略蒸气压变化对液相压差的贡献，液相增压就近似等于 2γ/r。再代入式 9。','开尔文公式。示例取 γ = 0.072 N/m、Vl = 18 cm³/mol、298.15 K。','半径越大越接近平面。凹液面曲率符号相反。']);break
 }
 const labels={ice:'终压',ratio:'Vl / Vg',temp:'第二点',boil:'当地气压',mp:'液相压力',rad:'半径',tb:'正常沸点'}
 const opts={unit:['kPa','Pa'],rev:['熔化','凝固']}
 const extra=opts[k]?choice(opts[k].map((v,i)=>[i,v]),k,S[k]):k?param(k,labels[k],k==='boil'?.005:k==='rad'||k==='tb'?1:.1):hint(({4:'图 3.8.1　 /　 α 与 β 为同一种纯物质',5:'两相各有一个体积项与熵项',6:'在同一点比较切线与相变数据',10:'两次近似分别检查',11:'温度取 K，压力单位前后一致',16:'图 3.8.2　 /　 恒温，活塞位移放大示意'})[p])
 const toggle=p===19?'<div class="group">'+btn('1 MPa','set:mp:1')+btn('10 MPa','set:mp:10')+'</div>':''
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(ΔVₘ|ΔSₘ|ΔHₘ|dGₘ|dT|dp|ln|Δp|Vg|Vl)/g).map((v,z)=>z%2?seg(v,v):v).join(''):row,j===n?(n===3?tagNo:p===11&&n===2?'4':p===15&&n===1?'6':p===18&&n===2?'8':''):'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+toggle+'<div class="ec-work">'+equations+'</div>'+hint(note)+controls(p),'ec')
}
