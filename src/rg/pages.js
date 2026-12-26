const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['固定温度和反应式，升压能改变标准平衡常数吗？','不能','标准态固定时，改变体系压力不会改变 K°。',6],
 ['用单组分逸度因子查图，能保证与表值完全相同吗？','不能','查图是近似估算，组成计算要按题意选用表值。',11],
 ['本例考虑非理想性后，算得的氨含量能更接近实测值吗？','能','修正后约为 26.1%，更接近实测的 26.4%。',16]]
const quizzes=[
 ['温度不变时，增大总压会改变同一反应的 K°。',false,'同一反应及标准态下，K° 只由温度决定。',6],
 ['本例可把查图估值 0.795 当作表中给出的 0.773。',false,'查图精度和近似方法会产生偏差，应按题给表值计算。',11],
 ['本例 Kφ 小于 1，修正后的平衡分压商大于 K°。',true,'Kₚ° = K° / Kφ，所以本例的修正提高了计算所得氨含量。',16]]
const keyFor=p=>p>=4&&p<=19?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
function live(u){
 const z=RG.state(S.amount,u),a=S.lock&&RG.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('总压 / MPa',fm(z.p))+kpi('Kφ',fm(z.phi,3))+kpi('氨含量 / %',fm(z.y*100))+'</div>'+hint(a?'锁定 '+fm(a.p)+' MPa　Kφ = '+fm(a.phi,3)+'　氨 '+fm(a.y*100)+'%':'氮气转化率 '+fm(100*z.alpha)+'%　理想参照 '+fm(100*z.ideal)+'%')
}
function lab(){
 return box(status('观察','高压合成氨平衡仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="压力、逸度修正与氨含量"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('试算','500 ℃　/　N₂∶H₂ = 1∶3')+choice([[0,'表值修正'],[1,'理想气体'],[2,'定压对照']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节总压或定压修正')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint(S.amount===2?'固定 30.4 MPa，试把 Kφ 从 1 调到 0.773。这是计算对照，不能独立调节物性。':'总压从 1.01 升至 30.4 MPa。表间线性插值仅供观察，进度不代表反应时间。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label,10**-limits[k][2]):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const K=.00375,P=30.4,Z=RG.solve(),A=RG.solve(P,1),pc=v=>F(v*100,2)+'%',zeta=3**1.5/4
 switch(p){
 case 4:{
 const g=['N₂','H₂','NH₃'][i],f=[1.08,1.09,.94][i]
 show('以 '+g+' 为例',['理想气体','真实气体','逸度替代分压','同温同分压作差'],
 ['μ(id) = μ° + RT ln(p_B/p°)','μ = μ° + RT ln(f_B/p°)','f_B = φ_B p_B','(μ−μ(id))/RT = ln '+f+' ≈ '+F(Math.log(f),3)],
 ['B 代表 '+g+'。对数内必须是无量纲比值。','f 表示逸度，与教材中带波浪号的压力同义。','φ 是逸度因子。这里取例题查图估值 '+f+'。','两式相减，标准项抵消。'+(f>1?'逸度高于分压。':'逸度低于分压。')],pick('N₂','H₂','NH₃'));break}
 case 5:{
 const b=['N₂','H₂','NH₃'][i],nu=['−½','−3/2','1'][i]
 show('式（5.7.1）',['按计量数求和','分开标准项','把系数变成指数','合并成反应商'],
 ['ΔrG = Σ ν_B μ_B','ΔrG° = Σ ν_B μ_B°','ln Q = Σ ν_B ln(f_B/p°)','ΔrG = ΔrG° + RT ln Q'],
 ['以生成 1 mol 氨为准。'+b+' 的计量数为 '+nu+'。','把化学势中的标准项单独相加，留下对数项。','Q = ∏(f_B/p°)^(ν_B)。选中组分的指数为 '+nu+'。',b+(i===2?' 为产物，逸度比在分子。':' 为反应物，逸度比在分母。')+'此式也适用于非平衡组成。'],pick('N₂','H₂','NH₃'));break}
 case 6:{
 const q=[.5,1,2][i]
 show('式（5.7.2a）、（5.7.3）',['平衡时反应驱动力消失','用平衡逸度定义常数','标准项由温度决定','再看偏离平衡的方向'],
 ['ΔrG = 0，Q = K°','K° = ∏(f_B,eq / p°)^(ν_B)','ΔrG° = −RT ln K°','ΔrG / RT = ln '+q+' ≈ '+F(Math.log(q),3)],
 ['等于零的是实际反应吉布斯函数变，不要求标准项为零。','eq 表示平衡。标准态为 100 kPa 的纯理想气体。','反应写法和标准态固定，温度一定，K° 不随总压改变。','取 Q/K° = '+q+'。'+['实际驱动力指向正反应。','此时平衡，标准项仍可非零。','实际驱动力指向逆反应。'][i]],pick('Q/K° = 0.5','等于 1','等于 2'));break}
 case 7:{
 const f=[1,.773,1.2][i]
 show('式（5.7.2b、c）',['按组分拆分逸度','合并逸度因子','合并相对分压','由标准常数反求分压商'],
 ['f_B/p° = φ_B (p_B/p°)','Kφ = ∏ φ_B^(ν_B)','Kₚ° = ∏(p_B,eq / p°)^(ν_B)','Kₚ° / K° = 1 / '+f+' ≈ '+F(1/f,3)],
 ['以下各量均取平衡状态的值。','计量数的正负号不能丢。混合物的逸度因子一般也与组成有关。','两部分相乘得到 K° = Kφ Kₚ°。','当 Kφ '+['等于 1 时，两者相等。','小于 1 时，分压商较大。','大于 1 时，分压商较小。此档为假设值。'][i]],pick('1','0.773','1.2'));break}
 case 8:{
 const f=[1,.994,.773][i]
 show('500 ℃　/　合成氨',['选取模型与压力','标准常数保持不变','取逸度因子乘积','求出分压商'],
 [['理想气体','p = 1.01 MPa','p = 30.4 MPa'][i],'K° = 3.75 × 10⁻³','Kφ = '+F(f,3),'Kₚ° = K° / Kφ ≈ '+F(K/f,6)],
 ['后两档取表 5.7.1 的真实气体数据。','以生成 1 mol 氨为准。','理想气体各 φ 均为 1，真实气体在低压极限趋近此值。','相对 K°，分压商增加 '+pc(1/f-1)+'。能否忽略要看允许误差。'],pick('理想','低压','高压'));break}
 case 9:{
 const a=RG.table[i]
 show('表 5.7.1　/　Kφ',factorTable(i),[0,3,4,6].map(j=>F(RG.pressures[j])+' MPa　→　'+F(a[j],3)),
 ['沿选中温度的一行读数。1.01 MPa 时接近 1。','10.13 MPa 时偏离已可辨认。10 MPa 不是普适分界。','比较同一压力下三个温度的值。','在 '+RG.temps[i]+' ℃ 和 101.13 MPa 下，Kφ 比 1 低 '+pc(1-a[6])+'。'],pick('450 ℃','475 ℃','500 ℃'));break}
 case 10:{
 const [g,Tc,Pc,f]=[['N₂',126.15,3.39,1.08],['H₂',33.25,1.297,1.09],['NH₃',405.48,11.313,.94]][i]
 show('例 5.7.1　/　'+g,['查临界常数','对比温度','对比压力','普遍化逸度因子图'],
 ['T_c = '+Tc+' K，p_c = '+Pc+' MPa','T_r = 773.15 / '+(i===1?'(33.25+8)':Tc)+' ≈ '+F(773.15/(Tc+(i===1?8:0))), 'p_r = 30.4 / '+(i===1?'(1.297+0.8)':Pc)+' ≈ '+F(P/(Pc+(i===1?.8:0))),'φ('+g+') ≈ '+F(f)],
 ['温度用开尔文，压力用 MPa。对比量均无量纲。',i===1?'氢气按教材脚注把临界温度加 8 K。':'T_r = T / T_c。',i===1?'氢气的压力分母也要加 0.8 MPa。':'p_r = p / p_c。用总压估算。','按例题给出的图读值估计。读图有近似，不能代替精确物性计算。'],pick('N₂','H₂','NH₃'));break}
 case 11:{
 const f=RG.estimate()
 show('查图估算与表值',['写出标准化反应式','保留半整数指数','代入图读值',['查表','绝对差','相对误差'][i]],
 ['½N₂ + 1.5H₂ ⇌ NH₃','Kφ = φ(NH₃) / √[φ(N₂)φ(H₂)³]','0.94 / √(1.08 × 1.09³) ≈ '+F(f,3),['表值 Kφ = 0.773','|估值 − 表值| ≈ '+F(Math.abs(f-.773),3),'相对误差 ≈ '+pc(f/.773-1)][i]],
 ['先确定所写反应对应 1 mol 氨。','分母中两个因子的指数分别为 1/2 和 3/2。','查图仅作估算，并非例题指定的组成计算值。',['500 ℃、30.4 MPa，用 0.773 继续。','两者都是无量纲数。','分母取表值。教材取整约为 3%。'][i]],pick('表值','绝对差','相对误差'));break}
 case 12:{
 show('物料衡算　/　mol',balance(i,n),
 ['n₀(N₂) = 1，n₀(H₂) = 3','n(N₂) = 1−α，n(H₂) = 3(1−α)','n(NH₃) = 2α，Σn = 4−2α','y(NH₃) = α/(2−α) = '+F(i/(2-i),4)],
 ['α 是氮气转化率。进料不含氨及惰性气体。','消耗 α mol 氮气就消耗 3α mol 氢气。','每消耗 1 mol 氮气和 3 mol 氢气，生成 2 mol 氨，总量净减 2 mol。','α 看投进去的氮气消耗了多少，y 看混合气里有多少氨。试算组成未必已平衡。'],range('转化率 α'));break}
 case 13:{
 show('分压商的化简',['相对分压','合并压力指数','代入平衡物料','整理分母'],
 ['P_B = y_B p/p°','Σν = 1 − ½ − 3/2 = −1','Kₚ° = y(NH₃) / √[y(N₂)y(H₂)³] / P','Kₚ° = 4α(2−α) / [√27 (1−α)² P]'],
 ['P = p/p°。组分相对分压 P_B 也无量纲。','总压比的指数为负一，故出现 1/P。','代入 y(N₂) = (1−α)/(4−2α)，氢气摩尔分数是其三倍。',['分母根式化为 √27 (1−α)²/(4−2α)²。','分子 2α/(4−2α) 与分母约去一项，留下 2α(4−2α)。','相同压力单位才能相除。30.4 MPa 对应 P = 304。'][i]],pick('化根式','约公因子','验单位'));break}
 case 14:{
 const r=1-A.alpha
 show('求氮气转化率',['定义组合量','改写二次项','移项与开方','舍去非物理解'],
 ['B = (√27/4) Kₚ° P','B = α(2−α)/(1−α)²','(1−α)² = 1/(1+B)',['α = 1 − 1/√(1+B)','理想根 α ≈ '+F(1-r,4),'另一根 α ≈ '+F(1+r,4)+' > 1'][i]],
 ['P = p/p°，√27/4 ≈ '+F(zeta,3)+'。','α(2−α) = 1 − (1−α)²。','代入后 B + 1 = 1/(1−α)²。',['氮气余量不能为负，1−α 必须非负。','取 30.4 MPa，按理想气体计算。','另一根将使氮气剩余量小于零，必须舍去。'][i]],pick('通式','有效根','舍弃根'));break}
 case 15:{
 const z=RG.solve(i,1)
 show('理想气体　/　500 ℃',yieldPlot(i,true),
 ['Kφ = 1，Kₚ° = 0.00375','P = p / p° = '+F(i/.1,1),'α = 1 − 1/√(1+B) ≈ '+F(z.alpha,4),'y(NH₃) = α/(2−α) ≈ '+pc(z.y)],
 ['忽略真实气体修正，Kₚ° 等于标准常数。','注意 p° = 0.1 MPa。','B = (√27/4) Kₚ° P。','在 30.4 MPa 时，按理想气体算得氨含量约为 22.3%。'],range('总压'));break}
 case 16:{
 const z=RG.solve(P,i)
 show('固定 30.4 MPa　/　500 ℃',comparison(1,z.y),
 ['Kφ = '+F(i,3),'Kₚ° = K° / Kφ ≈ '+F(z.kp,6),'α = 1 − 1/√(1+B) ≈ '+F(z.alpha,4),'y(NH₃) = α/(2−α) ≈ '+pc(z.y)],
 ['表给值为 0.773，调节仅作敏感性分析。','固定 K°，把它除以 Kφ。Kφ 越小，所需的平衡分压商越大。','仍用 B = (√27/4) Kₚ° P，P = 304。','图中修正栏随 Kφ 变化。取 0.773 时，氨含量约为 26.1%。'],range('Kφ'));break}
 case 17:{
 const b=[22.3,26.1,26.4][i],d=26.4-b
 show('实测对照　/　500 ℃',comparison(i),
 ['实测含量　26.4%',['理想　22.3%','按表修正　26.1%','实测　26.4%'][i],'相差 '+F(d,1)+' 个百分点','相对误差 ≈ '+F(d/26.4*100,2)+'%'],
 ['取 30.4 MPa 的教材数据。','依教材，含量先取一位小数作比较。','先将两个百分数相减，得到相差的百分点。下一步再除以实测值。',['除以实测值 26.4%，教材取整约为 16%。','分母仍为实测值，教材取整约为 1%。','实测值自身是误差计算的基准。'][i]],pick('理想','按表修正','实测'));break}
 case 18:{
 const f=RG.factor(i),z=RG.solve(i,f),a=RG.solve(i,1)
 show('500 ℃　/　同压对照',yieldPlot(i),
 ['Kφ ≈ '+F(f,3),'理想　'+pc(a.y),'修正　'+pc(z.y),'相差 '+F((z.y-a.y)*100,2)+' 个百分点'],
 ['取表值，表间用线性插值示意。','同温同压，先令 Kφ 为 1。','再代入修正后的分压商。','降低总压，两种算法渐趋一致。图中连线仅用于观察趋势。'],range('总压'));break}
 case 19:{
 const v=[K,.773,Z.kp][i],name=['K°','Kφ','Kₚ°'][i]
 show('反应式加倍',['原式按 1 mol 氨书写','全部计量数乘二','对应乘积也要平方','恢复相同的组成'],
 ['½N₂ + 1.5H₂ ⇌ NH₃','N₂ + 3H₂ ⇌ 2NH₃',name+' → ('+name+')² ≈ '+F(v*v,8),'√[(K°)²/(Kφ)²] = '+F(Z.kp,6)],
 ['仍取例题 500 ℃ 和 30.4 MPa。','改写只影响计量数的尺度。','所选常数或乘积的各因子指数均加倍。','取正平方根恢复原式的分压商，所得氨含量仍为 '+pc(Z.y)+'。'],pick('标准常数','逸度修正','分压商'));break}
 }
 const pretty=s=>s.replace(/\^\(ν_B\)/g,'<sup>ν_B</sup>').replace(/ΔrG/g,'Δ<sub>r</sub>G<sub>m</sub>').replace(/_([A-Za-z]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(ΔrG|Kₚ°|K°|Kφ|p°|RT|α|φ_B|H₂|NH₃|N₂|Q|P)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
