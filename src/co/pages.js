const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['同量水中，等物质的量的葡萄糖和蔗糖能造成相同的凝固点降低吗？','能','在理想稀溶液中，两者贡献的粒子数相同。',4],
 ['能用苯中苯甲酸的凝固点数据直接测出单体摩尔质量吗？','不能','两个苯甲酸分子缔合成一个粒子，测得的表观摩尔质量会偏大。',12],
 ['在溶液侧加压，能使溶剂反向透过半透膜吗？','能','压差超过渗透压就会出现反渗透。',20]]
const quizzes=[
 ['同量水中加入等质量的葡萄糖和蔗糖，粒子数一定相同。',false,'质量相等时，摩尔质量较小的一份粒子更多。',4],
 ['若溶质完全形成二聚体，其表观摩尔质量约为单体的两倍。',true,'粒子数减半，总质量不变。',12],
 ['两侧等高时，只要给溶液侧加一点压就能得到反渗透。',false,'压差必须超过该溶液的渗透压。',20]]
const keyFor=p=>p>=4&&p<=24?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
function live(u){
 const a=CO.state(S.amount,u),z=S.lock&&CO.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('外加压差　kPa',fm(a.p,3))+kpi('高差　m',fm(a.h,3))+kpi('渗透压　kPa',fm(a.pi,3))+'</div>'+hint('总压差　'+fm(a.p+9.81*a.h,3)+' kPa'+(z?'　锁定　h = '+fm(z.h,3)+' m，Π = '+fm(z.pi,3)+' kPa':u<.5?'　溶剂正流入溶液':'　渗透平衡'))
}
function lab(){
 return box(status('观察','渗透压差仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="半透膜两侧液面及外加压差"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','25 ℃　/　浓度　mmol/L')+choice([[0,'1'],[1,'2'],[2,'3']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('初始','phase:0')+btn('静压平衡','phase:0.5')+btn('等高','phase:1')+'</div>'+slider('phase',0,1,.001,'渗透与加压进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('先让溶液液面升高，再缓慢加压。达到平衡后，外加压差与静压头之和等于渗透压。忽略细管引起的稀释。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,x=i/100,R=8.314,T=298.15,RT=R*T
 let title,art,rows,note,extra='',tagNo=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 const molal=()=>range('bB = '+F(x)+' mol/kg')
 const molar=()=>range('cB = '+i+' mol/m³')
 const table=list=>'<div class="co-table">'+list.map(([name],j)=>btn(name,'set:'+k+':'+j,j===i)).join('')+'</div>'
 function show(t,img,eq,notes,input,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input;tagNo=ref}
 switch(p){
 case 4:{const b=i===2?.05:.1
 show('等量水　/　8 个单位',particles(i),['xA = nA / (nA + nB)','xA < 1　⇒　ln xA < 0','μA − μA* = RT ln xA','ΔμA ≈ '+F(-RT*.018*b,3)+' J/mol'],['每格用八个单位代表原先 0.10 mol 溶质，水为 1 kg。','糖的种类和图中的圆点大小不参与计数。','同温同压下，溶剂的化学势降低。',i===2?'假设全部两两缔合，有效粒子数减半。这里取 25 ℃。':'两份糖都不缔合、不解离，等物质的量即可等效。等质量时则不同。'],pick('葡萄糖','蔗糖','两两缔合'));break}
 case 5:{const y=i/1000
 show('二元溶液　/　同温比压',bars('纯 A','溶剂 A',10,10*(1-y),'kPa'),['pA = pA* xA','ΔpA = pA* − pA','ΔpA = pA* (1 − xA)','ΔpA = pA* xB'],['用拉乌尔定律，纯溶剂饱和蒸气压示例取 10 kPa。','比较溶剂分压。若溶质挥发，不能把分压换成总压。','代入上式，提出纯溶剂蒸气压。','xA + xB = 1。当前下降 '+F(10*y,3)+' kPa，相对降幅为 '+F(y*100,1)+'%。'],range('xB = '+F(y,3)),'1');break}
 case 6:show('定压　/　开始析出纯 A',phaseChart(x,false),['μA*(s) = μA*(l)　于 Tf*','μA(l) = μA*(l) + RT ln xA','μA*(s) = μA(l)　于 Tf','ΔTf = Tf* − Tf'],['虚线为纯固体，黑实线为纯液体。交点是纯溶剂凝固点。','橙线为溶液中溶剂的化学势。加溶质使它下移。','液体熵较大，化学势随升温下降得更快，故交点向低温移动。',i?'固相须是纯 A。若形成固溶体，不能套用这个方向判断。':'未加溶质，两交点重合。'],range('相对加料量　'+i+' %'));break
 case 7:{const z=CO.shift(x)
 show('从摩尔分数到质量摩尔浓度',['MA = 0.018 kg/mol','nB / nA = '+F(.018*x,5),'ln xA = '+F(-Math.log1p(.018*x),6),'降低约 '+F(R*z.T*.018*x,3)+' J/mol'],['μA*(s) = μA(l)','ln xA = −ln(1 + MA bB)','ln xA ≈ −MA bB','μA*(s) ≈ μA*(l) − RT MA bB'],['在凝固点，两相中的溶剂化学势相同。','每千克水有 1 / MA 摩尔水和 bB 摩尔溶质。','当 MA bB 很小时，保留对数的一次项。','把近似代回平衡式。多种独立溶质时，用各粒子的质量摩尔浓度之和。'],molal(),'2');break}
 case 8:{const {T:t,H}=CO.shift(x)
 show('沿固液平衡线微分',['定压　dμ* = −S* dT','ΔS = S*(l) − S*(s)','ΔS ≈ ΔH / T','斜率约 '+F(-H/(R*.018*t*t),5)+' mol/(kg·K)'],['dμ*(s) = dμ*(l) − R MA d(T bB)','d(T bB) = T dbB + bB dT','RT MA dbB ≈ −ΔS dT','dbB ≈ −ΔH dT / (R MA T²)'],['略去下标 A。两侧沿平衡线同步变化。','用乘积法则。在无限稀释附近，忽略含 bB 的小项。','代入纯物质化学势的温度导数。熔化熵为正。','取熔化焓近似不变。也可由吉布斯–亥姆霍兹关系对化学势差除以 T 后求导。'],molal(),'3');break}
 case 9:{const z=CO.shift(x)
 show('水　/　熔化焓近似恒定',['纯水　273.15 K','熔化焓　'+F(z.H/1000,3)+' kJ/mol','溶液　'+F(z.T,5)+' K','降低　'+F(z.delta,5)+' K'],['∫ dbB = −ΔH ∫ T⁻² dT / (R MA)','MA bB = (ΔH/R)(1/Tf − 1/Tf*)','1/Tf − 1/Tf* = ΔTf / (Tf Tf*)','MA bB = ΔH ΔTf / (R Tf Tf*)'],['左边从零到 bB，右边从纯溶剂凝固点到溶液凝固点。','−1/T² 的一个原函数为 1/T。式（4.9.4a）。','通分后分子为 Tf* − Tf，定义为正的降低值。','图中水的相变焓按表列常数反算，用于演示。'],molal(),'4b');break}
 case 10:{const z=CO.shift(x)
 show('凝固点降低系数',bars('积分','一阶',z.delta,z.linear,'K'),['Tf Tf* ≈ (Tf*)²','ΔTf ≈ R (Tf*)² MA bB / ΔH','Kf = R (Tf*)² MA / ΔH','ΔTf ≈ Kf bB'],['温差远小于纯溶剂的凝固温度。','常压附近取标准摩尔熔化焓。式（4.9.5a）。','式（4.9.6）。纯溶剂的性质决定系数，单位是 K·kg/mol。','水的系数为 1.86。两种近似相差 '+F(1000*(z.linear-z.delta),4)+' mK。'],molal(),'5b');break}
 case 11:{const [name,K]=CO.freeze[i]
 show('表 4.9.1　/　凝固点降低系数',constants(CO.freeze,i),['bB = 0.10 mol/kg','Kf = '+K+' K·kg/mol','ΔTf = '+K+' × 0.10','ΔTf = '+F(K*.1,3)+' K'],['对不同溶剂分别配制相同质量摩尔浓度的理想稀溶液。','选择溶剂。横条长度与系数成正比。','用同一个 bB 比较，温差随系数改变。',name+'作溶剂时的估计值。只适用于析出纯溶剂的情形。'],table(CO.freeze));break}
 case 12:{const M=CO.molar(i)
 show('例 4.9.1　/　苯中苯甲酸',bars('单体','表观',.122,M,'kg/mol'),['ΔTf = 0.2048 K','bB = mB / (MB mA)','MB = Kf mB / (ΔTf mA)','MB ≈ '+F(M,4)+' kg/mol'],['苯 25.00 g，Kf 为 5.07 K·kg/mol，溶质为 '+F(i/1000,3)+' g。固定温差，只在 245 mg 时对应原题。','若 MB 用 kg/mol，溶质和溶剂质量都换成 kg。','整理后仅剩质量之比，所以用克相除也可以。',i===245?'取三位有效数字得 0.243 kg/mol，约为单体的两倍，支持二聚体判断。':'假设数据，对应单体摩尔质量的 '+F(M/.122)+' 倍。恢复到 245 mg 再下结论。'],range('溶质质量'));break}
 case 13:show('外压不变　/　溶质不挥发',phaseChart(x,true),['pA*(Tb*) = p外','pA(Tb*) = xA p外','pA(Tb) = p外','ΔTb = Tb − Tb*'],['虚线代表固定外压，黑线是纯溶剂蒸气压。','加入不挥发溶质，蒸气压曲线下移，如橙线所示。','升高温度，溶剂蒸气压才重新达到外压。',i?'交点右移，沸点升高。若溶质也挥发，要看总蒸气压。':'没有溶质时，两交点重合。'],range('相对加料量　'+i+' %'));break
 case 14:{const z=CO.shift(x,true)
 show('气液平衡　/　汽化焓近似恒定',['纯水　373.15 K','汽化焓　'+F(z.H/1000,3)+' kJ/mol','溶液　'+F(z.T,5)+' K','升高　'+F(z.delta,5)+' K'],['μA*(g) ≈ μA*(l) − RT MA bB','dbB ≈ ΔH dT / (R MA T²)','MA bB = (ΔH/R)(1/Tb* − 1/Tb)','MA bB = ΔH ΔTb / (R Tb Tb*)'],['沿气液平衡线，用纯气体代替凝固推导中的纯固体。','ΔH 改指汽化焓。气体熵大于液体，斜率改为正。','从 Tb* 积到 Tb。式（4.9.7a）前面的负号已交换两项。','通分得到 Tb − Tb*。温差与汽化焓都取正值。'],molal(),'7b');break}
 case 15:{const [name,K]=CO.boil[i]
 show('表 4.9.2　/　沸点升高系数',constants(CO.boil,i),['Tb Tb* ≈ (Tb*)²','ΔTb ≈ R (Tb*)² MA bB / ΔH','Kb = R (Tb*)² MA / ΔH','ΔTb ≈ Kb bB = '+F(K*.1,4)+' K'],['温差很小。积分式分母的两温度相乘可近似用纯溶剂沸点平方。','常压附近取标准摩尔汽化焓。式（4.9.8a）。','式（4.9.9）。'+name+'的系数为 '+K+' K·kg/mol。','比较同为 0.10 mol/kg 的稀溶液。不要把沸点系数当作凝固点系数。'],table(CO.boil),'8b');break}
 case 16:case 20:{
 const rev=p===20,flow=i<100?'纯溶剂 → 溶液':i===100?'无净流动':'溶液 → 纯溶剂'
 show(rev?'反渗透　/　瞬时方向':'半透膜　/　瞬时方向',osmotic(x,!rev),rev?
 ['Δp = p右 − p左','Δp − Π = '+F(x-1)+' Π','ΔμA ≈ V* (Δp − Π)',flow]:
 ['p左 = p　　p右 = p + ρ g h','Δp = ρ g h','Δp = Π　时达到平衡',flow],
 rev?['右侧是溶液。固定当前组成，仅改变膜两侧压力差。','压差超过渗透压，溶液侧溶剂的化学势更高。','取右侧减左侧。V* 为纯溶剂摩尔体积，液体近似不可压缩。',i>100?'反渗透可用于淡化。浓溶液仍可有反渗透，渗透压不能照搬稀溶液近似。':'把压差调到渗透压的 100% 以上，观察箭头反转。']:
 ['在左侧液面高度比较压力。膜阻挡溶质，只允许溶剂通过。','两侧上方气压相等。手动设定液面高差 h，忽略稀释。','没有净迁移时，膜两侧的溶剂化学势相等。','静压头等于渗透压时没有净流动。再升高，水就反向流出。'],range((rev?'膜两侧压差　':'静压头　')+i+' % Π'));break}
 case 17:{const v=.000018*i
 show('25 ℃　/　平衡两端压力不同',['xA ≈ 1 / (1 + '+F(v,6)+')','混合贡献　'+F(-RT*Math.log1p(v),4)+' J/mol','加压补偿　'+F(RT*Math.log1p(v),4)+' J/mol','净差　0 J/mol'],['μA*(p) = μA(p + Π)','μA = μA* + RT ln xA','μA*(p) = μA*(p + Π) + RT ln xA','μA*(p + Π) − μA*(p) = −RT ln xA'],['两侧温度相同，省去温度变量。星号代表纯溶剂。','右边溶液参照同一温度、同一压力 p + Π 下的纯溶剂。','式（4.9.10）。把溶液一侧替换为纯溶剂和混合项。','加压弥补混合造成的降低。图取 1 m³ 溶液约含 1000 kg 水。'],molar());break}
 case 18:{const r=i*.000018,y=RT*Math.log1p(r)/.018
 show('水　/　近似不可压缩',['V* = 18 cm³/mol','−ln xA ≈ '+F(Math.log1p(r),7),'加压贡献　'+F(.018*y,5)+' J/mol','Π ≈ '+F(y,4)+' kPa'],['(∂μA* / ∂p)T = V*','ΔμA* = ∫ V* dp','ΔμA* ≈ V* Π','Π ≈ −RT ln xA / V*'],['定温，取 25 ℃。纯溶剂化学势对压力的偏导等于摩尔体积。','从纯溶剂侧压力 p 积到溶液侧压力 p + Π。','压差不大时，V* 可视作常数。','与混合项相抵。此处暂保留对数，沿用每立方米约含 1000 kg 水的示例。'],molar());break}
 case 19:{const y=i*RT/1000
 show('范特霍夫公式　/　25 ℃',['取 V = 1 m³','nB = '+i+' mol','T = 298.15 K','Π ≈ '+F(y,4)+' kPa'],['ln xA ≈ −xB ≈ −nB / nA','nA V* Π ≈ nB RT','Π V ≈ nB RT','Π ≈ cB RT'],['溶质很少时，可用溶剂的物质的量近似总物质的量。','将上式代入压力积分式，并乘以 nA。','稀溶液体积近似等于溶剂体积，式（4.9.11a）。','两边除以溶液体积。浓度用 mol/m³，得到 Pa，再除以一千换成 kPa。'],molar(),'11b');break}
 case 21:{const z=CO.sucrose(i)
 show('例 4.9.2　/　蔗糖水溶液',['温度　30 ℃','压力　'+i*1000+' Pa','RT = '+F(R*303.15,3)+' J/mol','cB ≈ '+F(z.c,4)+' mol/m³'],['Π ≈ cB RT','T = 30 + 273.15 = 303.15 K','cB ≈ Π / (RT)','cB ≈ '+F(z.c,3)+' mol/m³'],['温度固定，反求能产生该渗透压的溶质浓度。','绝对温度必须用开尔文。','1 Pa = 1 J/m³，所以代入前要把 kPa 换为 Pa。',i===252?'教材取约 100 mol/m³。下一幕按原题继续。':'这是变式。重置回 252 kPa 可对照原题。'],range('渗透压'));break}
 case 22:{const den=i?1012-100*.342:1000
 show('例 4.9.2　/　从体积到质量',['取 1 m³ 溶液','nB ≈ 100 mol','溶剂约 '+F(den,1)+' kg','bB ≈ '+F(100/den,5)+' mol/kg'],['bB = nB / mA','mA = ρ V − nB MB','bB = cB / (ρ − cB MB)','bB ≈ '+F(100/den,5)+' mol/kg'],['回到原题，采用教材取整后的浓度。分母要用溶剂质量。','溶液总质量减去溶质质量。ρ 是溶液密度。','分子分母同除以 V。蔗糖摩尔质量约 0.342 kg/mol。',i?'假设溶液密度为 1012 kg/m³，仅演示扣除溶质质量的换算。':'教材把分母近似为纯水密度 1000 kg/m³。'],pick('教材近似','假设密度'));break}
 case 23:{const b=i?CO.sucrose().b:.1
 show('例 4.9.2　/　同一份蔗糖水',bars('ΔTf','ΔTb',1.86*b,.513*b,'K'),['bB ≈ '+F(b,6)+' mol/kg','Kf = 1.86　　Kb = 0.513','ΔTf ≈ 1.86 bB ≈ '+F(1.86*b,i?6:3)+' K','ΔTb ≈ 0.513 bB ≈ '+F(.513*b,i?6:4)+' K'],[i?'从 252 kPa 出发，保留中间位数，仍采用水的密度近似。':'教材取 bB 约为 0.1 mol/kg。','均为水的系数，单位 K·kg/mol。使用各自相变温度处的常数。','析出纯冰，凝固点向低温移动。','蔗糖不挥发，沸点向高温移动。两种温差都表示变化的大小。'],pick('教材舍入','保留位数'));break}
 case 24:{const c=1/i
 show('大分子　/　固定质量浓度',['质量浓度　1 kg/m³','cB = '+F(c,4)+' mol/m³','凝固点降低　'+F(1.86*c,4)+' mK','渗透压　'+F(c*RT,3)+' Pa'],['cB = (mB / V) / MB','bB ≈ cB / ρA','ΔTf ≈ Kf cB / ρA','MB ≈ (mB / V) RT / Π'],['原创算例。25 ℃ 的稀水溶液，固定每升 1 g 大分子。','水的密度约为 1000 kg/m³。','温差只有毫开尔文量级甚至更小，测温很难。','若半透膜能截留大分子，可由可测的压差估算摩尔质量。真实体系常要外推到无限稀释。'],range('MB = '+i+' kg/mol'));break}
 }
 const pretty=s=>s.replace(/([μxnMbcmpρ])([AB])([*°]?)/g,(_,a,b,c)=>a+'<sub>'+b+'</sub>'+(c?'<sup>'+c+'</sup>':'')).replace(/([TK])([fb])(\*?)/g,(_,a,b,c)=>a+'<sub>'+b+'</sub>'+(c?'<sup>*</sup>':'')).replace(/\)T =/g,')<sub>T</sub> =')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(RT|ln|μA\*?|xA|xB|pA\*?|bB|cB|MA|MB|Π|ΔT[fb]|T[fb]\*?|K[fb]|n[AB]|ΔH|V\*)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
