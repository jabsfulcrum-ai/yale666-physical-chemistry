const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZI,modes=["一倍","两倍","四倍"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'简并度比 '+z.g+'　/　ΔU₀ = 5 kJ/mol　/　仅含 A、B 两组分')
}
function lab(){
 return box(status('观察','反应配分比对台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="反应配分比对台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','调节 B 与 A 的基态简并度比')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节反应温度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('理想气体 A ⇌ B。两者质量相同，除基态简并度和能量外的配分因子抵消。仅作原理演示。'))
}

const predictions=[["基态能较高的一侧能在平衡时占多数吗？","能","简并度优势有时足以补偿能差。",17],["教材表中正值能直接当作 Φ 吗？","不能","表头给出的是 −Φ。",7],["浓度常数能无条件等同于标准常数吗？","不能","还需处理标准态和计量数。",21]]
const quizzes=[["标准摩尔吉布斯函数只在室温有定义。",false,"标准压力固定，温度另定。",5],["例二的零温反应能约为 −40.06 kJ/mol。",true,"从常温反应焓减去负的修正。",15],["把水煤气变换倒写，标准平衡常数不变。",false,"反向常数为原值的倒数。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["亥姆霍兹","吉布斯"]);;show(flow(COPY[p-1].title,["离域理想气体","加上压力体积项","消去相反项","只留下对数"],n),["A = −NkT ln(q/N) − NkT","pV = NkT","G = A + pV","G = −NkT ln(q/N)"],["粒子可移动。","理想气体条件。","两项抵消。","固定组成。"]);break}
 case 5:{value("温度 / K");const V=Rzi*i/1e5;show(flow(COPY[p-1].title,["标准压力十万帕","一摩尔粒子","体积由温度确定",('Vₘ = '+fm(V*1000,3)+' L/mol')],n),["N = L","Vₘ° = RT/p°","Gₘ° = −RT ln(q/L)",('Vₘ° = '+fm(V,5)+' m³/mol')],["温度可改变。","q 在对应摩尔体积内计算。","p°固定。","对数无量纲。"]);break}
 case 6:{options(...["含基态能","以基态为零"]);;show(flow(COPY[p-1].title,["保留基态能","提出玻尔兹曼因子","定义自由能函数","恢复标准吉布斯函数"],n),["q = exp(−ε₀/kT)q⁰","Gₘ° = Uₘ(0) − RT ln(q⁰/L)","Φ = [Gₘ° − Uₘ(0)]/T","Φ = −R ln(q⁰/L)"],["两种写法等价。","单分子 ε₀ 乘 L 得摩尔能。","不要丢掉反应能基准。","Φ 为 J/(mol K)。"]);break}
 case 7:{options(...["298 K","500 K","1000 K","1500 K"]);;show(tableZI(i),[('温度 '+[298,500,1000,1500][i]+' K'),"表中列 −Φ",('H₂ 的 Φ = −'+fm(minusPhiZI[i][0],2)),('CO₂ 的 Φ = −'+fm(minusPhiZI[i][3],2))],["表值为正。","计算时恢复负号。","同一温度下取各组分。","单位 J/(mol K)。"]);break}
 case 8:{value("HI 温度 / K");const q=hiZI(i);show(flow(COPY[p-1].title,["标准态体积","平动因子","转动因子","振动因子"],n),[('qₜ = '+q.qt.toExponential(5)),('qᵣ = '+fm(q.qr,5)),('qᵥ = '+fm(q.qv,6)),('q⁰ = '+q.q.toExponential(5))],["HI 为异核双原子分子。","转动对称数为一。","转动特征温度 9.125 K。","振动特征温度 3208 K。"]);break}
 case 9:{value("HI 温度 / K");const q=hiZI(i);show(flow(COPY[p-1].title,["乘积 q⁰","除以 L","取自然对数","乘 −R"],n),[('q⁰ = '+q.q.toExponential(5)),('q⁰/L = '+(q.q/6.02214076e23).toExponential(5)),('ln(q⁰/L) = '+fm(Math.log(q.q/6.02214076e23),5)),('Φ = '+fm(q.phi,4)+' J/(mol K)')],["先除以阿伏伽德罗常数。","对数无量纲。","使用自然对数。","500 K 与教材近似值比较。"]);break}
 case 10:{options(...["焓增量","焓函数"]);;show(tableZI(4),["Hₘ° = Uₘ° + RT","Hₘ° − Uₘ(0) = RT²(∂ln q⁰/∂T)ᵥ + RT","Ψ = [Hₘ° − Uₘ(0)]/T",(i?'表中增量乘1000再除以298.15':'表列 kJ/mol')],["先做等容偏导，再代标准态。","压力体积项只计一次。","Ψ 单位 J/(mol K)。","表9.9.2列的是焓增量。"]);break}
 case 11:{options(...["正向","逆向"]);const s=i?-1:1;show(flow(COPY[p-1].title,["写反应式","赋带符号计量数","按物质求和",(i?'所有反应差反号':'产物减反应物')],n),["ΔᵣG° = ΣνᵢGᵢ°","ΔᵣΦ = ΣνᵢΦᵢ","ΔᵣU₀ = ΣνᵢUᵢ(0)",('方向系数 '+s)],["反应进度以方程为基准。","产物为正，反应物为负。","每摩尔反应进度。","倒写时 K 取倒数。"]);break}
 case 12:{options(...["自由能","标准常数"]);;show(flow(COPY[p-1].title,["反应自由能分成两项","以标准常数表示","两边除以 −RT","得到查表式"],n),["ΔᵣG° = ΔᵣU₀ + TΔᵣΦ","ΔᵣG° = −RT ln K°","ln K° = −ΔᵣG°/(RT)","ln K° = −ΔᵣU₀/(RT) − ΔᵣΦ/R"],["温度以 K 计。","标准常数无量纲。","ΔᵣU₀ 使用 J/mol。","Φ 仍随温度变化。"]);break}
 case 13:{options(...["生成焓","零温修正"]);;show(flow(COPY[p-1].title,["计算298.15 K反应焓","计算反应焓增量差","相减求零温能差","保留反应方向"],n),["ΔᵣH°₂₉₈ = ΣνᵢΔfHᵢ°","δ = Σνᵢ[Hᵢ°(298.15) − Uᵢ(0)]","ΔᵣU₀ = ΔᵣH°₂₉₈ − δ",(i?'先逐物质扣增量':'先按计量数求和')],["不是实际冷却实验。","两列取同一基准温度。","理想气体零温 pV 项趋零。","两种计算顺序等价。"]);break}
 case 14:{options(...["自由能表","焓增量表","生成焓表"]);;show(contrastZI(i),["CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)","νCO₂ = νH₂ = +1","νCO = νH₂O = −1",(['反应温度 1000 K','增量表 298.15 K','生成焓 298.15 K'][i])],["水是气态。","各表单位分别核对。","氢气生成焓为零。","焓增量和Φ并不为零。"]);break}
 case 15:{options(...["反应焓","增量差","零温能差"]);const h=-393.15+110.52+241.82,d=9.364+8.468-8.673-9.910;show(flow(COPY[p-1].title,["产物减反应物","算298.15 K反应焓","同向算焓增量差","扣除该差"],n),[('ΔᵣH°₂₉₈ = '+fm(h,3)+' kJ/mol'),('δ = '+fm(d,3)+' kJ/mol'),"ΔᵣU₀ = ΔᵣH°₂₉₈ − δ",('ΔᵣU₀ = '+fm(h-d,3)+' kJ/mol')],["生成焓按带符号计量数。","增量差为负。","扣去负数使数值增大。","末位按教材舍入。"]);break}
 case 16:{options(...["正确符号","错用表头"]);const phi=(i?-1:1)*37.42,l=40060/(Rzi*1000)-phi/Rzi;show(flow(COPY[p-1].title,["恢复−Φ表头","求反应自由能函数差","代入标准常数","比较数值"],n),[('ΔᵣΦ = '+fm(phi,2)+' J/(mol K)'),"ΔᵣU₀ = −40.06 kJ/mol",('ln K° = '+fm(l,5)),('K° = '+fm(Math.exp(l),4))],["此处固定 1000 K。","用教材舍入能差。","第二档演示错误，不是物理结果。","恢复正确表头符号后再计算。"]);break}
 case 17:{options(...["一倍","两倍","四倍"]);const g=[1,2,4][i],T=g===1?1000:5000/(Rzi*Math.log(g));show(kgraphZI(Math.min(1000,Math.max(200,T)),g),["K = g exp(−5000/RT)","yB = K/(1 + K)",('简并度比 = '+g),(g===1?'无有限正温使 K = 1':'等量温度 '+fm(T,2)+' K')],["等质量两态模型。","只比较简并度和能量差。","K=1时两侧等量。","一倍档的曲线标示1000 K而非交点。"]);break}
 case 18:{options(...["A ⇌ B","A ⇌ 2B"]);;show(flow(COPY[p-1].title,["混合理想气体","分子数定义","化学势平衡","形成分子数常数"],n),["μᵢ = εᵢ₀ + kT ln(Nᵢ/qᵢ⁰)","Σνᵢμᵢ = 0","Σνᵢ ln(Nᵢ/qᵢ⁰) = −Δε₀/kT",(i?'Kₙ = ∏Nᵢ^νᵢ = Nᵦ²/Nₐ':'Kₙ = ∏Nᵢ^νᵢ = Nᵦ/Nₐ')],["μᵢ按单分子量纲。","qᵢ⁰在共同体积内。","按计量数相加。","Δν不为零时体积因子保留。"]);break}
 case 19:{options(...["单分子能","摩尔能"]);;show(flow(COPY[p-1].title,["从化学势和为零","对数移项","按计量数取幂","指数化"],n),["Σνᵢ ln Nᵢ = Σνᵢ ln qᵢ⁰ − Δε₀/kT","∏Nᵢ^νᵢ = (∏(qᵢ⁰)^νᵢ) exp(−Δε₀/kT)","ΔᵣU₀ = LΔε₀",(i?'指数 −ΔᵣU₀/(RT)':'指数 −Δε₀/(kT)')],["所有组分使用同一体积。","指数无量纲。","分子与分母同时乘L。","两套单位一一对应。"]);break}
 case 20:{options(...["Δν=−1","Δν=0","Δν=1"]);const dn=i-1;show(flow(COPY[p-1].title,["用共同体积归一","定义分子数密度","消去平动的体积因子","保留计量数指数"],n),["Cᵢ = Nᵢ/V","Kᶜ = ∏Cᵢ^νᵢ = Kₙ/V^Δν","Kᶜ = ∏(qᵢ⁰/V)^νᵢ exp(−ΔᵣU₀/RT)",(['Kᶜ = Kₙ V','Kᶜ = Kₙ','Kᶜ = Kₙ/V'][dn+1])],["C为分子数密度。","qᵢ⁰随体积成正比。","Δν为计量数代数和。","Δν=0时体积幂为一。"]);break}
 case 21:{options(...["Δν=−1","Δν=0","Δν=1"]);const dn=i-1;show(flow(COPY[p-1].title,["分子数密度转浓度","用理想气体分压","除以标准压力","写无量纲标准常数"],n),["cᵢ = Cᵢ/L","K_c = Kᶜ/L^Δν","pᵢ/p° = cᵢRT/p°",(['K° = K_c p°/(RT)','K° = K_c','K° = K_c RT/p°'][dn+1])],["浓度单位须一致。","Δν为计量数代数和。","p°按十万帕。","Δν=0时转换因子为一。"]);break}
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
