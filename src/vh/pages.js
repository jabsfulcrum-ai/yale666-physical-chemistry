const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['反应在整个温区都吸热，升温能增大 K° 吗？','能','范托夫方程的分母为正，导数与反应焓同号。',6],
 ['外压从 101.325 降至 50 kPa，能降低石灰石分解温度吗？','能','目标平衡分压降低，交点移向较低温度。',13],
 ['能直接用 25 ℃ 的 K° 计算 1000 K 时的硫化氢分压吗？','不能','先把反应焓和熵校正到高温，再计算高温常数。',19]]
const quizzes=[
 ['放热反应的标准平衡常数随温度升高而增大。',false,'反应焓为负，ln K° 对温度的导数也为负。',6],
 ['以分解压等于外压为条件，降低外压可降低分解温度。',true,'分解吸热，平衡分压随温度升高而增大。',13],
 ['1000 K 时硫化氢分压极小，说明热容修正也可忽略。',false,'分压小只支持用总压近似氢气分压，不能据此忽略热容。',19]]
const keyFor=p=>p>=4&&p<=22?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
const sci=v=>{const [m,e]=v.toExponential(3).split('e');return m+' × 10'+String(+e).replace(/[-0-9]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c])}
const pressureLabel=v=>fm(v,3).replace(/\.?0+$/,'')
function live(u){
 const z=VH.state(S.amount,u),a=S.lock&&VH.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('炉温',fm(z.T,1).replace(/\.0$/,'')+' K')+kpi('平衡压 / kPa',fm(z.p))+kpi('K°',fm(z.k,4))+'</div>'+hint('外压 '+pressureLabel(z.ext)+' kPa　'+(a?'锁定 '+fm(a.T,1)+' K，平衡压 '+fm(a.p)+' kPa':Math.abs(z.p-z.ext)<.00001?'达到分解点':z.p<z.ext?'平衡压低于外压':'平衡压高于外压'))
}
function lab(){
 return box(status('观察','石灰石分解平衡炉',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分解炉与对数分压尺"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('外压','两种纯固体共存')+choice([[0,'101.325 kPa'],[1,'50 kPa'],[2,'150 kPa']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('900 K','phase:0')+btn('1050 K','phase:0.5')+btn('分解点','equilibrium')+btn('1200 K','phase:1')+'</div>'+slider('phase',0,1,.0001,'从 900 到 1200 K 扫描分解压')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('CaCO₃ ⇌ CaO + CO₂。忽略反应热容。标尺显示各温度下的平衡分压，未测量实际炉内压力。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label,10**-limits[k][2]):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const ex=[101.325,50,150][i],h=[20000,-20000,0][i]
 const hChoice=()=>pick('吸热','放热','零焓')
 const polyChoice=()=>pick('二次项','线性','常数')
 switch(p){
 case 4:{
 const T=[300,400,500][i]
 show('恒压　/　示例摩尔量',['H = 20 kJ/mol','S = 40 J/(mol·K)','G = '+F(20-.04*T)+' kJ/mol','导数 '+F(-20000/T**2,4)+' J/(mol·K²)'],
 ['(∂G / ∂T)ₚ = −S','∂(G/T) / ∂T = −S/T − G/T²','G + TS = H','[∂(G/T) / ∂T]ₚ = −H/T²'],
 ['固定组成与压力，先写吉布斯函数对温度的偏导。','把 G/T 看成 G 乘以温度的倒数，逐项求导。','通分后分子为 −(TS + G)。','两项合并后只剩焓。左侧假定焓、熵在此区间恒定。'],pick('300 K','400 K','500 K'));break}
 case 5:{
 show('范托夫方程　/　5.4.1',compare(h),
 ['d(ΔrG°/T) / dT = −ΔrH°/T²','ΔrG°/T = −R ln K°','−R d ln K° / dT = −ΔrH°/T²','d ln K° / dT = ΔrH° / (RT²)'],
 ['对各组分的标准摩尔量按计量数求和。','标准压力固定，反应式不变。K° 为无量纲数。','对温度求导。气体常数 R 与温度无关。','两边同除以 −R。示例选取 ΔᵣH° = '+h/1000+' kJ/mol。'],hChoice());break}
 case 6:{
 show('局部斜率　/　350 K',compare(h),
 ['ΔrH° = '+h/1000+' kJ/mol','R > 0，T² > 0','d ln K° / dT = '+F(h/8.314/350**2,5)+' K⁻¹',['升温　K° 增大','升温　K° 减小','此点斜率为零'][i]],
 ['按书写的正反应取焓变，反向书写需变号。','绝对温度必须大于零。','K° 为正，其导数与对数的导数同号。',i===2?'图示全区间零焓。若仅某点焓为零，只能说该点斜率为零。':'这是平衡位置的变化，反应速率不能由此确定。'],hChoice());break}
 case 7:{
 const c=[0,-10,-10][i],d=[700,10,700][i]
 show('基尔霍夫定律',['T₁ = 300 K','T₂ = '+(300+d)+' K','ΔᵣCₚ° = '+c+' J/(mol·K)','反应焓改变 '+F(c*d/1000,1)+' kJ/mol'],
 ['dΔrH° / dT = ΔrCₚ°','ΔrH₂° − ΔrH₁° ≈ ΔrCₚ° ΔT','ΔrH₁° = 20 kJ/mol','ΔrH₂° ≈ '+F(20+c*d/1000,1)+' kJ/mol'],
 ['反应热容为按计量数加权的热容差。','按该温区的平均热容差估算。','与初值比较，再判断精度是否足够。',['热容差全程为零，可直接按恒焓积分。','变化仅 0.1 kJ/mol。窄温区内可酌情近似。','变化达 7 kJ/mol，直接用室温焓会带来明显偏差。'][i]],pick('零热容差','窄温区','宽温区'));break}
 case 8:{
 const r=VH.ratio(300,i,20000)
 show('恒焓积分　/　5.4.2',compare(20000,i),
 ['∫₁² d ln K° = (ΔrH°/R) ∫₁² T⁻² dT','∫₁² T⁻² dT = 1/T₁ − 1/T₂','ln(K₂°/K₁°) = (ΔrH°/R)(1/T₁ − 1/T₂)','K₂° / K₁° = '+F(r,3)],
 ['下限为 300 K，上限为 '+i+' K。演示反应焓为 20 kJ/mol。','温度平方倒数的原函数是 −1/T。','左端为终态对数减初态对数。焓与 R 要用相同能量单位。','取指数得到常数之比。两端温度相等时，比值为一。'],range('T₂'));break}
 case 9:{
 const r=[4,.25,1][i]
 show('反算　/　两次观测',['T₁ = 300 K　K₁° = 1','T₂ = 400 K　K₂° = '+r,'1/T₁ − 1/T₂ = 1/1200 K⁻¹','ln(K₂°/K₁°) = '+F(Math.log(r),4)],
 ['L = ln(K₂°/K₁°)','D = 1/T₁ − 1/T₂','ΔrH° = RL/D','ΔrH° = '+F(8.314*1.2*Math.log(r))+' kJ/mol'],
 ['示例采用自然对数。','两温度须不同，差距过小容易放大读数误差。','只有焓近似不变时，才把结果视作温区内的恒定焓。','常数随温度升高而'+['增大，反应吸热。','减小，反应放热。','不变，恒焓模型给出零。'][i]],pick('比值 4','比值 0.25','比值 1'));break}
 case 10:{
 const pts=[2,2.25,2.5,2.75,3].map((x,j)=>[x,h/8314*(2.5-x)+[.04,-.05,0,.05,-.04][j]])
 const m=pts.reduce((s,[x,y])=>s+(x-2.5)*y,0)/.625
 show('多点拟合　/　5.4.3',chart('范托夫直线','1000 K / T','ln K°　　模拟观测点',2,3,-1.5,1.5,x=>m*(x-2.5),pts,null,1),
 ['ln K° = −ΔrH°/(RT) + C','x = 1000 K / T','拟合斜率 m = '+F(m,4),'ΔrH° ≈ '+F(-8.314*m)+' kJ/mol'],
 ['焓近似恒定时，对温度倒数作图得直线。','横轴从左向右温度下降，注意千倍缩放。','以最小二乘法拟合全部五个点，减小随机误差影响。','按横轴尺度换算。模拟读数有噪声，零焓档也有小偏差。'],hChoice());break}
 case 11:{
 const f=[1,-1,.5][i]
 show('例 5.4.1　/　298.15 K',['CaCO₃(s) ⇌ CaO(s) + CO₂(g)','ΔᵣH° = 178.32 kJ/mol','ΔᵣG° = 130.40 kJ/mol',['原式','反向书写','计量数减半'][i]],
 ['ΔrG° = '+F(130.4*f)+' kJ/mol','ln K° = −ΔrG° / (RT)','ln K° = '+F(Math.log(VH.lime(298.15))*f,4),'K° = '+sci(VH.lime(298.15)**f)],
 ['左表为原分解反应。切换写法，标准项随计量数缩放。','室温取 298.15 K。','将千焦换成焦后再除以 RT。',i?'接下来恢复原分解反应。':'常数极小，在常压室温下石灰石很难大量分解。'],pick('原式','逆式','半式'));break}
 case 12:{
 show('例 5.4.1　/　分解压',limePlot(ex),
 ['a(CaCO₃) ≈ a(CaO) ≈ 1','K° ≈ pₑ(CO₂) / p°','pₑ(CO₂) = '+pressureLabel(ex)+' kPa','目标 K° = '+F(ex/100,5)],
 ['两种纯固相均存在，近常压下忽略其压力修正。','气体按理想气体处理，标准压力为 100 kPa。','按教材显著分解的条件，二氧化碳的平衡分压达到外压。','常数由温度决定。外压改变的是目标值。实际方向还取决于 CO₂ 分压。'],pick('101.325 kPa','50 kPa','150 kPa'));break}
 case 13:{
 const t=VH.cross(i)
 show('例 5.4.1　/　反求温度',limePlot(i),
 ['L = ln(K₂°/K₁°) = '+F(Math.log(i/100/VH.lime(298.15)),3),'1/T₂ = 1/T₁ − RL/ΔrH°','T₂ ≈ '+F(t,2)+' K ≈ '+F(t-273.15,0)+' ℃','检验　pₑ = '+pressureLabel(i)+' kPa'],
 ['目标分压 '+pressureLabel(i)+' kPa。T₁ 取 298.15 K。','按题设把反应焓近似取为 178320 J/mol。','先用绝对温度计算，再减去 273.15。','按未舍入温度回代。标准状态下 ΔᵣG° ≈ '+F(-8.314*t*Math.log(i/100),1)+' J/mol。'],range('外压'));break}
 case 14:{
 const T=[1000,700,400][i],z=VH.zinc(T),a=VH.zinc(298.15),L=Math.log(a.k)+(163470+10.3*298.15)/8.314*(1/298.15-1/T)-10.3/8.314*Math.log(T/298.15)
 show('两条路径　/　例 5.4.2',['先校正 ΔᵣH° 与 ΔᵣS°','合成 ΔᵣG° = '+F(z.g/1000,3)+' kJ/mol','ln K° = −ΔᵣG° / RT','路径一　ln K° = '+F(Math.log(z.k),4)],
 ['另一条路　ΔrH°(T) = A + BT','A = ΔrH₁° − BT₁','ln(K₂°/K₁°) = [A(1/T₁ − 1/T₂) + B ln(T₂/T₁)]/R','路径二　ln K° = '+F(L,4)],
 ['取下一例的平均热容差 B = −10.3 J/(mol·K)。','T₁ = 298.15 K，ΔᵣH₁° = 163470 J/mol。','将线性焓代入范托夫方程积分。','两条路使用同一组热容和参考数据。此处保留全部中间位。'],pick('1000 K','700 K','400 K'));break}
 case 15:{
 const data=[[-20.63,0,-184.10,0],[205.6,41.6,57.7,130.7],[45.7,29.3,56.3,29.0]][i]
 show('ZnS(s) + H₂(g) ⇌ Zn(s) + H₂S(g)',['H₂S(g)','Zn(s)','ZnS(s)','H₂(g)'].map((v,j)=>v+'　　 '+F(data[j],i?1:2)),
 ['Σ νᵢ Xᵢ = X产物之和 − X反应物之和','产物和　'+F(data[0]+data[1],i?1:2),'反应物和　'+F(data[2]+data[3],i?1:2),['ΔrH° = 163.47 kJ/mol','ΔrS° = 58.8 J/(mol·K)','ΔrCₚ° ≈ −10.3 J/(mol·K)'][i]],
 [['298.15 K 的标准生成焓，单位 kJ/mol。','298.15 K 的标准摩尔熵，单位 J/(mol·K)。','给定温区的平均摩尔定压热容，单位 J/(mol·K)。'][i],'产物为硫化氢与锌，计量数都为正一。','反应物为硫化锌与氢气，计量数都为负一。','固体要参与热力学函数求和。依照题设保留指定物态，忽略相变。'],pick('生成焓','摩尔熵','平均热容'));break}
 case 16:{
 const z=VH.zinc(i)
 show('例 5.4.2　/　焓校正',zincPlot(0,i),
 ['ΔrH₂° = ΔrH₁° + ∫₁² ΔrCₚ° dT','温差 = '+F(i-298.15)+' K','校正 = '+F((z.h-163470)/1000,3)+' kJ/mol','ΔrH₂° ≈ '+F(z.h/1000)+' kJ/mol'],
 ['298.15 K 时，标准反应焓为 163.47 kJ/mol。后三幕共用目标温度。','目标温度减去 298.15 K。','以 −10.3 乘温差得到焦每摩尔，再换成千焦。','反应热容为负，高温反应焓比室温的小，但仍为正。'],range('目标温度　'+i+' K'));break}
 case 17:{
 const z=VH.zinc(i)
 show('例 5.4.2　/　熵校正',zincPlot(1,i),
 ['ΔrS₂° = ΔrS₁° + ∫₁² (ΔrCₚ°/T) dT','校正 ≈ ΔrCₚ° ln(T₂/T₁)','校正 ≈ '+F(z.s-58.8)+' J/(mol·K)','ΔrS₂° ≈ '+F(z.s)+' J/(mol·K)'],
 ['参考熵为 58.8 J/(mol·K)。','用同一平均热容差近似，温度之比必须用开尔文。','热容差为负，升温后反应熵减小。','下一幕沿用这个温度，将焓和熵代入 ΔrG° = ΔrH° − TΔrS°。'],range('目标温度　'+i+' K'));break}
 case 18:{
 const z=VH.zinc(i),a=+F(z.h/1000),b=+F(z.s),g=a-i*b/1000
 show('例 5.4.2　/　高温常数',zincPlot(2,i),
 ['ΔrG° = ΔrH° − T ΔrS°','ΔrG° = '+a+' − '+i+' × '+b+' / 1000','ΔrG° ≈ '+F(g)+' kJ/mol','K° ≈ '+sci(Math.exp(-g*1000/(8.314*i)))],
 ['图中用未舍入的值。右侧沿用教材算法，先把焓和熵各保留两位小数。','焓用千焦、熵用焦，乘温度后再除以一千。','标准项为正，常数应小于一。','用 K° = exp(−ΔᵣG°/RT) 求无量纲常数。末位取决于中间舍入。'],range('目标温度　'+i+' K'));break}
 case 19:{
 const q=1.816e-6,ap=i*1000*q,x=ap/(1+q)
 show('例 5.4.2　/　1000 K',['总压　'+pressureLabel(i)+' kPa','K° = 1.816 × 10⁻⁶','近似值　'+F(ap,7)+' Pa','精确式　'+F(x,7)+' Pa'],
 ['K° = p(H₂S) / p(H₂)','p(H₂) = p − p(H₂S)','p(H₂S) = K°p / (1 + K°)','p(H₂S) ≈ '+F(x,3)+' Pa'],
 ['按例题取纯固相和理想气体。两气体的标准压力约去。','气相只含这两种组分，平衡时氢气仍占绝大部分。','代回总压关系。左图使用同一个舍入后的 K° 比较两式。','用 K°p 近似，相对误差为 1.816 ppm。题设下硫化锌很难被氢气还原。'],range('总压'));break}
 case 20:{
 const z=VH.poly(i,500)
 show('热容积分　/　5.4.4',['演示　Δa = 10',i===2?'Δb = 0':'Δb = 0.02',i?'Δc = 0':'Δc = 0.00003','ΔH₀ = '+F(z.h0,1)+' J/mol'],
 ['Cₚ = a + bT + cT²','ΔrCₚ° = Δa + Δb T + Δc T²','dΔrH° = ΔrCₚ° dT','ΔrH° = ΔH₀ + Δa T + Δb T²/2 + Δc T³/3'],
 ['示例温区 300 至 500 K，热容用 J/(mol·K)，系数单位依次再除以相应温度幂。','各系数由各组分按计量数加权求和。','用基尔霍夫定律将热容差变为焓的微分。','参考焓取 300 K 时 20000 J/mol。ΔH₀ 为积分常数，不必外推至零开尔文。'],polyChoice());break}
 case 21:{
 const z=VH.poly(i,500)
 show('逐项积分　/　5.4.5',['沿用上幕演示系数','ΔH₀ = '+F(z.h0,1)+' J/mol','x = T / (1 K)','500 K　ln K° = '+F(z.l,4)],
 ['R d ln K° = (ΔrH°/T²) dT','R d ln K°/dT = ΔH₀/T² + Δa/T + Δb/2 + Δc T/3','R ln K° = −ΔH₀/T + Δa ln x + Δb T/2 + Δc T²/6 + IR','ln K° = [−ΔH₀/T + Δa ln x + Δb T/2 + Δc T²/6]/R + I'],
 ['代入上一幕的反应焓多项式。','各项分别除以温度平方。','温度以 K 计，ln x 对应书中的 ln T。积分常数写成 IR。','演示取 300 K 时 K° = 1。下一幕展示如何确定 I。'],polyChoice());break}
 case 22:{
 const z=VH.poly(i,500)
 show('参考态　/　5.4.6',['300 K　K° = 1','参考 ΔᵣG° = 0','I = '+F(z.I,4),'500 K　K° = '+F(Math.exp(z.l),3)],
 ['ΔrG° = −RT ln K°','F(T) = ΔH₀ − Δa T ln x − Δb T²/2 − Δc T³/6','ΔrG° = F(T) − IRT','I = [F(T₁) − ΔrG₁°] / (RT₁)'],
 ['把上一幕每项乘以 −RT。','用 F(T) 收集已知项。x = T / (1 K)。','在参考温度代入已知的标准摩尔反应吉布斯函数。','回代得 500 K 时 ΔᵣG° = '+F(z.g/1000,3)+' kJ/mol。再由常数求平衡组成。'],polyChoice());break}
 }
 const pretty=s=>s.replace(/Δ([rfc])([GHSC])([ₚ₁₂]?)°/g,'Δ<sub>$1</sub>$2$3°')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const text=j===n?row.split(/(ΔrG°|ΔrH°|ΔrS°|ΔrCₚ°|K°|RT|ΔH₀|ln x|T²|T₁|T₂)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row)
  return mathBlock(row.length>23?'<span class="'+(row.length>31?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
