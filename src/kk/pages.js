const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KK,modes=["1","5","20"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'表面系数 '+z.ks+' μm/s　/　界面浓度比 '+fm(z.ratio,3))
}
function lab(){
 return box(status('观察','固液边界层流通池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="固液边界层流通池"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','表面速率系数，微米每秒')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'扩散层厚十至五百微米')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('D = 10⁻⁹ m²/s，装置各系数按单位面积通量定义，换成体积速率须乘界面面积除以体积。'))
}

const predictions=[["能把所有多相反应都看成只在界面发生吗？","不能","有些反应还在各相内部进行。",4],["能用减薄扩散层提高传质系数吗？","能","扩散系数不变时与膜厚成反比。",10],["能仅凭一级速率式证明是表面反应控制吗？","不能","扩散控制也能给出一级式。",9]]
const quizzes=[["盐酸的消耗摩尔数等于氧化镁的溶解摩尔数。",false,"二者之比为二比一。",7],["界面稳态时到达速率与消耗速率大小相等。",true,"界面没有明显积累。",11],["串联时取两个系数之和作为总系数。",false,"相加的是阻力。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["气固","液固","气液","液液","固固"]);const a=['煤燃烧','氧化镁和盐酸','水吸收二氧化氮','苯的硝化','陶瓷烧结'][i];show(flow(COPY[p-1].title,["辨认反应物","找到不同相","考察接触面积",(a)],n),[(a),(['气体与固体','液体与固体','气体与液体','两个液相','两种固相'][i]),"向界面迁移","界面或相内反应"],["看教材例子。","分清物态。","是否要扩散。","确定实际位置。"]);break}
 case 5:{value("每边等分");const g=graph('立方体等分','每边份数','总面积倍数',0,10,0,10,5,5);show(g.draw(g.series(x=>x)+g.point(i,i),'所有小块完全分开'),[('块数 '+i**3),('每块边长为原来的 1/'+i),('单块面积比 1/'+i**2),('总面积增至 '+i+' 倍')],["三维等分。","看一个小块。","面积按平方缩小。","乘以块数。"]);break}
 case 6:{value("层厚 / μm");;show(filmK(i,5),["x = 0，c = c_b","x = δ，c = cₛ","dc/dx = (cₛ − c_b)/δ","J = D(c_b − cₛ)/δ"],["本体一端。","固体一端。","稳态线性。","朝固体为正。"]);break}
 case 7:{value("盐酸 / mmol");;show(bars('消耗量',['HCl','MgO'],[i,i/2],10,'单位 mmol',2),["MgO + 2HCl → MgCl₂ + H₂O","dn到达/dt = AJ","−dn盐酸/dt = AJ",('耗 MgO '+fm(i/2,2)+' mmol')],["配平反应。","面积乘通量。","界面近似稳态。","化学计量折算。"]);break}
 case 8:{value("层厚 / μm");const a=1000/i;show(filmK(i,1e5),["cₛ ≈ 0","J ≈ Dc_b/δ",('D/δ = '+fm(a,2)+' μm/s'),('J ≈ '+fm(a,2)+' μmol/(m² s)')],["快速消耗。","最大浓降。","扩散系数取装置值。","本体浓度为一摩尔每立方米。"]);break}
 case 9:{value("时间 / s");const f=x=>Math.exp(-.002*x),g=graph('本体衰减','t / s','c / c₀',0,500,0,1,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'A/V = 200 m⁻¹，δ = 100 μm'),["−dc/dt = DA c/(δV)","k = DA/(δV) = 0.002 s⁻¹","ln(c/c₀) = −kt",('剩余 '+fm(f(i)*100,2)+'%')],["体积恒定。","面积近似恒定。","积分。","观察指数衰减。"]);break}
 case 10:{value("层厚 / μm");const f=x=>1000/x,g=graph('扩散输送','δ / μm','kₘ / (μm/s)',10,500,0,100,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'D = 1000 μm²/s'),["kₘ = D/δ",('δ = '+i+' μm'),('kₘ = '+fm(f(i),3)+' μm/s'),"膜厚减半，传质系数加倍"],["定义。","选择厚度。","统一微米单位。","只涉及传质。"]);break}
 case 11:{options(...["传质","反应"]);;show(filmK(200,5),["A(g) + B(s) → C(g)",(i?'Jᵣ = kₛcₛ':'Jₘ = kₘ(c_b − cₛ)'),"界面无积累","kₘ(c_b − cₛ) = kₛcₛ"],["气固算例。","均按单位面积。","两通量相等。","联立。"]);break}
 case 12:{value("表面系数");;show(filmK(200,i),["kₘc_b = (kₘ + kₛ)cₛ","cₛ/c_b = kₘ/(kₘ + kₛ)","kₘ = 5 μm/s",('浓度比 '+fm(5/(5+i),4))],["移项。","两侧同时相除。","固定膜厚。","表面越快，浓度越低。"]);break}
 case 13:{value("层厚 / μm");;show(resistK(i,5),["J = kₛkₘc_b/(kₘ + kₛ)","J = Kc_b","1/K = 1/kₘ + 1/kₛ",('K = '+fm(1000/(i+200),3)+' μm/s')],["代回表面式。","定义总系数。","取倒数。","固定表面系数为五。"]);break}
 case 14:{options(...["反应慢","相当","输送慢"]);const d=[10,200,500][i],s=[1,5,20][i],a=1000/d;show(bars('系数对比',['传质','表面','总计'],[a,s,a*s/(a+s)],Math.max(a,s),'单位 μm/s',2),[('kₘ = '+a+' μm/s'),('kₛ = '+s+' μm/s'),('K = '+fm(a*s/(a+s),3)+' μm/s'),(['K ≈ kₛ','K = kₛ/2','K ≈ kₘ'][i])],["先看扩散。","再看表面。","算实际值。","极限近似。"]);break}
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
