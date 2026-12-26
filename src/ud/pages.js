const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UD,modes=["正胶","负胶","不迁移"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'向右电场 100 V/m　/　右界面速度 '+z.speed+' μm/s')
}
function lab(){
 return box(status('观察','U 形电泳仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="U 形电泳仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择胶粒电性')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'通电时间')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左正右负，右界面向上取正。各档为等速示意，零漂移档不计对流。'))
}

const predictions=[["直流电场中，负胶粒能向阳极移动吗？","能","在本电泳装置中，阳极接正端。",4],["压液体穿过多孔塞能出现电势差吗？","能","流动电势是电渗的逆向现象。",6],["胶粒带正电，整个胶团也能带正电吗？","不能","完整胶团还包含反离子，合起来呈电中性。",18]]
const quizzes=[["正负胶粒的电泳速度大小一定相同。",false,"演示中人为取相同大小。",4],["κr 很小的球粒宜直接套薄层公式。",false,"应看休克尔极限。",14],["碘化钾过量能形成负碘化银溶胶。",true,"表面选择吸附碘离子。",17]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["正胶","负胶","不迁移"]);const z=model.state(i,1);show(tubeUD(i,1),[('v = '+z.speed+' μm/s'),"t = 200 s","x = vt",('右界面 '+fm(z.x,1)+' mm')],["正号对应负极一侧上升。","固定时间。","匀速示例。","改用毫米。"]);break}
 case 5:{options(...["向阴极","向阳极"]);;show(flow(COPY[p-1].title,["固定多孔材料","两端施加电压","观察毛细管中气泡",(i?'可动液层带负电':'可动液层带正电')],n),["驱动力为电场","固相位置固定",(i?'液相向正极':'液相向负极'),(i?'固定侧带正电':'固定侧带负电')],["区分电泳。","液体通过孔道。","以常规电极连接为例。","电解质可使方向改变。"]);break}
 case 6:{options(...["电渗","流动电势"]);;show(flow(COPY[p-1].title,["固定孔壁",(i?'施加压差':'施加电压'),"液体穿过孔隙",(i?'测开路电势差':'测流量')],n),[(i?'输入 Δp':'输入 Δφ'),"可动液层带电","电荷与液体耦合",(i?'输出 Δφ':'输出流量')],["认输入。","液层与壁相对移动。","注意边界条件。","流动电势可用于研究地下渗流。"]);break}
 case 7:{options(...["电泳","沉降电势"]);;show(flow(COPY[p-1].title,["固相可移动",(i?'外力使粒子沉降':'外加电场'),"两相相对运动",(i?'测电势差':'测粒子速度')],n),["相对移动者为粒子",(i?'重力或离心力':'电场力'),(i?'电势响应':'运动响应'),(i?'沉降电势':'电泳')],["与多孔塞比较。","看驱动力。","看观测量。","形成第二对。"]);break}
 case 8:{options(...["吸附","低pH","高pH"]);;show(flow(COPY[p-1].title,["先看表面化学",(['选择吸附阳离子','氨基质子化','羧基去质子化'][i]),(i===2?'负电增强':'正电增强'),"介质中聚集反离子"],n),[(['吸附 Fe³⁺','−NH₃⁺ 增多','−COO⁻ 增多'][i]),(i===2?'负电基团':'正电基团'),(i===2?'吸引阳离子':'吸引阴离子'),"整体电中性"],["分别看三种例子。","蛋白质净电荷需合计。","反离子受静电吸引。","两侧电荷相互补偿。"]);break}
 case 9:{value("层内位置");;show(compactUD(i),["以体相为电势零点","层间距 d","φ/φ₀ = 1 − x/d",('电势比 '+fm(1-i))],["平板模型。","只看层内。","线性下降。","抵达外板为零。"]);break}
 case 10:{value("无量纲距离");;show(decayUD(1,i),["φ = φ₀ exp(−κx)",('κx = '+fm(i,1)),('φ / φ₀ = '+fm(Math.exp(-i),4)),"κ⁻¹ 为特征长度"],["点离子近似。","离表面的距离。","越远越接近体相。","扩散层没有硬边界。"]);break}
 case 11:{options(...["表面","斯特恩面","滑动面"]);;show(sternUD(i),["表面 φ₀","斯特恩面 φδ","滑动面 ζ",(['从固体表面起算','扩散层由此向外','以体相为参照'][i])],["紧密区电势近似线性。","外侧可近似指数变化。","部分溶剂随粒子运动。","三者是不同的物理定义。"]);break}
 case 12:{options(...["低盐","中盐","高盐"]);;show(decayUD(i+1,1),["固定滑动面 xₛ",('κxₛ = '+(i+1)),"ζ / φ₀ = exp(−κxₛ)",('比例 '+fm(Math.exp(-i-1),4))],["简化为纯扩散层。","增大 κ。","忽略特异吸附。","有限指数衰减本身不会反号。"]);break}
 case 13:{options(...["正胶","负胶","不迁移"]);const v=model.state(i,.8).speed;show(tubeUD(i,.8),["u = v/E = εζ/η","ζ = ηv/(εE)",('v = '+v+' μm/s'),('ζ = '+fm(v/.07,2)+' mV')],["κr 远大于一。","ε 取 7 × 10⁻¹⁰ F/m。","E 为 100 V/m，η 为 0.001 Pa·s。","注意速度和电势的换算。"]);break}
 case 14:{options(...["薄层","厚层"]);;show(bars('相同迁移率反算',['薄层','厚层'],[42.857,64.286],70,'示例 ζ / mV',2,i),[(i?'κr 远小于 1':'κr 远大于 1'),(i?'ζ = 1.5ηv/(εE)':'ζ = ηv/(εE)'),"v = 3 μm/s",('ζ ≈ '+fm((1+.5*i)*3/.07)+' mV')],["比较尺度。","仅改极限系数。","沿用前幕参数。","厚层在普通水溶液中较难实现。"]);break}
 case 15:{options(...["金","二氧化硅","氢氧化铁"]);const x=[-32,-44,44][i];show(bars('水溶胶的电势绝对值',['Au','SiO₂','Fe(OH)₃'],[32,44,44],50,'单位 mV，符号另读',0,i),[('ζ = '+fm(x/1000,3)+' V'),"1 V = 1000 mV",('ζ = '+x+' mV'),(x>0?'向负极':'向正极')],["查教材表。","换单位。","保留符号。","忽略整体流动。"]);break}
 case 16:{options(...["硝酸银过量","碘化钾过量"]);;show(micelleUD(i,2),["Ag⁺ + I⁻ → AgI",(i?'I⁻ 过量':'Ag⁺ 过量'),(i?'表面吸附 I⁻':'表面吸附 Ag⁺'),(i?'K⁺ 为反离子':'NO₃⁻ 为反离子')],["晶体成分相同。","比较剩余组分。","法扬斯–帕内特规则。","反离子分内外两部分。"]);break}
 case 17:{value("面内反离子数");;show(micelleUD(1,8-i),["胶核电荷 −8e",('面内补偿 +'+i+'e'),('胶粒电荷 −'+(8-i)+'e'),('外部还需 '+(8-i)+' 个 K⁺')],["固定八个吸附位点。","只数面内。","胶粒带负电。","剩余在面外。"]);break}
 case 18:{options(...["正胶","负胶"]);;show(micelleUD(i,3),[(i?'胶核 [AgI]ₘ·nI⁻':'胶核 [AgI]ₘ·nAg⁺'),(i?'面内 (n−x)K⁺':'面内 (n−x)NO₃⁻'),(i?'胶粒 −xe，外有 xK⁺':'胶粒 +xe，外有 xNO₃⁻'),"胶团总电荷 0"],["微晶本身中性。","部分抵消。","滑动面内外分开。","图取 n 为八，x 为三。"]);break}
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
