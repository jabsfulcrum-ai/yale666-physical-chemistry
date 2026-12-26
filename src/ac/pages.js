const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['同一摩尔分数下，活度能因体系不同而改变吗？','能','还要知道偏离理想模型的程度。',4],
 ['只把一种溶质稀释到浓度趋于零，能保证它的活度因子趋于 1 吗？','不能','背景溶质也要同时趋于零。',14],
 ['更换组成标度，能改变同一状态的化学势吗？','不能','标准项增多少，对数项就减多少，两项之和不变。',17]]
const quizzes=[
 ['活度降低就说明配方中的物质的量一定减少了。',false,'相同组成也可能有不同的活度因子。',4],
 ['质量摩尔浓度标度的无限稀释要求所有溶质同时趋于零。',true,'考察总质量摩尔浓度。',14],
 ['把样品和参照的化学势平移相同的量，相对活度也一定改变。',false,'共同乘数会在绝对活度之比中约去。',21]]
const keyFor=p=>p>=4&&p<=23?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
function live(u){
 const a=AC.state(S.amount,u),z=S.lock&&AC.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('组成 xB',fm(a.x,3))+kpi('活度 aB',fm(a.y,4))+kpi('分压　kPa',fm(a.p))+'</div>'+hint('理想预测　'+fm(a.ideal)+' kPa'+(z?'　锁定　x = '+fm(z.x)+'，p = '+fm(z.p)+' kPa':'　差值　'+fm(a.p-a.ideal)+' kPa'))
}
function lab(){
 return box(status('观察','活度比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="组成与活度、双针分压表"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','35 ℃　/　更换体系')+choice([[0,'负偏离'],[1,'理想'],[2,'正偏离']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('无 B','phase:0')+btn('例题  0.60','phase:0.6')+btn('纯 B','phase:1')+'</div>'+slider('phase',0,1,.001,'摩尔分数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('上尺读组成，下尺读活度，均放大 100 倍。黑针给出理想预测，橙针给出模型分压。仅负偏离的例题点和纯端采用教材数据。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,RT=2494.2,x=i/100,L=Math.log,E=Math.exp
 let title,art,rows,note,extra='',tagNo=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,p===6?'系统压力':'溶质 B'):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input;tagNo=ref}
 switch(p){
 case 4:{const z=AC.state(i,.6)
 show('同温同压　/　纯液体参照',activityPlot(.6,i),['μ理 = μB* + RT ln xB','μB = μB* + RT ln aB','aB = fB xB','μB − μ理 = RT ln fB'],['虚线为理想情况。固定液相组成 xB = 0.60。','式（4.8.1）。用活度表征真实液体，星号指同温同压的纯液体。','式（4.8.2）。活度因子修正偏离，配方并未改变。','在 35 ℃，修正量为 '+F(8.314*308.15*L(z.f))+' J/mol。切到理想挡复核。'],pick('负偏离','理想','正偏离'));break}
 case 5:{const z=AC.state(0,x)
 show('纯端归一化',activityPlot(x,0),['fB = aB / xB　(xB > 0)','xB → 1　⇒　μB → μB*','ln aB → 0　⇒　aB → 1','lim (xB → 1) fB = 1'],['式（4.8.3）。图中橙线为例题拟合示意。','液相逐渐成为纯 B。','化学势差趋于零，指数趋于一。',x?'此点 fB = '+F(z.f,5)+'。纯端极限不约束另一端。':'零组成时不能直接作商。图中 f 取模型的右极限。'],range('摩尔分数　%'),'4');break}
 case 6:show('纯液体的压力修正',['p° = 100 kPa','p = '+i+' kPa','V* = 74 cm³/mol','积分约为 '+F(AC.pressure(i))+' J/mol'],['dμB* = VB* dp　(T 固定)','μB* = μB° + ∫ VB* dp','μB = μB° + ∫ VB* dp + RT ln aB','μB ≈ μB° + RT ln aB'],['对纯液体，定温时化学势随压力的变化率等于摩尔体积。','从标准压力积到系统压力，纯液体体积近似恒定。','式（4.8.5）。1 kPa·cm³ = 0.001 J。','压力接近标准压力且精度允许时可忽略积分。标准压力下积分严格为零。'],range('压力'),'6');break
 case 7:{const z=AC.state(0,x)
 show('同温气液平衡',bars('pB*','pB',46.3,z.p,'kPa'),['μB(g) = μB(l)','μB(g) = μ°(g) + RT ln(pB/p°)','μB(l) − μB* ≈ RT ln(pB/pB*)','aB ≈ pB / pB*'],['要求同一组分在气液两相平衡。','气相按理想气体混合物处理。','纯液的平衡气相用 pB* 代入同一式。两式相减，忽略液相压力修正。','与活度定义比较。此点活度为 '+F(z.y,5)+'。分子是分压，分母是同温纯物质饱和蒸气压。'],range('丙酮摩尔分数　'+F(x)),'7');break}
 case 8:{const a=i?.503:23.3/46.3
 show('例 4.8.1　/　35 ℃',bars('预测','实测',27.78,23.3,'kPa'),['xB = 0.60　　pB* = 46.3 kPa','pB* xB = 27.78 kPa','aB = 23.3 / 46.3 ≈ '+F(a,i?3:6),'fB = aB / xB ≈ '+F(a/.6,3)],['B 是丙酮，另一组分是三氯甲烷。','拉乌尔预测高于实测的 23.3 kPa。','两种做法的区别只在何时舍入。',i?'教材用 0.503 再除以 0.60，得到 0.838。':'直接算 23.3 / 27.78，三位小数为 0.839。两种算法都表明负偏离。'],pick('保留精度','教材舍入'),'8');break}
 case 9:{const a=x*E(-1.1*(1-x)**2)
 show('A 为溶剂',bars('xA','aA',x,a),['aA ≈ pA / pA*','μA ≈ μA° + RT ln aA','fA = aA / xA','fA = '+F(a/x,6)],['溶剂采用纯液体参照，分压法沿用理想气相等近似。','式（4.8.9）。常压附近忽略压力修正。','式（4.8.10）。示例用 ln fA = −1.1(1 − xA)²。','在稀溶液中，两个量都接近一，直接相除很难看清微小差别。'],range('溶剂摩尔分数　'+F(x)));break}
 case 10:{const q=i/1000,a=q**1.2
 show('固定 g = 1.20 的局部示例',bars('−ln x','−ln a',-L(q),-L(a)),['fA = aA / xA = '+F(a/q,6),'g = ln aA / ln xA','aA = xA<sup>g</sup>','μA ≈ μA° + RT g ln xA'],['拖到 0.999，观察 fA 与一的差距。','式（4.8.11a）。改比两个对数，g 无量纲。','式（4.8.11b）。在选定区间保持同一对数比。','这里只比较灵敏度。纯端两个对数同为零，不能直接相除。'],range('xA = '+F(q,3)),'12');break}
 case 11:{const o=AC.osm(x)
 show('质量摩尔浓度标度',['MA = 0.018 kg/mol','Σ b = '+F(x)+' mol/kg','φ = '+F(o.phi,4),'化学势降低 '+F(-RT*o.ln)+' J/mol'],['u = MA Σ bB','φ = −ln aA / u','ln aA = −φ u','μA ≈ μA° − RT φ MA Σ bB'],['水作溶剂，乘积 u 无量纲。','式（4.8.13）。活度小于一时，对数为负。','式（4.8.14）。示意模型取 φ = 1 − 0.25s/(1+s)，s 为总质量摩尔浓度除以标准值。','用上式替换 RT ln aA 中的对数。温度 300 K。'],range('Σ b　mol/kg'),'15');break}
 case 12:{const o=AC.osm(x)
 show('对照 g 与 φ',['u = '+F(o.u,6),'g = '+F(o.g,6),'φ = '+F(o.phi,6),'差值　'+F(o.g-o.phi,7)],['xA = 1 / (1 + u)','g = −ln aA / ln(1 + u)','g / φ = u / ln(1 + u)','u → 0　⇒　g / φ → 1'],['利用上一节组成换算关系。','两个渗透因子用同一个溶剂活度。','有限浓度下 ln(1 + u) 小于 u。','全部溶质趋于零时，φ 趋于一，g 与 φ 逐渐接近。'],range('Σ b = '+F(x)+' mol/kg'));break}
 case 13:show('溶质 B　/　bB = 0.1 mol/kg',bars('b/b°','aB',.1,x*.1),['μB = μB° + RT ln aB','aB = γB (bB/b°)','γB = aB / (bB/b°)','μB − μ理 = '+F(RT*L(x))+' J/mol'],['式（4.8.16）。溶质用亨利标度的假想标准态。','式（4.8.17）。标准质量摩尔浓度 b° 为 1 mol/kg。','式（4.8.18）。γB 无量纲，衡量对理想稀溶液的偏离。','修正量是 RT ln γB。调到一，比较实际与理想值。'],range('γB = '+F(x)));break
 case 14:{const z=AC.dilute(x,S.pathMode)
 show('极限看全部溶质',dilute(x,S.pathMode),['bB = '+F(z.b,3)+' mol/kg','bC = '+F(z.c,3)+' mol/kg','γB = '+F(z.gamma,5),'Σ b → 0　⇒　γB → 1'],['对比同步稀释和保留背景 C。','示例中 ln γB = −(bB + 2bC)/b°。','零点显示沿该路径的极限，不直接算零除以零。',S.pathMode?'只移除 B 时仍有 C，γB 趋近 0.67032，不满足式中前提。':'两种溶质一起稀释，满足总质量摩尔浓度趋于零的前提。'],choice([[0,'同步稀释'],[1,'保留 C']],'pathMode',S.pathMode)+slider(k,0,100,1,'稀释路径位置'),'19');break}
 case 15:{const z=AC.henry(i/1000)
 show('挥发性溶质　/　亨利标度',bars('亨利','实际',.08*i,z.p,'kPa'),['kb bB = '+F(.08*i)+' kPa','pB = '+F(z.p,4)+' kPa','aB = pB / (kb b°) = '+F(z.a,5),'γB = pB / (kb bB) = '+F(z.g,5)],['取 kb = 80 kPa·kg/mol，先把 mmol 换为 mol。','示意分压由 ln γB = −2bB/b° 计算。气相理想，忽略压力修正。','式（4.8.20）。标准参照分压 kb b° 为 80 kPa。','亨利定律的修正写作 pB = kb aB b°。分母换成当前配方的亨利预测值就得到因子。'],range('溶质'),'21');break}
 case 16:{const g=E(-x)
 show('浓度标度　/　单一溶质',bars('c/c°','a',x,g*x),['μB = μc° + RT ln ac','ac = yB (cB/c°)','yB = ac / (cB/c°) = '+F(g,5),'Σ c → 0　⇒　yB → 1'],['式（4.8.22）。浓度标准态取 c° = 1 mol/dm³ 并满足理想稀溶液规律。','式（4.8.23）。这里的 yB 是浓度标度活度因子。','式（4.8.24）。示例取 ln yB = −cB/c°。','同样要让所有溶质一起稀释。不要与气相摩尔分数的符号混淆。'],range('cB = '+F(x)+' mol/dm³'),'25');break}
 case 17:{const z=AC.scales(i)
 show('同一平衡分压　3.6 kPa',['r = '+['bB / b°','cB / c°','xB'][i]+' = '+F(z.r,3),'参考分压　'+z.ref+' kPa','活度　'+F(z.a,7),'因子　'+F(z.g,5)],['a = pB / p参','(μ° − μ°气)/RT = '+F(L(z.ref/100),5),'ln a = '+F(L(z.a),5),'(μB − μ°气)/RT = '+F(z.mu,5)],['同一示例，三种标度分别使用 kb b°、kc c° 和 kx 作参考分压。','用理想气相联系标准项，忽略压力修正，p° 为 100 kPa。','因子为 a/r。换标度时活度与因子都可能变化。','上两项相加，总和等于 ln(3.6/100)。同一状态的化学势保持不变。'],pick('质量摩尔浓度','浓度','摩尔分数'));break}
 case 18:{
 const [t,r,a,f,ideal,real]=[
 ['混合气体','pB/p°','p̃B/p°','逸度因子','μB = μ° + RT ln(pB/p°)','μB = μ° + RT ln(p̃B/p°)'],
 ['液态混合物','xB','aB','fB','μB = μ° + RT ln xB','μB = μ° + RT ln aB'],
 ['溶剂','xA','aA','fA','μA = μ° + RT ln xA','μA = μ° + RT ln aA'],
 ['溶质','bB/b°','aB','γB','μB = μ° + RT ln(bB/b°)','μB = μ° + RT ln aB'],
 ['拉乌尔定律','xB','aB','fB','pB = pB* xB','pB = pB* aB'],
 ['亨利定律','bB/b°','aB','γB','pB = kb bB','pB = kb b° aB']][i]
 show('表 4.8.1　/　'+t,[t,'理想项　'+r,'实际项　'+a,'修正　'+f],[ideal,real,'修正因子 = ('+a+') / ('+r+')','理想极限　修正因子 → 1'],['先认理想模型，液体忽略压力修正。','同一行的理想与实际表达式使用相同参照。','对数内必须无量纲，例如气体逸度要先除以标准压力。','气体看低压，纯液体参照看纯端，亨利参照看全部溶质无限稀释。'],pick('气','液','溶剂','溶质','拉乌尔','亨利'));break}
 case 19:show('选读　/　指数与对数',['T = 300 K','μB / RT = '+i,'λB = '+F(E(i),5),'μB = '+F(i*RT/1000,4)+' kJ/mol'],['μB / RT = '+i,'λB = exp(μB / RT)','ln λB = μB / RT','μB = RT ln λB'],['μB 和 RT 都用 J/mol，相除后无量纲。','式（4.8.26a）。指数总为正，即使化学势取负值。','对指数取自然对数。','数值随能量参照而定。把滑块移到零，绝对活度等于一。'],range('μB / RT'),'26b');break
 case 20:{const u=[1,-2,0][i]
 show('选读　/　标准绝对活度',[['纯液体','溶质','气体'][i],'p° = 100 kPa','μ° / RT = '+u,'λ° = '+F(E(u),5)],['λB* = exp(μB* / RT)','μB* = RT ln λB*','λB° = exp(μB° / RT)','μB° = RT ln λB°'],['式（4.8.27a）。星号是同温同压的纯液体。','式（4.8.27b）。对纯液体参照，在标准压力下星号与标准态重合。','式（4.8.28a）。示例为三种参照分别指定化学势。',['液态混合物组分和溶剂以标准压力下的纯液体为标准态。','按亨利关系外推至标准质量摩尔浓度的假想态。','同温、标准分压下仍具理想气体性质的假想态。'][i]],pick('纯液体','溶质','气体'),'28b');break}
 case 21:show('选读　/　共同平移',['μB / RT = '+i,'μB* / RT = '+(i+1),'λB = '+F(E(i),5),'λB* = '+F(E(i+1),5)],['ln aB = (μB − μB*) / RT','aB = λB / λB* = '+F(E(-1),5),'fB = λB / (λB* xB)','aA = λA / λA*'],['固定组成 xB = 0.60，保持样品与参照的化学势差等于 −RT。','式（4.8.29）。将对数之差写成商的对数，再取指数。','式（4.8.30）。本例因子为 '+F(E(-1)/.6,5)+'，不随共同平移变化。','同样推到溶剂 A。教材左端下标印作 B，这里与右端统一为 A。'],range('共同平移　/　RT'),'31');break
 case 22:{const r=i/1000,g=E(-2*r)
 show('选读　/　标准压力',['r = bB / b° = '+F(r,3),'γB = '+F(g,5),'λB = '+F(3*r*g,6),(i?'λB / r = ':'右极限　')+F(3*g,5)],['λB = λB° γB r','λB / r = λB° γB　(r > 0)','lim (Σ b → 0) λB/r = λB°','aB = λB / λB° = '+F(r*g,6)],['示例取 λB° = 3，γB = exp(−2r)。','先在正浓度处约去 r。','使所有溶质一起稀释，因子趋于一。分母就是商的极限。',i?'这里的标准绝对活度取自假想态，不用真实纯溶质代替。':'此处显示连续极限，不把零除以零当成数值。'],range('bB　'+i+' mmol/kg'),'32');break}
 case 23:{const z=AC.gas(i)
 show('选读　/　固定气相组成',['总压　'+i+' kPa','分压　'+F(z.q)+' kPa','λB = '+F(z.lambda,5),'逸度　'+F(z.f,4)+' kPa'],['pB = yB p　　yB = 0.40','λB = λB° p̃B / p°','lim (p → 0) λB/pB = λB°/p°','p̃B = λB / (λB°/p°)'],['这里 yB 表示气相摩尔分数。标准绝对活度示例取 2。','示意逸度因子为 exp(−p / 1000 kPa)，标准压力为 100 kPa。','低压极限逸度与分压之比趋于一，故上式右端为 0.02 kPa⁻¹。','无量纲量除以压力倒数得到压力。零点显示极限，绝对活度和逸度都趋于零。'],range('总压　kPa'),'33');break}
 }
 const pretty=s=>s.replace(/([μxayγλfbcpkV])([ABc])([*°]?)/g,(_,a,b,c)=>a+'<sub>'+b+'</sub>'+(c?'<sup>'+c+'</sup>':'')).replace(/p̃B/g,'p̃<sub>B</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(RT|ln|μB[*°]?|μA[*°]?|xA|xB|pB\*?|bB|aB|aA|γB|fB|λB[*°]?)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
