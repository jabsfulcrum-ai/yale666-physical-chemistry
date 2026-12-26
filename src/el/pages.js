const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EL,modes=["静置","慢搅","快搅"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'表面 / 体相活度比 '+fm(z.f,3)+'　/　阴极超电势 '+fm(z.eta*1000,2)+' mV')
}
function lab(){
 return box(status('观察','极化曲线测定台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="极化曲线测定台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变搅拌强度')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'电流密度由零升至 9 mA/cm²')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('锌阴极，25 ℃，仅模拟浓差极化。锁定静置的终点，再改为快搅，比较界面活度及电势。'))
}

const predictions=[["相同总电流下，改变面积能改变电流密度吗？","能","电流密度等于电流除以工作面积。",4],["充分搅拌能保证所有极化都消失吗？","不能","传质阻力仍可能存在，电荷转移也有速率限制。",8],["放电时阴极电势能因极化而降低吗？","能","阴极相对其平衡值向负方向偏移。",14]]
const quizzes=[["锌阴极表面锌离子活度下降会引起浓差极化。",true,"局部电势随之下降。",6],["塔费尔公式可以直接代入零电流密度。",false,"零的对数没有定义，经验式有适用区间。",12],["电解池和原电池的阳极都发生氧化。",true,"阳极由氧化反应定义，极性随工作方式变化。",15]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("面积 / cm²");const g=graph('I = 18 mA','面积 / cm²','J / (mA/cm²)',2,10,0,10);show(g.draw(g.series(x=>18/x)+g.point(i,18/i),'按有效浸入面积计算'),["J = I / A","I = 18 mA",('A = '+fm(i,1)+' cm²'),('J = '+fm(18/i)+' mA/cm²')],["先用平均电流密度。","保持总电流不变。","改变电极浸入面积。","面积加倍，平均值减半。"]);break}
 case 5:{options(...["阴极","阳极"]);const e=i?.26:.14;show(bars('示例电势',['平衡','工作'],[.2,e],.3,'V',2),["E平 = 0.20 V",('E = '+fm(e)+' V'),(i?'η阳 = E − E平':'η阴 = E平 − E'),"η = 0.06 V"],["两例共用同一平衡值便于比较。","观察偏移方向。","采用教材的正值约定。","偏移幅度相同，方向相反。"]);break}
 case 6:{value("J / (mA/cm²)");const z=model.state(0,i/9);show(polarPlot(0,i),["Zn²⁺ + 2e⁻ → Zn",('a表 / a体 = '+fm(z.f,3)),"ΔE = 0.02958 lg(a表/a体)",('ΔE = '+fm(-z.eta*1000,2)+' mV')],["阴极消耗锌离子。","静置档极限电流密度设为十。","两次能斯特方程相减。","电势偏移为负，阴极超电势取它的相反数。"]);break}
 case 7:{options(...["静置","慢搅","快搅"]);const z=model.state(i,1);show(polarPlot(i,9),[('J限 = '+z.lim+' mA/cm²'),"f = 1 − J / J限",('活度比 f = '+fm(z.f,3)),('η阴 = '+fm(z.eta*1000,2)+' mV')],["电流密度固定为九。","线性传质模型，限于 f 为正。","搅拌增强，表面活度更接近体相。","偏移减小，尚未归零。"]);break}
 case 8:{options(...["浓差极化","电化学极化"]);;show(flow(COPY[p-1].title,[(i?'界面离子供应充分':'体相离子移向界面'),(i?'电子转移有能垒':'表面消耗快于补给'),(i?'需要额外驱动力':'表面活度下降'),"阴极电势降低"],n),[(i?'瓶颈在电荷转移':'瓶颈在传质'),(i?'受材料影响':'受搅拌影响'),(i?'改变界面动力学':'改变扩散层'),"两者可以同时出现"],["分别考察单一因素。","改变条件可以帮助辨别原因。","不能把两种响应混为一谈。","同一个实测变化可能来自多个过程。"]);break}
 case 9:{options(...["工作回路","辅助回路"]);;show(plate('极化测定',rotors(.7)+mark(310,319,i?'参比与工作电极测差压':'工作电极和对电极通电','accent')),[(i?'参比接左端':'电源和调节电阻'),(i?'锌极接右端':'电流计串联'),(i?'ΔE = E锌 − E参':'J = I / A'),(i?'E锌 = ΔE + E参':'固定 J 再读电势')],["两条回路共用待测电极。","工作电流不经参比支路。","注意测量端子的顺序。","逐点测量，得到一组电流密度和电势。"]);break}
 case 10:{value("J / (mA/cm²)");const z=model.state(0,i/9);show(polarPlot(0,i),["E参 = 0.2410 V",('ΔE = '+fm(z.E-.241,5)+' V'),('E锌 = '+fm(z.E,5)+' V'),('η阴 = '+fm(z.eta*1000,2)+' mV')],["取饱和甘汞电极。","用模型生成相对读数。","加上参比电势。","平衡值取 −0.7620 V。"]);break}
 case 11:{value("J / (mA/cm²)");const z=model.state(1,i/9);show(polarPlot(1,i),[('J = '+fm(i,1)+' mA/cm²'),"E平 = −0.762 V",('E阴 = '+fm(z.E,5)+' V'),('η阴 = '+fm(z.eta*1000,2)+' mV')],["切到慢搅档，改变横坐标。","从零电流处读基线。","读当前曲线上的纵坐标。","取基线减去当前值。"]);break}
 case 12:{value("lg J");const f=x=>.08+.12*x,g=graph('氢超电势示例','lg[J / (mA/cm²)]','η / V',0,2,0,.4);show(g.draw(g.series(f)+g.point(i,f(i)),'仅演示塔费尔区'),["η = a + b lg J",('J = '+fm(10**i,1)+' mA/cm²'),('b lg J = '+fm(.12*i,3)+' V'),('η = '+fm(f(i),3)+' V')],["以所选单位的电流密度数值取对数。","横坐标增一，电流密度变为十倍。","b 是经验斜率。","再加上所选截距。"]);break}
 case 13:{value("相对电流密度");const x=Math.sqrt(i);show(twoPoles(0,i),[('E阳 = '+fm(.9+.2*x,3)+' V'),('E阴 = '+fm(-.1-.15*x,3)+' V'),"V = E阳 − E阴",('V = '+fm(1+.35*x,3)+' V')],["阳极向正方向偏。","阴极向负方向偏。","正极在上方。","电压差增加，电解输入增加。"]);break}
 case 14:{value("相对电流密度");const x=Math.sqrt(i);show(twoPoles(1,i),[('E阴 = '+fm(.9-.15*x,3)+' V'),('E阳 = '+fm(-.1+.2*x,3)+' V'),"U = E阴 − E阳",('U = '+fm(1-.35*x,3)+' V')],["阴极仍向负方向偏。","阳极仍向正方向偏。","这次阴极是正极。","两极靠近，输出电压差减小。"]);break}
 case 15:{options(...["电解池","原电池"]);;show(twoPoles(i,1),["η阳 = 0.20 V","η阴 = 0.15 V",(i?'U = 1.00 − 0.35':'V = 1.00 + 0.35'),(i?'输出 0.65 V':'输入 1.35 V')],["两种状态都用同一组假定幅度。","两项相加为 0.35 V。","看清正负极再相减。","此处忽略两极之间的欧姆压降。"]);break}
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
