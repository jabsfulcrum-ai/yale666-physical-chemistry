const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=XE,modes=["B 占 55%", "B 占 65%", "B 占 80%"],rigName="转熔反应炉",rigLabel="橙点代表 B。下部示意全部固体的平均组成，上部为液体。",rangeT=100
const predictions=[
 ['系统中有 A、B、C 三种物质，就能认定有三个独立组分吗？','不能','生成化合物的独立反应限制了组成。',4],
 ['一种化合物能直接熔成组成不变的液体吗？','能','相合熔化时，化合物与液体组成相同。',6],
 ['转熔分解刚结束，能保证炉内已经没有固体吗？','不能','分解还生成固体 B，继续加热才能完全熔化。',11]]
const quizzes=[
 ['Mg₂Si 在以硅的摩尔分数为横轴的图上位于 0.5。',false,'一个化学式中有两个镁和一个硅，硅占三分之一。',5],
 ['相合熔点处，固体化合物与刚生成的液体组成相同。',true,'峰顶处可以直接转为同组成的液体。',6],
 ['转熔冷却时，先析出的 B 总会全部被消耗。',false,'总组成偏向 B 时，液体先耗尽。',12]]
function stablePlot(x){
 return graph('苯酚与苯胺　/　℃　·　按图近似','横轴为苯胺的摩尔分数　/　竖线为 C',-20,60,({X,Y,series,trace,cross})=>
 trace(model.stable)+series([[0,15],[.5,15]],1.6)+series([[.5,-11],[1,-11]],1.6)+
 series([[.5,-20],[.5,31]],2)+mark(X(.5),Y(31)-25,'C')+cross(x,model.stable(x)),['A',.25,.5,.75,'B'])
}
function decompose(z,t,l,r){
 return graph('转熔相图　/　℃　·　教学模型','横轴为 B 的占比　/　竖线为 C',0,100,({X,Y,series,cross})=>
 series([[0,65],[.2,25],[.45,55],[1,95]])+series([[0,25],[.65,25]],1.7)+
 series([[.65,0],[.65,55]],2.2)+series([[.45,55],[1,55]],1.7)+
 (l!=null?series([[l,t],[r,t]],3.3,signal)+dot(X(l),Y(t),6,paper)+dot(X(r),Y(t),6,paper):'')+cross(z,t),['A',.25,.5,.75,'B'])
}
const reference=first=>first?stablePlot(.5):decompose(.65,55,.45,1)
const keyFor=p=>limits['dial'+p]?'dial'+p:null
const fm=(v,d=2)=>((Math.abs(v)<1e-10?0:v).toFixed(d)).replace('-','−')
const percent=q=>fm(q*100,2)+'%'
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:rigLabel)
}
function lab(){
 return box(status('观察',rigName,btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="'+rigName+'"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','示意冷却路径')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('25%','phase:0.25')+btn('半程','phase:0.5')+btn('75%','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'冷却进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('向右冷却，向左回看。线稿显示冷却曲线，进度不代表实际时间。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,P=percent
 let title=COPY[p-1].en,art,rows,note,extra
 const show=(pic,eq,notes)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq;note=notes[n]}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 const slide=(word,units='')=>{limits[k][3]=units;extra=param(k,word,10**(-limits[k][2]))}
 switch(p){


 case 4:{
 options('无反应','有反应','恰好化合')
 show(['列出独立物种','扣除独立反应','再扣浓度限制','检查独立组分数'],['物种数 S = '+(i?3:2),'独立反应 R = '+(i?1:0),'浓度限制 R′ = '+(i===2?1:0),'N = S − R − R′ = '+(i===2?1:2)],['无反应时只有 A、B。有反应时另有 C。','A 和 B 生成 C，增加一条反应关系。','恰按化学计量配料并全部化合时，另有一个限制。','物种名单变长，组分数未必增加。']);break}
 case 5:{
 options('苯酚与苯胺','镁与硅')
 const a=i?2:1
 show(bars('一个化学式内的配比',[a/(a+1),1/(a+1)],i?['Mg','Si']:['苯酚','苯胺'],'按组成单元的物质的量计'),[i?'Mg₂Si':'苯酚 · 苯胺','A 与 B 的比为 '+a+' 比 1','x_B = 1 / '+(a+1),'x_B ≈ '+F(1/(a+1),3)],[i?'每份 Mg₂Si 有两个镁原子、一个硅原子。':'苯酚与苯胺形成 C₆H₅OH·C₆H₅NH₂。','下标给出个数比。','分母要用 A、B 个数之和。','化合物的位置由配比决定，与温度无关。']);break}
 case 6:{
 options('苯酚','化合物 C','苯胺')
 const x=i/2,t=model.stable(x)
 show(stablePlot(x),['固体组成 '+F(x,2),'熔点 '+F(t,2)+' ℃','液体组成 '+F(x,2),i===1?'相合熔点　峰顶处斜率为零':'纯组分端点'],['固体 C 的组成由化学式固定。','峰顶比纯苯酚的熔点低，仍是局部极大。','沿同一条竖线可以完成熔化。','端点的单侧斜率不必为零。']);break}
 case 7:{
 slide('苯胺的摩尔分数','z')
 const who=i===.21?'A 和 C':i===.93?'C 和 B':i<.21?'A':i>.93?'B':'C'
 show(stablePlot(i),['z = '+F(i,3),i===.5?'恰为 C 的组成':i<.5?'左侧 A 与 C':'右侧 C 与 B','起晶约 '+F(model.stable(i))+' ℃','首先析出 '+who],['先从单液相区降温。','C 将横轴分成两段。','示意图的两个谷底取在 0.210 和 0.930。','恰在谷底时两种固体同时出现。']);break}
 case 8:{
 options('一种','两种','三种')
 const c=i+1
 const art=graph('多个相合熔点　/　示意温标','每一段内各有一个谷底',0,100,({series,X,Y})=>
 seq(c+1,j=>{const a=j/(c+1),b=(j+1)/(c+1);return series([[a,80],[.5*(a+b),30],[b,80]],2.7,j===n?signal:ink)+series([[a,30],[b,30]],1.6)+
 (j?series([[a,0],[a,80]],1.7)+mark(X(a),Y(80)-12,'C'+j):'')}))
 show(art,['稳定化合物 n = '+c,'组成点共 '+(c+2)+' 个','相邻点间隔数 = '+(c+1),'子系统数 = n + 1'],['只数内部竖线。','再加两个纯组分端点。','从左向右，每两个相邻点围出一段。','限于各固相不互溶、各段均为简单低共熔型。']);break}
 case 9:case 10:{
 slide('已分解的比例','u')
 const b=i*.2/.55,l=i-b
 show(p===9?decompose(.65,55,.45,1):bars('分解中的各相份额',[l,b,1-i],['液体','固体 B','固体 C'],'按 A、B 守恒单元计'),p===9?['C 的组成 0.65','55 ℃　C → 液体 + B','液体含 B 45%','剩余 C 占 '+P(1-i)]:['设产物中固体 B 占 f','0.65 = 0.45(1−f) + f','f = 0.20 / 0.55','B 晶体占全样 '+P(b)],p===9?['系统点一直留在 C 的组成竖线上。','到转变温度，C 开始分解。','液体的组成与原来的 C 不同。','C 耗尽之前只变相量，平台两端按极限读图。']:['只考虑已分解部分。','输入的 B 必须全部进入液体与 B 晶体。','用对侧臂除以整条结线。','产物比例再乘已分解比例，才是占全样的份额。']);break}
 case 11:{
 slide('继续加热进度','u')
 const x=.45+.2*i,t=model.temp(x),h=(.65-x)/(1-x)
 show(decompose(.65,t,x,1),['液相组成 x = '+F(x,3),'温度 '+F(t)+' ℃','固体份额 = (0.65−x)/(1−x)',i===1?'固体耗尽，液体组成 0.65':'仍有固体 B '+P(h)],['从 C 刚好全部分解时出发。','液相点沿右侧曲线上升。','固体始终是纯 B，组成取 1。','升到约 69.55 ℃，最后一点固体 B 消失。']);break}
 case 12:{
 options('B 占 55%','B 占 65%','B 占 80%')
 const q=model.state(i,.65),b=1-q.amount-(1-q.h)
 show(decompose(q.z,55,.45,1),['总组成 '+F(q.z),'液体 + B → C','生成 C 占 '+P(q.amount),['剩液 '+P(1-q.h),'两种原料恰好耗尽','剩固体 B '+P(b)][i]],['比较总组成与 C 的位置。','在 55 ℃ 下，消耗的液体与 B 的比值为 0.35 比 0.20。','看哪一种原料先不足。',['B 先耗尽，液体还可继续析出 C。','系统点与 C 重合，转变结束只剩 C。','液体先耗尽，此后 C 与 B 一起降温。'][i]]);break}
 case 13:{
 options('无水盐','二水合物')
 const x=i?58.44/(58.44+36.03):1
 const pic=graph('水与氯化钠　/　加压示意','盐的质量百分数　/　近零度为转熔线',-50,190,({series,cross})=>series([[0,0],[.15,-9],[.23,-21],[.265,0],[.28,105],[.30,170]])+series([[0,-21],[.619,-21]])+series([[.619,-50],[.619,0]])+series([[.265,0],[1,0]])+cross(x,0),[0,25,50,75,100],'%')
 show(pic,['每摩尔盐取 58.44 g',i?'两摩尔水约 36.03 g':'不含结晶水','盐占 '+P(x),i?'水合物 → 盐水 + 无水盐':'无水盐对应右端点'],['分子用无水盐质量。','分母要把结晶水一起算进去。','竖线位置由组成决定。','示意曲线在高温处截断，未达到纯盐熔点。']);break}

 }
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
