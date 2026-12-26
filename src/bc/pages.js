const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['温度不变，能通过降低总压提高 N₂O₄ 的解离度吗？','能','压力降到一半，解离度从约 19% 升至 26%。',12],
 ['煤气化反应中，能靠增压让水蒸气转化得更多吗？','不能','纯碳过量，气体总计量数增加，增压使转化率降低。',17],
 ['恒温恒容时，加入产物 Y 能降低 A 的平衡转化率吗？','能','Y 的初始分压上升，同一常数对应更小的转化率。',23]]
const quizzes=[
 ['解离度越大，NO₂ 的平衡分压就一定越大。',false,'降压时摩尔分数上升，乘上总压后分压反而降低。',12],
 ['水蒸气与足量纯碳反应，恒温增压使平衡转化率下降。',true,'常数不变，压力增大使转化率因子减小。',17],
 ['加入 Y 后，仍可让 Y 和 Z 的平衡分压相等。',false,'反应生成量相同，另加的 Y 仍须计入衡算。',23]]
const keyFor=p=>p>=4&&p<=23?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
function live(u){
 const a=BC.state(S.amount,u),z=S.lock&&BC.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('总压　kPa',fm(a.p,1))+kpi('解离度 α',fm(a.alpha,4))+kpi('y(NO₂)',fm(a.y,4))+'</div>'+hint('p(NO₂) = '+fm(a.pNO2,2)+' kPa　'+(z?'锁定 '+fm(z.p,1)+' kPa 时　α = '+fm(z.alpha,4)+'　p(NO₂) = '+fm(z.pNO2,2)+' kPa':'V = '+fm(a.v,2)+' L　K° = 0.1456'))
}
function lab(){
 return box(status('观察','解离平衡仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="可动活塞与压力表"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('起始量','纯 N₂O₄　/　298.15 K')+choice([[0,'1 mol'],[1,'0.75 mol'],[2,'0.5 mol']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('100 kPa','phase:0')+btn('75 kPa','phase:0.5')+btn('50 kPa','phase:1')+'</div>'+slider('phase',0,1,.001,'从 100 到 50 kPa 逐点比较平衡组成')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('N₂O₄ ⇌ 2 NO₂。每一点代表一个平衡态。锁定读数再降压，看 NO₂ 的摩尔分数和分压怎样变化。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 const pressure=[100,75,50][i]
 switch(p){
 case 4:{
 const h=['ΔrH° = Σ νB ΔfHB°','ΔrH° = −Σ νB ΔcHB°','ΔrH° = qₚ / Δξ'][i]
 show('同温数据　/　热力学法',[['查标准生成焓','查标准燃烧焓','标准反应量热'][i],'查标准摩尔熵','统一能量单位','求无量纲常数'],
 [h,'ΔrS° = Σ νB SB°','ΔrG° = ΔrH° − T ΔrS°','K° = exp[−ΔrG° / (RT)]'],
 [['生成焓按产物减反应物求和。以下反应量均按每摩尔反应进度计。','燃烧产物须相同。反应物燃烧焓之和减去产物燃烧焓之和。','标准反应的恒压热，只做体积功。实测量热结果须校正至标准态。'][i],'标准摩尔熵也带上计量系数，反应物为负。','温度用 K。若焓用 kJ，熵的 J 要先换成 kJ。','分子和分母的能量单位相同，指数才无量纲。'],pick('生成焓','燃烧焓','量热'));break}
 case 5:{
 const f=[1,-1,2][i]
 show('标准生成吉布斯函数　/　同温',['①　A ⇌ B','②　B ⇌ C',['① + ②','−① − ②','2 × (① + ②)'][i],['A ⇌ C','C ⇌ A','2 A ⇌ 2 C'][i]],
 ['ΔrG° = Σ νB ΔfGB°','ΔG₁° + ΔG₂° = ΔfGC° − ΔfGA°','ΔrG° = '+(f===1?'':f<0?'−':'2')+'(ΔG₁° + ΔG₂°)','K° = '+['K₁° K₂°','1 / (K₁° K₂°)','(K₁° K₂°)²'][i]],
 ['有标准生成吉布斯函数时可以直接加权求和。','中间物 B 的两项恰好抵消。','也可以组合已知反应。反向要变号，倍写要乘倍数。','将各反应标准项除以 −RT 再取指数，两条路径一致。'],pick('相加','倒写','倍写'));break}
 case 6:{
 show('实验测定　/　固定温度',[['折射率或吸光度','电导或气体压力','取样后迅速滴定'][i],'标定信号和组成的关系','正逆两侧分别接近平衡','改变原料配比再测'],
 [['吸光度 A = ε ℓ c','pB = yB p','cB = nB / V'][i],'J = ∏ aB^νB','J平衡 = K°','ΔrG° = −RT ln K°'],
 [['光学法还可测折射率。吸收法须在线性范围内使用。','可用电导、气体体积或压力。信号必须足以区分待测量。','化学法如滴定会扰动平衡。可先降温、除去催化剂或加淬灭剂，验证组成未变。'][i],'物理法通常扰动较小。条件固定时先确认组成不再随时间变。','正、逆起始的实验应给出相同常数。平台也可能来自动力学停滞。','改原料配比后，平衡组成可以不同，同温的标准平衡常数仍应一致。'],pick('光学','物性','取样'));break}
 case 7:{
 show('以 A 的消耗量计　/　mol',gasBars([40,60-i,i],['剩余','主反应','副反应'],'起始 100 mol，消耗 60 mol',0),
 ['α = (nA₀ − nA) / nA₀','恒容 α = (cA₀ − cA) / cA₀','α = 60 / 100 = 0.60','产率 = '+(60-i)+' / 100 = '+F((60-i)/100)],
 ['单一物质分解为多种产物时，转化率也称解离度。','只有体积不变时，物质的量之比才能直接换成浓度之比。','转化率计入所有反应消耗的 A。','产率只计变为指定产物的那部分 A。没有副反应时两者相等。'],range('副反应消耗 A　'+i+' mol'));break}
 case 8:{
 const scale=[1,.5,-1][i]
 show('例 5.3.1　/　298.15 K',['物种　　ΔfH°　　 S°','NO₂　　 33.18　 240.06','N₂O₄　　 9.16　 304.29',['N₂O₄ ⇌ 2 NO₂','½ N₂O₄ ⇌ NO₂','2 NO₂ ⇌ N₂O₄'][i]],
 ['ΔH° = 2 × 33.18 − 9.16','ΔH° = 57.20 kJ/mol','ΔS° = 2 × 240.06 − 304.29','ΔS° = 175.83 J/(mol·K)'],
 ['NO₂ 易二聚，N₂O₄ 也能解离。先以一摩尔 N₂O₄ 解离为基准。','按生成焓求差，正号说明解离吸热。','熵用标准摩尔熵，气相两种物质都按计量数计入。','按所选反应式缩放焓与熵。求下一幕常数时恢复原式。'],pick('解离','半式','二聚'))
 if(i){rows[1]='原式 ΔH° = 57.20 kJ/mol';rows[3]='所选 ΔH° = '+F(57.2*scale)+'，ΔS° = '+F(175.83*scale);note=['先计算完整解离反应的焓，单位 kJ/mol。','先保留原式的反应焓。','原式反应熵为 175.83 J/(mol·K)。','所选式的焓用 kJ/mol，熵用 J/(mol·K)，两者均按相同比例缩放。'][n]}break}
 case 9:{
 const f=[1,.5,-1][i],g=57.2-.17583*298.15
 show('例 5.3.1　/　标准项',['T = 298.15 K','T ΔS° = 52.424 kJ/mol','R = 8.314 J/(mol·K)',['一摩尔解离','半摩尔解离','反向二聚'][i]],
 ['ΔrG° = 57.20 − 298.15 × 0.17583','ΔrG° ≈ 4.776 kJ/mol','ln K° = −4776 / (8.314 × 298.15)','所选 K° = '+F(Math.exp(-g*f*1000/8.314/298.15),4)],
 ['先按完整解离反应计算，将熵的 J 换成 kJ。','正的标准项表示在标准态下解离不利。','常数小于一仍会发生解离，实际状态还要看压力商。',['后续计算沿用教材 K° = 0.1456。','反应式减半，所选常数取原式常数的平方根。','二聚反应与解离反应的常数互为倒数。'][i]],pick('解离','半式','二聚'));break}
 case 10:{
 const a=[.1874,0,.2605][i]
 show('例 5.3.1　/　纯 N₂O₄ 起始',gasBars([1-a,2*a,1+a],['N₂O₄','NO₂','总量'],'α = '+F(a,4)+'　/　mol',4),
 ['初始　1 mol N₂O₄','n(N₂O₄) = (1 − α) mol','n(NO₂) = 2α mol','n总 = (1 + α) mol'],
 ['取初始一摩尔，起始时没有 NO₂。','解离度按消耗的 N₂O₄ 占初始量的比例定义。','一份二聚体给出两份单体，氮原子总量守恒。','总量随解离度改变。后续摩尔分数都要除以 1 + α。'],pick('α ≈ 0.1874','起始','α ≈ 0.2605'));break}
 case 11:{
 const z=BC.state(0,(100-i)/50)
 show('例 5.3.1　/　p° = 100 kPa',degreePlot(i),
 ['K° = y(NO₂)² p / [y(N₂O₄) p°]','K° = 4α² p / [(1 − α²) p°]','α² = K° / (K° + 4p/p°)','α = '+F(z.alpha,4)],
 ['理想气体用分压，反应前后气体计量数之差为一。','代入 2α/(1+α) 与 (1−α)/(1+α)，分母出现平方差。','把含解离度的项移到同一侧，压力先化为无量纲比值。','解离度不小于零，取正平方根。'],range('总压　'+i+' kPa'));break}
 case 12:{
 const z=BC.state(0,(100-i)/50)
 show('例 5.3.1　/　固定温度',degreePlot(i),
 ['p = '+F(i,1)+' kPa','α = '+F(z.alpha,4),'y(NO₂) = 2α / (1 + α) = '+F(z.y,4),'p(NO₂) = y p = '+F(z.pNO2)+' kPa'],
 ['比较 100 kPa 和 50 kPa，常数都为 0.1456。','降压有利于气体物质的量增加的方向。',i===100?'保留中间位得 0.3157。教材用已取整的解离度求得 0.3156。':'摩尔分数随解离度增大，但分压还要乘总压。','降压时单体比例上升，分压却下降。解离度、摩尔分数和分压不可混用。'],range('总压'));break}
 case 13:{
 const P=i?50:100,r=BC.partial(P)
 show('例 5.3.1　/　分压法',gasBars([P-P*r*100/P,100*r],['N₂O₄','NO₂'],'总压 '+P+' kPa　/　分压 kPa'),
 ['x = p(NO₂) / p°','p(N₂O₄) / p° = p/p° − x','x² + K° x − K° p/p° = 0','x = '+F(r,5)],
 ['先把二氧化氮的分压除以标准压力。','容器中只有这两种气体，另一种分压可由总压相减得到。','将 K° = x² / (p/p° − x) 交叉相乘。','两根异号。负分压无意义，只留正根，检查它小于总压与标准压力之比。'],pick('100 kPa','50 kPa'));break}
 case 14:{
 const y=100*BC.partial(pressure)/pressure
 show('例 5.3.1　/　二法核对',degreePlot(pressure),
 ['p(NO₂) = '+F(100*BC.partial(pressure),3)+' kPa','y = p(NO₂) / p = '+F(y,5),'y (1 + α) = 2α','α = y / (2 − y) = '+F(y/(2-y),4)],
 ['先用二次方程的正根还原分压。','此处除以实际总压，才得到摩尔分数。','回到初始一摩尔二聚体的物料衡算。','与物质的量法相同。只有两种气体时，直接用分压很方便。'],pick('100 kPa','75 kPa','50 kPa'));break}
 case 15:{
 const a=[.844,0,.50][i]
 show('例 5.3.2　/　1000 K',gasBars([1-a,a,a],['H₂O(g)','CO(g)','H₂(g)'],'气相物质的量　/　mol',3),
 ['C(s) + H₂O(g) ⇌ CO(g) + H₂(g)','n(H₂O) = (1 − α) mol','n(CO) = n(H₂) = α mol','n气 = '+F(1+a,3)+' mol'],
 ['高温煤气化可制合成气。取一摩尔纯水蒸气与过量纯碳，起初没有产物。','每消耗一份水蒸气，也消耗一份碳。','气相生成两份产物。纯碳仍存在，活度近似为一。','气体总量为 1 + α，不能把尚存的固体并入分母。'],pick('实测平衡','起始','中途试算'));break}
 case 16:{
 const a=i?.6:.844
 show('例 5.3.2　/　101.325 kPa',['α = '+F(a,3),'水蒸气　'+F(1-a,3)+' mol','CO 和 H₂ 各 '+F(a,3)+' mol','气相合计　'+F(1+a,3)+' mol'],
 ['Jₚ = yCO yH₂ p / (yH₂O p°)','Jₚ = α² p / [(1 − α²) p°]','p / p° = 1.01325',i?'Jₚ = '+F(BC.carbon(a),3)+' ≠ K°':'K° ≈ '+F(BC.carbon(a))],
 ['各分压都由摩尔分数乘同一总压得到。','约去一个气相总量因子，余下 (1−α)(1+α)。','标准压力为 100 kPa，大气压为 101.325 kPa。',i?'试算点未达到平衡。压力商不等于常数。':'只有实测平衡点的压力商才能给出常数。教材保留三位有效数字。'],pick('平衡 0.844','试算 0.600'));break}
 case 17:{
 const P=[111.458,101.325,90][i],a=BC.steam(P)
 show('例 5.3.2　/　恒温变压',gasBars([1-a,a,a],['H₂O(g)','CO(g)','H₂(g)'],'平衡组成　/　mol',3),
 ['K° = 2.51','α² = K° / (K° + p/p°)','p = '+P+' kPa','α = '+F(a,3)],
 ['沿用由 101.325 kPa 下实验反推的常数。','只改变压力，给定反应的标准平衡常数不变。','压力比变大时，分母增大。','增压使水蒸气的转化率下降。正向每消耗 1 mol 气体会生成 2 mol 气体，增压有利于逆向。'],pick('111.458 kPa','101.325 kPa','90 kPa'));break}
 case 18:{
 const P=i?111.458:101.325,a=BC.steam(P),q=P*a/(1+a),w=P-2*q
 show('例 5.3.2　/　分压复核',gasBars([w,q,q],['H₂O(g)','CO(g)','H₂(g)'],'平衡分压　/　kPa',3),
 ['pH₂O = p (1 − α) / (1 + α)','pCO = pH₂ = p α / (1 + α)','K° = pCO pH₂ / (pH₂O p°)','K° = '+F(q*q/w/100)],
 ['先从衡算表求各气体摩尔分数。','各自乘总压，三项相加必须还原总压。','将分压代入常数式，气相总量的因子不能漏。','结果与物质的量法一致。恒压且气体种类多时，先列物质的量通常更直接。'],pick('101.325 kPa','111.458 kPa'));break}
 case 19:{
 const T=i+273.15,P=53.33*T/298.15
 show('例 5.3.3　/　密闭 2 dm³',['抽空气体，通入纯 A','25 °C 时为 53.33 kPa','假设升温时尚未分解','折算至 '+F(T)+' K'],
 ['T₁ = 298.15 K','T₂ = '+F(T)+' K','p₀ = 53.33 × T₂ / T₁','p₀ = '+F(P,1)+' kPa'],
 ['初温下 A 不发生分解。容器体积固定。','热力学温度应先由摄氏温度换算。','把同量未分解的 A 折算到目标温度，排除单纯升温引起的压力变化。',i===300?'此值是计算起点。实际平衡总压另由实验测量。':'拖回 300 °C 与书中实验衔接。此处没有预测该温度的反应程度。'],range('目标温度'));break}
 case 20:{
 const P=[186.7,102.5,150][i],a=205-P,q=P-102.5
 show('例 5.3.3　/　A ⇌ Y + Z',gasBars([a,q,q],['A','Y','Z'],'总压 '+P+' kPa　/　分压 kPa',1),
 ['p₀ = 102.5 kPa','pY = pZ = p₀ − pA','p = 2p₀ − pA','pA = '+F(a,1)+'，pY = pZ = '+F(q,1)],
 ['同温恒容，分压与物质的量成正比，以下分压都以 kPa 计。','每减少一份 A，Y 和 Z 各增加相同分压。','三项相加，用总压消去一个未知数。',i?'此档是衡算练习，不能作为实测平衡组成。':'实测平衡总压 186.7 kPa，三个分压相加应回到这一读数。'],pick('实测','未分解','试算'));break}
 case 21:{
 const f=i?-1:1
 show('例 5.3.3　/　573.15 K',['pA = 18.3 kPa','pY = pZ = 84.2 kPa','p° = 100 kPa',i?'Y + Z ⇌ A':'A ⇌ Y + Z'],
 [i?'K° = pA p° / (pY pZ)':'K° = pY pZ / (pA p°)','K° ≈ '+F(3.874**f,i?4:3),'ΔrG° = −RT ln K°','ΔrG° ≈ '+F(-6.453*f,3)+' kJ/mol'],
 ['把实测平衡分压带入对应反应式。','分压比无量纲，正写与倒写的常数互为倒数。','取 573.15 K，气体常数用 8.314 J/(mol·K)。','平衡时当前反应吉布斯函数为零，标准项仍可不为零。'],pick('分解','逆反应'));break}
 case 22:{
 const b=+(i*.001*8.314*573.15/2).toFixed(2),z=BC.vessel(b)
 show('例 5.3.3　/　恒温恒容',gasBars([102.5,b,0],['A','Y','Z'],'新起始表　/　分压 kPa'),
 ['b = n(Y)加 RT / V = '+F(b)+' kPa','pA = 102.5 (1 − α)','pY = '+F(b)+' + 102.5α','pZ = 102.5α'],
 ['毫摩尔换成摩尔，体积用 2 L，所得压力单位为 kPa。','以原始 A 的量为基准，α 是加入 Y 后总的平衡转化率。','把另加的 Y 折算成初始分压 b。无论何时投料，都要计入总量。','Z 无额外投料。新平衡时 pY − pZ 应等于 b。'],range('另加 Y'));break}
 case 23:{
 const dose=[20,0,40,S.d22][i],b=+(dose*.001*8.314*573.15/2).toFixed(2),z=BC.vessel(b)
 show('另加 Y　'+dose+' mmol　/　b = '+F(b)+' kPa',rootPlot(b,z),
 ['K° = pY pZ / (pA p°) = 3.874','102.5α² + '+F(b+387.4)+'α − 387.4 = 0','α₋ ≈ '+F(z.other,3)+'，α₊ ≈ '+F(z.a,3),'pY pZ / (100 pA) = '+F(z.Y*z.Z/(100*z.A),3)],
 ['b 是另加 Y 的起始分压。选“沿用上幕”可代入刚才的加料量。','交叉相乘并约去 102.5。横轴只画转化率的允许区间。','负根使 Z 的分压为负。正根在零与一之间。',i?'比较各档。另加的 Y 越多，A 的平衡转化率越低。':'保留 α 的计算位回代，恢复原常数。加 0.020 mol Y 后转化率约为 0.756。'],pick('20 mmol','不添加','40 mmol','沿用上幕'));break}
 }
 const pretty=s=>s.replace(/Δ([rfc])([GHS])°/g,'Δ<sub>$1</sub>$2°').replace(/\^νB/g,'<sup>ν<sub>B</sub></sup>').replace(/([npycaνSGH])([ABYZ]|H₂O|CO|H₂)/g,'$1<sub>$2</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const text=j===n?row.split(/(ΔrG°|ΔrH°|ΔrS°|K°|RT|α²|p°|pA|pY|pZ)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row)
  return mathBlock(row.length>23?'<span class="'+(row.length>31?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
