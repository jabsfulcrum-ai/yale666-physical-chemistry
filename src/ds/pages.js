const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['能把溶剂的纯液体参照态直接套给溶质吗？','不能','把稀溶液中的亨利定律外推到标准浓度，得到溶质的假想标准态。',11],
 ['只改变组成标度，能改变同一稀样的化学势吗？','不能','标准项和对数项随标度一起变。',14],
 ['两相溶质浓度不同，能达到分配平衡吗？','能','平衡要求同种溶质的化学势相等。',15]]
const quizzes=[
 ['理想稀溶液中，溶质和溶剂都必须服从拉乌尔定律。',false,'溶质服从亨利定律。',4],
 ['标准质量摩尔浓度对应的溶质标准态可以是假想态。',true,'把稀区的亨利关系外推至标准点。',11],
 ['发生缔合后，仍可直接用分析总浓度代替单体浓度求同一个分配系数。',false,'单体才能与单体比较。总浓度还计入了缔合的部分。',18]]
const keyFor=p=>p>=4&&p<=18?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
function live(u){
 const a=DS.state(S.amount,u),z=S.lock&&DS.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('α　mmol/kg',fm(a.x*100))+kpi('β　mmol/kg',fm(a.y*100))+kpi('投料　mmol',fm(a.p))+'</div>'+hint('α / β　'+(u?fm(a.ratio):'未定义')+(z?'　锁定　'+fm(z.x*100)+' / '+fm(z.y*100)+' mmol/kg':'　各相溶剂质量均为 1 kg'))
}
function lab(){
 return box(status('观察','两相分配仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="两相质量摩尔浓度和投料量"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','恒温恒压　/　更换体系')+choice([[0,'偏向 α'],[1,'对称'],[2,'偏向 β']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('空白','phase:0')+btn('50 mmol','phase:0.5')+btn('100 mmol','phase:1')+'</div>'+slider('phase',0,1,.001,'投料比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('拖动标尺改变投料量。每个位置代表独立的平衡样品。上下尺读两相的质量摩尔浓度，右表读总投料量。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,RT=DS.rt,x=i/100,L=Math.log
 let title,art,rows,note,extra='',tagNo=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,p===10?'压力':'溶质 B'):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input;tagNo=ref}
 switch(p){
 case 4:show('溶剂 A　/　300 K',['溶质 B　亨利定律','溶剂 A　拉乌尔定律','同温同压纯液体 A','xA = '+F(x)],['pB = kb bB　　pA = xA pA*','μA = μA* + RT ln xA','μA* = μA°　(p = p°)','μA − μA° = '+F(RT*L(x))+' J/mol'],['在稀区，溶质服从亨利定律。由吉布斯–杜亥姆方程可得溶剂的规律。','星号表示同温同压的纯液体。式（4.7.1a）适用。','标准态为同温、标准压力下的纯液体 A。','式（4.7.1b）在标准压力下计算。拖到纯溶剂端，差值回到零。'],range('溶剂摩尔分数　%'));break
 case 5:{const b=.1+i/100
 show('以 1 kg 水为基准',['水　MA = 0.018 kg/mol','溶质 B　0.100 mol','溶质 C　'+F(i/100,3)+' mol','Σ b = '+F(b,3)+' mol/kg'],['xA = nA / (nA + Σ nB)','nA = mA / MA　　bB = nB / mA','Σ nB / nA = MA Σ bB','xA = 1 / (1 + MA Σ bB)'],['对全部溶质求和，不含溶剂。','每种溶质都除以同一份溶剂质量。','分子分母同除以溶剂物质的量，乘积无量纲。','此关系无需稀释近似。此刻 xA = '+F(1/(1+.018*b),7)+'。'],range('加入 C　'+i*10+' mmol'),'2');break}
 case 6:{const u=.018*i/100
 show('从组成到化学势',['Σ b = '+F(x)+' mol/kg','u = MA Σ bB = '+F(u,5),'xA = '+F(1/(1+u),6),'ΔμA = '+F(-RT*Math.log1p(u))+' J/mol'],['xA = 1 / (1 + u)','ln xA = −ln(1 + u)','μA = μA° + RT ln xA','μA = μA° − RT ln(1 + u)'],['仍用水，摩尔质量为 0.018 kg/mol。','取对数时，分母的一项前面带负号。','代入标准压力下的溶剂公式。','差值取溶液减纯溶剂。这里还未展开对数。'],range('总质量摩尔浓度　mol/kg'),'3');break}
 case 7:show('放大数学误差',logPlot(x),['u = MA Σ bB = '+F(x),'ln(1 + u) = '+F(Math.log1p(x),5),'ln(1 + u) ≈ u　(u → 0)','μA ≈ μA° − RT MA Σ bB'],['横轴为无量纲参数，大值仅演示近似失效。','黑白实线为对数，橙色虚线为原点切线。','式（4.7.4）舍去二阶及更高项。','本例降低量被高估 '+F(RT*(x-Math.log1p(x)))+' J/mol。将滑块推回零点。'],range('无量纲参数 u'),'5');break
 case 8:show('挥发性溶质 B',['气液平衡　μB(l) = μB(g)','bB = '+F(i/1000,3)+' mol/kg','kb = 80 kPa·kg/mol','pB = '+F(.08*i)+' kPa'],['μB(l) = μB(g)','μB(g) = μB°(g) + RT ln(pB/p°)','pB = kb bB','μB(l) = μB°(g) + RT ln(kb bB/p°)'],['同温同压下，同一溶质在气液两相间达到平衡。','气相按理想气体处理，分压与标准压力用相同单位。','系数对应质量摩尔浓度标度。','溶液中的组成依赖关系也可推广到非挥发性溶质。'],range('质量摩尔浓度　mmol/kg'));break
 case 9:show('拆开对数',['b° = 1 mol/kg','kb b° / p° = 0.80','bB / b° = '+F(i/1000,3),'组成项　'+F(RT*L(i/1000)/1000,3)+' kJ/mol'],['kb bB/p° = (kb b°/p°)(bB/b°)','C = μB°(g) + RT ln(kb b°/p°)','ln(ab) = ln a + ln b','μB = C + RT ln(bB/b°)'],['同时乘除 b°，两个因子都是纯数。','在给定温压与溶剂下，C 与溶质浓度无关。','压力取 100 kPa，沿用前一幕的亨利系数。','改变浓度只影响第二项。浓度加倍，化学势增加 RT ln 2。'],range('质量摩尔浓度　mmol/kg'),'6');break
 case 10:show('标准压力与系统压力',['p° = 100 kPa','p = '+i+' kPa','V∞ = 50 cm³/mol','修正　'+F(DS.correction(i))+' J/mol'],['C(p) = μB° + ∫ V∞ dp','Δp = '+(i-100)+' kPa','∫ V∞ dp ≈ V∞ (p − p°)','μB ≈ μB° + RT ln(bB/b°)'],['从标准压力积分至系统压力，温度不变。','V∞ 指溶质在无限稀释时的偏摩尔体积。','取常量估算。1 kPa·cm³ = 0.001 J。','忽略积分将漏掉 '+F(DS.correction(i))+' J/mol。能否省略取决于精度要求。'],range('压力　kPa'),'7');break
 case 11:{const b=i?1:.02
 show('参照点　/　标准压力',['亨利斜率　80 kPa·kg/mol','bB = '+F(b)+' mol/kg',i?'理想外推　80 kPa':'稀样　1.60 kPa',i?'对数项为零':'对数项为负'],['pB = kb bB','bB / b° = '+F(b),'μB − μB° = RT ln(bB/b°)','μB − μB° = '+F(RT*L(b)/1000,3)+' kJ/mol'],['理想稀溶液的标准态要求仍满足亨利定律。','标准压力和标准质量摩尔浓度是两个独立条件。','实际溶液在标准浓度下未必继续满足亨利定律。','假想态提供统一参照，不保证真实样品具有这项读数。'],pick('稀样','外推到标准点'));break}
 case 12:{const V=[.99,1,1.01][i]
 show('固定 0.010 mol 溶质',['溶剂质量　1 kg','溶液体积　'+F(V)+' dm³','bB = 0.010 mol/kg','cB = '+F(.01/V,6)+' mol/dm³'],['bB = nB / mA','cB = nB / V','c° = 1 mol/dm³','μB = μc° + RT ln(cB/c°)'],['固定物质的量和溶剂质量时，温度变化不改变 bB。','体积会随温压改变，这里只比较分母。','浓度标准态是在标准压力下沿亨利关系外推至 c°。','从 pB = kc cB 出发，沿用拆对数的方法。μc° 是浓度标度的标准化学势。'],pick('收缩','基准','膨胀'),'8');break}
 case 13:show('外推至纯溶质端',plate('亨利外推',axis(76,300,550,38,'xB','pB')+line(76,300,506,85,2,'7 5',signal)+line(76,300,119,278.5,4)+dot(506,182,6)+dot(76+430*x,300-215*x,7,signal)+mark(388,56,'亨利外推　80 kPa')+mark(382,212,'真实纯液　44 kPa')+mark(309,343,'xB = '+F(x))),['pB = kx xB','pB（外推） = '+F(80*x)+' kPa','xB = 1　⇒　pB = kx','μB = μx° + RT ln xB'],['实线段示意稀区，虚线是外推，未规定实际适用上限。','取亨利系数 80 kPa。图中圆点标出假设的纯液体饱和蒸气压。','外推到纯端的分压未必等于真实饱和蒸气压。','标准态取标准压力下仍满足亨利关系的假想纯 B。'],range('摩尔分数　%'),'9');break
 case 14:{const f=[1,.8,.05][i],r=.01*f,c=-RT*L(f)/1000
 show('无限稀释换算示例',['r = '+['bB / b°','cB / c°','xB'][i],'r ≈ '+F(f)+' × bB / b°','标准项偏移　'+F(c,3)+' kJ/mol','对数项　'+F(RT*L(r)/1000,3)+' kJ/mol'],['bB / b° = 0.010','r ≈ '+F(r,5),'μ°(r) − μ°(b) = '+F(c,3)+' kJ/mol','μB − μ°(b) ≈ '+F(c+RT*L(r)/1000,3)+' kJ/mol'],['示意溶剂密度 0.8 kg/dm³，摩尔质量 0.05 kg/mol。','按无限稀释极限换算，忽略高阶组成项。','若 r ≈ f bB/b°，新标准项相对旧标准项移动 −RT ln f。','把两项相加。标度和标准态可以改变，同一状态的化学势唯一。'],pick('质量摩尔浓度','浓度','摩尔分数'));break}
 case 15:{const K=[2,1,.5][i]
 show('同温同压　/　同一分子形态',balance(60,1,K),['μα = μβ','μi = μi° + RT ln(bi/b°)','RT ln(bα/bβ) = μβ° − μα°','K = bα/bβ = '+F(K)],['α、β 是互不相溶的液相，溶质在两相均服从理想稀溶液规律。','i 标识相别。标准项取决于溶剂，两相不一定相同。','两边相减消去 b°。标准项差为 '+F(RT*L(K))+' J/mol。','两边取指数。温压与体系固定时，K 不随投料量改变。'],pick('偏向 α','对称','偏向 β'),'10');break}
 case 16:{const z=DS.state(0,x,S.mass)
 show('K = 2　/　柱高表示物质的量',balance(i,S.mass,2),['n = mα bα + mβ bβ','n = (2mα + mβ) bβ','bβ = '+F(100*z.y)+' mmol/kg','bα = '+F(100*z.x)+' mmol/kg'],['m 表示各相中溶剂的质量。取 β 相溶剂 1 kg。','代入 bα = 2bβ。先固定质量，再改变投料量。','两相溶剂的质量不相等时，物质的量之比就不同于浓度比。','此时 nα/nβ = '+2*S.mass+'。回到两边各 1 kg，核对开场实验。'],choice([[1,'α  1 kg'],[2,'2 kg'],[3,'3 kg']],'mass',S.mass)+range('总投料　'+i+' mmol'));break}
 case 17:{const [a,b]=DS.iodine[i]
 show('表 4.7.1　/　碘 I₂',iodinePlot(i),['α　水　　cα = '+a,'β　CCl₄　　cβ = '+b,'Kc = cα / cβ','Kc ≈ '+F(a/b,5)],['两列浓度单位均为 mol/dm³。取 25 ℃ 的平衡数据。','分母是四氯化碳相中的碘浓度。图中截断纵轴以放大差别。','换用浓度标度，标准项也随之改变。不能默认 Kc 等于 K。','式（4.7.11）。按表中已舍入的浓度重算，末位可能不同。教材列出 '+['0.0117','0.0117','0.0117','0.0114','0.0112'][i]+'。比较各列，留意理想近似和数据精度。'],pick('01','02','03','04','05'));break}
 case 18:{const b=i/1000,z=DS.assoc(b)
 show('β 相　/　2B ⇌ B₂',['β 单体　'+i+' mmol/L','β 二聚体　'+F(z.d*1000)+' mmol/L','α 单体　'+2*i+' mmol/L','β 分析总量　'+F(1000*z.total)+' mmol/L'],['μB(α) = μB(β)','2μB(β) = μB₂(β)','c总(β) = cB(β) + 2cB₂(β)','cB(α) / c总(β) = '+F(z.a/z.total,3)],['α 相只有单体，单体分配系数取 2。','另设 cB₂/cB² = 10 L/mol。以 mol/L 代入，满足相内缔合平衡。','每个二聚体含两个单体单元，总浓度要按单元数折算。','增大单体浓度，分析总浓度比随之变化，单体比仍为 2。'],range('β 单体浓度　mmol/L'));break}
 }
 const pretty=s=>s.replace(/([μxcnmbpkMV])([ABiαβxc]|总)(₂?)([*°]?)/g,(_,a,b,h,c)=>a+'<sub>'+b+h+'</sub>'+(c?'<sup>'+c+'</sup>':''))
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(RT|ln|μB[*°]?|μA[*°]?|xA|xB|pB|bB|bα|bβ|cB₂|cB)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
