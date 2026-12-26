const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['温度和总压不变，只改配气比例，反应方向能反过来吗？','能','压力商小于 K° 时正向反应，超过 K° 时逆向反应。',11],
 ['倒写反应式，能改变标准平衡常数的数值吗？','能','常数变成倒数。原值为一时，倒数仍为一。',14],
 ['两种纯固相共存时，多加碳酸钙能提高分解压吗？','不能','温度不变时，平衡二氧化碳分压由常数决定。',16]]
const quizzes=[
 ['标准反应吉布斯能为负，任何配气都能使反应正向自发进行。',false,'压力商大于平衡常数时，反应趋向逆向。',11],
 ['合成氨的计量数全部减半，标准平衡常数取正平方根。',true,'标准项也减半，常数的自然对数随之减半。',14],
 ['纯固体不出现在压力商中，所以无需计入标准项。',false,'纯固体仍有标准化学势，标准项要包括它。',16]]
const keyFor=p=>p>=4&&p<=21?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
const sense=z=>z.ln<0?'正向':z.ln>0?'逆向':'平衡'
function live(u){
 const a=EQ.state(S.amount,u),z=S.lock&&EQ.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('分压 A / B　kPa',fm(a.pA,1)+' / '+fm(a.pB,1))+kpi('压力商 Jₚ',fm(a.j,3))+kpi('ΔᵣGₘ　kJ/mol',fm(a.g,3))+'</div>'+hint('当前　'+sense(a)+(z?'　锁定　Jₚ = '+fm(z.j,3)+'　K° = '+z.k+'　'+sense(z):'　中表在零位时，压力商等于标准平衡常数。'))
}
function lab(){
 return box(status('观察','压力商比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分压表和压力商比较标尺"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('反应模型','300 K　/　100 kPa')+choice([[0,'K° = 1'],[1,'K° = 0.5'],[2,'K° = 2']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('富 A','phase:0')+btn('等分压','phase:0.5')+btn('平衡','equilibrium')+btn('富 B','phase:1')+'</div>'+slider('phase',0,1,.001,'沿压力商的对数刻度扫描')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('A ⇌ B，压力商等于 B 与 A 的分压比。每档代表一个假想反应。滑块扫描不同组成，演示速度与反应速率无关。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,x=i/100
 let title,art,rows,note,extra='',tagNo=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 function show(t,img,eq,notes,input,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input;tagNo=ref}
 switch(p){
 case 4:{
 show('A ⇌ B　/　理想气体',pairPlot(100-i,i),
 ['ΔrGm = Σ νB μB','μB = μB° + RT ln(pB / p°)','rB = pB / p° = '+F(x),'ΔrGm = Σ νB μB° + RT Σ νB ln rB'],
 ['从上一节的摩尔反应吉布斯函数出发。通式中 B 泛指组分。','理想气体用分压。标准压力 p° 为 100 kPa。','左图用 A、B 两种气体举例。这里显示组分 B 的分压比。','逐项代入化学势，按标准项和分压项拆开求和。'],range('B 的分压'),'1');break}
 case 5:{
 const rx=['A ⇌ B','2 A ⇌ B','A ⇌ 2 B'][i],a=i===1?2:1,b=i===2?2:1
 show('单独取各自的标准态',[rx,'νA = −'+a+'　　νB = +'+b,'μA° = −2　　μB° = −3','标准项　'+(2*a-3*b)+' kJ/mol'],
 ['p° = 100 kPa','νA μA° = '+(2*a)+' kJ/mol','νB μB° = −'+(3*b)+' kJ/mol','ΔrGm° = Σ νB μB° = '+(2*a-3*b)+' kJ/mol'],
 ['每种组分各自取该温度、标准压力下的纯理想气体。','用假设数据练习求和。反应物的系数带负号。','产物的系数取正。左图所给标准化学势的单位为 kJ/mol。','反应式和标准态给定后，标准项只随温度改变。'],pick('1 ∶ 1','2 ∶ 1','1 ∶ 2'),'2');break}
 case 6:{
 show('A ⇌ B　/　合并对数',pairPlot(100-i,i),
 ['rB = pB / p°','Σ νB ln rB = Σ ln(rB^νB)','Σ ln(rB^νB) = ln ∏ rB^νB','Jp = ∏ rB^νB = '+F(i/(100-i),3)],
 ['先取无量纲的比，再求自然对数。','每个计量数移动到自己的压力比上，成为指数。','对数相加对应真数相乘。此处各分压均大于零。','本例 νA 为 −1，νB 为 1。两项相乘就得到 pB / pA。'],range('B 的分压　'+i+' kPa'));break}
 case 7:{
 const a=[1,2,1][i],y=[1,1,2][i],j=.25**y*.25/(.25**a*.25)
 show('a A + b B ⇌ y Y + z Z',['各组分　25 kPa','a = '+a+'　b = 1　y = '+y+'　z = 1','分子　0.25 的 '+(y+1)+' 次方','分母　0.25 的 '+(a+1)+' 次方'],
 ['rᵢ = pᵢ / p° = 0.25','νA = −a　　νB = −b','νY = y　　νZ = z','Jp = (rY^y rZ^z) / (rA^a rB^b) = '+j],
 ['定好反应式，再读分压。所有气体的分压比在此恰好相同。','反应物指数为负，移到分母就取正。','产物指数为正，留在分子。','换一个反应，分压相同也可能得到不同的压力商。'],pick('a = y = 1','a = 2','y = 2'),'3');break}
 case 8:{
 const z=EQ.state(2,x)
 show('300 K　/　K° = 2',directionPlot(2,x),
 ['ΔrGm° = '+F(z.g0,3)+' kJ/mol','Jp = '+F(z.j,3),'RT ln Jp = '+F(EQ.rt*Math.log(z.j),3)+' kJ/mol','ΔrGm = ΔrGm° + RT ln Jp'],
 ['选择标准项为负的反应，看改变组成能否改变方向。','压力商来自当前分压，沿横轴向右增大。','压力商为一时，组成项恰好等于零。','两项相加得 '+F(z.g,3)+' kJ/mol，当前为'+sense(z)+'。试把滑块推到最右端。'],range('配气　Jₚ = '+F(z.j,3)),'4');break}
 case 9:{
 const z=EQ.state(i,EQ.state(i,0).eq)
 show('平衡分压　/　300 K',pairPlot(z.pA,z.pB),
 ['ΔrGm = 0','ΔrGm° = −RT ln Jp^eq','K° = Jp^eq = '+z.k,'K° = ∏ (pB^eq / p°)^νB'],
 ['只在平衡处令摩尔反应吉布斯函数为零。','把平衡组成项移到等号另一边，注意负号。','同一反应在给定温度下，平衡时的压力商就是 K°。','上标 eq 表示平衡值。常数无量纲，等分压并非普遍条件。'],pick('反应甲','反应乙','反应丙'),'5、6');break}
 case 10:{
 const z=EQ.state(i,.5)
 show('300 K　/　教学示例',['标准项　'+F(z.g0,3)+' kJ/mol','RT = '+F(EQ.rt,3)+' kJ/mol','指数　'+F(Math.log(z.k),3),'K° = '+z.k],
 ['ΔrGm° = −RT ln K°','ln K° = −ΔrGm° / (RT)','K° = exp[−ΔrGm° / (RT)]','K° = '+z.k],
 ['等式给出标准项和标准平衡常数的一一对应关系。','两项都采用 kJ/mol，指数没有单位。','指数取正值时，常数大于一。标准项为零时，常数等于一。','热力学定义也适用于实际体系。此时要用活度，不能照搬理想气体的分压乘积。'],pick('标准项为零','标准项为正','标准项为负'),'7a、7b');break}
 case 11:{
 const z=EQ.state(S.trial,x)
 show('恒温恒压　/　只做体积功',directionPlot(S.trial,x),
 ['ΔrGm = −RT ln K° + RT ln Jp','ΔrGm = RT ln(Jp / K°)','Jp / K° = '+F(z.j/z.k,3),'ΔrGm = '+F(z.g,3)+' kJ/mol'],
 ['将标准项用平衡常数表示。','两个对数相减，真数相除。RT 为正。','先比较 Jₚ 和 K°。比值小于 1 时对数为负，大于 1 时为正。',z.ln===0?'平衡时没有净转化。换个反应再找零点。':sense(z)+'自发。把滑块移到另一侧，看看符号如何改变。'],
 choice([[0,'K° = 1'],[1,'K° = 0.5'],[2,'K° = 2']],'trial',S.trial)+range('当前 Jₚ = '+F(z.j,3)),'8');break}
 case 12:{
 const w=i===1?2:1,h=i===2?1.5:3,N=2+w+h,j=EQ.reforming(w,h)
 show('调节瞬间　/　p = p°',gasBars([1,w,1,h],['CH₄','H₂O','CO','H₂'],'各气体的量　/　mol'),
 ['CH₄ + H₂O ⇌ CO + 3 H₂','rᵢ = pᵢ / p° = nᵢ / ('+N+' mol)','Jp = (rCO rH₂³) / (rCH₄ rH₂O)','Jp = '+F(j,3)],
 ['水以蒸气参加反应。设起初处于平衡，K° 取 0.75 作为算例。','恒温恒压操作，先按新的总量计算摩尔分数，再让反应进行。','增加水蒸气或移走氢气，都要重新核算全部分压。',i?'压力商减小，反应正向进行。极小或极大的常数会限制实际可调范围。':'初始压力商等于常数。改变配料，比较调节后的瞬间读数。'],pick('起始','加水蒸气','移走氢气'));break}
 case 13:{
 show('同温　/　碳取纯固体',['①　C + O₂ ⇌ CO₂','②　CO + ½ O₂ ⇌ CO₂','③　C + CO₂ ⇌ 2 CO',i?'逆写③　2 CO ⇌ C + CO₂':'③ = ① − 2 × ②'],
 ['ΔG°ᵢ = −RT ln K°ᵢ','ΔG°₃ = ΔG°₁ − 2 ΔG°₂','ln K°₃ = ln K°₁ − 2 ln K°₂',i?'1 / K°₃ = (K°₂)² / K°₁':'K°₃ = K°₁ / (K°₂)²'],
 ['用 ΔG°ᵢ 简记第 i 个反应的标准摩尔反应吉布斯函数。','将第二式倒写并乘二，与第一式相加，消去氧气。','标准项可加减，各项同除以 −RT。',i?'倒写第三式时，标准项变号，常数再取倒数。':'取指数后，减法变除法，系数二变成平方。'],pick('正写③','倒写③'));break}
 case 14:{
 show('合成氨　/　假设整式 K° = 9',['①　N₂ + 3 H₂ ⇌ 2 NH₃','②　½ N₂ + 1.5 H₂ ⇌ NH₃','① = 2 × ②',['整式　K° = 9','半式　K° = 3','逆整式　K° = 1 / 9'][i]],
 ['ΔG°₁ = 2 ΔG°₂','ln K°₁ = 2 ln K°₂','K°₁ = (K°₂)²',['K°₁ = 3² = 9','K°₂ = √9 = 3','K°逆 = 1 / K°₁ = 1 / 9'][i]],
 ['每摩尔进度对应的转化量也随反应式改变。','温度相同，两边同除以 −RT。','压力商的各个指数同样按计量数缩放。','反应式整体乘以系数，常数就取相应次幂。平衡组成不变。'],pick('整式','半式','逆整式'));break}
 case 15:{
 const a=i?2:1
 show('常压附近　/　两种纯凝聚相',['a A(g) + b B(l) ⇌ y Y(g) + z Z(s)','a = '+a+'　b = y = z = 1','rA = 0.40　　rY = 0.60','Jₚ(g) = '+F(.6/.4**a)],
 ['ΔrGm = yμY + zμZ − aμA − bμB','μB ≈ μB°　　μZ ≈ μZ°','ΔrGm ≈ ΔrGm° + RT ln(rY^y / rA^a)','K° ≈ Jp^eq(g)'],
 ['四项全部计入，A、Y 为理想气体。','纯液体与纯固体在常压附近可忽略压力修正，活度近似为一。','标准项仍含四种物质。只有气相分压进入对数。','平衡时取气体的平衡分压。左图是当前组成，未必处于平衡。'],pick('a = 1','a = 2'),'9');break}
 case 16:{
 const name=i?'Mg':'Ca'
 show('纯固相共存　/　600 K',decomposition(i),
 [name+'CO₃(s) ⇌ '+name+'O(s) + CO₂(g)','K° = pCO₂^eq / p°','pCO₂^eq = '+(i?'28.4':'45.3 × 10⁻³')+' Pa','K° = '+(i?'2.84 × 10⁻⁴':'4.53 × 10⁻⁷')],
 ['两种固相都存在，固体的标准化学势仍参与计算。','分解压是二氧化碳的平衡分压，与尚存的纯固体用量无关。','同温下碳酸钙分解压较低，较难分解。此处标准压力为 10⁵ Pa。','升温使这两种盐的分解压增大。分解压达到给定外压时即达相应分解温度。'],pick('碳酸钙','碳酸镁'));break}
 case 17:{
 const T=300,P=[100,200,100][i],N=[1,1,2][i],B=.6
 show('A ⇌ B　/　300 K',[
 '分压 B　'+F(P*B,1)+' kPa','浓度 B　'+F(P*B/(8.314462618*T),4)+' mol/dm³','摩尔分数 B　0.60','物质的量 B　'+F(N*B,1)+' mol'],
 ['Kp = ∏ pB^νB','Kc° = ∏ (cB / c°)^νB','Ky = ∏ yB^νB','Kn = ∏ nB^νB'],
 ['以下各量全取平衡值，乘积限于气相。分压直接乘幂，没有除以标准压力。','标准浓度取 1 mol/dm³。改变压力，观察浓度。','本例平衡摩尔分数之比为 1.5。将气体总量加倍，摩尔分数不变。','分压和物质的量直接乘幂时，量纲由气体计量数之和决定。'],pick('100 kPa / 1 mol','200 kPa / 1 mol','100 kPa / 2 mol'),'10–13');break}
 case 18:{
 const d=[1,0,-1][i],kp=EQ.constants(2,d,300,100,1).kp
 show('假设 K° = 2　/　压力单位 kPa',[['A ⇌ 2 B','A ⇌ B','2 A ⇌ B'][i],'气相计量数之和　'+d,'Kₚ = '+kp+[' kPa','',' kPa⁻¹'][i],'K° = 2'],
 ['D = Σ νB(g)','K° = ∏ (pB / p°)^νB','K° = (∏ pB^νB) (p°)^−D','K° = Kp (p°)^−D'],
 ['D 只加气体计量数，带上各自正负号。','取各气体平衡分压，除以同单位的标准压力。','分母的标准压力合并，指数为 −D。','切换三个假想反应。改用 Pa 时，标准压力与各分压须一起换算。'],pick('D = 1','D = 0','D = −1'),'14');break}
 case 19:{
 const factor=8.314462618*i/100
 show('A ⇌ 2 B　/　D = 1',['c° = 1 mol/dm³','p° = 100 kPa','c° RT = '+F(factor*100,1)+' kPa','K° / Kc° = '+F(factor,3)],
 ['pB = nB RT / V = cB RT','pB / p° = (cB / c°) (c° RT / p°)','K° = ∏ (cB / c°)^νB (c° RT / p°)^D','K° = Kc° (c° RT / p°)^D'],
 ['对各个气体组分使用理想气体状态方程。','插入标准浓度，获得两个无量纲因子。','第二个因子对所有气体相同，合并时指数相加。','滑块仅计算换算因子。改变温度时，标准平衡常数自身也可能改变。'],range('温度'),'15');break}
 case 20:{
 const z=EQ.constants(2,1,300,i,2)
 show('A ⇌ 2 B　/　D = 1',['K° = 2　　总量 N = 2 mol','p / p° = '+F(x),'Kᵧ = '+F(z.ky,3),'Kₙ = '+F(z.kn,3)+' mol'],
 ['pB = yB p','K° = Ky (p / p°)^D','yB = nB / N　　N = Σ nB(g)','K° = Kn [p / (p° N)]^D'],
 ['各分压都含一个总压因子。','合并总压，得到摩尔分数形式。恒温调压时，K° 不变。压力加倍，本例的平衡摩尔分数商就减半。','N 包括气相内所有组分。此处比较气体总量相同的不同平衡样品。','改用物质的量后，还要保留总量。保持组成和压力，把总量加倍，本例 Kn 也加倍。'],range('总压'),'16、17');break}
 case 21:{
 const d=[0,1,-1][i],v=EQ.constants(2,d,300,200,3)
 show('300 K　/　200 kPa　/　3 mol',['Kₚ = '+v.kp+['',' kPa',' kPa⁻¹'][i],'Kc° = '+F(v.kc,4),'Kᵧ = '+F(v.ky),'Kₙ = '+F(v.kn)+['',' mol',' mol⁻¹'][i]],
 [['A ⇌ B','A ⇌ 2 B','2 A ⇌ B'][i],'D = Σ νB(g) = '+d,'(p / p°)^D = '+F(2**d),d?'K° = 2　　Ky = '+F(v.ky):'K° = Kp = Kc° = Ky = Kn'],
 ['给三个假想反应各设 K° 为二，再比较换算结果。','在这些理想气体反应中，K°、Kp、Kc° 给定温度即确定。','一般来说，Ky 还与压力有关，Kn 还涉及压力和气体总量。',d?'指数不为零，不能省去换算因子。试着切到一比一。':'指数为零，所有换算因子都等于一，五种表示完全一致。'],pick('1 ∶ 1','1 ∶ 2','2 ∶ 1'),d?'':'18');break}
 }
 const pretty=s=>s.replace(/ΔrGm(°?)/g,'Δ<sub>r</sub>G$1<sub>m</sub>').replace(/\^(eq|−D|D|a|b|y|z|νB)/g,'<sup>$1</sup>').replace(/([μνnrpcy])([ABYZ]|CO₂|CH₄|H₂O|H₂|CO)|([KJ])([pcyn])/g,(_,a,b,c,d)=>(a||c)+'<sub>'+(b||d)+'</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const text=j===n?row.split(/(ΔrGm°?|μA°?|μB°?|Jp|K°|RT|Kp|Kc°|Kn|Ky)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row)
  const ref={9:{1:'5',3:'6'},10:{0:'7a',2:'7b'},11:{1:'8'},17:{0:'10',1:'11',2:'12',3:'13'},20:{1:'16',3:'17'}}[p]
  return mathBlock(row.length>30?'<span class="eq-wide">'+text+'</span>':text,j===n?(ref?ref[j]:n===3?tagNo:''):'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
