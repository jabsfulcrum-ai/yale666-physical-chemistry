const LAB={...HH,...{"topic":"2.8","source":"61–69","origin":"62–63","hero":"标准摩尔反应焓<br>的计算","short":"反应焓的计算","title":"燃烧量热弹","label":"乙醇投料量","modes":["1 mmol","2 mmol","3 mmol"],"labels":["耗醇 / mmol","焓变 / kJ","恒容放热 / kJ"],"scale":["耗醇 / mmol","放热 / kJ"],"first":0,"digits":3,"hint":"298.15 K　 /　水为液态　 /　理想气体近似","action":"量热弹测出的就是燃烧焓吗","body":"选择乙醇量，比较不同反应进度对应的焓变和恒容放热。锁定读数，留意末两列的绝对值。","note":"自拟恒容对照。按反应前后都在 298.15 K、氧气足量、生成液态水估算。两表比较不同反应量，不模拟点火或瞬态温度。","ask":"两列为什么略有差别？","answer":"恒容量热给出热力学能变化。理想气体近似下，每摩尔乙醇的气态计量数和为 −1，需补上体积项才能得到焓变。","ref":"式（2.8.1）至（2.8.5），例 2.8.1 至 2.8.5。甲烷题分列书面结果与按原式独立复算。","guess":"先看水的物态，再判断反应温度变了怎么办。最后考虑绝热时温度为何还能升高。","review":"给反应式补上物态、温度和计量基准，再逐条判断。","last":"查到的数据能直接用吗","wrap":"从物态到温度，再到过程条件。指出一个会让乙醇燃烧热计算出错的细节。","motto":"对物态，调温度，再守恒。"}},MODES=LAB.modes
const predictions=[["能把生成水蒸气的乙醇反应焓直接当标准燃烧焓吗？","不能","标准燃烧产物中水按液态计。",6],["知道反应热容差随温度的变化，能修正反应焓吗？","能","不跨相变时，对反应热容差积分。",11],["绝热反应能使产物升温吗？","能","没有热量跨边界，反应引起的焓降仍可补偿产物升温。",16]],quizzes=[["乙醇燃烧生成液态水时放热更多。",true,"气态水凝结还会释放热量。",6],["升温一定使反应焓增大。",false,"变化方向由反应热容差的符号决定。",11],["恒压绝热且只有体积功时，过程总焓变为零。",true,"这并不要求同温下的反应焓也为零。",16]]
const keys=["d4","d5","d6","d7","d8","d9","heat","d11","heat","heat","d14","d15","fire","fire"],inputs=[["碳","硫","溴"],["正向","逆向","两倍"],["水蒸气","液态水"],["碳和氢","硫和氮","含氮燃料"],["原反应","逆反应"],["生成","反向分解"],"反应温度",["负值","零","正值"],"反应温度","反应温度",["恒压","恒容"],["理论空气","过量 100%"],"试算温度","试算温度"]
const panels=[
(i,n)=>[ladder(['298.15 K 与 100 kPa',['石墨','正交硫','液溴'][i],'稳定单质为基准','目标物按 1 mol 计'],n),['Δ_fH°_m　标准摩尔生成焓',['C(石墨)','S(正交)','Br₂(l)'][i]+' 取零',['C + O₂ → CO₂(g)','H₂ + S + 2O₂ → H₂SO₄(l)','½H₂ + ½Br₂ → HBr(g)'][i],['金刚石　+1.895 kJ/mol','不以单斜硫为零点','溴按液态计'][i]],['由指定温度下的稳定单质生成一摩尔目标物。','稳定相态的单质自身生成焓为零。','反应时各物质分别处于标准态。','相态和晶型是数据的一部分。']],
(i,n,F)=>{const a=[-20,-80,-40][i],b=[-80,-20,-160][i];return [cycle('稳定单质','反应物','产物','Σ反','Σ产','ΔH',n),['Σ反 = '+a+' kJ','Σ产 = '+b+' kJ','Σ反 + ΔH = Σ产','ΔH = '+(b-a)+' kJ'],['用自拟数值表示反应物的生成焓之和。','从同样的单质得到产物。','两条路径的总焓变必须相同。','移项后得到 Σν_B Δ_fH°_m(B)，反应物计量数为负。']]},
(i,n,F,M)=>{let h=i?-285.83:-241.82;return [columns('生成焓贡献　/　kJ',['2CO₂','3H₂O','−乙醇','合计'],[-787.02,3*h,277.69,M.ethanol(!i)]),['C₂H₅OH(l) + 3O₂(g)','→ 2CO₂(g) + 3H₂O'+(i?'(l)':'(g)'),'2(−393.51) + 3('+F(h)+')','− (−277.69) = '+F(M.ethanol(!i))],['298.15 K。反应式以 1 mol 乙醇为准。','产物水有三摩尔，不能漏乘系数。','逐项加总生成焓贡献。','结果单位 kJ/mol。改成液态水后每摩尔乙醇多放出 132.03 kJ。']]},
(i,n)=>[ladder(['1 mol 物质','足量氧气','规定完全氧化产物','标准态　/　同一温度'],n),[['C → CO₂(g)','S → SO₂(g)','C₄H₅N(l) + 5.25O₂'][i],['H → H₂O(l)','N → N₂(g)','→ 4CO₂ + 2.5H₂O(l) + ½N₂'][i],'O₂ 的燃烧焓 = 0','终产物的燃烧焓 = 0'],['不同于由稳定单质生成目标物。','液态水、二氧化硫和氮气按这里的完全氧化约定。','氧气本身无需再氧化。','完全氧化后没有下一步燃烧。']],
(i,n)=>{let a=i?-300:-500,b=i?-500:-300;return [ladder(['反应物直接燃烧','反应物先变为产物','产物再燃烧','抵达相同终点'],n),['Σ燃(反) = '+a+' kJ','Σ燃(产) = '+b+' kJ','ΔH + Σ燃(产) = Σ燃(反)','ΔH = '+(a-b)+' kJ'],['自拟示例，先算直接路径。','再算产物燃烧那一段。','此时共同的是终点，故将产物的燃烧焓移到右边。','标准摩尔反应焓等于 −Σν_B Δ_cH°_m(B)。']]},
(i,n,F)=>[columns('燃烧焓法　/　kJ',['8C','4H₂','扣产物','生成焓'],[-3148.08,-1143.32,4437,145.6],1),['8C(石墨) + 4H₂ → C₈H₈(g)','8(−393.51) + 4(−285.83)','− (−4437) = 145.6 kJ/mol',i?'逆向　−145.6 kJ/mol':'正向　+145.6 kJ/mol'],['按 298.15 K 的标准态计算。','先让单质完全燃烧。','扣去气态苯乙烯的燃烧焓。','对照逆反应时，图仍表示正向分项，逆向焓变取相反数。']],
(i,n,F)=>[ladder(['反应物　'+F(i)+' K','反应物　298.15 K','产物　298.15 K','产物　'+F(i)+' K'],n),['ΔH₁ = −∫ Σ反 C_p dT','ΔH₂ = ∫ Σ产 C_p dT','Δ_rC_p = Σ ν_B C_p(B)','Δ_rH°(T) = Δ_rH°(T₀) + ∫ Δ_rC_p dT'],['积分下限 T₀ 为 298.15 K，上限为 T。降温段加负号。','产物加热方向与积分方向一致。','按反应进度一摩尔计，各项热容乘相应计量数。','两段合并就是基希霍夫公式。']],
(i,n,F)=>{let c=(i-1)*20;return [graph('示意反应焓　/　kJ·mol⁻¹',300,500,500,t=>-10+c*(t-300)/1000,'温度 / K'),['dΔ_rH° / dT = Δ_rC_p','Δ_rC_p = '+c+' J/(mol·K)','ΔT = 200 K','焓变修正 = '+F(.2*c)+' kJ/mol'],['由积分上限求导。','自拟常数，300 K 时的反应焓为 −10 kJ/mol。','热容差恒定，直接相乘。','负斜率使焓变更负，零斜率才保持不变。']]},
(i,n,F)=>{let h=-46.11-.01755*(i-298.15),u=h+.008314*i;return [columns('能量　/　kJ·mol⁻¹',['298 K','恒压','恒容'],[-46.11,h,u]),['½N₂ + 1.5H₂ → NH₃','40.12 − ½×29.65 − 1.5×28.56','Δ_rH° ≈ '+F(h)+' kJ/mol','Δ_rU ≈ '+F(u)+' kJ/mol'],['三者均为理想气体，气态计量数和为 −1。','按教材平均热容差近似取 −17.55 J/(mol·K)。','将 −46.11 kJ/mol 加上热容差乘温差。','由 ΔU = ΔH + RT 按未舍入焓值计算。仅有体积功，恒容热等于 ΔU。']]},
(i,n,F,M)=>[graph('氨生成焓　/　kJ·mol⁻¹',298.15,500,i,M.ammonia,'温度 / K'),['C_p = a + bt + ct²','Δa = −26.55，Δb = 0.02337','Δc = −2.081 × 10⁻⁶','Δ_fH° = '+F(M.ammonia(i),3)+' kJ/mol'],['热容单位 J/(mol·K)。每一列都按氨减半份氮和一份半氢。','常数项积分乘温差，一次项乘平方差再除二。','二次项乘立方差除三，按热容差直接积分。','修正除以一千后加到 −46.11 kJ/mol。此处直接使用未展开的定积分。']],
(i,n)=>[ladder(['封闭系统','绝热，只有体积功',i?'保持体积':'保持压力',i?'热力学能守恒':'焓守恒'],n),['Q = 0',i?'W = 0':'W = −pΔV',i?'ΔU = 0':'ΔU = −pΔV',i?'ΔU反 + ΔU升温 = 0':'ΔH反 + ΔH升温 = 0'],['隔绝热量交换。','功取环境对系统做功为正。','应用热力学第一定律。','没有热损失且反应完全时，可估算理想最高温度。']],
(i,n,F)=>{let o=2+2*i,a=o*79/21;return [columns('产物与余气　/　mol',['CO₂','H₂O','O₂','N₂'],[1,2,o-2,a]),['CH₄ + 2O₂ → CO₂ + 2H₂O(g)','进料 O₂ = '+o+' mol','进料 N₂ = '+F(a)+' mol','剩余 O₂ = '+(o-2)+' mol'],['完全燃烧，忽略高温解离。','过量百分之百是理论需氧量的两倍。','按空气组成换算随行氮气。','下一幕固定采用教材的过量百分之百条件。']]},
(i,n,F,M)=>[columns('能量收支　/　kJ',['恒温反应','升温','余量'],[-802.34,M.rise(i)/1000,M.rise(i)/1000-802.34]),['−393.51 − 2×241.82 + 74.81','ΔH反 = −802.34 kJ','ΔH升温 = '+F(M.rise(i)/1000)+' kJ','余量 = '+F(M.rise(i)/1000-802.34)+' kJ'],['理想气体近似，初态压力调整不产生焓变。','反应热与实际含水蒸气的终态保持一致。','把 CO₂、2H₂O、2O₂ 和 15.05N₂ 的热容求和积分。','余量为正，试算温度偏高。用下一幕核对原书数字。']],
(i,n,F,M)=>[graph('能量余量　/　kJ',1200,1650,i,t=>M.rise(t)/1000-802.34,'温度 / K'),['C = 552.576 + 0.177533t','再减 0.000034093t²','∫ C dt = '+F(M.rise(i)/1000)+' kJ','求根得 T ≈ 1479.02 K'],['t 为开尔文数值，合计热容以 J/K 表示。','二次项为负，积分乘立方差再除三。','从 298.15 积到试算温度，目标为 802.34 kJ。','代入书面值 1497 K 余量约 +13.33 kJ。按所列系数，1479.02 K 才闭合。']]
]
const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const keyFor=p=>p>=4&&p<=PLAN.total-2?keys[p-4]:null
const fm=(v,d=2)=>(Math.abs(v)<1e-12?0:v).toFixed(d).replace('-','−')
function live(u){
 const z=LAB.state(S.amount,u),a=S.lock&&LAB.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+LAB.labels.map((s,j)=>kpi(s,fm(z.data[j],LAB.digits))).join('')+'</div>'+hint(a?'锁定　'+MODES[S.lock.amount]+'　'+a.data.map(x=>fm(x,LAB.digits)).join('　/　'):LAB.hint)
}
function lab(){
 return box(status('观察',LAB.title,btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="'+LAB.title+'"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('对照',LAB.label)+choice(MODES.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,LAB.action)+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint(LAB.note))
}
function lessonPage(p,figureOnly=false){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,M=LAB,j=p-4
 const [art,rows,notes]=panels[j](i,n,F,M)
 if(figureOnly)return art
 const [lo,hi,d,unit]=limits[k],label=inputs[j]
 const extra=Array.isArray(label)?choice(label.map((s,index)=>[index,s]),k,i):param(k,label,10**-d)
 const pretty=s=>s.replace(/_((?:sol|[fr])(?=[HC])|[A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?String(row).split(/(C₆H₆|C₂H₅OH|C₈H₈|C₄H₅N|H₂SO₄|H₂O|CH₄|CO₂|NH₂COONH₄|NH₃|N₂|H₂|O₂|Cl₂|Br₂|LiCl|KCl|HCl|OH⁻|H⁺|Cl⁻|Ca²⁺|\^\{[^}]+\}|Δ_(?:sol|[rf])[HC]°?(?:_[mp])?|[ΔA-Za-zξνγΣ∫]+°?(?:_[A-Za-z₀-₉]+)?)/g).map((v,t)=>{
    if(t%2===0)return pretty(v)
    const count=seen.get(v)||0;seen.set(v,count+1)
    return seg(v+count,pretty(v))
  }).join(''):pretty(String(row))
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),COPY[p-1].en,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(notes[n]))+controls(p),'ec')
}
