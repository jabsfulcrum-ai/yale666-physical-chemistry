const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EF,modes=["标准","待测甲","待测乙"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'检测支路　/　'+(Math.abs(z.delta)<1e-7?'零位':z.delta>0?'正偏，向右移触点':'反偏，向左移触点'))
}
function lab(){
 return box(status('观察','对消式电位差计',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="对消式电位差计"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择接入检流计的电池')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'触点位置占滑线全长的比例')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('先用标准电池找零，再换待测电池。锁定可保留前一次读数。零点可在推演中精确定位。'))
}

const predictions=[
 ['只要可以充电，就能保证热力学可逆吗？','不能','充电时仍可能有电阻和极化损失。',5],
 ['检测支路没有电流时，滑线上还能有电流吗？','能','工作电池仍维持滑线上的电势梯度。',12],
 ['在同一梯度下，零位更靠右能说明电动势更大吗？','能','平衡时电动势与 AB 长度成正比。',14]]
const quizzes=[
 ['没有液体接界的单液电池一定可逆。',false,'还须检查两极的反应能否逆转。',9],
 ['对消时，检流计两端的电势差为零。',true,'待测电池与选中的滑线段恰好对消。',12],
 ['待测段比标准段短，待测电动势就应乘以标准段与待测段之比。',false,'用标准电动势乘以待测长度与标准长度之比。',14]]
const controlsByScene={4:'loss',5:'rev',6:'zn',7:'bridge',8:'sign',9:'acid',10:'west',11:'load',12:'wire',13:'refcell',14:'sample',15:'drift'}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{
 value('电功损耗 / %')
 const w=237.129*(1-i/100)
 show(bars('氢氧电池',['焓降','上限','输出'],[285.83,237.129,w],300,'kJ/mol',2),['ΔH = −285.830 kJ/mol','ΔG = −237.129 kJ/mol','η = ΔG / ΔH ≈ 82.96%','η实 ≈ '+fm(100*w/285.83)+'%'],['生成一摩尔液态水。','可逆时最多输出 237.129 kJ 电功。','直接转化为电功，不经热机循环。','用上限乘以扣除损耗后能保留的比例。']);break}
 case 5:{
 options('反应','能量','接界')
 const t=[['两极反应能反向','放电产物参与充电','逐极检查计量','化学可逆'],['外电压接近电动势','I → 0','系统和环境可复原','热力学可逆'],['两液接触','离子自发扩散','存在不可逆性','须排除接界影响']][i]
 show(flow('逐项核对',t,n),t,[['先看每一极。','反向通电时换一种反应不算逆转。','两极同时满足条件。','这是必要条件。'],['减小驱动电流的差压。','两电极各自接近平衡。','能量损失也要趋于零。','大电流充放电不满足此条件。'],['两侧组成不同。','扩散可以在断路时发生。','仅让外电流趋零还不够。','近似处理时应说明忽略了什么。']][i]);break}
 case 6:{
 options('放电','理想充电')
 show(cell(i),i?['Cu → Cu²⁺ + 2e⁻','Zn²⁺ + 2e⁻ → Zn','Cu + Zn²⁺ → Cu²⁺ + Zn','反应方向反转']:['Zn → Zn²⁺ + 2e⁻','Cu²⁺ + 2e⁻ → Cu','Zn + Cu²⁺ → Zn²⁺ + Cu','转移电子数 z = 2'],['阳极发生氧化。','阴极发生还原。','约去两边相同的电子。',i?'外源驱动，暂不考虑副反应。':'按写出的反应式计。']);break}
 case 7:{
 options('液接界','盐桥','单液')
 const t=[['Zn │ ZnSO₄','ZnSO₄ ┊ CuSO₄','CuSO₄ │ Cu','有离子扩散'],['Zn │ ZnSO₄','ZnSO₄ ‖ CuSO₄','CuSO₄ │ Cu','减小液接电势'],['Pt │ H₂ │ HCl','HCl │ AgCl │ Ag','共用 HCl 溶液','无两液接界']][i]
 show(flow('从左到右',t,n),t,['从左极开始。',i===2?'右极含氯化银固体。':'观察两液之间的符号。',i===2?'两极浸入同一电解质。':'以铜极结束。','还需分别判断化学可逆性与操作条件。']);break}
 case 8:{
 options('锌在左','铜在左')
 const a=i?.34:-.76,b=i?-.76:.34
 show(flow('左右按图式确定',[i?'Cu 在左':'Zn 在左',i?'Zn 在右':'Cu 在右','右极减左极',i?'逆向需外界驱动':'正向可自发放电'],n),['E_L = '+fm(a)+' V','E_R = '+fm(b)+' V','E = E_R − E_L','E = '+fm(b-a)+' V'],['两极使用同一参照。','不把正负号去掉。','按还原电势相减。','图式反写后电动势变号。']);break}
 case 9:{
 options('放电','反向通电')
 show(flow('稀硫酸中',[i?'铜溶解':'锌溶解',i?'锌极析氢':'铜极析氢','两次都产生氢气','不能恢复原状'],n),[i?'Cu → Cu²⁺ + 2e⁻':'Zn → Zn²⁺ + 2e⁻','2H⁺ + 2e⁻ → H₂',i?'Cu + 2H⁺ → Cu²⁺ + H₂':'Zn + 2H⁺ → Zn²⁺ + H₂','不具化学可逆性'],['先找金属失电子的一极。','析氢位置改变了。','按教材所列电极过程相加。','反向时没有把锌离子还原成锌。']);break}
 case 10:{
 options('负极','正极')
 show(west(i),[i?'Hg₂SO₄ 与 Hg':'Cd 汞齐，w = 0.125',i?'Hg₂SO₄ + 2e⁻':'Cd → Cd²⁺ + 2e⁻',i?'→ 2Hg + SO₄²⁻':'Cd²⁺ + SO₄²⁻ + 8/3 H₂O',i?'转移 2e⁻':'→ CdSO₄·8/3 H₂O'],['饱和型以硫酸镉溶液连通。','按放电方向写反应。','左右相加时约去电子和硫酸根。','总反应消耗镉、硫酸亚汞和水，生成汞与水合硫酸镉。']);break}
 case 11:{
 value('电流 / mA')
 const g=graph('内阻模型','I / mA','端电压 / V',0,100,.9,1.1),v=1.1-.002*i
 show(g.draw(g.series(x=>1.1-.002*x)+g.point(i,v),'忽略极化'),['E = 1.10 V','I r = '+fm(.002*i,3)+' V','U = E − I r','U = '+fm(v,3)+' V'],['电池向外供电。','毫安换成安再乘内阻。','内阻占去一部分电势差。','电流趋零时，端电压趋于电动势。']);break}
 case 12:{
 value('AB / cm')
 const z=model.state(2,i/100)
 show(wirePlate(2,i/100),['E = 0.850 V','U = '+fm(z.U,3)+' V','E − U = '+fm(z.delta,3)+' V',z.delta===0?'I_G = 0':z.delta>0?'向右移 B':'向左移 B'],['待测乙的示例值。','每厘米压降 0.017 V。','用差压看检流计偏转方向。','只有检测支路在对消时无电流。']);break}
 case 13:{
 options(...modes)
 const e=model.state(i,0).E
 show(wirePlate(i,e/1.7),['I_G = 0','U = '+fm(e,4)+' V','L = '+fm(e/.017,4)+' cm','U / L = 0.017 V/cm'],['模拟精确调零后的状态。','支路中电势变化相抵。','读出零点到 A 的距离。','工作电流不变，均匀滑线的梯度相同。']);break}
 case 14:{
 options('待测甲','待测乙')
 const e=model.state(i+1,0).E
 show(bars('两次零位',['标准','待测'],[1.0186/.017,e/.017],70,'cm',3),['E_N = k AB′','E_X = k AB','E_X = E_N AB / AB′','E_X = '+fm(e,4)+' V'],['已知标准为 1.0186 V。','两次共用同一梯度。','将两式相除。','长度较长的一段对应较大的电动势。']);break}
 case 15:{
 options('电流稳定','电流增大 5%')
 const r=i?1.05:1,l=50/r
 show(bars('待测乙零位',['原位置','新位置'],[50,l],55,'cm',3),['k′ / k = '+fm(r),'AB = '+fm(l,3)+' cm','旧梯度读数 '+fm(.85/r,4)+' V',i?'偏低 '+fm(100*(1-1/r))+'%':'误差为零'],['假定滑线电阻不变。','新梯度越大，同一电动势需要的长度越短。','误用旧梯度乘以新长度。','只考察梯度漂移这一项。']);break}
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
