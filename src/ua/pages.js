const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UA,modes=["等体积","外水两倍","外水四倍"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'外水体积为袋内的 '+z.q+' 倍，累计除去 '+fm(100-z.left,2)+'%')
}
function lab(){
 return box(status('观察','溶胶渗析槽',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="溶胶渗析槽"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择外水体积')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'完成的渗析轮数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('橙色胶粒留在膜袋内，小点按剩余量取整。每轮充分平衡后换水，忽略体积变化。'))
}

const predictions=[["只靠减小粒径，能保证得到溶胶吗？","不能","还要保留独立的分散相。",4],["生成难溶物就能断定会出现粗沉淀吗？","不能","成核多、长大慢时，可能得到溶胶。",9],["有限体积外水能一次洗净吗？","不能","平衡后袋内仍有溶质。",12]]
const quizzes=[["电弧法同时包含分散与凝聚。",true,"先气化，再冷凝。",6],["能透膜的小分子只能向外运动。",false,"净扩散向外，微观运动双向。",11],["等体积洗两轮能剩四分之一。",true,"每轮剩一半。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["粗颗粒","小分子"]);;show(sizeUA(i),[(i?'d 小于 1 nm':'d 大于 1000 nm'),(i?'让分子聚集':'使粗粒分裂'),"控制在胶体尺度",(i?'凝聚法':'分散法')],["看起点。","确定粒径变化方向。","防止继续长大或重新团聚。","两条路线同向一个目标。"]);break}
 case 5:{options(...["胶体磨","气流磨"]);;show(flow(COPY[p-1].title,["送入较脆的粗料",(i?'喷嘴建立旋流':'转盘带入窄缝'),(i?'颗粒彼此碰撞':'冲击和剪切'),"分散后防止再聚集"],n),[(i?'动力来自气流':'动力来自转盘'),"外界输入功","一部分增加界面自由能","其余大多耗散为热"],["软韧材料可先硬化。","克服分散阻力。","等体积下粒径越小表面积越大。","机械功不能全算作表面功。"]);break}
 case 6:{options(...["电极附近","冷液中"]);;show(flow(COPY[p-1].title,["金属电极","电弧局部高温","金属蒸气","冷凝成胶粒"],n),["金属块体","金属气化","蒸气遇冷",(i?'小粒形成，属于凝聚':'块体拆散，属于分散')],["看材料来源。","先输入电功。","液体带走热量。","按观察阶段命名。"]);break}
 case 7:{options(...["分散质","介质"]);;show(flow(COPY[p-1].title,["两个蒸发源","真空中输送蒸气","同一低温面凝聚","融化后收集溶胶"],n),[(i?'介质蒸气':'金属蒸气'),"冷壁上共同凝聚",(i?'融化形成连续相':'小颗粒分散其中'),"两相共存"],["区分各自角色。","接触位置相同。","移去冷源。","对照图 12.1.1。"]);break}
 case 8:{options(...["换溶剂","急冷"]);;show(flow(COPY[p-1].title,["从原有溶液出发",(i?'降低温度':'加入不良溶剂'),"新条件下出现过饱和","比较成核与长大"],n),["c 为当前浓度","cₛ 为新条件溶解度","c / cₛ 大于 1","控制长大，保留细粒"],["混合后需重算浓度。","溶解度也在变化。","比较两个量。","决定成品尺度。"]);break}
 case 9:{options(...["一倍","八倍","六十四倍"]);const k=8**i;show(bars('等体积产物',['粒径比','面积比'],[1/2**i,2**i],4,'相对于原样',2,0),["V = Nπd³/6",('N′ / N = '+k),"d′ / d = (N/N′)^(1/3)",('d′ / d = '+fm(1/2**i))],["固定产物总体积。","改变核数。","取体积比的立方根。","新界面也随之增多。"]);break}
 case 10:{options(...["氢氧化铁","硫化砷"]);;show(flow(COPY[p-1].title,["生成难溶的分散相","保留微小晶核","表面选择吸附","判断胶粒电性"],n),[(i?'2H₃AsO₃ + 3H₂S':'FeCl₃ + 3H₂O'),(i?'→ As₂S₃ + 6H₂O':'→ Fe(OH)₃ + 3HCl'),(i?'吸附 HS⁻':'吸附 Fe³⁺'),(i?'负胶粒':'正胶粒')],["看反应物。","检查原子守恒。","留意过量组分。","电荷只指胶粒。"]);break}
 case 11:{options(...["胶粒","小分子"]);;show(bagUA(i),[(i?'粒子能透膜':'粒子被截留'),"袋外初为纯水",(i?'产生向外净扩散':'仍留在袋内'),(i?'趋向两侧等浓度':'胶粒量保持不变')],["先看膜的选择性。","建立浓度差。","袋内外均有热运动。","小分子按理想中性溶质处理。"]);break}
 case 12:{options(...["等体积","两倍","四倍"]);const q=2**i;show(washUA(q,1),["n₀ = c₀ V","n₀ = c₁(V + qV)","c₁ / c₀ = 1/(1 + q)",('剩余 '+fm(100/(1+q))+'%')],["外水起初不含杂质。","两侧相加守恒。","约去固定体积。","这是第一轮。"]);break}
 case 13:{value("换水轮数");;show(washUA(2,i),["q = 2","cⱼ = cⱼ₋₁ / 3 （j ≥ 1）","cⱼ / c₀ = 3⁻ʲ",('剩余 '+fm(100/3**i,3)+'%')],["每次更换纯水。","一轮留下三分之一。","连乘 j 次。","零轮回到初始状态。"]);break}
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
