const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KF,modes=["二十倍","五倍","等速"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:z.read)
}
function lab(){
 return box(status('观察','稳态近似比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="稳态近似比较仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','比较第二步有多快')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'沿时间追踪两种读数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('初始仅有 A，浓度 1 mol/L。k₁ 固定为 1 s⁻¹，k₂ 分别为 20、5、1 s⁻¹，两表同量程。'))
}

const predictions=[["用 A 的消耗估计 C 能高估产量吗？","能","未转化的 B 也被计入。",5],["表观活化能能为负吗？","能","放热预平衡的贡献可能占优。",11],["稳态估计能从起点就成立吗？","不能","本装置初始还没有 B。",12]]
const quizzes=[["快速平衡要求各组分浓度都固定不动。",false,"平衡商近似不变。",7],["例 11.6.2 需要考虑两个中间物的收支。",true,"NO 与 NO₃ 的损耗相互关联。",15],["林德曼机理的低压极限呈一级。",false,"低压下活化供给决定速率，呈二级。",17]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["二十倍","五倍","等速"]);const z=model.state(i,.25);show(steadyKF(i,1,true),["A → B → C","τ₁ = 1/k₁",('τ₂ = '+fm(1/z.k2)+' s'),"C′ ≈ −A′"],["初始 B 和 C 都为零。","第一步特征时间一秒。","比较两步的特征时间。","仅在第一步明显慢且已过起始段时使用。"]);break}
 case 5:{value("时间 / s");const z=model.state(0,i/4);show(steadyKF(0,i,true),["A = A₀ exp(−k₁t)","C估 = A₀[1 − exp(−k₁t)]",('C = '+fm(1-z.A-z.B,5)),('差值 '+fm(z.B,5)+' mol/L')],["先积分第一步。","积分近似产物速率。","由守恒式得到精确值。","与图 11.6.1 对照。"]);break}
 case 6:{value("时间 / s");const f=x=>model.state(0,x/4),g=graph('启动阶段','t / s','mol/(L s)',0,.2,0,1);show(g.draw(g.series(x=>20*f(x).B)+g.series(x=>f(x).A,signal)+g.point(i,20*f(i).B),'k₂/k₁ = 20'),["C′ = k₂B","C估′ = k₁A","B′ = k₁A − k₂B",('B′ = '+fm(f(i).A-20*f(i).B,4))],["从零起步。","一开始已有供应。","两条线之差。","B 的峰顶对应两线交点。"]);break}
 case 7:{options(...["一比一","十比一","百比一"]);const r=10**i;show(bars('C 的去路',['返回','到 D'],[r,1],r,'固定 k₂C 为一，比较相对速率',0,0),["A + B ⇌ C","C → D",('k₋₁/k₂ = '+r),"k₁AB ≈ k₋₁C"],["正逆向都要考虑。","小部分 C 流向 D。","比值越大越有利于预平衡。","等速档不能直接这样近似。"]);break}
 case 8:{value("A 浓度 / mol·L⁻¹");;show(bars('预平衡浓度',['A','B','C'],[i,1,2*i],2,'单位 mol/L',2,2),["Kc = k₁/k₋₁","C ≈ Kc AB","D′ ≈ k₂Kc AB",('D′ ≈ '+fm(.02*i,4)+' mol/(L s)')],["恒温下取常数。","用瞬时原料浓度。","表观常数为两项之积。","这里比较不同组成。"]);break}
 case 9:{options(...["解离","慢反应","消元"]);;show(flow(COPY[p-1].title,["I₂ + M* ⇌ 2 I· + M₀","[I·]² = Kc(x/y)[I₂]","H₂ + 2 I· → 2 HI",(['追踪碘原子','两份 HI','只剩稳定物种'][i])],n),["Kc = [I·]²y/([I₂]x)","K′ = Kc x/y","[HI]′ = 2k₂[H₂][I·]²","[HI]′ ≈ 2k₂K′[H₂][I₂]"],["高能与低能分数位置不同。","把固定比值并入常数。","系数二来自 HI 计量。","表观上对两种原料各一级。"]);break}
 case 10:{options(...["原组成","NO 加倍","氧加倍"]);const a=i===1?2:1,b=i===2?2:1;show(bars('组成敏感度',['NO','O₂','速率'],[a,b,a*a*b],4,'均相对原值',0,2),["2 NO ⇌ N₂O₂","[N₂O₂] ≈ Kc[NO]²","[NO₂]′ = 2k₁[N₂O₂][O₂]",('生成速率变为 '+a*a*b+' 倍')],["第一步快速平衡。","二聚体浓度随 NO 平方变化。","第二步生成两份产物。","k = k₁Kc。"]);break}
 case 11:{value("二聚内能变 / kJ·mol⁻¹");const g=graph('相对速率常数','T / K','k / k₃₀₀',300,360,0,6,3,3),f=t=>Math.exp((20+i)*1000/8.314*(1/300-1/t));show(g.draw(g.series(f)+g.point(360,f(360)),'慢步骤活化能 20 kJ/mol'),["ln k = ln k₁ + ln Kc","Eₐ = RT² d ln k/dT","RT² d ln Kc/dT = ΔᵣU°",('Eₐ = '+(20+i)+' kJ/mol')],["对乘积取对数。","使用局部斜率。","二聚的贡献为负。","与慢步骤贡献相加。"]);break}
 case 12:{options(...["二十倍","五倍","等速"]);const z=model.state(i,.25);show(steadyKF(i,1),["B′ = k₁A − k₂B","B′ ≈ 0","B估 ≈ k₁A/k₂",('一秒时 B估 = '+fm(z.Bss,4))],["完整写出收支。","要求两项几乎抵消。","代数消元。","与实线对照。"]);break}
 case 13:{value("时间 / s");const z=model.state(0,i/4);show(bars('逐项比较',['精确','省快项','稳态'],[z.B,z.A/19,z.Bss],.055,'B 浓度，单位 mol/L',5,2),["B = [exp(−t) − exp(−20t)]/19",('快项指数值 '+fm(Math.exp(-20*i),5)),"B ≈ exp(−t)/19","B估 = exp(−t)/20"],["使用本组数值。","不能在零时刻丢掉。","要先等快项足够小。","还需第二步明显更快。"]);break}
 case 14:{options(...["生成 X","生成 Y","消耗 Y"]);;show(flow(COPY[p-1].title,["N₂O₅ ⇌ NO₂ + X","NO₂ + X → Y + O₂ + NO₂","Y + X → 2 NO₂",(['正逆两向','氧来自此步','同时消耗 X 和 Y'][i])],n),["v = [O₂]′ = r₂","r₂ = k₂[NO₂]X","X′ = r₁ − r₋₁ − r₂ − r₃","Y′ = r₂ − r₃"],["氧计量数为一。","NO₂ 虽然净变化为零仍参与该步。","三条去路。","两种中间物共同求解。"]);break}
 case 15:{options(...["比值一","比值二","比值八"]);const a=[1,2,8][i],v=1/(a+2);show(bars('X 的去路',['逆向','第二步','第三步'],[a*v,v,v],1,'相对 r₁ 的速率',3,1),["r₃ ≈ r₂","r₁ ≈ (k₋₁+2k₂)[NO₂]X","v ≈ k₁k₂[N₂O₅]/(k₋₁+2k₂)",('v/r₁ ≈ '+fm(v,3))],["先消去 Y。","代入 X 的收支。","再消去 X，表观一级。","三条去路占比之和为一。"]);break}
 case 16:{value("相对浓度 x");;show(bars('活化后的去向',['失活','产物'],[i/(1+i),1/(1+i)],1,'各占总损耗的分数',3,1),["A + A ⇌ A* + A","A* → P","[A*]′ ≈ k₁[A]² − (k₋₁[A]+k₂)[A*] ≈ 0","v ≈ k₁k₂[A]²/(k₂+k₋₁[A])"],["碰撞传能。","单分子转化。","对活化分子作稳态近似。","以 P 的生成速率表示。"]);break}
 case 17:{value("相对浓度 x");;show(lindKF(i),["k₋₁[A] ≪ k₂","v ≈ k₁[A]²","n = 2 − x/(1+x)",('n = '+fm(1+1/(1+i),3))],["忽略碰撞失活。","分母约去 k₂。","对完整速率式作对数微分。","在小 x 端接近二。"]);break}
 case 18:{value("相对浓度 x");;show(lindKF(i),["k₋₁[A] ≫ k₂","[A*] ≈ (k₁/k₋₁)[A]","v ≈ (k₁k₂/k₋₁)[A]",('局部级数 '+fm(1+1/(1+i),3))],["高压端的条件。","接近预平衡。","只有一个浓度因子。","极限需 x 远大于一。"]);break}
 case 19:{value("逆向活化能 / kJ·mol⁻¹");const g=graph('能量组合','E₋₁','Eₐ',20,70,-20,30,5,5);show(g.draw(g.series(x=>50-x)+g.series(()=>0,rule)+g.point(i,50-i),'两轴均为 kJ/mol'),["k = k₁k₂/k₋₁","A = A₁A₂/A₋₁","Eₐ = E₁ + E₂ − E₋₁",('Eₐ = '+(50-i)+' kJ/mol')],["先确认预平衡条件。","合并因子。","合并指数。","逆向越难，表观值越小。"]);break}
 case 20:{options(...["控制步骤","预平衡","稳态"]);const a=['A → B → C','A + B ⇌ C → D','A → B → C'][i];show(flow(COPY[p-1].title,[(a),(['比较两步时间尺度','看返回是否比流出快','列出 B 的完整收支'][i]),(['第二步极快','k₋₁ 远大于 k₂','起始积累已过去且 k₂ 大'][i]),(['C′ ≈ k₁A','C ≈ Kc AB','B ≈ k₁A/k₂'][i])],n),[(a),"列出基元速率",(['按慢步供给','按可逆步骤消元','按净变化很小消元'][i]),"再检查初值与极限"],["先明确要估计什么。","不要从总反应直接猜级数。","近似有各自条件。","越过适用范围要回到原方程。"]);break}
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
