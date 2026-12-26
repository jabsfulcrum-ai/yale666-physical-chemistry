const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['看到四条反应式，能断定有四个独立反应吗？','不能','先检查有无反应能由其余反应加减得到。',4],
 ['同一容器里的 HI，能在两个平衡式中各取一个分压吗？','不能','先用生成量减去消耗量，再把剩余 HI 的同一个分压代入两式。',6],
 ['若已知氨的分压，能直接求出本例的总压吗？','能','HI 分解前后气体总量不变，总压等于氨分压的两倍。',14]]
const quizzes=[
 ['反应③等于①与②之和，仍要增加一个独立进度。',false,'给出①和②的进度，已能描述所有组成变化。',4],
 ['共享的组分在每条平衡式里都可以单独求解，最后相加。',false,'各反应对物料的贡献要相加，平衡分压只有一个。',6],
 ['在例 5.6.1 中，总压等于氨分压的两倍。',true,'分解掉的 HI 与新生成的 H₂ 和 I₂ 的分压之和相等。',14]]
const keyFor=p=>p>=4&&p<=16?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
function live(u){
 const z=SM.state(S.amount,u),a=S.lock&&SM.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('总压 / kPa',fm(z.p,3))+kpi('HI / kPa',fm(z.hi,3))+kpi('H₂ / kPa',fm(z.h2,3))+'</div>'+hint(a?'锁定总压 '+fm(a.p,3)+' kPa　HI '+fm(a.hi,3)+' kPa':'x = '+fm(z.x,3)+' kPa　y = '+fm(z.y,3)+' kPa')
}
function lab(){
 return box(status('观察','同时平衡仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="密闭容器与各组分分压"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('试算','恒容 675.65 K')+choice([[0,'同步调节'],[1,'固定 x'],[2,'固定 y']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'沿路径调节试算组成')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('x 是氨分压，y 是 HI 分解对应的分压降。三条试算路径只在终点同时满足两式，进度不代表时间。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label,10**-limits[k][2]):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const Z=SM.solve(),U=v=>F(v,3)+' kPa'
 switch(p){
 case 4:{
 const c=['CH₄ + 2H₂O ⇌ CO₂ + 4H₂','CH₄ + CO₂ ⇌ 2CO + 2H₂','CH₄ + H₂O ⇌ CO + 3H₂'][i]
 show('反应式的加减',['甲烷水蒸气重整','水煤气变换',['两式相加','第一式减第二式','比较两式系数'][i],['约去 CO','约去水蒸气','两式不成比例'][i]],
 ['① CH₄ + H₂O ⇌ CO + 3H₂','② CO + H₂O ⇌ CO₂ + H₂',['③ = ① + ②','④ = ① − ②','ν₁(CH₄) = −1，ν₂(CH₄) = 0'][i],c],
 ['所有组分均为气体。先标出第一式产生的 CO。','第二式消耗 CO。反应式相加时，计量数带符号相加。',['两式各消耗一份水，CO 一进一出。','先把②倒转，CO 变成产物，H₂ 移到左侧。','只有第一式消耗甲烷，第二式无法由它倍乘得到。'][i],['③没有带来新的独立变化。','氢气相消一份。④也能由前两式表示。','①与②相互独立。再看和与差，即可覆盖四式。'][i]],pick('相加','相减','独立性'));break}
 case 5:{
 const a=[2,3,4][i],b=[3,2,1][i]
 show('同温下的标准常数',['示例常数','标准反应吉布斯函数相加','和式的常数相乘','差式的常数相除'],
 ['K₁° = '+a+'，K₂° = '+b,'ln K₃° = ln K₁° + ln K₂°','K₃° = K₁° K₂° = '+a*b,'K₄° = K₁° / K₂° ≈ '+F(a/b,3)],
 ['这里的常数是假设值，用来检查反应式相加时应怎样处理常数。','由 ΔrG° = −RT ln K°，反应式相加对应常数的对数相加。','取指数后，两个因子相乘。','把②反向，常数变成倒数。四个常数中只有两个独立。'],pick('2 和 3','3 和 2','4 和 1'));break}
 case 6:{
 const c=['H₂O','CO','H₂'][i],pair=['−1，−1','+1，−1','+3，+1'][i]
 show('同一个气相',['选中 '+c,'合计两个反应的贡献','统一分压','两式同时成立'],
 ['ν₁，ν₂ = '+pair,'n = n₀ '+['− ξ₁ − ξ₂','+ ξ₁ − ξ₂','+ 3ξ₁ + ξ₂'][i],'p('+c+') = nRT / V','J₁ = K₁°，J₂ = K₂°'],
 ['按①、②的顺序读计量数。','n 仅指当前选中组分的物质的量，ξ₁ 和 ξ₂ 是两条反应的进度。','同一理想气体混合物中，两式使用完全相同的 '+c+' 分压。','独立描述的是反应式之间的关系。共享组分使两个平衡条件相互牵连。'],pick('H₂O','CO','H₂'));break}
 case 7:{
 const t=[.1,.2,.3][i]
 show('两条进度　/　mol',ledger(t,n),
 ['ξ₁ = 0.40，ξ₂ = '+F(t),'CH₄　0.60，H₂O　'+F(2-.4-t),'n(CO) = 0.40 − '+F(t)+' = '+F(.4-t),'CO₂　'+F(t)+'，H₂　'+F(1.2+t)],
 ['设初始有 1 mol 甲烷和 2 mol 水蒸气，无其他气体。','甲烷只参与①，水蒸气的余量为 2 − ξ₁ − ξ₂。','CO 的量不能为负，所以这里 ξ₂ 不能超过 0.40 mol。','氢气为 3ξ₁ + ξ₂。改变 ξ₂，表底的元素总量不变。还需两条平衡式才能求出两进度。'],pick('ξ₂ = 0.1','ξ₂ = 0.2','ξ₂ = 0.3'));break}
 case 8:{
 show('例 5.6.1',['抽空后密闭','过量碘化铵','碘化氢继续分解',['气相初态','纯固相','理想气体'][i]],
 ['T = 675.65 K，V 恒定','① NH₄I(s) ⇌ NH₃(g) + HI(g)','② HI(g) ⇌ ½H₂(g) + ½I₂(g)',['p₀ = 0','a(NH₄I) = 1','p_B = n_B RT / V'][i]],
 ['本例重新编号。容器先抽空，放入过量固体后加热。','第一反应生成等量的氨和碘化氢，K₁° = 0.22086。','第二反应的 K₂° = 0.13694，HI 是连接两式的组分。',['没有原有气体，气相物质全部来自这两步。','平衡时仍有纯固体，活度取 1，固体不贡献分压。','温度和容积给定，各组分物质的量乘同一个因子即可换成分压。'][i]],pick('初始气体','固相','定容'));break}
 case 9:{
 const y=[10,40,50][i]
 show('压力坐标',['以分压表示第一进度','以分压表示第二进度','检查 HI 余量','试取 x = 40 kPa'],
 ['x = ξ₁ RT/V = p(NH₃)','y = ξ₂ RT/V','p(HI) = x − y ≥ 0','y = '+y+'，x − y = '+F(40-y,0)+' kPa'],
 ['x 和 y 都以 kPa 计，ξ 以 mol 计。','y 是被消耗的 HI 对应的分压降。','初始无气体，物料允许 0 ≤ y ≤ x。',['分压均为正，只说明物料允许，仍须检查两个商。','此时 HI 耗尽，第二式分母为零，不能满足给定常数。','负分压没有物理意义，排除这个试算值。'][i]],pick('y = 10','y = 40','y = 50'));break}
 case 10:{
 const z=SM.trial(50,i)
 show('分压表　/　kPa',pressureBars(z),
 ['p(NH₃) = x = 50.000','p(HI) = x − y = '+F(z.hi,3),'p(H₂) = p(I₂) = '+F(z.h2,3),'p = x + (x−y) + y = '+F(z.p,3)],
 ['取 x = 50 kPa 试算，向右拖动增大 y。','HI 由①生成 x，又被②消耗 y，表中只列一次余量。','每分解一份 HI，生成半份 H₂ 和半份 I₂。','固定 x 后，改变 y 只重新分配各组分的分压。'],range('试算 y'));break}
 case 11:{
 show('固体与标准压力',['① NH₄I ⇌ NH₃ + HI','气体活度无量纲','代入同一份 HI',['整理量纲','检查漏项','检查标准压力'][i]],
 ['a(NH₄I) = 1','K₁° = [p(NH₃)/p°][p(HI)/p°]','K₁° = x(x−y)/(p°)² = 0.22086',['x(x−y) = 2208.6 kPa²','x² − x(x−y) = xy','(p°)² = 10000 kPa²'][i]],
 ['过量固体保证平衡时仍有纯固相。','两种气体的计量数均为 1，各除一次标准压力。','代入氨的分压 x 和 HI 的剩余分压 x − y。',['取 p° = 100 kPa，第一式给出两分压的乘积。','若误用 x 代替 HI 分压，就多算了 xy。','若直接把 kPa 数值相乘，得到的数将是常数的 10000 倍。'][i]],pick('移项','误用 x','漏除 p°'));break}
 case 12:{
 show('半整数计量数',['② HI ⇌ ½H₂ + ½I₂','先写相对压力','等量产物的几何平均',['约去 p°','检查指数','反应式加倍'][i]],
 ['P_B = p_B / p°','K₂° = √P(H₂) √P(I₂) / P(HI)','√[P(H₂) P(I₂)] = y/(2p°)',['K₂° = y/[2(x−y)] = 0.13694','½ + ½ − 1 = 0','K°(2HI) = (K₂°)² ≈ 0.01875'][i]],
 ['每种产物的压力指数都是二分之一。','将两个平方根相乘，合成乘积的平方根。','产物分压都是 y/2。因 y 非负，开方后可直接取正值。',['除以 (x−y)/p°，约去同一标准压力。这里 x > y。','气体计量数之和为零，压力尺度抵消。','若改写为 2HI ⇌ H₂ + I₂，整条式子的常数也要平方。'][i]],pick('原式','量纲','加倍'));break}
 case 13:{
 show('消去 y',['令 b = 1 + 2K₂°','由第二式求剩余比例','代回第一式',['选取正根','排除负根','求出消耗量'][i]],
 ['y = 2K₂°(x−y)，b = 1+2K₂°','x = b(x−y)，x−y = x/b','x² = b K₁° (p°)²',['x = p°√(b K₁°) ≈ '+U(Z.x),'x = −p°√(b K₁°) < 0','y = x − x/b ≈ '+U(Z.y)][i]],
 ['由 K₂° = 0.13694 得 b = 1.27388。先用第二式把 y 写成剩余 HI 分压的倍数。','由 x = (x−y) + y，把 y 换成剩余量的 2K₂° 倍。','把 x/b 代替第一式中的 x−y，再乘以 b 和标准压力的平方。',['氨分压必须为正，此根也满足 0 < y < x。','负根使氨分压为负，不满足物料条件。','把正根代回 y 的表达式，计算到最后再舍入。'][i]],pick('正根','负根','回代求 y'));break}
 case 14:{
 show('分压求和',pressureBars(Z),
 ['p(NH₃) = x ≈ '+U(Z.x),'p(HI) = x−y ≈ '+U(Z.hi),'p(H₂) = p(I₂) = y/2 ≈ '+U(Z.h2),['p = 2 × 53.042 = 106.084 kPa','p = 2x ≈ '+U(Z.p),'p = x + (x−y) + 2(y/2) = 2x'][i]],
 ['只有四种气体贡献总压。','HI 分压用 x 减去 y，不能把同一份 HI 再加一次。','两种产物分压之和恰好补回 y。',['教材先把 x 取至 53.042 kPa。切换到“末步取舍”看差别。','仪表先用未舍入的 x 加倍，再取三位小数。与教材相差 0.001 kPa。','第二反应不改变气体总量。前提是初始抽空且只发生这两个反应。'][i]],pick('教材取舍','末步取舍','消去 y'));break}
 case 15:{
 const z=SM.trial(Z.x,i),ok=Math.abs(i-Z.y)<.0005
 show('双商回代',checksPlot(i),
 ['x ≈ '+U(z.x)+'，p ≈ '+U(z.p),'J₁ = x(x−y)/(p°)² ≈ '+F(z.q1,5),'J₂ = y/[2(x−y)] ≈ '+F(z.q2,5),'J₁/K₁° ≈ '+F(z.q1/.22086,4)+'，J₂/K₂° ≈ '+F(z.q2/.13694,4)],
 ['固定正根 x，沿横轴滑动。总压始终为 2x。','第一条曲线下降。y 越大，剩余 HI 越少。','第二条曲线上升。产物增加，分母中的 HI 同时减少。',ok?'在当前精度下，两个比值同时为 1。试着扰动 y，看总压是否能识别偏差。':(i<Z.y?'第一商偏大，第二商偏小，增大 y。':'第一商偏小，第二商偏大，减小 y。')+'目标是让两条曲线都到 1。'],range('试算 y'));break}
 case 16:{
 const z=SM.solve(.22086,i),p0=SM.solve(.22086,0).p
 show('假设常数对照',constantPlot(i),
 ['K₁° = 0.22086，K₂° = '+F(i,5),'忽略②　p₀ = 2p°√K₁° ≈ '+F(p0,3),'联立　p = p₀√(1+2K₂°) ≈ '+F(z.p,3),'p − p₀ ≈ '+U(z.p-p0)],
 ['假设只改变第二常数，不能在原例的给定温度下随意改变它。','虚线表示只算①的结果，所有压力以 kPa 计。此时 y 取零。','②消耗 HI，使①继续分解。虽然②本身不改变气体总量，它仍能改变 x。',i===0?'零点表示 K₂° 趋近零的数学极限，此时两种算法重合。':'只算①会低估总压。把滑块移到左端，观察两条线如何会合。'],range('假设 K₂°'));break}
 }
 const pretty=s=>s.replace(/ΔrG/g,'Δ<sub>r</sub>G<sub>m</sub>').replace(/_([A-Za-z]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(ΔrG|K[₁₂₃₄]°|J[₁₂]|p°|RT|ξ[₁₂]|x−y|x|y|HI|CO₂|CO|H₂O|H₂|NH₃|I₂)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
