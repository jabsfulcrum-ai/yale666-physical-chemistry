const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EK,modes=["5Ω","10Ω","20Ω"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'电阻 '+z.R+' Ω　/　'+(z.V<=1.67?'低于或刚到外推起点':z.I>=60?'示意平台':'近似直线区'))
}
function lab(){
 return box(status('观察','分解电压测定仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="分解电压测定仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变等效电阻')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'外加电压从零升至 2.5 V')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('用硫酸水溶液演示电解水。折线模型忽略起始微电流，取 1.67 V 为外推截距，60 mA 平台仅作示意。'))
}

const predictions=[["低于持续电解的外推电压时，能测到小电流吗？","能","产物扩散可伴随少量补充反应。",7],["给定电阻并测出直线段，能外推电压轴截距吗？","能","用电流趋零的直线延长线读数。",9],["提高电压能保证电流无限线性增加吗？","不能","传质等因素可能限制电流。",11]]
const quizzes=[["电压表应串联在槽的供电支路。",false,"要并联在槽两端。",4],["在截距相同的折线模型中减小电阻，直线段更陡。",true,"电流对电压的斜率与电阻成反比。",10],["消除欧姆压降就一定没有电极极化。",false,"两种损失的来源不同。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["电压表","电流计"]);;show(circuit(i),[(i?'G 串联':'V 并联'),(i?'读槽电流':'读槽端电压'),"阳极接正端","阴极接负端"],["图中电源表示可调输出。","理想电压表支路电流可忽略。","电源从阳极抽走电子。","电源向阴极提供电子。"]);break}
 case 5:{options(...["盐酸","电解水"]);;show(plate('气体种类',vessel(40,i)+mark(310,321,'氢气与另一种气体体积比　'+(i?'2∶1':'1∶1'))),["2H⁺ + 2e⁻ → H₂",(i?'H₂O → ½O₂ + 2H⁺ + 2e⁻':'2Cl⁻ → Cl₂ + 2e⁻'),(i?'H₂O → H₂ + ½O₂':'2H⁺ + 2Cl⁻ → H₂ + Cl₂'),(i?'氢氧比为二比一':'氢氯比为一比一')],["阴极发生还原。","阳极发生氧化。","按两摩尔电子配平。","同温同压且不计气体溶解。"]);break}
 case 6:{options(...["电解","反向电池"]);;show(backEMF(i),[(i?'H₂ → 2H⁺ + 2e⁻':'2H⁺ + 2e⁻ → H₂'),(i?'Cl₂ + 2e⁻ → 2Cl⁻':'2Cl⁻ → Cl₂ + 2e⁻'),(i?'H₂ + Cl₂ → 2H⁺ + 2Cl⁻':'2H⁺ + 2Cl⁻ → H₂ + Cl₂'),"两种推动方向相反"],["先看氢电极。","再看氯电极。","合并两个半反应。","外加电压必须克服反向的推动力。"]);break}
 case 7:{options(...["初始","扩散"]);;show(flow(COPY[p-1].title,["生成少量产物","反电动势上升","产物从表面扩散","微小电流补充产物"],n),[(i?'表面附近浓度降低':'表面附近产物积累'),(i?'反电动势略减':'反电动势增大'),"净驱动力很小","I 接近零"],["还没有稳定的可见气泡。","产物活度影响反电动势。","接近抵消时净反应很慢。","不能据此断言绝对无电流。"]);break}
 case 8:{options(...["盐酸","电解水"]);const e=i?1.23:1.37;show(bars('教材表中理论值',['盐酸','水'],[1.37,1.23],1.6,'V',2,i),["ΔᵣG电解 ＞ 0","ΔᵣG电解 = z F E反","V理论 = E反",('V理论 = '+fm(e)+' V')],["非自发电解需要外界供能。","用自发逆反应的电动势表示。","可逆时净电流趋于零。","按表列条件比较。"]);break}
 case 9:{value("电压 / V");const z=model.state(1,i/2.5);show(onset(1,i),["I = (V − V_D) / R",('I = '+fm(z.I,2)+' mA'),"V_D = V − I R","V_D = 1.67 V"],["选择十欧姆档的线性区间。","把安培换成毫安。","乘以电阻前还原为安培。","从不同点外推，截距相同。"]);break}
 case 10:{options(...["5 Ω","10 Ω","20 Ω"]);const z=model.state(i,.76);show(onset(i,1.9),["V − V_D = 0.23 V",('R = '+z.R+' Ω'),('I = '+fm(z.I,1)+' mA'),('斜率 '+fm(1000/z.R,1)+' mA/V')],["所选电压高于截距。","切换等效电阻。","三档都处于上升段。","电阻减小，斜率增大。"]);break}
 case 11:{value("电压 / V");const z=model.state(0,i/2.5);show(onset(0,i),[('直线预测 '+fm((i-1.67)*200,1)+' mA'),"示意上限 60 mA",('受限后 '+fm(z.I,1)+' mA'),(z.I>=60?'进入平台':'未到平台')],["取五欧姆档。","此处用硬上限简化平滑过渡。","取两数中较小者。","平台起点在 1.97 V，别将它当作分解电压。"]);break}
 case 12:{value("表中编号");const [salt,c,g,v,e]=table710[i-1];show(bars(salt+'　'+c+' mol/L',['实验','理论'],[v,e],2.2,'V',2),[('产物 '+g),('实验 '+fm(v)+' V'),('理论 '+fm(e)+' V'),('差值 '+fm(v-e)+' V')],["室温，铂电极。","按教材实验列读取。","按教材理论列读取。",(i===1?'此行实验值低于理论列，照录并提示核查条件。':'比较两列，不能把全部差值都算成欧姆压降。')]);break}
 case 13:{value("电流 / mA");const ir=.005*i,eta=.44*Math.sqrt(i/30);show(bars('电压分项',['理论','极化','欧姆'],[1.23,eta,ir],1.3,'V',3),["V理论 = 1.23 V",('两极极化 '+fm(eta,3)+' V'),('IR = '+fm(ir,3)+' V'),('V = '+fm(1.23+eta+ir,3)+' V')],["水分解的可逆限值。","另设两极总极化与电流平方根成正比，只演示加和。","等效电阻设为五欧姆。","有限电流时要把各项相加。"]);break}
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
