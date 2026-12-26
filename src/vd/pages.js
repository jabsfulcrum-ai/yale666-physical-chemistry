const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=VD,modes=["硅占 15%", "硅占 19.6%", "硅占 75%"],rigName="低共熔冷却炉",rigLabel="橙点代表硅。下部为固体，上部为残液，所占高度按原子份额示意。",rangeT=1600
const predictions=[
 ['只有一段水平线、没有提前转折，能断定样品纯净吗？','不能','低共熔组成也能在同一温度完全凝固。',13],
 ['硅占 15% 的金硅熔液，能先析出金吗？','能','总组成在谷底左侧，降温先遇到金的液相线。',6],
 ['硫酸铵占 30% 的溶液，只靠冷却能直接得到纯盐吗？','不能','先析冰，再到冰盐共同析出的温度。',17]]
const quizzes=[
 ['液相中的硅占比增大，意味着整个系统的硅也在增加。',false,'纯金析出会使残液富硅，总组成未变。',6],
 ['三相共存时，继续移热可以改变液相份额。',true,'固定的是温度和各相组成，份额仍可变。',9],
 ['恰在低共熔组成的样品凝固后，只有一个固相。',false,'两种晶体即使混得细密，仍各自成相。',10]]
const golds=[0,.15,.196,.75,1]
function eutPlot(z,t,left,right,visible=4){
 return graph('金硅体系　/　℃　·　直线近似','硅的摩尔分数　/　橙点为系统点',0,1600,({X,Y,series,cross})=>{
 const E=model.E,T=model.Te
 let g=series([[0,model.Au],[E,T],[1,model.Si]],2.7,visible===4?ink:soft,visible===4?'':'5 5')+series([[0,T],[1,T]],1.7,soft)
 for(let j=0;j<=visible;j++)g+=dot(X(golds[j]),Y(model.liquidus(golds[j])),4)
 if(left!=null)g+=series([[left,t],[right,t]],3.5,signal)+dot(X(left),Y(t),6,paper)+dot(X(right),Y(t),6,paper)
 return g+cross(z,t)
 },['Au',.25,.5,.75,'Si'])
}
function saltPlot(j,z){
 const [w,t]=model.salt[j]
 return graph('水与硫酸铵　/　℃','盐的质量百分数　/　教材表 6.7.1',-20,120,({X,Y,series,cross})=>
 series(model.salt.map(([a,b])=>[a/100,b]))+series([[0,-18.5],[1,-18.5]],1.6,soft)+
 model.salt.map(([a,b])=>dot(X(a/100),Y(b),3,ink,0)).join('')+
 (z!=null?series([[z,115],[z,-18.5]],2,signal,'6 5')+cross(z,t):cross(w/100,t)),[0,25,50,75,100],'%')
}
const reference=first=>first?eutPlot(.15,model.Te,0,1):saltPlot(5)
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
 options('单液相','液体与金','液体与两固体')
 const t=[1300,440,364.6][i]
 show(eutPlot(.15,t),['组分数 C = 2','相数 P = '+(i+1),'定压　F = C − P + 1','F = 2 − '+(i+1)+' + 1 = '+(2-i)],['金和硅不形成新化合物。','只数实际共存的相，不数晶粒。','压力已经固定，少一个独立变量。',['温度和液相组成都能选。','给定温度后，液相组成随之确定。','三相共存时，温度与各相组成确定。'][i]]);break}
 case 5:{
 slide('硅的摩尔分数','z')
 const t=model.liquidus(i)
 show(eutPlot(i,t),['z = '+F(i,3),'低共熔点　z = 0.196',(i===1?'教材排印值 ':'起晶温度 ≈ ')+F(t,1)+' ℃',i<.196?'左支　先析金':i>.196?'右支　先析硅':'谷底　同时析晶'],['先确定整体位于谷底的哪一侧。','对硅占 19.6% 的液体，两条边界相交。','斜线在这里用直线示意。','硅端沿用该版排印值，仅用于本图读数。']);break}
 case 6:case 7:case 8:{
 const z=p===8?.75:.15,x=z+(.196-z)*i,y=p===8?1:0,h=(x-z)/(x-y),t=model.liquidus(x)
 slide('初晶阶段进度','u')
 show(eutPlot(z,t,y,x),p===7?['z = (1 − f)x + f y','x − z = f (x − y)','f = (x − z) / (x − y)','f = '+P(h)]:['总组成 z = '+F(z,3),'固相 y = '+F(y,3),'液相 x = '+F(x,3),'固体占 '+P(h)],p===7?['f 为固体份额，液体占其余部分。','先展开右边，再把含 f 的项放在一起。','分子是系统点到液相点的距离。','液相点离系统点越远，固体份额越大。']:['橙点只沿总组成竖线移动。',y?'固相为纯硅。进度为零时读初生极限。':'固相为纯金。进度为零时读初生极限。',y?'残液中的硅越来越少。':'硅保留在残液中，所占比例升高。','滑到尽头，刚好到达低共熔平台。']);break}
 case 9:{
 slide('平台凝固进度','u')
 const l=.15/.196*(1-i),si=.15-.196*l,au=1-l-si
 show(bars('低共熔平台　/　364.6 ℃',[l,au,si],['残液','固态金','固态硅'],'按原子份额计　/　总硅占 15%'),['平台初液量 = 0.15 / 0.196','液体份额 = '+P(l),'固态硅 = 0.15 − 0.196 L','固态硅占全样 '+P(si)],['此前只有金析出，硅仍留在液体中。','记当前液体份额为 L。','从总硅中扣掉液体中的硅。','三相共存期间温度和液体组成不变。']);break}
 case 10:{
 slide('硅的摩尔分数','z')
 const l=Math.min(i/.196,(1-i)/.804)
 show(bars('凝固组织　/　按形成先后区分',[1-l,l],['初晶','低共熔组织'],'组织的份额与相的份额分别计算'),['总硅占 '+P(i),i<.196?'平台前液量 = z / 0.196':'平台前液量 = (1−z) / 0.804','低共熔组织占 '+P(l),'最终固相数 = '+(i===0||i===1?1:2)],['按 1 份物料计。','初晶为金时守恒硅，初晶为硅时守恒金。','平台上的残液全部转化为细小的两种晶体。','纯端点没有低共熔组织。']);break}
 case 11:{
 options('纯氧化钙','加入萤石')
 show(['先看纯物质熔点','加入助熔剂','寻找最低熔化温度','检查总组成与液相线'],['CaO　2570 ℃',i?'CaO 与 CaF₂':'仅有 CaO',i?'低共熔温度 ＜ 1400 ℃':'1400 ℃ ＜ 2570 ℃',i?'适当配比可出现液体':'仍为固体'],['氧化钙熔点取自教材。','萤石提供氟化钙。','以 1400 ℃ 为比较温度。','实际熔化范围依赖混合比例。']);break}
 case 12:case 13:case 14:{
 const all=p!==12,j=all?i:[0,1,3][i],z=golds[j],pure=z===0||z===1,e=z===.196
 if(all)options('纯金','15%','19.6%','75%','纯硅');else options('纯金','硅占 15%','硅占 75%')
 const t=model.liquidus(z),pic=p===14?eutPlot(z,t,null,null,j):coolPlot(golds,j)
 show(pic,['硅占 '+P(z),(z===1?'教材排印值 ':'起晶温度 ≈ ')+F(t,1)+' ℃',pure||e?'没有先期转折':'先转折，后停顿','平台温度 '+F(pure?t:364.6,1)+' ℃'],[p===14?'横轴记录各样品的总组成。':'橙色是当前样品，灰色是其余四份样品。',pure?'端点沿用教材排印值，不作物性推荐值。':'由直线近似读出起晶温度。',e?'低共熔组成不先析出单独一种固体。':pure?'纯物质定压凝固，自由度为零。':'析出初晶时释放热量，降温减慢。',p===14?'各点按起晶温度连接，混合物的公共平台给出三相线。':'平台上散热与凝固放热相抵。']);break}
 case 15:{
 slide('平衡点序号（从 0 起）','')
 const [w,t]=model.salt[i]
 show(saltPlot(i),['温度 '+F(t)+' ℃','盐占 '+F(w)+'%','水占 '+F(100-w)+'%',i<5?'共存固体　冰':i>5?'共存固体　硫酸铵':'冰、盐与液体共存'],['序号 0 是纯水端点，其余取自表 6.7.1。','这是饱和液体中盐的质量百分数。','两组分的质量分数之和为 1。','序号 17 是常压下饱和溶液的高温端。']);break}
 case 16:{
 options('30%','39.75%','45%')
 const w=[30,39.75,45][i]
 show(saltPlot(5,w/100),['原液含盐 '+F(w)+'%','低共熔组成 39.75%',['先析冰','同时析冰与盐','先析盐'][i],'平台温度 −18.50 ℃'],['从全液区开始降温。','横线上方的交点是低共熔液组成。','橙色竖线越过的第一条边界决定初晶。','三相同时存在时温度不再下降。']);break}
 case 17:{
 slide('蒸走水的质量','g')
 const m=100-i,z=30/m,r=Math.max(0,(30-.4122*m)/.5878)
 show(saltPlot(6,z),['冷却前共 '+F(m,1)+' g','盐占 '+P(z),'0 ℃ 饱和液含盐 41.22%','析盐 '+F(r)+' g'],['100 g 原液含 30 g 盐，假定只移走水。','总组成在低共熔点左侧时，先析出冰。','到 0 ℃ 时，超过 41.22% 才有固体盐。',r?'设析盐 m 克。剩余盐量等于母液质量乘 0.4122。':'0 ℃ 时仍未析盐。再多蒸走一些水试试。']);break}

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
