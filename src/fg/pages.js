const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['能用具有压力单位的量，把真实气体的化学势写成与理想气体相同的形式吗？','能','用逸度替换分压，标准态保持不变。',4],
 ['同温下，能从化学势等于标准值推出真实气体处于标准态吗？','不能','只能推出逸度等于标准压力，实际压力可能不同。',7],
 ['只知道各纯气体的逸度与配比，就能精确求任意真实混合气体的组分逸度吗？','不能','路易斯–兰德尔规则需要相应的体积加和条件。',14]]
const quizzes=[
 ['逸度因子的单位与压力相同。',false,'逸度有压力单位，逸度因子是逸度与分压的比值，单位相消。',4],
 ['对同一温度，真实气体的逸度等于标准压力时，化学势等于标准化学势。',true,'对数项等于零，但这不意味着真实气体是标准态。',7],
 ['使用路易斯–兰德尔规则时，要按分压查纯组分逸度。',false,'先按混合物的温度和总压求纯组分逸度，再乘摩尔分数。',15]]
const keyFor=p=>({3:'amount',4:'delta',5:'addB',6:'amount',7:'axis',8:'axis',9:'amount',10:'kindX',11:'high',12:'low',13:'delta',14:'axis',15:'frac',16:'edge'})[p]
const recipe=()=>choice([[0,'负偏差'],[1,'理想'],[2,'正偏差']],'amount',S.amount)
const fm=(x,d=2)=>x.toFixed(d).replace('-','−')
function live(u){
 const a=FG.state(S.amount,u),z=S.lock&&FG.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('压力 p',fm(a.p,1)+' kPa')+kpi('逸度 f',fm(a.f,1)+' kPa')+kpi(a.p?'逸度因子 φ':'φ 的低压极限',fm(a.a,3))+'</div>'+hint(z?'锁定　/　p = '+fm(z.p,1)+' kPa　　f = '+fm(z.f,1)+' kPa　　φ = '+fm(z.a,3):u?'f − p = '+fm(a.f-a.p)+' kPa　 /　 计算示意':'原点按极限显示，不能直接计算 0 / 0。')
}
function lab(){
 return box(status('观察','逸度绘图仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="逸度随压力的示意曲线"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','等温　/　纯气体模型')+recipe()+
 '<div class="cn-phase"><div>'+btn('原点','phase:0')+btn('中途','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.001,'压力进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('横轴是压力，纵轴是逸度，单位均为 kPa。虚线表示理想关系。切换偏差时保持压力不变，比较笔尖的高度。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),f=S.amount,j=S.kindX,e=S.edge,b=S.axis,P=S.delta,y=S.frac,a=S.addB,F=fm,z=FG.state(f,1)
 let title,art,rows,note,tagNo='',opts
 function show(t,img,r,x,ref='',choices){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=r;note=x[n];tagNo=ref;opts=choices}
 const mix=['纯气体','混合物']
 switch(p){
 case 4:{
 const h=FG.state(0,P/400)
 show('路易斯　/　1908 年',fcurve(0,P,n),['μB = μ°B + RT ln(pB/p°) + I','I = ∫<sub>0</sub><sup>p</sup> (V_B − RT/q) dq','RT ln(fB/p°) = RT ln(pB/p°) + I','μB = μ°B + RT ln(fB/p°)'],['从上一节的真实气体表达式出发。B 是目标组分，pB 是分压。','在给定温度和组成下沿总压 q 积分。纯气体用摩尔体积，混合物用偏摩尔体积。','把整个偏差纳入一个量 fB，教材用带波浪号的压力符号表示。','逸度 f 与压力同单位，因子 φ = f/p 无量纲。图中纯气体的逸度为 '+F(h.f)+' kPa。'],'1a');break}
 case 5:show('分压与逸度　/　300 K',['总压 400 kPa','yB = 0.50','φB = '+F(a),'fB = '+F(200*a)+' kPa'],['pB = yB p = 200 kPa','φB = fB / pB','fB = φB pB = '+F(200*a)+' kPa','μB = μ°B + RT ln(φB pB/p°)'],['固定温度、总压和配方，比较不同物性假设。','逸度因子无量纲。真实气体也可能在某一状态取到 1。','调节因子。大于 1 时，逸度高于分压。','相对同温同分压的理想值，修正 RT ln φB = '+F(FG.rt*Math.log(a),1)+' J/mol。'],'1b');break
 case 6:show('同温同组成　/　指数还原',correction(z.k,400,n),['RT ln(fB/pB) = I','ln φB = I / RT','fB = pB exp(I / RT)','φB = exp(I / RT)'],['消去标准项，用对数相减得到比值。','积分 I 的单位是 J/mol，除以 RT 得到无量纲量。','取指数得到逸度。正压力下，无论修正方向如何，逸度都为正。','左图为纯气体示例。I / RT = '+F(z.k*z.p,3)+'，故 φ = '+F(z.a,3)+'。'],'3b');break
 case 7:{
 const q=b?FG.match():100
 show('图 4.4.1　/　同一条水平线',fcurve(0,100,n,true),['p° = 100 kPa',(b?'b　真实模型':'a　假想理想态')+'　p = '+F(q)+' kPa','f = p°　⇒　ln(f/p°) = 0','μ = μ°，φ = '+F(100/q,3)],['两点温度相同。水平线固定的是纵坐标逸度。','切换点位，对照横轴上的压力。b 的数值按本课模型计算。','化学势相等只要求逸度相等。',b?'b 的压力偏离标准压力，且为真实气体，不是标准态。':'a 对应同温、标准压力下的纯理想气体，符合标准态定义。'],'',['a 标准态','b 真实态']);break}
 case 8:{
 const V=b?'V_B':'Vₘ*'
 show('按压力逐段累积',[b?'偏摩尔体积':'纯气体摩尔体积','减去 RT / q','按总压 q 求有向面积','除以 RT，再取指数'],['ΔV = '+V+' − RT/q','I = ∫<sub>0</sub><sup>p</sup> ΔV dq','ln φB = I / RT','ln φB = ∫<sub>0</sub><sup>p</sup> ('+V+' − RT/q) dq / RT'],['星号指纯态。混合物沿固定配比路径取各压力点的数据。','先作差再积分，下限零按低压极限理解。','可以代入状态方程，也可以用实验数据作图，按带符号的面积求积。','求出因子后乘以分压得到组分逸度。纯气体的分压就是总压。'],'4',mix);break}
 case 9:show('纯气体　/　从 Z 到 φ',correction(z.k,400,n),['Z = q Vₘ* / RT','Vₘ* − RT/q = RT (Z − 1) / q','ln φ = ∫<sub>0</sub><sup>p</sup> (Z − 1) dq/q','Z = '+F(z.z,3)+'，φ = '+F(z.a,3)],['只对纯气体作此替换。Z 是给定状态的压缩因子。','减去理想气体的摩尔体积，并约去 RT。','终点 Z 只给出局部信息，不能代替沿整条等温线的积分。','示例取 Z = 1 + kq，所以 ln φ = kp。切换 k，核对压力 400 kPa 时的两种因子。']);break
 case 10:{
 const pr=[2,5,10][j]
 show('对比状态　/　示例',['T = 600 K，临界温度 300 K','临界压力 4 MPa','p = '+4*pr+' MPa','Tᵣ = 2，pᵣ = '+pr],['Tᵣ = T/T_c，pᵣ = p/p_c','q = qᵣ p_c，dq = p_c dqᵣ','dq/q = dqᵣ/qᵣ','ln φ = ∫<sub>0</sub><sup>pᵣ</sup> (Z − 1) dqᵣ/qᵣ'],['温度用开尔文，压力用绝对压力。下标 c 表示临界值。','同一纯气体的临界压力是常数。','微分与分母中的临界压力相消。','按对应状态原理，同对比温压下不同气体的 Z 大致相同，积分得到的 φ 也大致相同。'],'5',['8 MPa','20 MPa','40 MPa']);break}
 case 11:case 12:{
 const g=p-11,i=g?S.chartB:S.chartA,r=g?S.low:S.high,t=FG.tables[g][i][0],h=FG.read(g,i,r)
 show('图 4.4.2　/　'+(g?'低温区选线':'高温区选线'),atlas(g,i,r),['Tᵣ = '+F(t,1),'pᵣ = '+F(r,1),'φ ≈ '+F(h),r===0?'p → 0，φ → 1':'f ≈ '+F(h)+' p'],['先按对比温度选取曲线。橙色为选中的等温线。','沿横轴确定对比压力，沿竖线读出交点。','选取原图部分曲线和压力范围，节点间线性插值。图上估读仅用于教学。',g?'教材图中，Tᵣ 低于约 2.4 的曲线先降后升。回升时仍可能低于 1。':'教材图中，Tᵣ 高于约 2.4 时因子随对比压力增大。该趋势是经验概括。']);break}
 case 13:{
 const h=FG.state(0,P/400)
 show('原点附近　/　纯气体',fcurve(0,P,n),['p = '+P+' kPa，Z = '+F(h.z,4),'ln φ = '+F(P*h.k,4),'f / p = φ = '+F(h.a,4),'p → 0⁺，f → 0，φ → 1'],['拖动压力，观察两条曲线在低压处靠拢。','对本例，压力越低，积分区间越短，积分趋近零。','比值趋于 1，而不是逸度趋于 1。','低压极限下，纯气体的逸度曲线与 f = p 相切。理想气体在全部压力下均有 φ = 1。']);break}
 case 14:show('路易斯–兰德尔规则',['温度和总压相同',b?'体积不加和':'体积加和','对比积分中的体积差',b?'回到组分积分':'乘以气相摩尔分数'],['V理想加和 = Σᵢ nᵢ Vₘ,ᵢ*',b?'V_B 与 Vₘ,B* 可不同':'V_B = Vₘ,B*',b?'φB 未必等于 φB*':'φB = φB*',b?'fB = φB yB p':'fB = φB* yB p = yB fB*'],['每个纯组分都取混合物的温度和总压。','体积随组成满足加和关系时，对组分的量求导得到相应偏摩尔体积。','若等温积分路径上各压力点对应的体积都相同，则逸度因子相同。',b?'不能直接照搬纯组分因子，需补充偏摩尔体积数据。':'这就是路易斯–兰德尔逸度规则。对实际混合物采用时要核对近似条件。'],b?'':'6',['体积加和','存在偏差']);break
 case 15:{
 const h=FG.state(0,1),r=FG.state(0,y)
 show('应用规则　/　示例',mixbar(y),['pB = 400 × '+F(y)+' = '+F(400*y)+' kPa','φB*(400 kPa) = '+F(h.a,4),'fB* = 400 × '+F(h.a,4)+' kPa','fB = yB fB* ≈ '+F(h.f*y)+' kPa'],['沿用负偏差纯气体示例，另假定混合体积可加和。','先查同温、总压 400 kPa 下纯 B 的逸度因子。','纯气体逸度约为 '+F(h.f)+' kPa。图中末条展示误把分压当查算压力的结果。','若用分压直接算纯 B，会得到 '+F(r.f)+' kPa。纯组分极限两种做法才在此模型中重合。']);break}
 case 16:show('近似的使用边界',['核查混合条件',['压力升高','含极性组分','临界温度差异大'][e],'测量或计算偏摩尔体积','沿总压重新积分'],[['高压时先核对体积偏差','极性组分可能增强偏差','临界温度差异可能放大偏差'][e],'ΔV_B = V_B − RT/q','ln φB = ∫<sub>0</sub><sup>p</sup> ΔV_B dq / RT','fB = φB yB p'],['这些情形提示要检查加和性，本身不能替代物性数据。','有偏差时应获取不同压力下的偏摩尔体积。','在同温同组成下积分。不能直接用混合物平均摩尔体积。','先求因子再乘分压。组分逸度最终仍有压力单位。'],'',['高压','极性','临界温度']);break
 }
 const graph=p===11||p===12,g=p-11
 const extra=graph?choice(FG.tables[g].map((row,i)=>[i,'Tᵣ '+row[0].toFixed(1)]),g?'chartB':'chartA',g?S.chartB:S.chartA)+slider(k,0,g?18:60,g?.1:1,'对比压力'):k==='amount'?recipe():opts?choice(opts.map((v,i)=>[i,v]),k,S[k]):param(k,({delta:'压力',frac:'气相摩尔分数',addB:'逸度因子'})[k],k==='delta'?1:.01)
 const pretty=s=>s.replace(/([μφfpyn])B/g,'$1<sub>B</sub>').replace(/μ°B/g,'μ°<sub>B</sub>').replace(/V_B/g,'V<sub>B</sub>').replace(/([pT])_c/g,'$1<sub>c</sub>').replace(/Vₘ,B/g,'V<sub>m,B</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(pretty(j===n?row.split(/(ΔV(?:_B)?|RT|ln|exp|∫)/g).map((v,z)=>z%2?seg(v.replace('_',''),v):v).join(''):row),j===n?(n===3?tagNo:p===5&&j===1?'2':p===6&&j===2?'3a':''):'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
