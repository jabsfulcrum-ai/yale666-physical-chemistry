const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EM,modes=["pH5","pH6","pH7"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'pH = '+z.pH+'　/　'+(Math.abs(z.EH-z.EZn)<.000005?'两条候选线接近重合':z.EH>z.EZn?'氢的候选电势较高':'锌的候选电势较高'))
}
function lab(){
 return box(status('观察','阴极析出顺序仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="阴极析出顺序仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','比较不同的假设酸度')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+btn('交点','phase:'+model.state(S.amount,0).crossing)+'</div>'+slider('phase',0,1,.0001,'氢超电势从零增加到 0.700 V')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('选择 pH 7 对应教材近似。横向调节氢超电势，观察两条候选电势的高低变化，不表示两者的生成速率。'))
}

const predictions=[["阴极能先发生极化后电势较高的还原反应吗？","能","向负方向移动时先到较高的一条线。",6],["可以不看阳极材料只用电解液判断反应吗？","不能","阳极可能参与反应。",8],["析氢超电势能让原本优先的反应发生交换吗？","能","原题中修正后的氢电势低于锌电势。",11]]
const quizzes=[["比较阴极反应时，超电势按正值约定应从平衡电势中减去。",true,"阴极极化使还原电势更负。",5],["原题氢超电势为 0.7 V 时，析氢的候选电势高于析锌。",false,"约 −1.1143 V 低于 −0.7620 V。",11],["几种反应并行时，仅凭候选电势先后不能确定产物比例。",true,"还需要分电流等信息。",14]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["阴极","阳极"]);;show(flow(COPY[p-1].title,["先看溶液中的离子","再看水与酸碱介质","核对电极材料","配平并比较"],n),[(i?'2Cl⁻ → Cl₂ + 2e⁻':'Zn²⁺ + 2e⁻ → Zn'),(i?'2H₂O → O₂ + 4H⁺ + 4e⁻':'2H⁺ + 2e⁻ → H₂'),(i?'Ag → Ag⁺ + e⁻':'Fe³⁺ + e⁻ → Fe²⁺'),(i?'候选氧化反应':'候选还原反应')],["这里列举不同体系中的可能反应。","水也可能提供反应物。","并非所有反应都在一杯溶液里同时发生。","下一步要统一参照和条件。"]);break}
 case 5:{options(...["阴极","阳极"]);;show(ranking(i),["E平 = 0.20 V","η = 0.08 V",(i?'E阳 = E平 + η':'E阴 = E平 − η'),(i?'E阳 = 0.28 V':'E阴 = 0.12 V')],["用同一个平衡值演示方向。","超电势取大小。","图中另给一组候选线表示扫描方向。","阴极向负，阳极向正。"]);break}
 case 6:{options(...["阴极","阳极"]);;show(ranking(i),[(i?'候选 A　0.86 V':'候选 A　−0.21 V'),(i?'候选 B　1.14 V':'候选 B　−0.56 V'),(i?'取两者较低值':'取两者较高值'),"先遇到 A"],["只看同一个电极上的反应。","沿图中箭头移动。","先遇到所需偏移较小的一条线。","两种扫描方向相反。"]);break}
 case 7:{options(...["盐酸","加铁盐"]);;show(flow(COPY[p-1].title,["铂作阴极","先列析氢反应","查有无更高的还原电势","按教材给定条件排序"],n),["2H⁺ + 2e⁻ → H₂",(i?'Fe³⁺ + e⁻ → Fe²⁺':'没有三价铁'),(i?'铁离子还原门槛较高':'按给定条件考虑析氢'),(i?'先生成 Fe²⁺':'阴极析氢')],["铂作为电子导体。","加入铁盐后增加一个候选。","比较修正后的电势数值。","高电压下仍可能有其他反应。"]);break}
 case 8:{options(...["铂阳极","银阳极"]);;show(flow(COPY[p-1].title,["硝酸银溶液","判断阳极是否可溶","比较氧化所需电势","从较低者开始"],n),["2H₂O → O₂ + 4H⁺ + 4e⁻",(i?'Ag → Ag⁺ + e⁻':'铂不参加反应'),(i?'银溶解门槛较低':'水被氧化'),(i?'阳极生成银离子':'阳极析氧')],["水的氧化也可用氢氧根写。","只有银阳极才有银自身的溶解。","材料会改变反应与超电势。","结果限于所举条件。"]);break}
 case 9:{options(...["题设","活度降至十分之一"]);const a=i?.1:1;show(flow(COPY[p-1].title,["写锌的还原式","取纯锌活度为一","用锌离子活度修正","忽略锌超电势"],n),["Zn²⁺ + 2e⁻ → Zn","E平 = E° + 0.02958 lg a",('a(Zn²⁺) ≈ '+fm(a,1)),('E锌 = '+fm(-.762+.02958*Math.log10(a),5)+' V')],["两摩尔电子。","25 ℃ 下按常用对数表示。","原题取一，对照档为假设值。","下一幕恢复原题的锌线。"]);break}
 case 10:{value("pH");const f=x=>-.05916*x-phterm,g=graph('101.325 kPa','pH','氢平衡电势 / V',5,7,-.45,-.25);show(g.draw(g.series(f)+g.point(i,f(i)),'只看平衡值'),["2H⁺ + 2e⁻ → H₂","p / p° = 1.01325","E平 = −0.05916 pH − 0.000169",('E平 = '+fm(f(i),4)+' V')],["标准氢电极电势为零。","气压修正项保留到计算结束。","上式单位为伏，常数略作舍入。","原题为 pH 七，约 −0.4143 V。"]);break}
 case 11:{value("氢超电势 / V");const z=model.state(2,i/.7);show(competition(2,i),["E氢平 ≈ −0.4143 V",('E氢 = '+fm(z.EH,5)+' V'),"E锌 = −0.7620 V",(Math.abs(z.EH-z.EZn)<.00005?'接近并列，细看交点':z.EH>z.EZn?'优先析氢':'优先析锌')],["氢气按大气压力取值。","从氢平衡电势减去超电势。","题中忽略锌的超电势。","在 0.7 V 时氢线约为 −1.1143 V，锌线更高。"]);break}
 case 12:{value("pH");const e=-.05916*i-phterm;show(threshold(i),["E氢平 − η临 = E锌","η临 = E氢平 − E锌",('η临 = '+fm(e+.762,5)+' V'),"超过临界值，锌优先"],["令两者处于同一位置。","移项求所需析氢超电势。","临界值用未舍入的平衡电势计算。","这一结论建立在析锌超电势忽略的前提下。"]);break}
 case 13:{options(...["看阴极","看阳极"]);;show(ranking(i),["E阴 = −0.21 V","E阳 = 0.86 V","V分解 ≈ E阳 − E阴","V分解 ≈ 1.07 V"],["较高的候选还原电势。","较低的阳极门槛。","两值都已作极化修正。","实际带载电压还要考虑欧姆压降。"]);break}
 case 14:{options(...["材料","溶液","电流"]);;show(flow(COPY[p-1].title,["列出候选反应","用活度修正平衡值","用超电势修正工作值","按实际条件重新排序"],n),[(['电极材料变化','溶液组成变化','电流密度变化'][i]),(['反应路径可能增加','电极附近活度改变','极化程度改变'][i]),(['如银阳极溶解','如三价铁引入','如析氢门槛变化'][i]),"优先反应可能改变"],["一次只改变一种条件作比较。","回到相应的影响因素。","选择同一参比再比较。","有并行反应时还要分析电流效率。"]);break}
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
