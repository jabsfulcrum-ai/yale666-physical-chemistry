const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['能用理想液态混合物的定义断定气、液两相的组成相同吗？','不能','两种液体的饱和蒸气压不同时，气相富集更易挥发的组分。',6],
 ['同温同压下，向纯 B 加入能与之理想混合的 A，能降低 B 的化学势吗？','能','只要 0 < xB < 1，组成对数项就为负。',8],
 ['混合焓为零，两种不同的液体还能自发混合吗？','能','恒温恒压下，正的混合熵使吉布斯函数降低。',16]]
const quizzes=[
 ['只要溶剂在稀溶液中服从拉乌尔定律，就能判定全体系理想。',false,'定义要求每个组分在全部组成范围内都满足。',4],
 ['纯液体参照态与混合物同温同压，压力未必是标准压力。',true,'星号与标准态符号要分开。',9],
 ['恒温恒压、只有体积功时，理想液态混合物的混合热为零。',true,'混合焓为零，混合熵可以增大。',16]]
const keyFor=p=>({3:'amount',4:'composition',5:'neighbour',6:'blend',7:'mole',8:'refX',9:'pressure',10:'loadP',11:'testP',12:'batch',13:'gibbs',14:'entropy',15:'vol',16:'energy',17:'mix'})[p]
const recipe=(field='amount')=>choice([[0,'B 易挥发'],[1,'挥发性相同'],[2,'A 易挥发']],field,S[field])
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
function live(u){
 const a=IM.state(S.amount,u),z=S.lock&&IM.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('液相 xB',fm(a.x,3))+kpi('气相 yB',fm(a.y,3))+kpi('总压',fm(a.p)+' kPa')+'</div>'+hint(z?'锁定　xB = '+fm(z.x,3)+'　yB = '+fm(z.y,3)+'　p = '+fm(z.p)+' kPa':'分压　A　'+fm(a.a)+' kPa　 /　 B　'+fm(a.b)+' kPa')
}
function lab(){
 const a=IM.state(S.amount,S.phase)
 return box(status('观察','气液组成比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="气液配比与总压"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','同温　/　独立平衡样品')+recipe()+
 '<div class="cn-phase"><div>'+btn('纯 A','phase:0')+btn('等量','phase:0.5')+btn('纯 B','phase:1')+'</div>'+slider('phase',0,1,.001,'液相摩尔分数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('纯 A 与纯 B 的饱和蒸气压分别为 '+a.A+' 和 '+a.B+' kPa。上下标尺均读 B 的摩尔百分数，右表读总压。拖动上尺改变配比。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],x=i/100,F=fm,z=IM.mix(x>=0&&x<=1?x:.5),W=' J/mol'
 let title,art,rows,note,opts,extra='',tagNo=''
 const range=(key,label)=>slider(key,limits[key][0],limits[key][1],1,label)
 const pair=(key,a,b)=>choice([[0,a],[1,b]],key,S[key])
 function show(t,img,eq,notes,buttons,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];opts=buttons;tagNo=ref}
 switch(p){
 case 4:{
 const a=IM.state(0,x),[A,B]=S.caseX?IM.contrast(x):[a.a,a.b]
 show('从稀溶液到全组成　/　kPa',pressurePlot(x,S.caseX),['xA + xB = 1','拉乌尔　pA = pA*xA，pB = pB*xB','模型　pA = '+F(A)+'，pB = '+F(B),S.caseX?'中段偏离，非理想':'全范围重合，理想'],['从左到右，B 的液相摩尔分数由零增至一。','检查每个组分。A 的分压向右降低，B 的向右升高。','移动竖线，比较实线与参照线。同一个端点相符还不够。','真实液体常只在富集端接近直线。理想混合物要求每个组分在全部组成范围内服从拉乌尔定律。'])
 extra=pair('caseX','理想模型','偏离示例')+range(k,'液相摩尔分数');break}
 case 5:show('微观解释　/　近邻示意',contacts(i,n),[['A 与 B 尺寸相近','异类作用显著不同','B 的尺寸改变'][i],'比较 A–A、B–B、A–B 作用','再检查分子形状与体积',i?'需用实测分压判断':'可望接近理想混合'],['液体分子之间有相互作用。图中线段只示意近邻。','同类和异类作用相近时，换近邻对局部环境的影响小。教材还以外消旋混合物为例。','近似同形、同大小有助于减小排列变化。','二甲苯异构体的混合物可近似处理。苯与甲苯、甲醇与乙醇的偏差要用数据检验。'],['相近','改变作用','改变尺寸']);break
 case 6:{
 const a=IM.state(S.pairV,x)
 show('气液平衡　/　kPa',['饱和压　'+a.A+' 与 '+a.B,'液相　xB = '+F(x),'气相　yB = '+F(a.y,3),'归一　yA + yB = 1'],['pA = pA*xA = '+F(a.a),'pB = pB*xB = '+F(a.b),'p = pA + pB = '+F(a.p),'yB = pB / p = '+F(a.y,3)],['气相按理想气体混合物处理。x 表示液相组成，y 表示气相组成。','分压都由同一温度下的纯物质饱和蒸气压求出。','总压是两项的和，每次改变组成后重新计算。','yA = '+F(1-a.y,3)+'。在二者共存区，饱和蒸气压较高的组分在气相富集。'])
 extra=recipe('pairV')+range(k,'液相组成');break}
 case 7:show('由气相进入液相',['等温气液平衡','取 pB* = 80 kPa','xB = '+F(x)+'，pB = '+F(80*x)+' kPa','标准压力 p° = 100 kPa'],['μB(l) = μB(g)','μB(g) = μB°(g) + RT ln(pB/p°)','pB / p° = (pB*/p°) xB','μB(l) = μB°(g) + RT ln(pB*/p°) + RT ln xB'],['相平衡要求同一组分在两相的化学势相等，不要求组成相等。','总压不高，气相近似理想。对数内的压力比无量纲。','把拉乌尔定律代入，分离出只由组成给出的因子。','利用乘积的对数等于对数之和。此处 xB 大于零。'],null,'1');break
 case 8:show('星号　/　同温同压纯液体',trend(x,'m'),['xB → 1，RT ln xB → 0','μB* = μB°(g) + RT ln(pB*/p°)','μB − μB* = '+F(IM.mu(x)/1000,3)+' kJ/mol','μB = μB* + RT ln xB'],['图中温度取 300 K。沿曲线向右靠近纯 B。','纯液体与其蒸气平衡。此气相推导忽略外压对饱和蒸气压的微小影响。','从混合物表达式中减去纯 B 参照项。这里和下文的 μB 均指液相。','同温同压下，0 < xB < 1 时化学势低于纯 B。趋近零时对数发散，不能直接取零。'],null,'3');break
 case 9:show('标准态　/　纯 B',['同温纯液体','p° = 100 kPa','p = '+i+' kPa','压力修正　'+F(IM.correction(i),1)+W],['dGₘ = −Sₘ dT + Vₘ dp','dT = 0，dμB* = VB* dp','μB* − μB° = ∫ₚ°ᵖ VB* dq','μB* = μB° + ∫ₚ°ᵖ VB* dq'],['μB° 指同温、标准压力下的纯液体。','VB* 是纯液体 B 的摩尔体积，q 是积分中的压力变量。','以 p° 为起点。示例假设纯液体保持单相，摩尔体积为 0.100 L/mol。','1 L·kPa = 1 J。升压为正，降压为负，回到标准压力时为零。'],null,'4');break
 case 10:{
 const a=S.fraction/100,M=IM.mu(a),C=IM.correction(i)
 show('组成与压力　/　300 K',['p = '+i+' kPa　 /　 xB = '+F(a),'组成　'+F(M)+W,'压力　'+F(C)+W,'合计　'+F(M+C)+W],['μB = μB* + RT ln xB','μB* = μB° + ∫ₚ°ᵖ VB* dq','μB − μB° = '+F(M+C)+W,'μB = μB° + RT ln xB + ∫ₚ°ᵖ VB* dq'],['上滑块调节压力，下滑块调节液相组成。','以标准态为参照时，还需计入纯液体的压力变化。','取 0.100 L/mol，按体积近似不变估算积分。','令 xB = 1 只消去组成项。再令 p = p° 才回到标准态。'],null,'5')
 extra=range(k,'系统压力')+range('fraction','液相组成');break}
 case 11:{
 const e=Math.abs(IM.correction(i)),t=S.tol?10:1
 show('忽略压力项的代价',['p = '+i+' kPa','压差　'+(i-100)+' kPa','修正绝对值　'+F(e)+W,'允许误差　'+t+W],['I = ∫ₚ°ᵖ VB* dq','I ≈ VB*(p − p°)','|I| = '+F(e)+W,e<=t?'μB ≈ μB° + RT ln xB':'μB = μB° + RT ln xB + I'],['仍取 0.100 L/mol。用绝对误差作课堂判断。','远离临界区、压差不大时，液体体积变化常很小。','这里仅评估舍去压力项的误差，容限为自拟示例。',e<=t?'修正不超过容限，可以使用常用简式。':'超过容限，仍保留压力项。改变压力或容限再试。'],null,e<=t?'6':'')
 extra=pair('tol','容限 1 J/mol','容限 10 J/mol')+range(k,'系统压力');break}
 case 12:show('建立共同基准',['分开　纯 A 与纯 B','温度 300 K，压力相同','混合　无反应、无损失','比较　末态减初态'],['nA = nB = '+F(i/2,1)+' mol','n = nA + nB = '+i+' mol','xA = xB = 0.5','ΔmixG = G₂ − G₁'],['把滑块向右推，按相同比例扩大样品。','先固定两种可区分物质的量，初末态都保持为液体。','混合前是两份纯液体，混合后均匀分布。改变总量不改变配比。','接下来取总量 1 mol，允许改变配比。整个混合过程恒温恒压。']);break
 case 13:show('混合吉布斯函数　/　300 K',trend(x,'g'),['G₁ = Σ nB μB*','G₂ = Σ nB (μB* + RT ln xB)','G₂ − G₁ = '+F(z.g/1000,3)+' kJ','ΔmixG = RT Σ nB ln xB'],['求和下标 B 在这里泛指每一种组分。图中二组分合计 1 mol。','混合后逐项代入理想液态混合物的化学势。','纯液体参照项在相同温压下逐项抵消。','两种组分都在时，混合使 G 降低。纯端点取 x ln x → 0 的极限，不能算 ln 0。'],null,'7');break
 case 14:show('混合熵　/　固定各物质的量',trend(x,'s'),['ΔmixG = RT Σ nB ln xB','ΔmixS = −(∂ΔmixG/∂T)ₚ,ₙ','ΔmixS = −R Σ nB ln xB','ΔmixS = '+F(z.s,3)+' J/K'],['用滑块选配比。每个点各自保持组成和总物质的量不变。','定压求温度偏导，整体带负号。','只有温度因子需要求导。混合后，两种分子有更多排列方式。','合计 1 mol 时，等量混合达到最大值 R ln 2，约为 5.763 J/K。']);break
 case 15:show('偏导符号　/　第 169 页',['固定各组分的量',i?'取温度的系数':'取压力的系数',i?'温度项为负':'压力项为正',i?'混合熵为正':'混合体积为零'],['dG = −S dT + V dp',i?'S = −(∂G/∂T)ₚ,ₙ':'V = (∂G/∂p)ₜ,ₙ',i?'ΔmixS = −(∂ΔmixG/∂T)ₚ,ₙ':'ΔmixV = (∂ΔmixG/∂p)ₜ,ₙ',i?'ΔmixS = −R Σ nB ln xB':'ΔmixV = 0'],['从基本关系读系数。切换变量比较正负号。','教材第 169 页混合体积偏导式前多印了负号，压力项应取正。','同温同压比较初末态，偏导与相减可以交换。',i?'温度项含有 T。两种组分均存在时，混合熵为正。':'理想混合项不显含压力，所以体积可加。液体本身的体积并不为零。'],['压力偏导','温度偏导']);break
 case 16:{
 const h=['A','H','U'][i]
 show('能量核算　/　等量混合',['1 mol　 /　 300 K','ΔmixG = −1.729 kJ','T ΔmixS = 1.729 kJ','Δmix'+h+' = '+(i?'0':'−1.729')+' kJ'],[['A = G − pV','H = G + TS','U = A + TS'][i],['ΔmixA = ΔmixG − p ΔmixV','ΔmixH = ΔmixG + T ΔmixS','ΔmixU = ΔmixA + T ΔmixS'][i],i?'−1.729 + 1.729 = 0 kJ':'p ΔmixV = 0','Δmix'+h+' = '+(i?'0':'ΔmixG')],['A 指亥姆霍兹函数。选下方符号分别推导。','比较相同温度和压力的两个状态。','混合体积为零，混合吉布斯函数与温度乘混合熵互为相反数。',i===1?'恒压、只有体积功时 Q = ΔH = 0。自发混合来自熵增。':i?'热力学能不变，并不妨碍混合熵增大。':'混合亥姆霍兹函数与混合吉布斯函数相等。'],['求 ΔA','求 ΔH','求 ΔU']);break}
 case 17:show('表 4.6.1　/　同温同压',ledger(x,S.phaseKind),[S.phaseKind?'气体　yi = pi / p':'液体　xi = ni / n',S.phaseKind?'μi − μi* = RT ln yi':'μi − μi* = RT ln xi','ΔmixA = ΔmixG = −T ΔmixS','ΔmixV = ΔmixH = ΔmixU = 0'],['同温同压下由不同纯物质混合，表中全部是末态减初态。','理想气体分子不计体积、没有相互作用。组成项的形式与理想液体相同。','这里的横条分别表示各物理量的正负与大小。不同单位的条长不能直接比较。','拖至端点，按 x ln x → 0 处理。相同物质之间不产生这里的混合熵。'])
 extra=pair('phaseKind','理想液体','理想气体')+range(k,'组分 B 摩尔分数');break
 }
 if(!extra)extra=opts?choice(opts.map((label,j)=>[j,label]),k,i):range(k,p===9?'系统压力':p===12?'总物质的量':'组分 B 摩尔分数')
 const pretty=s=>s.replace(/∫ₚ°ᵖ/g,'∫<sub>p°</sub><sup>p</sup>').replace(/Δmix/g,'Δ<sub>mix</sub>').replace(/([μxypnV])([ABi])([*°]?)/g,(_,a,b,c)=>a+'<sub>'+b+'</sub>'+(c?'<sup>'+(c==='*'?'∗':c)+'</sup>':'')).replace(/ₚ,ₙ/g,'<sub>p,n</sub>').replace(/ₜ,ₙ/g,'<sub>T,n</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(Δmix[GAVSHU]|RT|ln|μB[*°]?|xB|pB\*?|VB\*|nB)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n?(n===3?tagNo:p===8&&j===1?'2':''):'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
