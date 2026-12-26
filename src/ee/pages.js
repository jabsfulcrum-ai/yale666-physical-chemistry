const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EE,modes=["KCl","ZnCl₂","ZnSO₄"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'25 ℃　/　盐的质量摩尔浓度 '+fm(z.molality*1000,2)+' mmol/kg')
}
function lab(){
 return box(status('观察','离子氛演示仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="离子氛演示仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','保持离子强度，改变盐的种类')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'离子强度平方根')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('球内示踪点表示统计分布。拖到左端看无限稀释极限，右端为极限式估算。'))
}

const predictions=[
 ['溶液电中性，能把离子强度算作零吗？','不能','各项乘电荷数的平方。',9],
 ['能把平均离子活度直接当作整体电解质的活度吗？','不能','整体活度是平均活度的 ν 次方。',6],
 ['同温同溶剂、同离子强度，能因价型不同得到不同的极限式估值吗？','能','斜率还取决于正负电荷数乘积。',14]]
const quizzes=[
 ['ZnCl₂ 完全解离时，离子强度等于盐的质量摩尔浓度的三倍。',true,'二价阳离子与两份一价阴离子合计后除以二。',9],
 ['离子氛由固定的几个近邻离子组成。',false,'它描述随时间平均的电荷分布。',12],
 ['常用对数趋于零，所以无限稀释时 γ± 为零。',false,'十的零次方为一。',15]]
const controlsByScene={4:'salt',5:'nu',6:'salt',7:'salt',8:'level',9:'salt',10:'unit',11:'mix',12:'cloud',13:'factor',14:'salt',15:'strength',16:'check'}
function contents(p,i,n,options,value,show){
 const salt=()=>options('KCl','ZnCl₂','ZnSO₄'),u='mol/kg'
 switch(p){
 case 4:
 salt()
 show(ions(i),[['KCl → K⁺ + Cl⁻','ZnCl₂ → Zn²⁺ + 2Cl⁻','ZnSO₄ → Zn²⁺ + SO₄²⁻'][i],'ν₊ = 1，ν₋ = '+(i===1?2:1),'ν = '+(i===1?3:2),'μ_B = ν₊ μ₊ + ν₋ μ₋'],['以一摩尔盐为基准。','分别读化学计量数。','正负离子计量数相加。','组成固定时，整体化学势是离子化学势的计量和。']);break
 case 5:
 options('一比一','一比二')
 show(flow('由加法得到乘积',['离子化学势求和','分出标准态贡献','合并对数','比较整体化学势'],n),['μᵢ = μᵢ° + RT ln aᵢ','μ_B° = μ₊° + '+(i?'2':'')+'μ₋°','ln a_B = ln a₊ + '+(i?'2 ':'')+'ln a₋','a_B = a₊ a₋'+(i?'²':'')],['在同一标度下定义活度。','加和时保留计量数。','相同的标准态项抵消，再除以 RT。','只有整体组合能由热力学量确定。']);break
 case 6:
 salt()
 show(ions(i),['ν = '+(i===1?3:2),'a_B = a₊ a₋'+(i===1?'²':''),i===1?'a± = ∛(a₊ a₋²)':'a± = √(a₊ a₋)','μ_B = μ_B° + ν RT ln a±'],['计量数决定根指数。','保留乘积中的计量幂。','这是计量加权几何平均。','整体活度等于 a± 的 ν 次方。']);break
 case 7:{
 salt()
 const r=i===1?2:1,b=.1*(r===2?Math.cbrt(4):1)
 show(bars('按每千克溶剂计',['正离子','负离子','平均'],[.1,.1*r,b],.2,u,4),['b₊ = ν₊ b，b₋ = ν₋ b','aᵢ = γᵢ bᵢ / b°','b± ≈ '+fm(b,4)+' mol/kg','a± = γ± b± / b°'],['按解离计量列出浓度。','活度因子表示偏离理想参照的程度。','浓度和活度因子都采用同一组计量权重的几何平均。','在无限稀释极限，γ± 趋近一。']);break}
 case 8:{
 options('0.01','0.05','0.10','0.50')
 const b=[.01,.05,.1,.5][i],g=[.544,.34,.265,.154][i],m=Math.cbrt(4)*b
 show(bars('H₂SO₄　/　25 ℃',['b','b±'],[b,m],.8,u,4),['b₊ = 2b，b₋ = b','b± = ∛4 b ≈ '+fm(m,4),'查表 γ± = '+fm(g,3),'a± ≈ '+fm(m*g,4)],['按钮给出盐的质量摩尔浓度，单位 mol/kg。','两份正离子、一份负离子。','查表使用盐的配制浓度。','这里用表值，未将极限公式延伸到浓溶液。']);break}
 case 9:case 10:{
 const hi=p===10
 hi?options('FeCl₃','ZnSO₄','Al₂(SO₄)₃'):salt()
 const [j,k,x,y]=(hi?[[1,3,3,1],[1,1,2,2],[2,3,3,2]]:[[1,1,1,1],[1,2,2,1],[1,1,2,2]])[i],a=j*x*x,b=k*y*y
 show(bars('各项对离子强度的贡献',['阳离子','阴离子','合计'],[a/2,b/2,(a+b)/2],hi?15:4,'以盐的质量摩尔浓度 b 为单位',1),['I = ½ Σ bᵢ zᵢ²','正离子项　½ × '+j+'b × '+x+'²','负离子项　½ × '+k+'b × (−'+y+')²','I = '+(a+b)/2+' b'],['对所有离子求和，再除以二。','先算离子浓度，再乘电荷数的平方。','负电荷也给出正贡献。','倍率取决于电荷和计量数。']);break}
 case 11:{
 value('BaCl₂ / (mmol/kg)')
 show(bars('各离子质量摩尔浓度',['K⁺','Ba²⁺','Cl⁻'],[100,i,100+2*i],160,'mmol/kg',0),['b(K⁺) = 100 mmol/kg','b(Cl⁻) = '+(100+2*i)+' mmol/kg','I = ½ (100 + 4 × '+i+' + '+(100+2*i)+')','I = '+fm((100+3*i)/1000,3)+' mol/kg'],['钾离子量不变。','每份氯化钡贡献两份氯离子。','括号内以 mmol/kg 计。','最后把毫摩尔换为摩尔。']);break}
 case 12:
 options('瞬时','统计平均')
 show(atmosphere(i),['同号排斥，异号吸引','热运动使近邻不断交换','异号离子平均富集','离子氛净电荷与中心电荷相反'],['强电解质在稀溶液中近似完全解离。','1923 年德拜与休克尔提出相互作用模型。','以中心离子为参照作时间平均。','球对称近似中，总补偿电荷大小等于中心电荷。']);break
 case 13:{
 value('γ± 的百分数')
 const g=i/100
 show(bars('1 ∶ 1 电解质',['理想参照','实际'],[1,g],1,'活度相对于理想参照的比例',2),['Δμ = μ − μ_ideal','Δμ = ν RT ln γ±','ln γ± ≈ '+fm(Math.log(g),4),'Δμ ≈ '+fm(2*8.314*298.15*Math.log(g)/1000,3)+' kJ/mol'],['保持温度、压力和组成一致。','标准态项和浓度项抵消。','这里用自然对数。','因子小于一时相对于理想参照偏低。']);break}
 case 14:
 salt()
 show(limitGraph(i,1),['lg γᵢ = −A zᵢ² √I','lg γ± = −A |z₊ z₋| √I','A ≈ 0.509','斜率 ≈ −'+fm(.509*[1,2,4][i],3)],['单离子式为理论模型。','对数按离子计量数加权，结合电中性。','25 ℃ 水溶液，I 用 mol/kg，A 的单位为 (mol/kg)⁻¹ᐟ²。','极稀时三条直线都趋向原点。']);break
 case 15:{
 value('I / (mmol/kg)')
 const z=model.state(1,Math.sqrt(i/15))
 show(limitGraph(1,z.u),['b = '+fm(z.molality,5)+' mol/kg','I = 3b = '+fm(z.I,3)+' mol/kg','lg γ± ≈ '+fm(z.lg,4),'γ± ≈ '+fm(z.gamma,3)],['氯化锌的浓度为当前离子强度的三分之一。','一份二价离子，两份一价离子。','电荷数乘积的绝对值为二。','结果是按极限式估算的近似值。']);break}
 case 16:{
 options('0.001 mol/kg','1 mol/kg')
 const g=10**(-.509*Math.sqrt(i?1:.001)),a=i?.605:.965
 show(bars('KCl 平均活度因子',['表值','极限式'],[a,g],1,'浓度升高后，仅对照误差',3),['I = b','表值 '+fm(a,3),'极限式 '+fm(g,3),i?'浓度过高，估算不可靠':'接近极限直线'],['氯化钾是一价盐。','读取表 7.4.1。','取 A = 0.509。','有限大小与离子间其他相互作用会影响浓溶液。']);break}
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
