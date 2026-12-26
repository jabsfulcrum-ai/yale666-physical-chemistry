const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UE,modes=["KCl","MgCl₂","AlCl₃"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'聚沉值 '+z.cc+' mol/m³　/　'+(z.threshold?'达到判据':'尚未达到判据'))
}
function lab(){
 return box(status('观察','聚沉值比较台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="聚沉值比较台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择电解质')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'浓度相对于本档聚沉值的倍数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('三档以负电硫化砷溶胶为例。成团表示达到阈值，不表示真实聚沉速率。'))
}

const predictions=[["吸引和排斥能同时存在吗？","能","总势能是两种贡献之和。",5],["聚沉值更大，能说明聚沉能力更强吗？","不能","达到同一判据需要更多电解质，聚沉能力反而更弱。",11],["同一种高分子能保护也能聚沉吗？","能","覆盖程度会改变作用。",16]]
const quizzes=[["次级极小值中的聚集一定不可逆。",false,"浅势阱中的粒子可能重新分散。",7],["负胶的聚沉主要看反离子中的阳离子。",true,"它们能补偿负电荷。",12],["三价反离子的能力必定是单价的 729 倍。",false,"六次方律只是粗略估计。",13]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["相隔","接近","重叠"]);;show(overUE(i),["胶核同号","扩散层含反离子",(['相互影响弱','扩散层接近','反离子重新分布'][i]),"排斥贡献为正"],["整体电中性。","观察局部。","重叠程度不同。","以远处为零。"]);break}
 case 5:{options(...["排斥","吸引","合计"]);;show(potentialUE(i),["Eᴿ 大于零","Eᴬ 小于零","E = Eᴿ + Eᴬ",(['同号双层排斥','范德华吸引','逐点相加'][i])],["靠近需要克服排斥。","吸引降低势能。","远处各项趋零。","近接区还须考虑硬核。"]);break}
 case 6:{options(...["高势垒","低势垒","无正峰"]);;show(dlvoUE(i),["远处 E ≈ 0","从大间距向小间距读",(['存在高峰','峰已降低','吸引占优'][i]),(['难接近','较易越过','容易黏结'][i])],["远处取零。","注意横轴方向。","比较峰与热能。","示意曲线不提供速率。"]);break}
 case 7:{options(...["第一极小","第二极小"]);;show(flow(COPY[p-1].title,["从远处靠近",(i?'停在外侧浅谷':'越过排斥势垒'),(i?'形成疏松聚集':'落入深谷'),(i?'扰动后可分散':'通常难以分开')],n),[(i?'较大间距':'较小间距'),(i?'浅势阱':'深势阱'),(i?'结合较松':'结合紧密'),(i?'可逆聚沉':'不可逆聚沉')],["比较位置。","再比深度。","逸出难度不同。","指通常情况。"]);break}
 case 8:{options(...["完整","减弱"]);;show(overUE(1,i),["表面离子水化","形成溶剂化层",(i?'阻隔减弱':'靠近时外壳变形'),(i?'易于接触':'不易紧贴')],["水为分散介质。","图中外圈表示水化层。","比较同一间距附近。","实际还受电荷影响。"]);break}
 case 9:{options(...["半径一倍","两倍","四倍"]);;show(bars('等温球粒的尺度变化',['D 比','速率比'],[1/2**i,4**i],16,'重于介质，按孤立球粒近似',2,1),[('r 比 '+2**i),"D ∝ 1/r","沉降速率 ∝ r²",('速率比 '+4**i)],["固定介质。","回看扩散。","低速球体模型。","聚大后沉降更显著。"]);break}
 case 10:{options(...["低盐","加盐","高盐"]);;show(dlvoUE(i),["电解质浓度增加","扩散层变薄","排斥项减弱",(['势垒较高','势垒降低','可能不再有势垒'][i])],["一般趋势。","κ 增大。","吸引项变化相对小。","演示形状，未拟合原图。"]);break}
 case 11:{options(...["KCl","MgCl₂","AlCl₃"]);const z=model.state(i,.5);show(saltUE(i),[('聚沉值 '+z.cc+' mol/m³'),"P = 1/c*",('P = '+fm(1/z.cc,4)+' m³/mol'),('相对能力 '+fm(z.power,2))],["看半程浓度。","倒数定义。","检查单位。","以 KCl 为一。"]);break}
 case 12:{options(...["K⁺","Mg²⁺","Al³⁺"]);const z=model.state(i,.5);show(saltUE(i),["胶粒为负",('反离子价数 '+(i+1)),('49.5 / '+z.cc),('能力比 '+fm(z.power,1))],["先判胶粒符号。","只看阳离子。","比较相同终点。","教材约为 1、70.7 和 532。"]);break}
 case 13:{options(...["一价","二价","三价"]);const z=model.state(i,.5);show(bars('相对能力',['实测','估计'],[z.power,(i+1)**6],(i+1)**6*1.2,'统一以单价 K⁺ 为参照',1,0),["P 比约为 z⁶",('估计 '+(i+1)**6),('实测 '+fm(z.power,1)),('差值 '+fm(z.power-(i+1)**6,1))],["惰性电解质。","由价数求。","由聚沉值求。","两种方法并不等价。"]);break}
 case 14:{options(...["阳离子","阴离子"]);;show(flow(COPY[p-1].title,["选取同价反离子",(i?'比较负离子':'比较正离子'),"考虑水化与吸附","按作用从强到弱排列"],n),[(i?'针对正胶':'针对负胶'),(i?'F⁻ ＞ Cl⁻ ＞ Br⁻':'H⁺ ＞ Cs⁺ ＞ Rb⁺'),(i?'＞ NO₃⁻ ＞ I⁻':'＞ NH₄⁺ ＞ K⁺'),(i?'＞ SCN⁻ ＞ OH⁻':'＞ Na⁺ ＞ Li⁺')],["按书中例序。","读第一段。","继续向弱端。","具体体系可能改变顺序。"]);break}
 case 15:{options(...["桥联","脱水","中和"]);;show(flow(COPY[p-1].title,["加入聚合物",(['一链吸附多粒','竞争结合水','吸附异号电荷'][i]),(['形成连接','水化层减弱','排斥减弱'][i]),"更易聚集"],n),[(['长链','强亲水性','带相反电荷'][i]),(['连接多个表面','削弱水化壳','降低净电荷'][i]),"粒子可接近","形成较大团块"],["看聚合物性质。","判主要作用。","与表面接触。","絮凝后可能沉降。"]);break}
 case 16:{options(...["较少","较多"]);;show(chainUE(i),[(i?'约 1.0% 至 1.5%':'约 0.21% 至 0.23%'),(i?'覆盖较充分':'部分覆盖'),(i?'水化外壳隔开粒子':'长链桥联颗粒'),(i?'浆料较稳定':'细粒易聚沉')],["氧化铝细颗粒的例子。","比较表面占据。","同种材料。","剂量可改变作用。"]);break}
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
