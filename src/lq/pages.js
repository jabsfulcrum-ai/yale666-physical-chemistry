const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['在标准压力下，所有液态混合物都能直接用摩尔分数求 K° 吗？','不能','先算各活度因子的计量次幂。它们的乘积为 1，才能直接用摩尔分数商。',7],
 ['只要是溶剂，就能把它从平衡式中删去吗？','不能','若溶剂参与反应，要保留其活度或说明近似条件。',11],
 ['温度不变，给液体加压能改变平衡组成吗？','能','若生成物所占体积更小，升压有利于生成物。',17]]
const quizzes=[
 ['标准压力下，液态混合物的平衡摩尔分数商总等于 K°。',false,'只有活度因子乘积为 1 时，才严格相等。',7],
 ['溶剂的计量数为负，就可以略去它的活度。',false,'负指数表示溶剂活度出现在分母。',11],
 ['在本节收缩的理想液态模型中，升压会提高 C 的平衡摩尔分数。',true,'生成 C 会使体积减小。升压时 x(C)/x(B) 增大，K° 仍为 1。',17]]
const keyFor=p=>p>=4&&p<=22?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
function live(u){
 const z=LQ.state(S.amount,u),a=S.lock&&LQ.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('压力 / MPa',fm(z.p,1))+kpi('x(C)',fm(z.x,4))+kpi('体积 / cm³',fm(z.v,2))+'</div>'+hint(a?'锁定 '+fm(a.p,1)+' MPa　x(C) = '+fm(a.x,4)+'　V = '+fm(a.v,2)+' cm³':'K° = 1　x(C)/x(B) = '+fm(z.kx,4)+'　ΔV = '+fm(z.dv,0)+' cm³/mol')
}
function lab(){
 return box(status('观察','液相高压平衡池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="活塞和液相平衡组成"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('试算','298.15 K　/　B ⇌ C')+choice([[0,'收缩 −20'],[1,'等容 0'],[2,'膨胀 +20']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节液体压力')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('自拟模型，ΔV 单位为 cm³/mol。调压范围 0.1 至 100 MPa，每一点都已达到平衡。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const nu=['−1','0','+1'][i],roles=()=>pick('消耗 A','A 不反应','生成 A'),dv=[-20,0,20][i],conditions=()=>pick('收缩','等容','膨胀')
 const q=['P / a_A','P','a_A P'][i],w=['W_B − V*_A','W_B','W_B + V*_A'][i]
 switch(p){
 case 4:{
 const a=[1,.5,.6][i],f=[1,1,1.2][i]
 show('纯液体参照',cells(i?1:0),
 ['p° = 0.1 MPa','a_B = '+f+' × '+(i?.5:1)+' = '+a,'μ_B = μ_B° + RT ln a_B','(μ_B − μ_B°)/RT = '+F(Math.log(a),4)],
 ['取同温、标准压力下的纯液体 B。','以摩尔分数为标度，a_B = f_B x_B。','这里的 f_B 是活度因子。常压下略去压力积分。',i?'同一摩尔分数下，活度因子越大，化学势越高。':'纯液体在标准压力下恰好回到标准态。'],pick('纯 B','理想混合','示例 f = 1.2'));break}
 case 5:{
 const g=['B ⇌ C','2 B ⇌ C','B ⇌ 2 C'][i],y=['a_C / a_B','a_C / a_B²','a_C² / a_B'][i]
 show('式（5.8.1–2）',[g,'计量数乘化学势','合并各项的对数','平衡时令反应吉布斯能为零'],
 ['ΔrG = Σ ν_B μ_B','Q_a = '+y,'ΔrG = ΔrG° + RT ln Q_a','ΔrG° = −RT ln Q_a(eq)'],
 ['每个组分都以自己的纯液体为参照。','反应物的计量数为负，活度移入分母。','用 Σ ν_B ln a_B = ln Q_a，任何组成均适用。','eq 只标记平衡点，不能代入任意初始组成。'],pick('1 → 1','2 → 1','1 → 2'));break}
 case 6:{
 const v=[.5,1,2][i]
 show('式（5.8.3）',bars([.5,1,2],['正向','平衡','逆向'],i,'反应商与标准平衡常数之比'),
 ['K° = exp(−ΔrG°/RT)','K° = ∏ a_B^(ν_B)  (eq)','Q_a / K° = '+v,'ΔrG / RT = '+F(Math.log(v),4)],
 ['反应式和标准态确定后，固定温度就确定了 K°。','以下在平衡关系中可省去 eq 标记。','把当前活度积与平衡活度积相除。',['恒温恒压，正向反应使系统吉布斯能降低。','两者相等，系统已达平衡。','恒温恒压，逆向反应使系统吉布斯能降低。'][i]],pick('小于 1','等于 1','大于 1'));break}
 case 7:{
 const b=[.8,1,1.25][i]
 show('式（5.8.4a、b）至（5.8.5）',bars([b,1/b,1],['Kf','Kx','K°'],n<2?0:n===2?2:1,'示例　/　固定 K° = 1'),
 ['a_B = f_B x_B','K_f = ∏ f_B^(ν_B) = '+b,'K° = K_f K_x = 1','K_x = ∏ x_B^(ν_B) = '+F(1/b,3)],
 ['将每个活度换成“活度因子 × 摩尔分数”，再分别取计量数次幂。','把活度因子收集在一起，示例数值用于比较。','理想混合物中各 f_B = 1，因而 K° = K_x。','教材以乙酸乙酯水解为可近似用 K_x 的特例。'],pick('Kf = 0.8','Kf = 1','Kf = 1.25'));break}
 case 8:{
 show('非电解质溶液',['溶剂 A','溶质 B','带符号的计量数','识别溶剂活度的位置'],
 ['0 = ν_A A + Σ ν_B B','ν_A = '+nu,'ΔrG = ν_A μ_A + Σ ν_B μ_B','a_A^(ν_A) = '+['1 / a_A','1','a_A'][i]],
 ['只用 B 枚举溶质，另外写溶剂 A。','消耗取负，生成取正，不参加反应取零。','比如水既是溶剂又参加水解，就得把水的化学势也算进去。',['每消耗一份溶剂，反应商就除一次 a_A。','这一项严格等于 1，与溶液是否稀无关。','每生成一份溶剂，反应商就乘一次 a_A。'][i]],roles());break}
 case 9:{
 show('两类标准态',cells([0,2,2][i]),
 ['p° = 0.1 MPa','a_A = f_A x_A','a_B = γ_B b_B / b°',['x_A → 1，f_A → 1','b_B → 0，γ_B → 1','b° = 1 mol kg⁻¹'][i]],
 ['两类标准态都取体系温度及标准压力。','溶剂以纯液体为准。','溶质按理想稀溶液规律外推到 b°。',['溶剂越接近纯态，其活度越接近 1。','无限稀释时，溶质活度趋零，趋于 1 的是因子。','标准态按稀溶液规律外推。实际配到 b° 时，若 γ_B 不等于 1，活度也不等于 1。'][i]],pick('溶剂','稀释极限','假想标准态'));break}
 case 10:{
 show('式（5.8.6–7）',['νA = '+nu,'先合并溶质项','乘入溶剂项','以平衡组成代入'],
 ['ΔrG° = ν_A μ_A° + Σ ν_B μ_B°','P = ∏ a_B^(ν_B)','Q_a = '+q,'ΔrG° = −RT ln Q_a(eq)'],
 ['标准化学势也要按相同计量数求和。','P 仅表示溶质活度积。','代入 ΔrG = ΔrG° + RT ln Q_a。','平衡时 ΔrG = 0，整个活度积留在对数中。'],roles());break}
 case 11:{
 const a=[1/.8,1,.8][i]
 show('式（5.8.8–9）',bars([.8,.4,a*.4],['aA','P','K°'],[0,1,2,2][n],'平衡读数示例　/　νA = '+nu),
 ['a_A = f_A x_A = 0.8','P = ∏(γ_B b_B/b°)^(ν_B) = 0.4','K° = a_A^(ν_A) P','K° = '+q+' = '+F(a*.4,3)],
 ['这里取平衡时的溶剂活度为 0.8。','每个溶质的指数作用于整个括号。','切换计量数，比较三种反应各自的表达式。',i===1?'溶剂不参与，平衡式只含溶质活度。':'删去溶剂会误得 0.4，偏差来自溶剂项。'],roles());break}
 case 12:{
 const x=1/(1+.018015*i)
 show('式（5.8.10）',bars([x,1,i],['xA','γB','b/b°'],[0,1,2,2][n],'水溶液示例　/　假定 γB = 1'),
 ['x_A = '+F(x,6)+' ≈ 1','f_A ≈ 1，γ_B ≈ 1','a_B ≈ b_B / b° = '+F(i,4),'K° ≈ K_b° = ∏(b_B/b°)^(ν_B)'],
 ['取 1 kg 水和一种不解离溶质，用组成计算 x_A。','这里假设服从理想稀溶液规律。','把质量摩尔浓度除以同单位的标准值。','最后一行是一般平衡式。指数较大时还须检查误差。'],range('b'));break}
 case 13:{
 const m=['−1','0','1'][i]
 show('浓度标度',['质量摩尔浓度　b','物质的量浓度　c','旧式浓度积','ΣνB = '+m],
 ['b° = 1 mol kg⁻¹','c° = 1 mol dm⁻³','K_c = ∏ c_B^(ν_B)','K_c° = K_c / (c°)^('+m+')'],
 ['选取不同标度，溶质的标准化学势也会改变。','在稀水溶液中，b/b° 与 c/c° 数值常相近。','理想稀溶液中，旧式 K_c 的单位为 '+['dm³/mol','1','mol/dm³'][i]+'。','K_c° = ∏(c_B/c°)^(ν_B)，与 K_b° 均无量纲。'],pick('Σν = −1','Σν = 0','Σν = 1'));break}
 case 14:{
 show('* 式（5.8.11）',['标准压力　p°','沿等温路径积分','各组分的体积乘计量数','示例　ΔV = '+fm(dv,0)+' cm³/mol'],
 ['J_B = ∫ V*_B dp','μ_B = μ_B° + RT ln a_B + J_B','ΔV = Σ ν_B V*_B','ΔrG = ΔrG° + RT ln Q_a + ∫ ΔV dp'],
 ['从 p° 积到 p，V*_B 表示纯液体 B 的摩尔体积。','活度采用体系压力下的参照，标准化学势仍取 p°。','对各纯液体参照体积求反应前后的差。',['升压时，体积项为负。','体积差处处为零时，积分为零。','升压时，体积项为正。'][i]],conditions());break}
 case 15:{
 const z=LQ.solve(100,dv)
 show('* 式（5.8.12a、b）',pressurePlot(100,i),
 ['I = (∫ ΔV dp) / RT','ln K° = ln Q_a(eq) + I','K° = K_f K_x exp(I)','K_x = '+F(z.kx,4)+'  (100 MPa)'],
 ['积分下限为 p°，上限为 p。I 是无量纲量。','令反应吉布斯能为零，再除以 RT。','两边取指数。压力接近 p° 时，exp(I) 趋于 1。','代入实验台条件 K° = K_f = 1，组成商等于 exp(−I)。'],conditions());break}
 case 16:{
 const z=LQ.solve(i)
 show('* 量纲核算',bars([z.factor,z.kx,z.x],['exp(I)','Kx','x(C)'],[0,0,0,1][n],'B ⇌ C　/　ΔV = −20 cm³/mol'),
 ['Δp = ('+F(i,1)+' − 0.1) MPa','ΔV Δp = '+F(-20*(i-.1),1)+' J/mol','I = ΔV Δp / RT = '+F(z.I,4),'exp(I) = '+F(z.factor,4)],
 ['从体系压力中扣除标准压力，得到压差 '+F(i-.1,1)+' MPa。','1 MPa × 1 cm³ = 1 J，假定体积与压力无关。','T = 298.15 K，RT 约为 2479 J/mol。','K° = 1，K_x = 1 / exp(I) = '+F(z.kx,4)+'。'],range('p'));break}
 case 17:{
 const z=LQ.solve(i)
 show('* 压力与平衡组成',pressurePlot(i),
 ['K_x = exp(−I) = '+F(z.kx,4),'x_B + x_C = 1','x_C = K_x / (1 + K_x)','x_C = '+F(z.x,4)],
 ['橙线为收缩情形，ΔV = −20 cm³/mol。','体系仅含 B 和 C，二者的摩尔分数之和为 1。','由 x_B = 1 − x_C，得到 x_C = K_x (1 − x_C)。把含 x_C 的项移到同一边。','从 0.1 升到 100 MPa，橙线从 0.5000 升至 0.6913。反应体积为零时，曲线水平。'],range('p'));break}
 case 18:{
 show('* 参照态与体积',volumes(i),
 ['V*_B = (∂μ*_B/∂p)_T','V*_A = (∂μ*_A/∂p)_T','W_B = Σ ν_B V_B^∞','W = ν_A V*_A + W_B'],
 ['混合物中 B 以纯液体为参照。','进入溶液后，溶剂 A 仍以纯液体为参照。','溶质 B 取无限稀释时的偏摩尔体积。',['纯 B 的摩尔体积不能套给溶质。','溶剂项也要乘上带符号的计量数。','即使浓度有限，溶质参照体积仍按无限稀释选取。'][i]],pick('混合物','溶剂','溶质'));break}
 case 19:{
 show('* 式（5.8.13–14）',['溶剂的计量数　νA = '+nu,'溶质项　P 为溶质活度积','对数内合并　Q = '+q.replace('_',''),'对数外加上压力积分'],
 ['P = ∏ a_B^(ν_B)','ln Q_a = ν_A ln a_A + ln P','ΔrG = ΔrG° + RT ln Q_a + ∫ W dp','RT ln K° = RT ln Q_a(eq) + ∫ W dp'],
 ['所有压力积分均从 p° 到 p。','合并后 Q_a = '+q+'，溶剂项也在对数内。','按各化学势加权求和，压力项具有摩尔能量单位。','把 ΔrG 置零，用 −RT ln K° 替换 ΔrG° 即可核对。'],roles());break}
 case 20:{
 show('* 式（5.8.15a、b）',['溶剂活度与溶质活度','体积积分　p° → p','压力因子　exp(I)','平衡组成反算 K°'],
 ['P = ∏(γ_B b_B/b°)^(ν_B)','W = '+w,'I = (∫ W dp) / RT','K° = (f_A x_A)^(ν_A) P exp(I)'],
 ['溶剂的活度另写为 f_A x_A。','W_B 是溶质无限稀释偏摩尔体积的计量和。','压力校正与活度因子各自保留。','本例 ν_A = '+nu+'，所以 K° = ('+q+') exp(I)。'],roles());break}
 case 21:{
 const g=[.8,1,1.2][i]
 show('* 式（5.8.16–17）',bars([g,.1,g*.1],['γB','b/b°','aB'],[0,1,2,2][n],'单个溶质因子示例　/　b/b° = 0.1'),
 ['ν_A = 0，W = W_B','K° = P exp[(∫ W_B dp)/RT]','p ≈ p°，K° ≈ P','a_B = '+g+' × 0.1 = '+F(g*.1,3)],
 ['溶剂活度的幂变成 1，溶剂体积项变成 0。','高压下，P = ∏ a_B^(ν_B)，仍保留溶质的压力积分。','回到常压可略去压力项，但溶质的活度因子仍在 P 中。',i===1?'本例 γ 恰好为 1，所以活度在数值上等于 b/b°。':'只用浓度比会漏掉活度因子的影响。'],pick('γ = 0.8','γ = 1','γ = 1.2'));break}
 case 22:{
 const terms=['Q_m','Q_s','Q_m exp(I_m)','Q_s exp(I_s)']
 show('四种情形回代',['常压　/　混合物','常压　/　溶液','高压　/　混合物','高压　/　溶液'],
 terms.map((term,j)=>['K° ≈ ','K° ≈ ','K° = ','K° = '][j]+(i===1?['K_x','P','K_x exp(I_m)','P exp(I_B)'][j]:i===2&&j>1?terms[j-2]:term)),
 [['Q_m 为混合物平衡活度积。','Q_s 含溶剂和溶质两种参照态的平衡活度。','I_m 由纯组分摩尔体积构成。','I_s 同时包含溶剂与溶质的体积项。'],['混合物设为理想，各活度因子为 1。','溶液设 ν_A = 0，溶剂项消失。','混合物虽理想，压力项仍需保留。','ν_A = 0 时，I_B 只含溶质的体积。'],['固定温度并取标准压力。','溶剂是否参与反应仍由计量数决定。','令 p = p°，积分为零，回到第一行。','同样令 p = p°，回到第二行。']][i],pick('一般式','特例','回到 p°'));break}
 }
 const pretty=s=>s.replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>').replace(/ΔrG/g,'Δ<sub>r</sub>G<sub>m</sub>').replace(/_([A-Za-z]+)/g,'<sub>$1</sub>').replaceAll('^∞','<sup>∞</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(ΔrG|K°|K_x|K_f|Q_a|RT|a_A|a_B|ΔV|exp|p°|μ_B|x_C)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
