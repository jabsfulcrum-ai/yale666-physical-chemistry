const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const predictions=[["能直接用 Z 比较实气和理想气体在同温同压下的摩尔体积吗？","能","分母 RT/p 恰是理想气体的摩尔体积。",4],["能把范德华方程算出的临界压缩因子当作所有气体的实测值吗？","不能","模型给出 0.375，许多实测值在 0.26 至 0.29 之间。",7],["已知温度和摩尔体积，能用图来反求压力吗？","能","用定义式作出一条约束线，找出它与等温线的交点。",15]]
const quizzes=[["压缩因子有压力单位。",false,"分子 pVₘ 和分母 RT 都是每摩尔的能量，单位消去。",4],["两气体对比温度相同，开尔文温度就必定相同。",false,"还要分别乘以各自的临界温度。",8],["相同对比温压下，简单气体的压缩因子常可近似相同。",true,"这是双参数图的依据，对强极性分子要另行评估。",11]]
const keyFor=p=>["d4","d5","d6","d7","d8","d9","d9","d11","d12","d13","d14","d15","d16"][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=IE,R=model.R,modes=["甲烷","二氧化碳","氮气"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'Tᵣ = 1.25　/　范德华模型')
}
function lab(){
 return box(status('观察','对比态压力台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="对比态压力台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','等温压缩')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'压缩行程')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('拖动滑杆，比较起点与终点。换档后再试一次，留意哪一个量不变。'))
}

function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 switch(p){
 case 4:{
 extra=param(k,"示例体积 / L",10**-limits[k][2]); notes=["实际状态方程可用 Z 修正理想关系。","总式同除 n 再除以 RT，所有单位相消。","比较两种体积时温度、压力必须相同。","这里的自拟体积只用于练习比值。"];
 const v=R*300/100;show(columns('1 mol　/　体积 L',['实气','理想'],[i,v],0,3),'pV = ZnRT','Z = pVₘ / RT','= Vₘ(实) / Vₘ(理)','Z = '+F(i/v,4));break}
 case 5:{
 extra=choice([[0,"0.8"],[1,"1.0"],[2,"1.2"]],k,i); notes=["这是同一温压下的体积比较。","实际气体的体积通过修正系数给出。","当 Z 小于一，按体积比可说比理想气体更易压缩。","单个比值并不能确定等温线的斜率。"];
 const z=[.8,1,1.2][i];show(columns('以理想摩尔体积为 1',['实际','理想'],[z,1],0,1),'Vₘ(理) = RT / p','Vₘ(实) = ZRT / p','Vₘ(实) / Vₘ(理) = '+F(z,1),['体积小 20%','体积相等','体积大 20%'][i]);break}
 case 6:{
 extra=param(k,"对比压力",10**-limits[k][2]); notes=["用 Z 简写两种不同的位力展开。","各系数需分别配合对应变量。","定温下压力趋零，摩尔体积趋于无穷大。","两种级数都只剩第一项。"];
 show(graph('模型　/　Tᵣ = 1.25','pᵣ','Z',0,1,.6,1.08,x=>zAt(x,1.25),i,()=>1,'左端为零压极限'),'Z = 1 + Bp + Cp² + …','= 1 + B′/Vₘ + C′/Vₘ² + …','p → 0，Vₘ → ∞','左端 Z → 1，当前 '+F(zAt(i,1.25),3));break}
 case 7:{
 extra=choice([[0,"0.26"],[1,"0.28"],[2,"0.29"]],k,i); notes=["三项物性取自同一种物质的临界点。","把 a 除以 27b²，再乘 3b。","将临界温度公式代入分母。","a 与 b 消掉了，但统一的模型值高于常见实测范围。"];
 const z=[.26,.28,.29][i];show(columns('实测范围内选值与模型比较',['选值','模型'],[z,.375],1,3),'Z_c = p_c Vₘ,c / (RT_c)','p_c Vₘ,c = a / (9b)','RT_c = 8a / (27b)','Z_c = 3/8 = 0.375');break}
 case 8:{
 extra=choice([[0,"甲烷"],[1,"二氧化碳"],[2,"氮气"]],k,i); notes=["对比量都以本物质临界值为基准。","临界点的三项对比量都为一。","相同倍数乘不同的临界温度。","真实压力不同，缸中的对比表却能指向同一位置。"];
 show(columns('同一 Tᵣ　/　温度 K',names,tc.map(t=>t*1.25),i,2),'Tᵣ = T / T_c，pᵣ = p / p_c','Vᵣ = Vₘ / Vₘ,c','T = '+F(tc[i]*1.25)+' K','p = '+F(pc[i]*1.25,1)+' kPa');break}
 case 9:{
 extra=param(k,"对比体积",10**-limits[k][2]); notes=["v 表示摩尔体积，用模型临界值 3b 作单位。","用 Tᵣ 倍临界温度替代 T。","两边同除临界压力 a/(27b²)，先后约去 a 和 b。","改变对比体积再和实验中的对比表核对。"];
 show(graph('范德华模型　/　Tᵣ = 1.25','Vᵣ','pᵣ',.8,4,0,3,x=>reducedP(x,1.25),i),'p = pᵣp_c，v = 3bVᵣ','RT = 8aTᵣ / (27b)','pᵣ = 8Tᵣ/(3Vᵣ − 1) − 3/Vᵣ²','pᵣ = '+F(reducedP(i,1.25),3));break}
 case 10:{
 extra=param(k,"对比体积",10**-limits[k][2]); notes=["先把临界常数放在同一组。","这组常数的比值恰好就是临界压缩因子。","只有在范德华模型中才直接取 0.375。","同样的对比状态给出同样的模型压缩因子。"];
 const p=reducedP(i,1.25);show(graph('范德华模型　/　Tᵣ = 1.25','Vᵣ','Z',.8,4,.4,1,x=>.3*x*reducedP(x,1.25),i),'Z = pᵣp_c VᵣVₘ,c / (RTᵣT_c)','= Z_c pᵣVᵣ / Tᵣ','= 0.375 × '+F(p,3)+' × '+F(i)+' / 1.25','Z ≈ '+F(.3*p*i,4));break}
 case 11:{
 extra=choice([[0,"简单分子"],[1,"极性分子"],[2,"轻气体"]],k,i); notes=["对应状态原理认为两个对比量相同，第三个通常近似相同。","简单近球形分子最适合，强极性分子往往偏离。","轻气体按教材第 25 页脚注修正。","该修正只用于指定经验换算，不改变真实临界点。"];
 show(['查临界值','查分子特性','选对应图线','复核精度'],'给定 pᵣ 和 Tᵣ',['近球形、弱极性','如水蒸气','H₂、He、Ne'][i],['Vᵣ 大致相等','偏差可能很大','pᵣ = p / (p_c + 800 kPa)'][i],['通常可初估 Z','优先用专用数据','Tᵣ = T / (T_c + 8 K)'][i]);break}
 case 12:{
 extra=choice([[0,"1.10 倍"],[1,"1.25 倍"],[2,"2.00 倍"]],k,i); notes=["教材图来自多种气体实验数据的归纳。","此处用模型曲线练习相同查法，保留对数横轴。","从交点水平读到纵轴。","图中只画临界温度以上的曲线，低温查图还需辨别相变。"];
 const t=[1.1,1.25,2][i];show(zPlot(t,1),'横轴　pᵣ = 1','等温线　Tᵣ = '+F(t),'纵轴　Z ≈ '+F(zAt(1,t),3),'本图为模型计算值');break}
 case 13:{
 extra=param(k,"对比压力",10**-limits[k][2]); notes=["降低压力，橙点向左移动。","从稀薄状态开始加压，体积比先降低。","压力再提高，有限分子体积的影响增强。","这条曲线只说明选定温度，不能推广到所有温度。"];
 show(zPlot(1.25,i),'低压极限　Z → 1','先降　吸引影响较明显','后升　排除体积影响增强','当前 Z ≈ '+F(zAt(i,1.25),3));break}
 case 14:{
 extra=param(k,"绝对压力 / MPa",10**-limits[k][2]); notes=["先分别用本物质的临界温度和压力约化。","原压力和临界压力都用兆帕。","把当前交点的纵坐标读出来。","R 取 8.314，压力换为千帕，所得摩尔体积以升每摩尔表示。"];
 const x=i/4.6,z=zAt(x,1.25);show(zPlot(1.25,x),'Tᵣ = 238.25 / 190.6 = 1.25','pᵣ = '+F(i)+' / 4.60 ≈ '+F(x,3),'Z ≈ '+F(z,4),'Vₘ = ZRT / p ≈ '+F(z*R*238.25/(i*1000),4)+' L/mol');break}
 case 15:{
 extra=param(k,"摩尔体积 / L·mol⁻¹",10**-limits[k][2]); notes=["已知量都集中在方括号中。","在线性坐标下，定义式是一条经过原点的直线。","交点横坐标就是所求的对比压力。","最后乘临界压力还原实际压力。"];
 const s=4600*i/(R*238.25),x=reducedP(i/(.375*R*190.6/4600),1.25),r=1.4/s;show(graph('实线为等温线　/　虚线为约束','pᵣ','Z',0,r,0,1.4,v=>zAt(v,1.25),x,v=>s*v,'横轴线性'),'p = pᵣp_c','Z = [p_c Vₘ / (RT)] pᵣ','= '+F(s,3)+' pᵣ','p ≈ '+F(4.6*x,3)+' MPa');break}
 case 16:{
 extra=param(k,"摩尔体积 / L·mol⁻¹",10**-limits[k][2]); notes=["在不同等温线上都取相同对比压力，收集压缩因子。","再画出由定义式给出的反比曲线。","橙点同时符合两个关系。","读出横坐标并乘临界温度，检查是否落在所取温区内。"];
 const m=4600*i/(R*190.6),v=m/.375,t=(1+3/v**2)*(3*v-1)/8;show(graph('固定 pᵣ = 1　/　虚线为约束','Tᵣ','Z',1.01,1.81,.2,1.4,r=>zAt(1,r),t,r=>m/r),'T = TᵣT_c','Z = [pVₘ / (RT_c)] / Tᵣ','Tᵣ ≈ '+F(t,4),'T ≈ '+F(t*190.6,2)+' K');break}
 }
 note=notes[n]
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
