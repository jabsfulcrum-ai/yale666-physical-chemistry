const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['只加醋酸，能让水与氯仿的质量比发生变化吗？','不能','两者的质量都不变，变的是总质量。',7],
 ['结线能在固定温度的三元相图上倾斜吗？','能','两层里醋酸含量不同，结线就不平行于底边。',9],
 ['两层都还占相当的份额，界面能消失吗？','能','经过会溶点，两相组成趋同，界面随之消失。',13]
]
const quizzes=[
 ['顶点 C 对面的底边上，每个点的 C 含量都为零。',true,'这条边只含 A 和 B。',5],
 ['恒温恒压下，三组分两液相的两端组成可以独立任选。',false,'自由度为一，一个独立变量确定后，两端都已确定。',9],
 ['系统点越靠近下层对应的相点，下层质量越小。',false,'按对侧臂计算，下层的质量反而越大。',10]
]
const keyFor=p=>p>=4&&p<=16?'d'+(p===16?15:p):null

const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=VG,modes=["水占 60%", "水占 32%", "水占 18%"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'示意　/　黑氯仿　白水　橙醋酸　/　层高按质量')
}
function lab(){
 return box(status('观察','三元萃取池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="三元萃取池"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('原料','加酸前水的质量分数')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'加酸进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左表读醋酸总质量分数，右表读下层占比。单相时右表归零。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 const adjust=unit=>param(k,unit,10**-limits[k][2])
 const pick=(...labels)=>choice(labels.map((s,j)=>[j,s]),k,i)
 switch(p){
 case 4:{
 extra=pick('温压可变','固定压力','温压固定')
 notes=['相律中的 C 是独立组分数，P 是相数。','单液相有四个自由度。','固定压力后还要给温度和两个独立组成。','选择温压固定时，两个独立组成就能在平面内定位。']
 show(['三组分　·　单液相','温度、压力、两个组成',['保留温度和压力','只保留温度','温度和压力都固定'][i],['四个独立变量','三个变量　·　三棱柱','两个变量　·　三角形'][i]],'C = 3，P = 1','F = C − P + 2 = 4','再固定 '+i+' 个条件','余下 '+(4-i)+' 个独立变量');break}
 case 5:case 6:{
 const w=p===5?[.25,.20,.55]:[i/100,.20,.80-i/100],j=p===5?i:1
 extra=p===5?pick('读 A','读 B','读 C'):adjust('A 的摩尔分数 / %')
 const pic=plate('吉布斯三角形',mesh()+seq(3,l=>span(...parallel(l,w[l]),j===l?3:1.6,j===l?signal:soft,'5 3'))+spot(w)+boxLabels(['摩尔分数',...w.map((f,l)=>'ABC'[l]+'　'+F(f,3))],j+1))
 if(p===5){
 notes=['纯组分在顶点，越靠近对边，含量越低。','过 P 作平行于该组分对边的直线。','读取三个分数，再核对总和。','改读另外两组平行线，在同一个 P 点复核。']
 show(pic,'顶点 '+'ABC'[i]+'　含量 100%','对边 '+['BC','AC','AB'][i]+'　含量 0','P 点　x_'+'ABC'[i]+' = '+F(w[i]),'0.25 + 0.20 + 0.55 = 1')
 }else{
 notes=['相同基准下，三种物质的量相加得到总量。','每一项都除以同一个总物质的量。','只要知道其中两个分数，就能解出第三个。','A 取零时，P 落在 BC 边。C 取零时，P 落在 AB 边。']
 show(pic,'n = n_A + n_B + n_C','1 = x_A + x_B + x_C','x_C = 1 − x_A − x_B','x_C = '+F(w[2],3))
 }break}
 case 7:{
 extra=adjust('加入醋酸 / g')
 const t=100+i,c=model.mix(.6,i/t)
 notes=['沿底边读原料中水的比例。','加入纯 C 后，A 和 B 的质量不变。','分数同时除以增大的总质量。','点越靠近 C，A 和 B 越少，但两者的质量比固定。']
 show(plate('加酸路径',mesh()+span(model.mix(.6,0),vs[2],3,signal)+spot(c)+boxLabels(['质量分数',...c.map((v,j)=>'ABC'[j]+'　'+pct(v))],3)),'总质量　'+t+' g','w_A = 40 / '+t,'w_B = 60 / '+t,'w_A ∶ w_B = 2 ∶ 3');break}
 case 8:{
 extra=pick('氯仿与水','氯仿与酸','水与酸')
 const [a,b]=[[0,1],[0,2],[1,2]][i],d=model.edge(1)
 notes=['先看缺少哪一种组分，再选对应的边。','两条通向 C 的边都表示完全互溶。','AB 边上，两饱和相点之间分成两层。','再向三角形内部看，带斜纹的是两相区。']
 show(plate('三个二元系统',mesh()+solubility()+span(vs[a],vs[b],4,signal)+pin(d.low)+pin(d.high)+boxLabels(['AB 部分互溶','AC 完全互溶','BC 完全互溶','斜纹为两相区'],i)),'当前边　'+['AB','AC','BC'][i],['没有醋酸','没有水','没有氯仿'][i],i?'任意配比互溶':'两端附近单相',i?'整条边为单相':'两饱和点之间分层');break}
 case 9:{
 extra=adjust('醋酸总质量分数 / %')
 const c=model.state(S.amount,i/50)
 notes=['初始水占比沿用第 3 幕。示例模型固定温度与压力。','两相区只有一个自由度。相量不计入自由度。','在斜纹区内，取过系统点的一对共存相点。','把醋酸含量调到 20%，比较两相端点的高度。']
 show(plate('平衡结线',pathFigure(c,['初始水 '+pct(c.r),'醋酸 '+pct(c.c),c.two?'下层 '+pct(c.low[2]):'均匀单相',c.two?'上层 '+pct(c.high[2]):'无结线'],1)),'定温定压　F = 3 − P',c.two?'P = 2，F = 1':'P = 1，F = 2',c.two?'下层含酸 '+pct(c.low[2]):'整相含酸 '+pct(c.c),c.two?i?'上层含酸 '+pct(c.high[2]):'未加酸，结线沿底边':'无另一液相');break}
 case 10:{
 extra=adjust('下层在总质量中占比 / %')
 const {low:l,high:r}=model.edge(.70),z=l.map((v,j)=>v*i/100+(1-i/100)*r[j])
 notes=['两端取自同一条示例结线。全长记作 L，M 在两端之间。','m 为下层克数，a、b 为两端氯仿质量分数，w 为总氯仿质量分数。','总质量 100 g。让两层的氯仿质量之和等于总氯仿质量。','全长中取 M 到上层端点这一段，正好就是下层质量占比。']
 show(plate('杠杆规则',mesh()+solubility()+span(l,r,2)+span(z,r,4,signal)+pin(l)+pin(r)+spot(z)+boxLabels(['氯仿质量分数','a　'+pct(l[0]),'b　'+pct(r[0]),'w　'+pct(z[0])],3)),'下层 m，上层 100 − m','m a + (100 − m)b = 100w','m = 100(w − b) / (a − b)','下层 '+F(i,1)+' g，上层 '+F(100-i,1)+' g');break}
 case 11:case 13:case 14:{
 const j=p===11?0:p===13?1:i,d=model.state(j,0),c=p===14?model.split(d.r,d.exit-.0001):model.split(d.r,i/100),df=Math.abs(c.low[0]-c.high[0])
 extra=p===14?pick('水占 60%','水占 32%','水占 18%'):adjust('醋酸总质量分数 / %')
 notes=['黑虚线代表加料方向。沿线移动，氯仿与水的质量比不变。','两相区内，系统点标总组成，结线两端标两相组成。','分层时，比较下层质量占比和两相中氯仿含量之差。',p===14?'固定在离边界还差 0.01 个百分点处。下层若接近 100%，耗尽的是上层。':j?'越接近 k，两相组成越相似。恰到 k 时再分层计量已经没有意义。':'下层是富氯仿相。越过边界后只剩一个均匀相，继续加酸仍朝 C 走。']
 show(plate('加料路径',pathFigure(c,['初始水 '+pct(c.r),'醋酸 '+pct(c.c),c.two?'下层 '+pct(c.h):'均匀单相','边界 '+pct(c.exit)],2)),['dC','eC','另选路径'][j]+'　初始水 '+pct(c.r),'边界处醋酸 '+pct(c.exit),c.two?'氯仿分数差　'+F(df,4):'已到单液相',p===14?['下层趋于耗尽','两相趋于相同','上层趋于耗尽'][j]:c.two?'下层质量占比 '+pct(c.h):'下层占比不再定义');break}
 case 12:{
 extra=adjust('向会溶点靠近 / %')
 const c=model.edge(1-i/100),d=model.edge(0).low
 notes=['从 AB 边出发，逐条观察同温下的共存结线。','左端富氯仿，右端富水。','比较两端三个组分的质量分数。','在 k 处两端合一，k 不必在最高处。分段示意曲线不用于读切线。']
 show(plate('会溶点',mesh()+solubility()+span(c.low,c.high,3,signal)+pin(c.low)+pin(c.high)+spot(d)+boxLabels(['k 点组成',...d.map((v,j)=>'ABC'[j]+'　'+pct(v))])),'两端氯仿质量分数','左端 '+pct(c.low[0]),'右端 '+pct(c.high[0]),i===100?'k 点　两端重合':'差值　'+F(c.low[0]-c.high[0],4));break}
 case 15:case 16:{
 extra=adjust('相对加酸进度 / %')
 const v=i/100,c=model.edge(0,1-v).low
 if(p===15){
 notes=['三棱柱每个底面代表一张组成图。','沿竖轴取不同温度。定压时保留温度自由度。','两相区要给温度与一个独立组成。','单相区还可再独立给一个组成。升到顶端，示例两相区缩到一点。']
 show(prism(v),'固定压力','F = 3 − P + 1','两相区　F = 2','单相区　F = 3')
 }else{
 notes=['横截面经过投影，仍按同样的组成坐标读数。','灰线示低温截面，橙线示当前温度。','虚线串起各温度下的会溶点。','极限点 K 落在 AB 边，三元两相区缩尽。']
 show(plate('等温截面投影',mesh()+solubility(1,soft,false)+solubility(1-v,signal)+span(model.edge(0).low,model.edge(0,0).low,2,ink,'4 4')+spot(c)+boxLabels(['灰线　起始温度','橙线　当前温度','虚线　会溶轨迹',v===1?'终点 K':'当前点 k'],3)),'相对升温　'+i+'%','AB 边上分层范围缩小','当前会溶点含 C '+pct(c[2]),v===1?'抵达 K':'继续升温，趋向 K')
 }break}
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
