const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=VF,modes=["铋占 30%", "铋占 50%", "铋占 70%"],rigName="固溶结晶炉",rigLabel="橙点代表铋，下部固溶体与上部液体的高度按质量份额示意。",rangeT=800
const predictions=[
 ['同一晶格中的两种元素能组成单一固相吗？','能','粒子均匀混在同一种晶格中，可形成固溶体。',4],
 ['锑铋缓慢凝固时，能把第一粒晶体当作纯锑吗？','不能','固相线上读到的初晶也含有铋。',7],
 ['降到三相线端点，能保证冷却曲线出现平台吗？','不能','端点处液体已耗尽，没有剩余液体可共同结晶。',13]]
const quizzes=[
 ['填隙型固溶体中，溶质占据溶剂原来的晶格位置。',false,'填隙粒子进入已有空隙。',4],
 ['锑铋平衡凝固结束时，整块固体的组成等于总组成。',true,'最后一滴液体刚消失，全部物料都在固体中。',9],
 ['离开平台后必然只剩两种固相。',false,'在转变型系统中，若 β 先耗尽，会留下液体和 α。',16]]
function lens(z,t=0,l=0,r=0){
 return graph('锑铋体系　/　℃　·　示意模型','铋的质量分数　/　实线为液相线，虚线为固相线',200,700,({X,Y,trace,cross,series})=>
 trace(model.liquid)+trace(model.solid,ink,'7 4')+series([[z,690],[z,210]],1.6,soft,'4 5')+
 (t?series([[l,t],[r,t]],3.4,signal)+dot(X(l),Y(t),6,paper)+dot(X(r),Y(t),6,paper)+cross(z,t):
 series([[z,model.liquid(z)],[z,model.solid(z)]],3.3,signal)+target(X(z),Y(model.liquid(z)))+target(X(z),Y(model.solid(z)))),['Sb',.25,.5,.75,'Bi'],'w')
}
function partialPlot(z,t=44,k=-1){
 const pts=[[.44,87],[.06,35],[.92,35],[.19,54],[.70,58],[.40,20]]
 return graph('部分互溶　/　示意温标','横轴为 B 的质量分数　/　相界用折线表示',0,100,({X,Y,series,cross})=>
 series([[0,80],[.41,44],[1,98]])+series([[0,80],[.15,44],[.06,0]])+series([[1,98],[.78,44],[.89,0]])+
 series([[.15,44],[.78,44]],1.9)+
 (k<0?series([[z,96],[z,0]],1.5,soft,'5 5')+cross(z,t):seq(6,j=>mark(X(pts[j][0]),Y(pts[j][1])+6,['液','α','β','液+α','液+β','α+β'][j],j===k?'accent':'label'))),['A',.25,.5,.75,'B'],'w')
}
function transition(z){
 return graph('转变型　/　示意温标','橙点为系统点　/　从左到右是液体、α 和 β',0,100,({X,Y,series,cross})=>
 series([[0,35],[.34,62],[1,96]])+series([[0,35],[.52,62],[.34,0]])+
 series([[1,96],[.72,62],[.85,0]])+series([[.34,62],[.72,62]],2.6,signal)+
 series([[z,98],[z,3]],1.4,soft,'4 4')+cross(z,62)+[.34,.52,.72].map((x,i)=>dot(X(x),Y(62),4,ink,0)+rect(X(x)-13,Y(95)-13,26,26,paper,0)+mark(X(x),Y(95)+6,['液','α','β'][i])).join(''),['A',.25,.5,.75,'B'],'w')
}
const reference=first=>first?lens(.3):partialPlot(.25)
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
 options('取代型','填隙型')
 const cells=seq(4,j=>seq(5,a=>dot(146+82*a,74+67*j,24,!i&&(a+j*3)%4===0?signal:paper,2.2)))
 const gap=seq(3,j=>dot(187+82*j,107.5+67*j,12,signal,1.5))
 show(plate('晶格占位示意',mark(310,29,i?'γ 铁中的碳':'铜镍固溶体')+cells+(i?gap:'')+mark(310,346,'二维占位示意　/　不表示真实配位数')),['原晶格位置 20 个',i?'保留原来的铁原子':'替去其中部分粒子',i?'碳占据晶格空隙':'镍与铜共用一类位置',i?'填隙型固溶体':'取代型固溶体'],['先看大圆的中心位置。','橙色标出进入晶格的粒子。','比较橙点是否落在原来的位置上。','两种方式都可能形成均匀的单一固相。']);break}
 case 5:{
 slide('B 的质量分数','w')
 const a=.06,b=.89,f=Math.max(0,Math.min(1,(i-a)/(b-a)))
 show(bars('同一低温　/　有限固溶示例',[1-f,f],['α 相','β 相'],'α 端含 B 6%　/　β 端含 B 89%'),['B 占 '+P(i),'完全互溶　一个固相','部分互溶　检查固溶限',i<=a?'只有 α':i>=b?'只有 β':'α 和 β 共存'],['先定温，再比较两种物系。','完全互溶时，固体可连续改变组成。','本例用 6% 和 89% 表示两侧固溶限。','处在两限之间才要分成两个固相。']);break}
 case 6:{
 slide('铋的质量分数','w')
 const t=model.liquid(i),b=model.solid(i)
 show(lens(i),['总组成 '+P(i),'初晶 '+F(t,1)+' ℃','凝固终点 '+F(b,1)+' ℃','凝固温区宽 '+F(t-b,1)+' ℃'],['由高温向低温移动。','碰到实线，第一粒晶体开始出现。','到达虚线，最后一滴液体消失。','两个纯组分端点的凝固温区都缩为一点。']);break}
 case 7:case 9:{
 options('铋占 30%','铋占 50%','铋占 70%')
 const z=[.3,.5,.7][i],start=p===7,t=start?model.liquid(z):model.solid(z)
 const r=(630-t)/360,l=1.45*r/(1+.45*r),s=r/(4-3*r)
 show(lens(z,t,l,s),['总组成 '+P(z),'温度 '+F(t,1)+' ℃','液体含铋 '+P(l),'固体含铋 '+P(s)],['先画总组成的竖线。',start?'由液相线读第一粒晶体出现的温度。':'由固相线读最后一滴消失的温度。',start?'此刻液相组成等于总组成。':'液相线给出消失前一刻残液的极限组成。',start?'横向找到固相线，读初晶组成。':'最后只剩固体，固体组成回到总组成。']);break}
 case 8:{
 slide('两相区降温进度','u')
 const z=.3,t=(1-i)*model.liquid(z)+i*model.solid(z),r=(630-t)/360,l=1.45*r/(1+.45*r),s=r/(4-3*r),h=(l-z)/(l-s)
 show(lens(z,t,l,s),['液相 x = '+F(l,3),'固相 y = '+F(s,3),'0.30 = (1−f)x + f y','f = (x−0.30)/(x−y) = '+P(h)],['同一温度下，右端是液相点。','左端固相点随温度改变。','f 是固体质量份额，列出铋的质量守恒。','两端进度读的是初晶或末滴的极限。']);break}
 case 10:{
 options('充分慢冷','快速冷却')
 const g=seq(5,j=>dot(310,181,134-j*24,i&&j<4?'url(#hatch)':paper,i?1.5:0))+
 dot(310,181,134,'none',2)+seq(4,j=>seq(10,h=>{const w=(h+j*.5)*Math.PI/5;return dot(310+(27+j*29)*Math.cos(w),181+(27+j*29)*Math.sin(w),5,(h*3+2*j)%10<(i?j*2:3)?signal:ink,0)}))
 show(plate('晶粒截面',mark(310,30,i?'晶心与外层存在差异':'晶体内部组成均匀')+g+mark(310,350,'局部示意　/　橙点代表铋')),['从晶心向外观察',i?'晶内扩散不足':'固体内部充分交换',i?'各层保留组成差别':'固液整体接近平衡',i?'可能有低温残液':'可按固相线判断终点'],['先凝固的部分成为晶心。','晶内扩散也需要时间。','表层与液体平衡不代表整粒晶体平衡。','快冷路径还需动力学信息。']);break}
 case 11:{
 options('最低熔点','最高熔点')
 const base=x=>(i?80:20)+(i?-1:1)*180*(x-.5)**2
 const pic=graph('边界相切　/　示意温标','实线为液相线　/　虚线为固相线',0,100,({trace,cross})=>
 trace(x=>base(x)+450*x*(1-x)*(x-.5)**2)+trace(x=>base(x)-450*x*(1-x)*(x-.5)**2,ink,'6 4')+cross(.5,base(.5)))
 show(pic,['内部相切点 w = 0.50','液相组成 = 固相组成','液体 ⇌ 固溶体',i?'最高熔点':'最低熔点'],['本图对称只是为便于观察。','两相区在这里收拢。','固体内部仍是均匀的一个相。','与低共熔点比较，要先数固相数。']);break}
 case 12:{
 options('液','α','β','液+α','液+β','α+β')
 show(partialPlot(0,0,i),['当前相区　'+['液','α','β','液 + α','液 + β','α + β'][i],'相数 P = '+(i<3?1:2),'定压 F = 2 − P + 1','F = '+(i<3?2:1)],['图中橙色字标明所选相区。','一种均匀固溶体只计为一个相。','两个独立组分，压力固定。','三相线内部还可有零自由度的三相平衡。']);break}
 case 13:{
 slide('B 的质量分数','w')
 const q=model.partial(i)
 show(partialPlot(i),['三相线两端 0.15 与 0.78','低共熔液组成 0.41','平台前剩液 '+P(q.liquid),q.liquid>0?'有低共熔平台':'无低共熔平台'],['端点只代表饱和固溶体。','低共熔液同时生成 α 和 β。','在 0.15 和 0.78 之间用对侧臂计算剩液量。','两个端点及其外侧，液体在到达平台前或刚到达时已耗尽。']);break}
 case 14:{
 slide('平台后降温进度','u')
 const a=.15-.09*i,b=.78+.11*i,f=(.25-a)/(b-a)
 const art=graph('低温两固相区　/　示意温标','横轴为 B 的质量分数　/　总组成 0.25',0,44,({series,cross})=>
 series([[.06,0],[.15,44],[.78,44],[.89,0]])+series([[a,44*(1-i)],[b,44*(1-i)]],3.5,signal)+cross(.25,44*(1-i)))
 show(art,['α 相含 B '+P(a),'β 相含 B '+P(b),'β 份额 = (0.25−α)/(β−α)','β 占总质量 '+P(f)],['读左边界，降温时 α 中 B 减少。','读右边界，降温时 β 中 B 增多。','式中 α、β 分别代指各相中 B 的质量分数。','两相组成改变，质量份额也随之改变。']);break}
 case 15:{
 slide('转变进度','u')
 const amt=.09/.20*i
 show(transition(.63),['液体 + β → α','液体占原料 0.20 / 0.38','β 占原料 0.18 / 0.38','已生成 α '+P(amt)],['总组成 0.63。沿竖线冷却，先析出 β。','形成组成 0.52 的 α 时，液体用量取对侧臂。','这里的原料指参与反应的两相，不包括过量部分。','液体先耗尽，最终生成 α 占 45%，其余为 β。']);break}
 case 16:{
 slide('B 的质量分数','w')
 const f=Math.max(0,Math.min((i-.34)/.18,(.72-i)/.20))
 show(transition(i),['液体 0.34　β 0.72','α 组成 0.52','生成 α '+P(f),i===.34?'液体，未发生转变':i===.72?'β，未发生转变':i<.52?'留下液体和 α':i>.52?'留下 α 和 β':'只剩 α'],['先找两个反应物的相点。','生成物在两个反应物之间。','按哪一相先耗尽，选相应的杠杆臂。','两端只有一个相。内部点可在转变温度出现三相共存。']);break}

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
