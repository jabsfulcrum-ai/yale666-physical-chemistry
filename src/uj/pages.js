const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=UJ,modes=["一价","二价","四价"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'蛋白质浓度 1 mol/m³　/　负电荷数 '+z.z+'　/　进入左室 '+fm(z.x,3)+' mol/m³')
}
function lab(){
 return box(status('观察','唐南平衡测量池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="唐南平衡测量池"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择蛋白质阴离子的电荷数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'右室初始盐浓度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('两室等容，25 ℃。蛋白质仅在左室，Na⁺ 和 Cl⁻ 可透膜。圆点按电中性取整，读数按连续浓度计算。'))
}

const predictions=[["高分子电离后，忽略反离子能导致摩尔质量偏低吗？","能","反离子也贡献渗透压，代入未电离公式会低估摩尔质量。",9],["达到唐南平衡，能保证两室钠离子浓度相同吗？","不能","理想稀溶液中，两侧钠、氯离子浓度的乘积相同。",11],["能把相对黏度的单位写成 Pa·s 吗？","不能","相对黏度是两个黏度之比，没有量纲。",17]]
const quizzes=[["加入足量盐能减小唐南效应带来的压差修正。",true,"两侧小离子总浓度差逐渐减小。",14],["特性黏度就是纯溶剂的黏度。",false,"它是比浓黏度在无限稀释时的极限。",19],["所有溶剂都可以使用同一组 K 和 α。",false,"还要指定溶剂、温度和适用范围。",21]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["高分子","溶胶"]);;show(flow(COPY[p-1].title,["尺度可能相近",(i?'有独立界面':'无独立分散相界面'),(i?'通常热力学不稳定':'适宜溶剂下热力学稳定'),(i?'常有明显散射':'散射相对较弱')],n),["扩散都比较慢","通常不能透过所选膜",(i?'多相':'均相'),(i?'黏度常接近介质':'黏度可能显著升高')],["回看表 12.10.1。","取决于膜的截留范围。","区分粒子本质。","黏度还与浓度有关。"]);break}
 case 5:{options(...["50kg/mol","100kg/mol","200kg/mol"]);const M=50*2**i;show(bars('理想渗透压',['50','100','200'],[2,1,.5].map(q=>q*RTuj/100),50,'ρᴮ = 1 kg/m³，Π / Pa',2,i),["c = ρᴮ/M","Π = cRT",('M = '+M+' kg/mol'),('Π = '+fm(RTuj/M)+' Pa')],["ρᴮ 表示高分子质量浓度。","25 ℃。","固定每立方米一千克。","不电离示例。"]);break}
 case 6:{options(...["理想","线性修正","含二次项"]);;show(virialUJ(i,1),["Y = Π/(ρᴮRT)","Y = 1/M + A₂ρᴮ + A₃ρᴮ² + …",(['忽略相互作用修正','保留第二维里系数','再保留第三维里系数'][i]),"ρᴮ → 0，Y → 1/M"],["消去理想项中的浓度。","维里展开。","曲率来自高阶项。","三条示例共用截距。"]);break}
 case 7:{value("质量浓度");;show(virialUJ(1,i),[('Y = '+fm(.01+.002*i,5)+' mol/kg'),"A₂ = 0.002 m³·mol/kg²","截距 0.010 mol/kg","M = 100 kg/mol"],["横轴单位 kg/m³。","示例直线的斜率。","去掉浓度项。","取截距倒数。"]);break}
 case 8:{options(...["太小","适中","太大"]);;show(flow(COPY[p-1].title,["选择能截留溶质的膜","检查溶质是否电离","比较压力信号",(['可能漏过膜','可尝试外推','压力读数过小'][i])],n),[(['M 偏小','M 适中','M 偏大'][i]),"检查膜选择性","检查仪器分辨率","还要看离子贡献"],["只作定性分类。","小分子可能漏出。","大分子信号偏弱。","范围随装置而变。"]);break}
 case 9:{options(...["一价","二价","四价"]);const z=model.state(i,0);show(ionsUJ(i,0),["Na_z P → zNa⁺ + Pᶻ⁻",('粒子数倍数 '+(1+z.z)),"Π = (z + 1)cRT",('Π = '+fm(z.Pi,3)+' kPa')],["按完全解离。","加上大阴离子自身。","未加小分子盐。","c 取 1 mol/m³。"]);break}
 case 10:{options(...["一价","二价","四价"]);const z=model.state(i,.5);show(ionsUJ(i,5),["左 Pᶻ⁻ 为 c，右为 0","左 Na⁺ 为 zc + x","左 Cl⁻ 为 x","右 Na⁺、Cl⁻ 各 c₀ − x"],["大离子被截留。","初始钠来自蛋白质盐。","氯来自右室。","图用 c₀ = 5 的平衡值。"]);break}
 case 11:{options(...["活度","稀溶液"]);;show(flow(COPY[p-1].title,["两侧同一温度","比较中性盐化学势","消去共同标准态",(i?'稀溶液改用浓度':'保留活度积')],n),["μ左(NaCl) = μ右(NaCl)","μ = μ° + RT ln a盐","a盐 = a₊ a₋",(i?'c₊左 c₋左 = c₊右 c₋右':'(a₊a₋)左 = (a₊a₋)右')],["忽略压力对盐化学势的微小影响。","标准态相同。","钠与氯各一。","相等的是乘积。"]);break}
 case 12:{value("初盐浓度");const z=model.state(1,i/10);show(ionsUJ(1,i),["(zc + x)x = (c₀ − x)²","(zc + 2c₀)x = c₀²","x = c₀²/(zc + 2c₀)",('x = '+fm(z.x,4)+' mol/m³')],["左室的离子积。","消去同一平方项。","分母为正。","取 z = 2，c = 1 mol/m³。"]);break}
 case 13:{value("初盐浓度");const z=model.state(1,i/10);show(osmUJ(1,i),["Σ左 = zc + c + 2x","Σ右 = 2c₀ − 2x","Π = (zc + c − 2c₀ + 4x)RT",('Π = '+fm(z.Pi,4)+' kPa')],["左边有大阴离子。","右边只有盐。","取左减右。","浓度用 mol/m³，压差从 Pa 换为 kPa。"]);break}
 case 14:{options(...["一价","二价","四价"]);const z=model.state(i,1);show(osmUJ(i,10),["Π/RT = c + z²c²/(zc + 2c₀)","无盐时 Π = (z + 1)cRT","盐远过量时 Π → cRT",('终点 '+fm(z.Pi,4)+' kPa')],["即式 12.10.6 的拆分。","令 c₀ 为零。","保持 z 和 c 固定。","对照极限约 2.479 kPa。"]);break}
 case 15:{value("初盐浓度");const z=model.state(1,i/10);show(apparentUJ(i),["M表 = ρᴮRT/Π","M表/M = cRT/Π",('M表 = '+fm(.1*RTuj/z.Pi,2)+' kg/mol'),"M表 ≤ M"],["用未校正公式。","二价阴离子。","模型中 c 为 1 mol/m³。","只考虑理想唐南修正。"]);break}
 case 16:{value("速度梯度");;show(flowUJ(i),["F = ηA du/dx","η 的单位 Pa·s","A = 0.01 m²，η = 0.1 Pa·s",('阻力 '+fm(.001*i,3)+' N')],["牛顿流体。","梯度单位 s⁻¹。","假想平行液层。","随梯度线性增加。"]);break}
 case 17:{value("溶液黏度");;show(bars('黏度比较',['溶剂','溶液'],[1,i],2,'单位 mPa·s',2,1),["η₀ = 1 mPa·s","ηᵣ = η/η₀",('ηᵣ = '+fm(i)),('ηₛₚ = ηᵣ − 1 = '+fm(i-1))],["同一温度。","相对黏度。","本例分母数值为一。","增比黏度表示相对增量。"]);break}
 case 18:{value("质量浓度");;show(viscUJ(i),[('ρ = '+fm(i)+' kg/m³'),('ηₛₚ = '+fm(i*(.2+.03*i),4)),"比浓黏度 = ηₛₚ/ρ",('结果 '+fm(.2+.03*i,4)+' m³/kg')],["本节黏度公式以 ρ 表示质量浓度。","取教学数据。","除以浓度。","沿曲线看变化。"]);break}
 case 19:{value("质量浓度");;show(viscUJ(i),["ηₛₚ/ρ = 0.20 + 0.03ρ",('外推线读数 '+fm(.2+.03*i,3)),"［η］ = lim(ηₛₚ/ρ)","［η］ = 0.20 m³/kg"],["沿用示例数据。","零点表示外推。","ρ 趋于零。","不是纯溶剂黏度。"]);break}
 case 20:{options(...["卷曲","弯曲","刚直"]);const a=[.5,1,2][i];show(bars('相对分子质量加倍',['卷曲','弯曲','刚直'],[Math.SQRT2,2,4],4,'各自在同一组条件内比较黏度比',3,i),["［η］ = K Mᵣᵅ",('α = '+a),"［η］₂/［η］₁ = 2ᵅ",('增至 '+fm(2**a,3)+' 倍')],["经验关系。","代表性极限。","同一体系内 K 抵消。","勿跨溶剂套用。"]);break}
 case 21:{options(...["苯","丁酮"]);const K=i?3.9e-5:1.03e-5,a=i?.58:.74;show(calibUJ(i,5),["ln［η］ = ln K + α ln Mᵣ",('α = '+a),('K = '+fm(K,7)+' m³/kg'),('示例 ［η］ = '+fm(K*1e5**a,5)+' m³/kg')],["对固定单位下的数值取对数。","直线斜率。","原表 K 列含 10⁻⁵。","取 Mᵣ 为十万。"]);break}
 case 22:{value("特性黏度");const M=(i/1.03e-5)**(1/.74);show(calibUJ(0,Math.log10(M)),["K = 1.03 × 10⁻⁵ m³/kg","α = 0.74","Mᵣ = (［η］/K)^(1/α)",('Mᵣ ≈ '+Math.round(M))],["选定体系。","特性黏度单位 m³/kg。","反解幂律。","检查在 32000 至 1300000 内。"]);break}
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
