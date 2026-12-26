const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['纯 B 更易挥发，能断定每个混合比例下都有 y＞x 吗？','不能','压力峰右侧，加 B 反而降压，气相中 B 占比较低。',11],
 ['在定温压力图的内部极大点，能让一小泡蒸气与液体组成相同吗？','能','两线在峰顶相切，气液组成相等。',13],
 ['只要换一个外压，就能保证恒沸物的组成不变吗？','不能','水与乙醇的恒沸组成随压力变化。',19]
]
const quizzes=[
 ['某体系的总压高于理想值，却仍可低于两纯组分中较高的饱和蒸气压。',true,'一般正偏差的总压线就可能始终位于两个端点压力之间。',6],
 ['定温下，某混合液多加一点 B 会使总压降低。此时平衡蒸气更富 B。',false,'沿稳定液相支，x 增大而总压下降，气相中 B 的占比低于液相。',10],
 ['恒压下，恰为恒沸组成的液体能靠一次平衡汽化提高 B 的占比。',false,'恒沸时两相组成相同。汽化改变相量，却不能改变 B 的占比。',18]
]
const controlsByScene={4:'ref',5:'ref',6:'general',7:'force',8:'extreme',9:'tie',10:'peak',11:'peak',12:'valley',13:'peak',14:'branch',15:'normal',16:'peak',17:'valley',18:'law',19:'sample',20:'peak',21:'family'}
const keyFor=p=>controlsByScene[p]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=VA,modes=['一般正偏差','正偏差有极大','负偏差有极小']
const water=[[12.65,.5],[26.66,2.7],[101.31,4.4],[199.95,4.87]]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'自拟平衡模型　/　各点独立　/　橙点为 B')
}
function lab(){
 return box(status('观察','共沸平衡釜',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="共沸平衡釜"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','定温扫描')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('0.40','phase:0.4')+btn('半程','phase:0.5')+btn('0.60','phase:0.6')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'液相中 B 的摩尔分数 x')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('按 0.40 或 0.60 精确定位。线稿的虚线表示 y = x，示踪点只看趋势，定量请读表。'))
}

function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 if(limits[k][2])extra=param(k,'液相组成 x',.001)
 const a=model.P0,b=model.B0
 const same=q=>Math.abs(q.x-q.y)<1e-9
 const result=q=>q.x===0||q.x===1?'纯组分端点　y = x':same(q)?'恒沸组成　y = x':q.y>q.x?'y ＞ x　气相富 B':'y ＜ x　气相贫 B'
 const located=q=>'x = '+F(q.x,3)+'　y = '+F(q.y,3)
 const sat=q=>'p = '+F(q.p)+' kPa'
 const thermal=q=>'T = '+F(q.T)+' K'
 switch(p){
 case 4:{
 const q=model.at(i,0)
 notes=['x 是液相中 B 的摩尔分数，A 占其余部分。','各分压等于相应纯组分的饱和蒸气压乘液相摩尔分数。','随着 x 增大，A 的分压下降，B 的分压上升。','总压随 x 线性变化。两端都是纯组分。']
 show(partialPlot(0,i,'ideal'),'x_A = 1 − x = '+F(1-i,3),'p_A = (1 − x)p_A* = '+F(q.pA),'p_B = x p_B* = '+F(q.pB),'p_A + p_B = '+F(q.p)+' kPa');break}
 case 5:{
 const q=model.at(i,.18),base=i*b
 notes=['本例用理想气相，压力均以 kPa 计。','γ 是活度因子。理想时等于 1。','看同一个 x 上方的两条线，实线代表模型。','偏差用未舍入值计算。两端都回到理想值，内部的 B 分压偏高。']
 show(partialPlot(.18,i,'B'),'x p_B* = '+F(base,3),'γ_B = exp[0.18(1 − x)²]','p_B = x γ_B p_B* = '+F(q.pB,3),'p_B − x p_B* = '+F(q.pB-base,3));break}
 case 6:{
 options('一般正偏差','一般负偏差')
 const q=model.at(.5,i?-.18:.18)
 notes=['橙点固定在液相等物质的量处。','以该位置的理想总压为基准。','苯与丙酮属一般正偏差，1,4-二氧六环与氯仿属一般负偏差。','两条模型曲线都没有内部极值。']
 show(partialPlot(q.k,.5,'general'),'x = 0.500','理想总压　'+F(q.ideal)+' kPa',sat(q),'60 ＜ '+F(q.p)+' ＜ '+F(b));break}
 case 7:{
 options('吸引弱','吸引强','氢键')
 notes=['比较异种分子间作用与两种纯液体内部作用。','氯仿的氢与丙酮的氧可以形成氢键。','吸引增强常使平衡蒸气压下降。','混合焓、混合体积的正负是常见伴随现象，不能用来定义偏差。']
 show(bonds(i,n),['异种吸引较弱','异种吸引较强','氯仿与丙酮'][i],i?'逸出较难':'逸出较易',i?'常见负偏差':'常见正偏差',i?'常放热，体积缩小':'常吸热，体积增大');break}
 case 8:{
 options('寻找峰顶','寻找谷底')
 const t=i?-1.2:1.2,q=model.at(model.azeo(t),t)
 notes=['在同一温度下比较两个纯组分。','曲线内部的极大值或极小值出现在橙点。','与较高或较低的端点压力比较。','教材称为最大正偏差和最大负偏差。虚线仍是理想值。']
 show(partialPlot(t,q.x,'peak'),'纯 A 60.00　纯 B '+F(b),'x = '+F(q.x,3),sat(q),i?'总压极小值 ＜ 60.00 kPa':'总压极大值 ＞ '+F(b)+' kPa');break}
 case 9:{
 const q=model.at(i,.18)
 notes=['橙色实点代表液相，压力在泡点线上读取。','各分压之和等于总压。','理想气相中，分压占比就是气相摩尔分数。','从实点水平移到空心点，读到气相组成。']
 show(phasePlot(q.k,i),'x = '+F(i,3),'p = p_A + p_B = '+F(q.p)+' kPa','p_B = '+F(q.pB)+' kPa','y = p_B / p = '+F(q.y,3));break}
 case 10:{
 const q=model.at(i,1.2)
 notes=['橙色短线表示液相线的局部切线。','若切线向右上倾斜，多加少许 B 就会使总压增大。','柯诺瓦洛夫–吉布斯定律联系斜率与富集方向。','拖到切线变平处，再越过去比较。纯组分端点不按内部点判断。']
 show(phasePlot(q.k,i,false,'slope'),'x = '+F(i,3),'dp / dx = '+F(q.slope)+' kPa','y = '+F(q.y,3),result(q));break}
 case 11:case 12:{
 const low=p===12,t=low?-1.2:1.2,q=model.at(i,t),c=model.azeo(t)
 notes=['选定液相组成，沿水平线找共存蒸气。',low?'谷底左侧，增加 B 使总压降低。':'峰顶左侧，增加 B 使总压升高。',low?'谷底右侧，气相富 B。':'峰顶右侧，气相贫 B。','在内部相切处，两相组成相同。点重叠时留意下方读数。']
 show(phasePlot(t,i),(low?'谷底':'峰顶')+' x = '+F(c,3),sat(q),located(q),result(q));break}
 case 13:{
 const q=model.at(i,1.2),alpha=b*q.gB/(a*q.gA)
 notes=['取 0 ＜ x ＜ 1。相对挥发度 α 比较两相中的组分比。','分压代入，消去 x 与 1 − x，得到饱和压力比乘活度因子比。','本例 ln(p_B* / p_A*) = 0.24。两活度因子的对数相减，得 1.2(1−2x)。','恒沸时 α 为 1。令对数为零，得 x = (1 + 0.24 / 1.2) / 2。']
 show(phasePlot(q.k,i,false,'xy'),'α = [y / (1−y)] / [x / (1−x)]','α = γ_B p_B* / (γ_A p_A*)','ln α = 0.24 + 1.2(1−2x)', i===0||i===1?'纯端点，组成比不适用':same(q)?'α = 1　x = 0.600':'α = '+F(alpha,4)+'　试调至 1');break}
 case 14:{
 options('左支升温','右支升温')
 const a=model.at(i?.78:.37,1.2),b=model.at(i?.94:.18,1.2)
 notes=['灰线表示起初的两相组成。','升温只沿所选平衡支比较。','橙线表示升温后的另一对平衡组成。','两端同向变化。这里比较不同平衡对，未指定总体组成和相量。']
 show(phasePlot(1.2,b.x,true,'tie',a.x),thermal(a),located(a),thermal(b),located(b));break}
 case 15:{
 const q=model.at(i,.18)
 notes=['选一般正偏差体系。先在 330 K 算总压。','保持液相组成不变，以相同倍率缩放两种饱和蒸气压。','模型假定 ln 倍率为 4000 K 乘两个温度倒数之差。','让总压等于外压，解得泡点温度。式中温度均取开尔文数值。']
 show(phasePlot(q.k,i,true),'p(330) = '+F(q.p)+' kPa','倍率 = 70 / '+F(q.p),'ln 倍率 = 4000(1/330 − 1/T)',thermal(q));break}
 case 16:case 17:{
 const high=p===17,t=high?-1.2:1.2,q=model.at(i,t),a=model.at(model.azeo(t),t)
 notes=['定压图中液相线在下，气相线在上。两线之间两相共存。','液相线上读泡点温度，沿等温线找蒸气。',high?'压力谷对应温度峰。':'压力峰对应温度谷。','把 x 调到相切处。此时初生蒸气与剩余液体的组成相同。']
 show(phasePlot(t,i,true),thermal(q),located(q),(high?'最高':'最低')+'点　'+F(a.T)+' K',result(q));break}
 case 18:{
 options('两相共存','再固定压力','再限定恒沸')
 notes=['二组分，无反应，气液两相。','平衡相律给出原有的两个自由度。','每增加一个独立条件，减去一个自由度。',['可以独立选择两个强度变量。','固定压力后，普通两相平衡还有一个自由度。','再指定内部两相等组成，温度与组成均已定。'][i]]
 show(['二组分','气液两相','附加条件 '+i+' 个','剩余 '+(2-i)+' 个自由度'],'C = 2，Φ = 2','F = C − Φ + 2 = 2','独立条件数 = '+i,'剩余自由度 = 2 − '+i+' = '+(2-i));break}
 case 19:{
 options('第 1 点','第 2 点','第 3 点','第 4 点')
 const [p,w]=water[i]
 notes=['按教材给定的四个压力逐点读取，不做曲线外推。','水和乙醇的质量分数之和为 1。','比较两种压力下水的占比。','恒沸组成可随压力变化，不能据恒沸就认定是一种化合物。']
 show(ethanol(i),'p = '+F(p)+' kPa','水占 '+F(w)+'%','乙醇占 '+F(100-w)+'%','同一对组分，恒沸组成可变');break}
 case 20:{
 const q=model.at(i,1.2)
 notes=['横轴上的数值是液相中 B 的摩尔分数。','向上读曲线，对应的高度是气相组成。','竖向有向距离等于 y 减 x。','在内部交点左右各走一步，观察差值变号。']
 show(phasePlot(q.k,i,false,'xy'),'x = '+F(i,3),'y = '+F(q.y,3),'y − x = '+F(q.y-i,5),result(q));break}
 case 21:{
 options('理想','一般正','一般负','压力峰','压力谷')
 const t=[0,.18,-.18,1.2,-1.2][i]
 notes=['三图横轴都从纯 A 到纯 B。前两幅实线按 x 画，虚线按 y 画。','左图比较定温压力，注意内部极值。','中图比较定压温度，注意极值方向。','右图虚线为 y = x。只有最后两类在内部穿越它。']
 show(families(t,n),'偏差参数 k = '+F(t),['总压线为直线','总压向上偏','总压向下偏','总压有极大值','总压有极小值'][i],i<3?'泡点温度单调下降':i===3?'最低恒沸点':'最高恒沸点',i<3?'内部均有 y ＞ x':i===3?'先富 B，再贫 B':'先贫 B，再富 B');break}
 }
 note=notes[n]
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
