const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EG,modes=["银氯电池","零温度系数","正温度系数"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'定压　/　dE/dT = '+fm(z.slope*1000,3)+' mV/K　/　'+(z.Q<0?'放热':z.Q>0?'吸热':'无热交换'))
}
function lab(){
 return box(status('观察','恒温电池测量台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="恒温电池测量台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','切换电动势的温度系数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'恒温浴温度由 15 ℃ 扫至 35 ℃')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('比较相同温度下的三个斜率。后两档是假想对照，热量为该温度下可逆反应的计算值。'))
}

const predictions=[
 ['只知道可逆电动势和转移电子数，能算反应吉布斯函数变吗？','能','按反应式使用 −zFE。',5],
 ['电池向外输出电功时也能吸热吗？','能','温度系数为正时可逆放电吸热。',8],
 ['反应计量数减半能让同一电池电动势减半吗？','不能','反应商对数和电子转移数同时减半。',16]]
const quizzes=[
 ['电动势的温度系数为负，摩尔反应熵变也为负。',true,'熵变等于 zF 乘以定压温度系数。',6],
 ['可逆电池恒温恒压放电的反应热一定等于焓变。',false,'电功也参加能量交换。',11],
 ['总反应达到化学平衡时，标准电动势一定为零。',false,'平衡时当前电动势为零，标准值取决于平衡常数。',14]]
const controlsByScene={4:'charge',5:'emf',6:'sl',7:'temperature',8:'mode',9:'environment',10:'silver',11:'work',12:'quotient',13:'logq',14:'logk',15:'eq',16:'basis',17:'extent'}
function contents(p,i,n,options,value,show){
 const r=8.314*298.15/96485,w=96.485*1.136,h=w-model.state(0,.5).Q
 switch(p){
 case 4:{
 value('反应进度 / mol')
 show(bars('每摩尔反应转移一摩尔电子',['1 mol','当前'],[96485,i*96485],96485,'C',1),['z = 1','Q = z F ξ = '+fm(i*96485,1)+' C','dQ = z F dξ','δW′ = −z F E dξ'],['以生成一摩尔 AgCl 为基准。','每摩尔电子对应 96 485 C。','取一个很小的反应进度变化。','电动势可能随进度改变，用微分写电功。']);break}
 case 5:{
 value('电动势 / V')
 const g=graph('z = 1','E / V','ΔG / (kJ/mol)',-1.2,1.2,-120,120)
 show(g.draw(g.series(x=>-96.485*x)+g.point(i,-96.485*i),i>0?'正向自发':i<0?'逆向自发':'总反应平衡'),['dG = δW′','dG = −z F E dξ','ΔᵣG = (∂G/∂ξ)　定温定压','ΔᵣG = '+fm(-96.485*i,2)+' kJ/mol'],['恒温恒压，只有可逆电功这一种非体积功。','代入电功微分。','在这个电池状态下对进度求偏导。','每摩尔反应有 ΔᵣG = −zFE。']);break}
 case 6:{
 options(...modes)
 const s=model.state(i,.5).slope
 show(slopePlot(i,25),['∂ΔᵣG/∂T = −ΔᵣS','−z F ∂E/∂T = −ΔᵣS','∂E/∂T = '+fm(1000*s,3)+' mV/K','ΔᵣS = '+fm(96485*s,1)+' J/(mol·K)'],['定压、组成不变。','把吉布斯函数变换成电动势。','比较相邻温度点得到斜率。','斜率换回 V/K 再乘 zF，取 z = 1。']);break}
 case 7:{
 value('温度 / ℃')
 const z=model.state(0,(i-15)/20)
 show(slopePlot(0,i),['ΔᵣH = ΔᵣG + T ΔᵣS','ΔᵣG = '+fm(-96.485*z.E,3)+' kJ/mol','T ΔᵣS = '+fm(z.Q,3)+' kJ/mol','ΔᵣH = '+fm(z.Q-96.485*z.E,3)+' kJ/mol'],['由 G = H − TS 得到。','电动势随温度改变。','T = '+fm(z.T)+' K，熵变取 zF 乘斜率。','也可写作 zF 乘以温度与斜率的乘积减去 zFE。']);break}
 case 8:{
 options(...modes)
 const z=model.state(i,.5)
 show(energy(i),['Qᵣ = T ΔᵣS','ΔᵣS = z F ∂E/∂T','Qᵣ = '+fm(z.Q,1)+' kJ/mol',['电池放热','没有热交换','电池吸热'][i]],['这里 Qᵣ 指每摩尔反应的可逆热。','斜率在定压下测定。','取 298.15 K。','由热量的符号判断。']);break}
 case 9:{
 options('放热','吸热')
 const z=model.state(i*2,.5)
 show(energy(i*2),['ΔᵣH = W′ + Qᵣ','W′ = −109.6 kJ/mol','ΔᵣH = '+fm(z.Q-w,1)+' kJ/mol','η = '+fm(w/(w-z.Q)*100,1)+'%'],['恒压下计入电功。','由相同的电动势算出。','热量按进入系统为正。',i?'额外的能量来自环境热量。':'输出功小于焓降。']);break}
 case 10:{
 options('半反应','代入数据')
 show(slopePlot(0,25),i?['z = 1，E = 1.136 V','ΔᵣG = −109.6 kJ/mol','∂E/∂T = −0.595 mV/K','ΔᵣS = −57.4 J/(mol·K)']:['Ag + Cl⁻ → AgCl + e⁻','½ Cl₂ + e⁻ → Cl⁻','Ag + ½ Cl₂ → AgCl','z = 1'],i?['每摩尔反应对应一摩尔电子。','乘以负的法拉第常数。','温度每升一开尔文，电动势约降低 0.595 mV。','按每摩尔反应计。']:['左极银被氧化。','右极氯气被还原。','消去电子和氯离子。','切到代入数据，求出热力学量。']);break}
 case 11:{
 options('直接反应','可逆放电','核对效率')
 const q=i?h-w:h
 show(bars('向外释放的能量',['焓降','热量','电功'],[h,q,i?w:0],130,'kJ/mol',1,i===2?2:1),['ΔᵣH = −126.7 kJ/mol','W′ = '+fm(i?-w:0,1)+' kJ/mol','Q = '+fm(-q,1)+' kJ/mol',i?'η = 86.5%':'无电功输出'],['由 ΔᵣG 与 TΔᵣS 相加。','电功由所走的路径决定。','从焓变中减去电功。','用电功输出除以焓降。']);break}
 case 12:{
 options('实际气体','溶液','锌铜电池')
 const t=[['a = f / p°','f 为组分逸度','J = ∏ exp(νᵢ ln aᵢ)','低压时 f ≈ pᵢ'],['反应物 ν 为负','生成物 ν 为正','J = ∏ exp(νᵢ ln aᵢ)','ΔᵣG = ΔᵣG° + RT ln J'],['Zn + Cu²⁺ → Zn²⁺ + Cu','a(Zn) = a(Cu) = 1','J = a(Zn²⁺) / a(Cu²⁺)','ΔᵣG = ΔᵣG° + RT ln J']][i]
 show(flow('写出反应商',['选定反应方向','确定标准态','计量数作指数','取自然对数'],n),t,['各项活度都无量纲。','气体以标准压力为基准。','正指数在分子，负指数移入分母。','标准态贡献与组成贡献分开计算。']);break}
 case 13:{
 value('ln J')
 show(nernst(i),['ΔᵣG = ΔᵣG° + RT ln J','−zFE = −zFE° + RT ln J','E = E° − RT ln J / (zF)','E = '+fm(1.1-r*i/2,5)+' V'],['这是化学反应等温方程。','两项吉布斯函数变都用相应电动势表示。','除以负的 zF，注意修正项的符号。','当反应商为一时，对数项为零。']);break}
 case 14:{
 value('ln K°')
 const g=graph('298.15 K　/　z = 1','ln K°','E° / V',-4,4,-.12,.12)
 show(g.draw(g.series(x=>r*x)+g.point(i,r*i),'K° = '+fm(Math.exp(i),4)),['E = 0，J = K°','ΔᵣG° = −RT ln K°','E° = RT ln K° / (zF)','E° = '+fm(r*i,5)+' V'],['总反应达到平衡。','从等温方程中移项。','标准态的吉布斯函数变也等于 −zFE°。','反过来，已知标准电动势也能求平衡常数。']);break}
 case 15:{
 options('J 小','J = K°','J 大')
 const x=(i-1)*2,g=graph('z = 1','ln(J / K°)','E / V',-3,3,-.08,.08)
 show(g.draw(g.series(x=>-r*x)+g.point(x,-r*x),'298.15 K'),['E° = RT ln K° / F','E = RT ln(K° / J) / F','E = '+fm(-r*x,4)+' V',['正向反应自发','总反应平衡','逆向反应自发'][i]],['按一电子反应计算。','两项对数相减。','横轴的分子和分母与公式恰好相反。','开路不是总反应平衡的充分条件。']);break}
 case 16:{
 options('原式','式子减半')
 const j=i?2:4,z=i?1:2
 show(bars('缩放前后',['原式','半式'],[Math.log(4)/2,Math.log(2)],.8,'ln J / z',4,i),['z = '+z,'J = '+j,'ln J / z = '+fm(Math.log(j)/z,4),'E = '+fm(1.10-r*Math.log(j)/z,5)+' V'],['原式消耗一摩尔锌。','计量数减半，反应商开平方。','分子和分母按相同倍数改变。','以 298.15 K、E° = 1.10 V 演示。']);break}
 case 17:{
 options('原式','式子减半')
 const v=1.10-r*Math.log(2),z=i?1:2
 show(bars('吉布斯函数下降量',['原式','半式'],[2*96.485*v,96.485*v],220,'kJ/mol',2,i),['E = '+fm(v,5)+' V','z F = '+(96485*z)+' C/mol','ΔᵣG = '+fm(-z*96.485*v)+' kJ/mol','消耗 Zn '+fm(z/2,1)+' mol'],['沿用上一幕的组成。','每摩尔反应对应的电量不同。','摩尔反应吉布斯函数变随计量数缩放。','末行按一摩尔所写反应计。']);break}
 }
}

const keyFor=p=>controlsByScene[p]
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],title=COPY[p-1].en
 let art,rows,extra,notes
 const show=(graphic,terms,expl)=>{art=graphic;rows=terms;notes=expl}
 const options=(...labels)=>extra='<div class="va-labels">'+choice(labels.map((text,j)=>[j,text]),k,i)+'</div>'
 const value=label=>extra=param(k,label,10**-limits[k][2])
 contents(p,i,n,options,value,show)
 const pretty=s=>s.replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   const unit=/^(Pa|kPa|bar|J|kJ|mol|kg|K|m|m³|L|N|W|s|Hz|S|pH|ln|exp|THz)$/.test(v)
   const term=unit?'<span class="u">'+v+'</span>':pretty(v)
   return j===n?seg(v+count,term):term
  }).join('')
  return mathBlock(row.length>19?'<span class="'+(row.length>31?'eq-tiny':row.length>25?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
