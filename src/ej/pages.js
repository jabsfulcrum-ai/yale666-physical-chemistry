const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EJ,modes=["充电","放电","往返"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'以 1 mmol 可交换锂计　/　相对起点净转移 '+fm(z.dq,2)+' C')
}
function lab(){
 return box(status('观察','锂离子电池剖面台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="锂离子电池剖面台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','改变电池工作过程')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'所选过程的进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左侧为正极，右侧为石墨负极。百分数只表示可交换的这部分锂。往返时看两条路径同时反向。'))
}

const predictions=[["同一总反应选择不同半反应，能改变电动势吗？","能","若电子转移数不同，单位电量的功会改变。",7],["没有净氧化数变化的中和反应能设计成电池吗？","能","让两极的气体互相抵消。",10],["两极标准电势相同，仍能输出电功吗？","能","两侧活度不同，实际电极电势仍可能有差别。",16]]
const quizzes=[["沉淀反应的标准平衡常数就是溶度积。",false,"方向相反，二者互为倒数。",12],["两支银电极在不同银离子活度下可以形成浓差电池。",true,"电极电势受到离子活度影响。",15],["放电时电子通过隔膜从石墨抵达正极。",false,"电子走外电路，锂离子通过隔膜。",21]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["氧化极","还原极"]);;show(flow(COPY[p-1].title,["配平总反应","选定一个半反应","相减得到另一极","核验物质和电荷"],n),[(i?'右极得电子':'左极失电子'),(i?'电子在左边':'电子在右边'),"电子得失数相等","两半反应相加得总反应"],["按自发放电方向组织。","识别氧化与还原。","必要时同乘一个系数。","检查同种物质是否处于相同状态。"]);break}
 case 5:{options(...["左极","右极"]);;show(flow(COPY[p-1].title,["Cu 接触 Cu⁺","Pt 接触 Cu²⁺ 和 Cu⁺","等活度的 Cu⁺ 合并","外电路转移一份电子"],n),[(i?'Cu²⁺ + e⁻ → Cu⁺':'Cu → Cu⁺ + e⁻'),"Cu │ Cu⁺ ‖ Cu²⁺,Cu⁺ │ Pt","Cu + Cu²⁺ → 2Cu⁺","z₁ = 1"],["左极金属溶解，右极离子还原。","右端铂只导电。","两份一价铜离子都保留在右式。","一摩尔目标反应对应一摩尔电子。"]);break}
 case 6:{options(...["左极","右极"]);;show(flow(COPY[p-1].title,["Cu 接触 Cu²⁺","Pt 接触 Cu²⁺ 和 Cu⁺","消去一份等活度 Cu²⁺","外电路转移两份电子"],n),[(i?'2Cu²⁺ + 2e⁻ → 2Cu⁺':'Cu → Cu²⁺ + 2e⁻'),"Cu │ Cu²⁺ ‖ Cu²⁺,Cu⁺ │ Pt","Cu + Cu²⁺ → 2Cu⁺","z₂ = 2"],["一份铜对应两份电子。","两边都有二价铜离子。","一份二价铜离子在两边相消。","改变了电子走的路径。"]);break}
 case 7:{options(...["第一种","第二种"]);;show(bars('每摩尔目标反应',['方案一','方案二'],[1,2],2,'转移电子 / mol',0,i),["ΔᵣG₁ = ΔᵣG₂","−F E₁ = −2F E₂","E₁ = 2 E₂",(i?'Q₂ = 2F':'Q₁ = F')],["同一始末状态。","分别代入 z。","数值关系含符号，不保证正向自发。","电动势乘电量才对应可逆电功的大小。"]);break}
 case 8:{options(...["酸液","碱液"]);;show(battery(3).replace('H⁺',i?'OH⁻':'H⁺').replace('持续供料，水从阴极排出','氢氧电池'),[(i?'H₂ + 2OH⁻ → 2H₂O + 2e⁻':'H₂ → 2H⁺ + 2e⁻'),(i?'½O₂ + H₂O + 2e⁻ → 2OH⁻':'½O₂ + 2H⁺ + 2e⁻ → H₂O'),"H₂ + ½O₂ → H₂O","z = 2"],["先写左极氧化。","右极接受等量电子。","酸碱介质中的中间离子不同。","对应相同总反应。"]);break}
 case 9:{options(...["配平","测量"]);;show(flow(COPY[p-1].title,["银转成氯化银","氯气转成氯离子","消去共同氯离子","测标准电动势及斜率"],n),[(i?'ΔG° = −F E°':'Ag + Cl⁻ → AgCl + e⁻'),(i?'ln K° = F E° / (RT)':'½Cl₂ + e⁻ → Cl⁻'),(i?'ΔS° = F ∂E°/∂T':'Ag + ½Cl₂ → AgCl'),(i?'ΔH° = ΔG° + T ΔS°':'Ag │ AgCl │ Cl⁻ │ Cl₂ │ Pt')],["这里 z 为一。","标准平衡常数由标准电动势求出。","斜率按定压取值。","由单质生成一摩尔产物，可求标准生成量。"]);break}
 case 10:{options(...["氢电极","氧电极"]);;show(flow(COPY[p-1].title,["左侧碱性","右侧酸性","气体压力相等","相加消去气体"],n),[(i?'2OH⁻ → ½O₂ + H₂O + 2e⁻':'½H₂ + OH⁻ → H₂O + e⁻'),(i?'½O₂ + 2H⁺ + 2e⁻ → H₂O':'H⁺ + e⁻ → ½H₂'),(i?'2H⁺ + 2OH⁻ → 2H₂O':'H⁺ + OH⁻ → H₂O'),"每生成 1 mol 水转移 1 mol 电子"],["先写碱性一侧的氧化。","再写酸性一侧的还原。","所选气体在两极间相消。","氧电极写法按两摩尔水计，归一后比较。"]);break}
 case 11:{options(...["左极","右极"]);;show(flow(COPY[p-1].title,["左极生成氯化银","右极析银","金属银相消","净反应为沉淀"],n),[(i?'Ag⁺ + e⁻ → Ag':'Ag + Cl⁻ → AgCl + e⁻'),"Ag │ AgCl │ Cl⁻ ‖ Ag⁺ │ Ag","Ag⁺ + Cl⁻ → AgCl","J = 1 / [a(Ag⁺) a(Cl⁻)]"],["半反应都含银。","左右两液分开。","两侧同态的纯银抵消。","纯固体活度取一。"]);break}
 case 12:{options(...["查表","计算"]);;show(flow(COPY[p-1].title,["右极减左极","写沉淀反应商","平衡时 E 为零","反解溶度积"],n),[(i?'E° = −0.05916 lg K_sp':'E_R° = 0.7994 V'),(i?'lg K_sp = −9.7573':'E_L° = 0.22216 V'),(i?'K_sp = 1.749 × 10⁻¹⁰':'E° = 0.57724 V'),(i?'K° = 1 / K_sp':'E = E° − RT ln J / F')],["标准值来自表 7.7.1。","沉淀反应商在平衡时是溶度积的倒数。","取常用对数的反函数。","注意沉淀和溶解方向相反。"]);break}
 case 13:{value("lg(离子积 / Ksp)");const g=graph('氯化银','lg(IP / Ksp)','E / mV',-2,2,-120,120);show(g.draw(g.series(x=>59.16*x)+g.point(i,59.16*i),'IP 为离子活度积'),["IP = a(Ag⁺) a(Cl⁻)","E = RT ln(IP / K_sp) / F",('E = '+fm(59.16*i)+' mV'),(i>0?'沉淀方向自发':i<0?'溶解方向自发':'沉淀溶解平衡')],["按活度计算。","代入标准电势表达式。","常用对数系数为每十倍 59.16 mV。","这里讨论热力学方向，未涉及成核速率。"]);break}
 case 14:{value("lg(p₁ / p₂)");;show(concentration(0,i),["H₂(p₁) → 2H⁺ + 2e⁻","2H⁺ + 2e⁻ → H₂(p₂)","E = RT ln(p₁/p₂) / (2F)",('E = '+fm(29.58*i)+' mV')],["左侧气体压力较高或相等。","两极氢离子活度相同。","标准电动势为零。","压力比每增大十倍，电势差增加 29.58 mV。"]);break}
 case 15:{value("lg(a₁ / a₂)");;show(concentration(1,i),["Ag → Ag⁺(a₂) + e⁻","Ag⁺(a₁) + e⁻ → Ag","E = RT ln(a₁/a₂) / F",('E = '+fm(59.16*i)+' mV')],["稀侧在左。","浓侧在右。","标准电势相减为零。","两液等活度时推动力消失。"]);break}
 case 16:{value("高低之比");const e=29.58*Math.log10(i);show(bars('相同倍数',['氢气','银离子'],[e,2*e],120,'mV',2),["E° = 0",('氢气 '+fm(e)+' mV'),('银离子 '+fm(2*e)+' mV'),"E银 = 2 E氢"],["分别使用相同的两支电极。","氢气 z 为二。","银离子 z 为一。","同一比值下差别来自电子计量。"]);break}
 case 17:{options(...["一次","二次","燃料"]);;show(battery([0,1,3][i]),[(['内部储存，单次使用','内部储存，可以充电','外部供给燃料和氧化剂'][i]),"电极传递电子","电解质传递离子","隔膜避免直接短接"],["先分清反应物从哪里来。","要有合适的电势和反应速率。","需要足够的电导率和稳定性。","隔膜还要有足够的机械强度。"]);break}
 case 18:{options(...["负极","正极"]);;show(battery(0),[(i?'MnO₂ + 2H₂O + 2e⁻':'Zn + 4OH⁻'),(i?'→ Mn(OH)₂ + 2OH⁻':'→ [Zn(OH)₄]²⁻ + 2e⁻'),"Zn + MnO₂ + 2H₂O + 2OH⁻","→ [Zn(OH)₄]²⁻ + Mn(OH)₂"],["分两行看半反应。","核对两摩尔电子。","后两行是合并后的简化反应。","氢氧根净消耗两份。"]);break}
 case 19:{options(...["放电","充电"]);;show(battery(1,i),[(i?'PbSO₄ + 2e⁻ → Pb + SO₄²⁻':'Pb + SO₄²⁻ → PbSO₄ + 2e⁻'),(i?'PbSO₄ + 2H₂O → PbO₂':'PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻'),(i?'+ SO₄²⁻ + 4H⁺ + 2e⁻':'→ PbSO₄ + 2H₂O'),(i?'硫酸增加，两极恢复':'硫酸减少，两极形成 PbSO₄')],["先看铅极。","接下来的两行是二氧化铅极反应。","电子数都是二。","每个反应单位涉及两份硫酸。"]);break}
 case 20:{options(...["负极","正极"]);;show(battery(2),[(i?'xNiOOH + xH₂O + xe⁻':'MHₓ + xOH⁻'),(i?'→ xNi(OH)₂ + xOH⁻':'→ M + xH₂O + xe⁻'),"MHₓ + xNiOOH","→ M + xNi(OH)₂"],["x 表示每份合金对应的氢原子数。","每转移一份氢，对应一份电子。","前两式相加，约掉水与氢氧根。","简化反应里碱液不净消耗。"]);break}
 case 21:{options(...["充电","放电"]);;show(rock(i,.35),[(i?'石墨脱出 Li⁺':'正极脱出 Li⁺'),"Li⁺ 穿过隔膜","电子走外电路",(i?'锂离子嵌回正极':'锂离子嵌入石墨')],["两极是可以容纳锂的主体材料。","只有离子经电解液移动。","电荷由两条路径协同传递。","充电方向与放电方向相反。"]);break}
 case 22:{options(...["阳极","阴极"]);;show(battery(3),[(i?'½O₂ + 2H⁺ + 2e⁻ → H₂O':'H₂ → 2H⁺ + 2e⁻'),"质子通过交换膜","电子经过负载","H₂ + ½O₂ → H₂O"],["燃料与空气持续分别送入。","电解质在此为质子交换膜。","负载利用电功。","总反应与氢氧燃烧一致，能量转化路径不同。"]);break}
 case 23:{value("类型编号");const name=['碱性','磷酸','熔融碳酸盐','固体氧化物','质子交换膜'][i-1],ion=['OH⁻','H⁺','CO₃²⁻','O²⁻','H⁺'][i-1];show(flow(COPY[p-1].title,[(name),('典型载流离子 '+ion),"外部送入反应物","排出产物并管理热量"],n),[(name+'燃料电池'),('载流离子 '+ion),([2,5].includes(i)?'从阳极到阴极':'从阴极到阳极'),"电子从阳极经负载到阴极"],["按电解质区分。","这里以典型体系为例。","离子的符号决定迁移方向。","还需考虑催化剂、成本和燃料供给。"]);break}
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
