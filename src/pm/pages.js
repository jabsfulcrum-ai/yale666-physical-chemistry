const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['水和乙醇混合后的体积，能直接用两份纯液体的体积相加吗？','不能','同温同压下这两种液体混合后体积缩小。',4],
 ['不改变配比，只把样品放大，能保持各组分偏摩尔量不变吗？','能','温度和压力固定，偏摩尔量只与组成有关。',8],
 ['恒温恒压下，二元混合物两个偏摩尔量能同时增大吗？','不能','两者都存在时，偏摩尔量的变化按摩尔分数加权后相加为零。',16]]
const quizzes=[
 ['等体积的水和乙醇，物质的量也相等。',false,'同取 50 cm³，水约 2.76 mol，乙醇约 0.86 mol。',4],
 ['恒温恒压、乙醇量不变时，V 对水的物质的量的斜率是水的偏摩尔体积。',true,'固定温度、压力和乙醇的量，只改变水的量。',10],
 ['摩尔体积对乙醇摩尔分数的切线斜率就是乙醇的偏摩尔体积。',false,'要读右端截距，斜率是两个偏摩尔体积之差。',13]]
const keyFor=p=>({3:'amount',4:'amount',6:'delta',7:'kindX',8:'mult',9:'frac',10:'addB',11:'addB',12:'frac',13:'frac',14:'edge',16:'frac',17:'combo',18:'axis'})[p]
const recipe=()=>choice([[0,'各 50 cm³'],[1,'各 0.5 mol']],'amount',S.amount)
function live(u){
 const a=PM.dose(S.amount,u),z=S.lock&&PM.dose(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('纯液体之和',a.ref.toFixed(2)+' cm³')+kpi('混合后',a.v.toFixed(2)+' cm³')+kpi('体积变化',(a.v-a.ref).toFixed(2)+' cm³')+'</div>'+hint(z?'锁定读数　/　'+z.v.toFixed(2)+' cm³　'+(S.lock.amount!==S.amount?'配料方式已切换':'同一配方'):'左侧为水 B　 /　 右侧为乙醇 C')
}
function lab(){
 return box(status('观察','双路混合量筒',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="两路进样浮标"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','25 °C　/　101.325 kPa')+recipe()+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('一半','phase:0.5')+btn('全部','phase:1')+'</div>'+slider('phase',0,1,.001,'进样比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续进样 ▷':'开始进样 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('两侧满量程各 50 cm³，中央 100 cm³。橙色浮标标出读数。按固定配比进样，每个位置代表恢复到原温度后的状态。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),D=(v,d=2)=>v.toFixed(d).replace('-','−'),x=S.frac,w=1-x,z=PM.mix(x),a=S.addB,h=PM.add(a),m=S.mult,q=S.delta,f=S.amount,j=S.kindX
 let title,art,rows,note,tagNo=''
 function show(t,img,y,why,ref=''){title=t;art=img;rows=y;note=why[n];tagNo=ref}
 const common=()=>bridge('X','T，p','nB，nC，…','XB，XC，…',n)
 switch(p){
 case 4:{
 const d=PM.dose(f,1)
 show('图 4.1.1　/　混合体积',bars('25 °C　 /　 水与乙醇',[['混合前',d.initial],['混合后',d.end],['体积变化',d.end-d.initial]],'cm³',n),['V理想 = nB V*B + nC V*C',f?'V纯和 = 0.5 × (18.09 + 58.35)':'V纯和 = 50 + 50 = 100 cm³',f?'V = 37.20 cm³ ≠ 38.22 cm³':'V ≈ 97 cm³ ≠ 100 cm³','ΔV混 = '+D(d.end-d.initial)+' cm³'],['星号代表纯态摩尔体积。理想混合时可用纯态值直接计算混合体积。','纯水和乙醇的摩尔体积依次为 18.09、58.35 cm³/mol。等体积时两者的物质的量不同。','教材两组读数对应不同组成。实际混合体积通常偏离纯态体积之和。','同温同压，混合后减混合前。收缩不表示物质减少。']);break}
 case 5:show('从总体积推广到 X',common(),['X = X(T, p, nB, nC, …)','dX = Xₜ dT + Xₚ dp + Σᵢ X<sub>nᵢ</sub> dnᵢ','dT = dp = 0','dX = Σᵢ (∂X/∂nᵢ) dnᵢ'],['单相系统中，X 可取 V、U、H、S、A 或 G。','下标在本幕代表偏导，固定其余所有自变量。温度、压力和每种组分都贡献一项。','同时固定温度和压力，前两项消失。','每项只改变一种组分的物质的量，其他各组分的物质的量保持不变。']);break
 case 6:{
 const slope=(PM.add(1+q).total-PM.add(1).total)/q
 show('定义　/　固定其他组分',tangent(1,n,q),['X_B = (∂X/∂nB)T,p,n其他','ΔV / ΔnB = '+D(slope,5),'ΔnB → 0　　ΔV/ΔnB → V_B','V_B = '+D(PM.add(1).B,3)+' cm³/mol'],['本例水、乙醇各 1 mol。从这里开始只加水，固定 T、p 和乙醇量。','示意模型的有限差商，单位 cm³/mol。缩小增量，比较割线与切线。','极限给出当前组成下的局部贡献。仅加水时组成通常随之改变。','向足够大的均匀样品加 1 mol 时，若组成近似不变，可用它估计体积增量。']);break}
 case 7:show('三个条件缺一不可',bridge(['V','V','T'][j],'改变 nB',['T、p 固定','T、V 固定','p 固定'][j],['偏摩尔体积','约束不同','强度量'][j],n),[['X 为广度量 V','固定 T、p、nC','V_B = (∂V/∂nB)T,p,nC','单位　cm³/mol'],['X 为广度量 V','固定 T、V、nC','体积被固定，dV = 0','该约束不给出 V_B'],['T 为强度量','即使能求温度变化率','T 也不随系统规模成倍放大','没有偏摩尔温度']][j],['先识别对什么量求导。','保持其余组分的量不变，还要检查是否恒温恒压。','同样的偏导符号，换掉固定条件，含义就会改变。','V、U、H、S、A、G 均可定义相应的偏摩尔量。偏摩尔量本身是强度量。']);break
 case 8:show('同配比放大',chart('各取 0.5 mol 为一份','λ','V',m/5,u=>.9*u,D(m,1)+' 份　/　'+D(m*37.2)+' cm³'),['dX = Σᵢ Xᵢ dnᵢ','nᵢ(λ) = λ nᵢ　　dnᵢ(λ) = nᵢ dλ','dX/dλ = Σᵢ nᵢ Xᵢ','X = Σᵢ nᵢ Xᵢ'],['恒温恒压下，把每个组成偏导写成偏摩尔量。','让所有组分按同一比例增长。组成不变，因此 Xᵢ 不随规模变化。','广度量满足 X(λ) = λX。两边对 λ 求导，左侧正是原样品的 X。','总量扩大几倍，体积也扩大几倍。每摩尔仍占 37.20 cm³。'],'7');break
 case 9:show('用当前组成重新加和',bars('取 1 mol 混合物　 /　 示意',[['水贡献',w*z.B],['乙醇贡献',x*z.C],['合计',z.v]],'cm³',n),['V = nB V_B + nC V_C','V_B = '+D(z.B,3)+'，V_C = '+D(z.C,3),'V = '+D(w*z.B,3)+' + '+D(x*z.C,3),'V = '+D(z.v,3)+' cm³'],['将式 7 用于体积。两项都取同一组成、同一温度和压力。','单位 cm³/mol。用下文的示意函数计算，纯态常数不能代替这两个值。','总量 1 mol，水和乙醇分别为 '+D(w)+'、'+D(x)+' mol。','等物质的量点与教材相符，其他组成仅作练习。加和公式也适用于溶剂和溶质。'],'3');break
 case 10:show('图 4.1.2　/　斜率法',tangent(a,n),['nC = 1 mol，V = f(nB)','xC = nC/(nB + nC) = '+D(h.x,3),'V_B = f′(nB)','V_B = '+D(h.B,3)+' cm³/mol'],['在相同温度、压力下测总体积。图上采样点为教学模拟。','把滑杆移到指定加水量。此时 V = '+D(h.total,3)+' cm³。','取曲线在此处的切线。横轴是物质的量，不是摩尔分数。','移动切点看斜率变化。在纯乙醇端取从右侧加水的极限。']);break
 case 11:show('还原另一种贡献',tangent(a,n),['f(a) = 18.09a + 58.35 − 4.08a/(a+1)','f′(a) = 18.09 − 4.08/(a+1)²','V_C = (V − nB V_B)/nC','V_C = '+D(h.C,3)+' cm³/mol'],['示意函数中 a 是水的摩尔数，乙醇固定 1 mol，体积用 cm³。','对分式求导，得到水的偏摩尔体积 '+D(h.B,3)+' cm³/mol。','从加和公式移项，不能直接拿总体积除以乙醇的量。','切线在 nB = 0 处的纵截距为 nC V_C。这里 nC 恰为 1 mol。']);break
 case 12:show('图 4.1.3　/　换坐标',intercepts(x,n,PM.K,true),['x = xC，xB = 1 − x','Vₘ = V/(nB + nC)','V理想 = (1−x)18.09 + 58.35x','Vₘ = V理想 − 4.08x(1−x)'],['横轴从纯水走向纯乙醇。纵轴为每摩尔混合物的体积。','两个端点分别是纯组分的摩尔体积。','理想混合呈直线。当前理想值为 '+D(z.ideal,3)+' cm³/mol。','本幕用抛物线示范收缩，当前为 '+D(z.v,3)+' cm³/mol。小图放大显示实线减虚线的差。']);break
 case 13:show('图 4.1.3　/　截距法',intercepts(x,n),['V = (nB + nC) Vₘ(x)','切线　y = Vₘ + (ξ − x) Vₘ′','左端 V_B = Vₘ − x Vₘ′','右端 V_C = Vₘ + (1−x) Vₘ′'],['把切点固定在乙醇摩尔分数 x。Vₘ′ 表示对 x 求导。','ξ 是切线上的横坐标。由 x = nC/n，固定 nC 时 ∂x/∂nB = −x/n。','令 ξ = 0。对 n Vₘ 求 nB 导数，也得到同一左截距。','固定 nB 时 ∂x/∂nC = (1−x)/n。右截距减左截距为 Vₘ′，两端加权还原切点高度。']);break
 case 14:{
 const e=S.edge,X=[0,1,.9][e],u=PM.mix(X,e===2?30:4.08)
 show('纯态极限与符号',bars(e===2?'假想体系　 /　 xC = 0.90':'示意模型　 /　 纯态极限',[['水的偏摩尔体积',u.B],['乙醇偏摩尔体积',u.C],['摩尔体积',u.v]],'cm³/mol',n),['xC '+(e===2?'= ':'→ ')+D(X),'V_B = '+D(u.B),'V_C = '+D(u.C),'Vₘ = '+D(u.v)+' cm³/mol'],['摩尔体积必须为正。偏摩尔体积是局部导数，符号没有这一限制。','示意式 V_B = 18.09 − Kx²。前两档 K = 4.08，假想体系 K = 30，单位 cm³/mol。','同理 V_C = 58.35 − K(1−x)²。不存在的那种组分取无限稀释极限。',e===2?'假想体系中 V_B 为负，加少量 B 反而收缩。它在 x = √(18.09/30) 时为零。这不是水和乙醇实测值。':'只有占比趋于一的组分，其偏摩尔量才必然趋于自身的纯态摩尔量。']);break}
 case 15:show('吉布斯–杜亥姆方程',bridge('X','全微分','加和式','比较 dX',n),['dX = Σᵢ Xᵢ dnᵢ','X = Σᵢ nᵢ Xᵢ','dX = Σᵢ Xᵢ dnᵢ + Σᵢ nᵢ dXᵢ','Σᵢ nᵢ dXᵢ = 0'],['固定温度和压力，允许组成改变。','同一状态也满足偏摩尔量的加和公式。','对每个乘积求微分。这一次组成改变，不能丢掉第二项。','比较第一行和第三行，抵消相同的项。剩下的是对各偏摩尔量变化的约束。'],'8a');break
 case 16:show('二元体系的约束',bars('对 xC 求导　 /　 加权后',[['水',w*z.db],['乙醇',x*z.dc],['合计',0]],'cm³/mol',n),['Σᵢ xᵢ dXᵢ = 0','xB dX_B = −xC dX_C','dV_B/dx = '+D(z.db,3)+'，dV_C/dx = '+D(z.dc,3),'dV_B/dV_C = −xC/xB = '+D(-x/w,3)],['式（4.1.8b）。把式 8a 除以正的总物质的量。','两种组分都存在时，一方增加，另一方就减少。','体积模型对 xC 求导，依次为 −8.16x 和 8.16(1−x)。看左侧加权后的抵消。','当分母非零时可作比。把滑杆调到 0.50，观察变化幅度相等的情形。']);break
 case 17:{
 const i=S.combo
 show('热力学关系的延伸',bridge('X',['H','A','G'][i],'∂ / ∂nB',['H_B','A_B','G_B'][i],n),[['H = U + pV','∂H/∂nB = ∂U/∂nB + p ∂V/∂nB','H_B = U_B + p V_B','p V_B = H_B − U_B'],['A = U − TS','∂A/∂nB = ∂U/∂nB − T ∂S/∂nB','A_B = U_B − T S_B','T S_B = U_B − A_B'],['G = H − TS = A + pV','G_B = H_B − T S_B','G_B = U_B + p V_B − T S_B','G_B = A_B + p V_B']][i],['从整个单相系统的恒等式出发。','固定 T、p 和其他组分的量，只对 nB 求偏导。','把导数按定义改写成偏摩尔量。','切换 H、A、G 检查三条关系。每项单位均为 J/mol。']);break}
 case 18:{
 const t=S.axis
 show(t?'温度偏导　/　类推':'例 4.1.1　/　压力偏导',bridge('G','G_B',t?'−S':'V',t?'−S_B':'V_B',n),t?['G_B = ∂G/∂nB','∂G_B/∂T = (∂/∂T)(∂G/∂nB)','= ∂(∂G/∂T)/∂nB','= ∂(−S)/∂nB = −S_B']:['G_B = ∂G/∂nB','∂G_B/∂p = (∂/∂p)(∂G/∂nB)','= ∂(∂G/∂p)/∂nB','= ∂V/∂nB = V_B'],['对 nB 求导时，固定 T、p 和全部其他组分的量。',t?'外层温度偏导固定压力和所有组分的量。':'外层压力偏导固定温度和所有组分的量。','在光滑单相区域内交换求导次序。先对强度变量求导时，固定全部组分的量。',t?'由 (∂G/∂T)ₚ,ₙ = −S，再求 nB 偏导，负号保留。':'由 (∂G/∂p)ₜ,ₙ = V，再求 nB 偏导，即为偏摩尔体积。']);break}
 }
 const labels={delta:'加水量',mult:'样品倍数',frac:'乙醇摩尔分数',addB:'水的量'}
 const opts={kindX:['体积','固定体积','温度'],edge:['纯水端','纯乙醇端','假想体系'],combo:['H','A','G'],axis:['压力','温度']}
 const extra=k==='amount'?recipe():opts[k]?choice(opts[k].map((v,i)=>[i,v]),k,S[k]):k?param(k,labels[k],k==='delta'?.001:k==='mult'?.1:.01):hint(({5:'nB、nC 为物质的量　 /　 下标 i 遍历所有组分',15:'先固定 T、p，再比较两种微分'})[p])
 const pretty=s=>s.replace(/([XHVUAGS])_([BC])/g,'$1<sub>$2</sub>').replace(/([nx])([BC])/g,'$1<sub>$2</sub>').replace(/V\*([BC])/g,'V*<sub>$1</sub>').replace(/\)T,p,n(其他|C)/g,')<sub>T,p,n$1</sub>').replace(/∂([pT])\(∂G/g,'(∂/∂$1)(∂G')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(pretty(j===n?row.split(/(ΔV|Δn|dX(?:_[BC])?|dnᵢ|Σᵢ|∂G(?:_B)?|Vₘ′|Vₘ)/g).map((v,z)=>z%2?seg(v.replace('_',''),v):v).join(''):row),j===n?(n===3?tagNo:({4:['1','','2'],5:['4','5a'],6:['6'],8:['5b'],16:['8b']})[p]?.[n]||''):'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
