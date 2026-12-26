const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KA,modes=["N₂","H₂","NH₃"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'t = '+fm(z.t)+' s　/　所选组分的计量数 '+z.nu)
}
function lab(){
 return box(status('观察','计量速率联动台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="计量速率联动台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选取记录的组分')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'调节时间')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('恒容合成氨计量示意，预设 v = 0.08 mmol/(L·s)，只比较计量关系，不代表工业动力学。'))
}

const predictions=[["不同组分能给出同一反应速率吗？","能","用带符号的计量数归一。",6],["总反应式能直接确定级数吗？","不能","要由实验或机理判断。",12],["过量水能使二级模型呈现一级吗？","能","水浓度近似不变。",13]]
const quizzes=[["恒容合成氨的氢气消耗速率等于氨生成速率。",false,"两者比为三比二。",6],["中间体积累时各步速率未必相等。",true,"积累取决于生成与消耗之差。",10],["一级反应的分压和浓度速率常数相同。",true,"RT 的指数为零。",14]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["原式","两倍式"]);const d=i+1;show(flow(COPY[p-1].title,["记录氮气消耗","指定计量数","量变除以计量数","得到反应进度"],n),["Δn(N₂) = −1 mol",('ν(N₂) = −'+d),"Δξ = Δn/ν",('Δξ = '+1/d+' mol')],["规定反应向前。","反应物计量数为负。","商为正。","必须同时报告反应式。"]);break}
 case 5:{options(...["恒容","变容"]);;show(flow(COPY[p-1].title,["从物质的量开始","按体积归一","使用 n = cV","辨认体积项"],n),["ξ′ = n′/ν","v = n′/(νV)","n′/V = c′ + cV′/V",(i?'保留 cV′/V':'v = c′/ν')],["转化速率的单位为 mol/s。","强度量。","乘积求导。","只在恒容时简化。"]);break}
 case 6:{options(...["N₂","H₂","NH₃"]);const a=[-1,-3,2][i];show(rateKA(5,i),[('ν = '+a),('浓度斜率 '+fm(.08*a)),('组分速率 '+fm(.08*Math.abs(a))),"v = 0.08 mmol/(L·s)"],["带符号计量数。","单位 mmol/(L·s)。","取消耗或生成速率。","除以计量数绝对值。"]);break}
 case 7:{value("温度 / K");const g=graph('分压速率','T / K','Pa/s',250,500,0,350,5),f=x=>.08*8.314*x;show(g.draw(g.series(f)+g.point(i,f(i)),'固定浓度基准的反应速率'),["pᵢ = cᵢRT","vₚ = pᵢ′/νᵢ","vₚ = vRT",('vₚ = '+fm(f(i))+' Pa/s')],["理想气体。","恒温恒容。","一毫摩尔每升等于一摩尔每立方米。","浓度速率固定为 0.08。"]);break}
 case 8:{options(...["解离","反应","复合"]);;show(flow(COPY[p-1].title,["第三体传递能量","碘分子解离","碘原子参与生成 HI","部分碘原子也能复合"],n),["I₂ + M* → 2I· + M","H₂ + 2I· → 2HI","2I· + M → I₂ + M*",(['解离供给碘原子','消耗两个碘原子','复合移走碘原子'][i])],["M* 表示较高能量的第三体。","教材简化机理。","逆向能量传递。","第一步取两次，其余各一次可核对总式。"]);break}
 case 9:{options(...["A","A+B","2A"]);;show(flow(COPY[p-1].title,["明确是基元反应","数同一步参与粒子","按浓度相乘","检查加倍效应"],n),[(['A → 产物','A + B → 产物','2A → 产物'][i]),(i?'双分子':'单分子'),(['v = kcA','v = kcA cB','v = kcA²'][i]),(i===2?'A 加倍，速率四倍':'A 加倍，速率两倍')],["看反应物一侧。","粒子数为整数。","质量作用定律适用于基元步骤。","保持其他浓度不变。"]);break}
 case 10:{value("X 浓度示意");;show(bars('三步速率',['生成 X','解离 X','生成 Z'],[1,i,2*i],2,'同一套相对单位',2,2),["r₁ = k₁cA cB = 1","r逆 = cX，r₂ = 2cX",('X 净生成 '+fm(1-3*i)),('Z 生成 '+fm(2*i))],["示意固定 A、B。","逆向和转化均消耗 X。","用生成减去两路消耗。","不要把第一步直接当总速率。"]);break}
 case 11:{options(...["半级","一级","二级"]);const a=[.5,1,2][i];show(ordersKA(i),["v = kcAᵃ cBᵇ","n = a + b",('a = '+a),('加倍后速率比 '+fm(2**a,4))],["指定幂函数适用范围。","总级数为指数代数和。","固定 B。","计算二的 a 次方。"]);break}
 case 12:{options(...["I₂","Cl₂","Br₂"]);;show(flow(COPY[p-1].title,["比较同类反应","检查卤素幂次","检查产物影响","判断是否为乘幂式"],n),["H₂ + X₂ → 2HX",(['2k[H₂][I₂]','2k[H₂]√[Cl₂]','k[H₂]√[Br₂]'][i]),(i===2?'再除以 1 + k′[HBr]/[Br₂]':'没有产物抑制项'),(['总级数 2','总级数 1.5','没有固定总级数'][i])],["总反应计量相似。","溴一栏先写分子。","产物增多可降低速率。","不要从计量式猜指数。"]);break}
 case 13:{options(...["完整式","表观式"]);;show(flow(COPY[p-1].title,["写出水解模型","判断水是否过量","定义表观常数","检验适用范围"],n),["v = k[H₂O][S]","[H₂O] ≈ [H₂O]₀","k′ = k[H₂O]₀",(i?'v ≈ k′[S]':'保留两种浓度')],["S 表示蔗糖。","水浓度相对变化很小。","k′ 的量纲改为时间的倒数。","过量条件改变要重检。"]);break}
 case 14:{options(...["零级","一级","二级"]);;show(flow(COPY[p-1].title,["按浓度写速率","用分压代替浓度","约去一个 RT","比较单位"],n),["−c′ = kcⁿ","−p′ = kₚpⁿ","k = kₚ(RT)^(n−1)",(['k = kₚ/(RT)','k = kₚ','k = kₚRT'][i])],["k 的单位为浓度的 1−n 次方除以时间。","分压常数同理。","用 p 等于 cRT。","合成氨中各组分的速率常数还需按 1∶3∶2 换算。"]);break}
 case 15:{options(...["压力","吸光度","取样"]);;show(flow(COPY[p-1].title,["选择对组成敏感的信号","用已知浓度标定","连续测量或快速终止","由时间曲线求斜率"],n),[(['p = Σpᵢ','A = εℓc','定时取样'][i]),(['检查气体总量变化','检查线性范围','迅速终止反应'][i]),"信号 → c(t)","v = c′/ν"],["先排除干扰。","不同方法的限制不同。","用校准关系换算。","最后按计量数归一。"]);break}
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
