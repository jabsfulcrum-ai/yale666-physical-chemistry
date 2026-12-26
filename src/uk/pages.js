const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UK,modes=["极限2倍","极限4倍","极限6倍"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'干体积 10 cm³　/　体积增量 '+fm(z.V-10,2)+' cm³')
}
function lab(){
 return box(status('观察','凝胶溶胀测量台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="凝胶溶胀测量台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选定有限溶胀终值')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'从干态走到设定终值')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('定截面示意，装置只表现高度变化。橙色节点数不变，进程不表示真实时间。右表读总体积与干体积之比。'))
}

const predictions=[["加少量盐，能保证高分子立即析出吗？","不能","水化层仍可能保护高分子。",4],["受扰后变稀、静置又恢复，能是触变现象吗？","能","受扰时结构被破坏，静置后可以重建。",9],["体积达到原来的四倍，能说增加了四倍吗？","不能","减去原有体积，增量只有三个初始体积。",12]]
const quizzes=[["盐析与胶凝描述的是同一个过程。",false,"一个降低溶解稳定性，一个形成贯通网络。",7],["脱水收缩后凝胶本体缩小，可见液相析出。",true,"溶剂由网络内部移向外部。",10],["只要有交联网络，在任意溶剂中都能显著溶胀。",false,"还取决于凝胶与溶剂的亲和力。",14]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["少量盐","大量盐"]);;show(flow(COPY[p-1].title,["水化高分子链","加入电解质",(i?'离子强烈水化':'水化保护尚在'),(i?'链可能析出':'仍可能留在溶液中')],n),["盐离子可结合水",(i?'水化层减弱':'水化层仍充分'),(i?'链间更易接近':'链仍可分散'),(i?'可能盐析':'未必盐析')],["区分带电和水化。","浓度取决于体系。","看溶剂化作用。","不能照搬普通溶胶的阈值。"]);break}
 case 5:{options(...["柠檬酸钠","硫酸钠","氯化钠"]);;show(saltUK(i),[(['柠檬酸钠','硫酸钠','氯化钠'][i]),('起始浓度 '+[.56,.8,3.62][i]),"单位 mol/dm³",(['所需最低','三者居中','三者最高'][i])],["相同蛋白质。","查原表。","这里体积用升。","限所选三种盐。"]);break}
 case 6:{options(...["锂与钾","钠与铵","镁"]);;show(sulfateUK(i),["Li⁺、K⁺ 对应 0.78、0.79","Na⁺、NH₄⁺ 对应 0.80、1.00","Mg²⁺ 对应 1.32","Li⁺ ＞ K⁺ ＞ Na⁺ ＞ NH₄⁺ ＞ Mg²⁺"],["硫酸盐浓度用 mol/dm³。","不是离子单独浓度。","按起始浓度比较。","末行按盐析能力由强到弱。"]);break}
 case 7:{options(...["分散链","网络"]);;show(networkUK(i),["弯曲长链",(i?'出现连接点':'链相对独立'),(i?'液体整体流动受限':'可随流体移动'),(i?'出现弹性':'表现为溶液')],["高分子溶液为起点。","局部形成联系。","网络贯通是关键。","果冻含很多水仍有形状。"]);break}
 case 8:{options(...["降温","增浓","延时"]);;show(flow(COPY[p-1].title,["选择可成胶体系",(['改变温度','增加链间接触','给连接点形成时间'][i]),"建立网络","观察流动性"],n),[(['分子运动改变','局部浓度升高','结构慢慢形成'][i]),"连接机会可能提高","接近临界成胶条件","取决于具体体系"],["不能一概而论。","不要求析出干固体。","应控制其他变量。","氢氧化铁等也可成胶。"]);break}
 case 9:{options(...["静置","振动","再静置"]);;show(networkUK(+(i!==1)),[(['初始网络','施加扰动','停止扰动'][i]),(['连结保留','连结破坏','连结恢复'][i]),(i===1?'流动性增加':'流动性降低'),"可逆且依赖时间"],["某些黏土体系。","网络可重建。","比较相同容器。","不是任意凝胶都可逆。"]);break}
 case 10:{options(...["初态","收缩后"]);;show(shrinkUK(i),[(i?'网络收紧':'液体留在网内'),(i?'游离液相增加':'外部无明显液滴'),(i?'凝胶体积减小':'凝胶保持原体积'),"总质量守恒"],["同一密闭体系。","观察外部液体。","区分本体与整体。","未假设发生化学反应。"]);break}
 case 11:{options(...["脆性","弹性"]);;show(flow(COPY[p-1].title,["失去分散介质",(i?'体积显著缩小':'外形变化很小'),"重新吸取适宜溶剂",(i?'体积重新膨胀':'尺寸仍较接近')],n),[(i?'明胶、琼脂':'硅胶等'),"比较干态体积","比较吸液后体积",(i?'可显著溶胀':'变化较小')],["材料不同。","同一样品。","给足吸收时间。","看体积响应。"]);break}
 case 12:{options(...["两倍","四倍","六倍"]);const z=model.state(i,1);show(meshUK(i,1),["V₀ = 10 cm³",('V = '+z.V+' cm³'),('Q = V/V₀ = '+z.q),('相对增量 '+(z.q-1)*100+'%')],["干凝胶。","取各档终点。","总体积比。","相对增量为 Q 减一。"]);break}
 case 13:{options(...["有限","无限"]);;show(flow(COPY[p-1].title,["溶剂进入","链间距离增大",(i?'链逐渐分散':'交联点维持网络'),(i?'最终溶解':'达到有限体积')],n),[(i?'可溶的链':'交联网络'),"起初都可能膨胀",(i?'原有形状消失':'保持连续结构'),(i?'无限溶胀':'有限溶胀')],["先看溶剂是否合适。","外观可相似。","继续观察。","装置只画有限溶胀。"]);break}
 case 14:{options(...["明胶与水","明胶与乙醇","橡胶与水"]);;show(flow(COPY[p-1].title,["选择材料","选定溶剂","看亲和力",(i?'不易显著溶胀':'可明显溶胀')],n),[(['明胶','明胶','橡胶'][i]),(i===1?'乙醇':'水'),(i?'亲和条件不利':'水可进入网络'),"不能只看交联"],["按教材常见情形。","保持其他条件相近。","比较适配性。","不据此给出普适倍数。"]);break}
 case 15:{options(...["自由","受限"]);;show(flow(COPY[p-1].title,["吸入合适液体",(i?'外壁限制形变':'外形可以改变'),(i?'向外施压':'体积增大'),"另测热量交换"],n),["吸液伴随能量变化",(i?'给定外部约束':'记录体积变化'),(i?'测溶胀压力':'测体积比'),"压力与热量另行测量"],["有例外，不一概放热。","明确边界。","不同观测量。","装置无压力和量热标定。"]);break}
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
 const pretty=s=>s.replace(/\^(νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/(\^(?:νᵢ|Δν|\([^()]+\)|[−+∞0-9-]+)|[A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
