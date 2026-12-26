const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=EI,modes=["内液1","内液4","内液7"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'内液 pH = '+z.inside+'　/　膜电势按外侧与内侧氢离子活度比计算')
}
function lab(){
 return box(status('观察','玻璃电极酸度计',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="玻璃电极酸度计"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','比较内液不同的三支玻璃电极')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'样品 pH 由 2 增至 10')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('每支电极的内液保持不变。切换电极比较截距，滑动样品 pH 比较斜率。读数未加内外参比项。'))
}

const predictions=[["只看铂片能判定电极类别吗？","不能","须看反应物所在的相。",14],["能用甘汞电极作为参比吗？","能","要给出氯化钾浓度和温度。",9],["固定内液后能用膜电势变化判断样品酸度吗？","能","已知斜率与电势方向即可判断变化。",16]]
const quizzes=[["气体电极一定属于第三类，因为铂不参与反应。",false,"气体和溶液两相都参加反应。",4],["银与氯化银构成的电极属于第二类。",true,"有金属、难溶盐、溶液三相。",8],["样品和内液的氢离子活度相等时，完整仪表读数必为零。",false,"理想膜电势为零，参比贡献仍可能存在。",17]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["锌","氯气"]);;show(stackArt(i),[(i?'Cl₂ + 2e⁻ → 2Cl⁻':'Zn²⁺ + 2e⁻ → Zn'),(i?'气体与溶液':'金属与溶液'),(i?'Pt 导电':'Zn 参加反应'),"第一类电极"],["都按还原方向写。","找出参加反应的两个相。","铂不写入氯气的半反应。","活性物质直接与其离子对应。"]);break}
 case 5:{value("pH");const f=x=>-.05916*x,g=graph('100 kPa','pH','E / V',0,12,-.8,0);show(g.draw(g.series(f)+g.point(i,f(i)),'25 ℃'),["2H⁺ + 2e⁻ → H₂","E° = 0 V","E = −0.05916 pH",('E = '+fm(f(i),4)+' V')],["铂黑为气体反应提供表面。","标准状态下约定为零。","氢气相对压力为一。","样品 pH 越大，电势越负。"]);break}
 case 6:{options(...["配平","求电势"]);;show(flow(COPY[p-1].title,["酸性极放左侧","碱性极放右侧","两极相加消去氢气","平衡常数为水的离子积"],n),[(i?'K_w = 1.008 × 10⁻¹⁴':'½ H₂ → H⁺ + e⁻'),(i?'E° = RT ln K_w / F':'H₂O + e⁻ → OH⁻ + ½ H₂'),(i?'E° = 0.05916 lg K_w':'H₂O → H⁺ + OH⁻'),(i?'E° = '+fm(alk,3)+' V':'z = 1')],["两极都处于相同氢气压力。","注意每个电子对应一份水的解离。","总反应平衡时电动势为零。","标准氢电极电势为零，差值等于碱性氢电极标准电势。"]);break}
 case 7:{options(...["酸性","碱性"]);;show(flow(COPY[p-1].title,["氧气得四个电子","按介质配平","酸性标准电势","加上水解离的贡献"],n),[(i?'O₂ + 2H₂O + 4e⁻':'O₂ + 4H⁺ + 4e⁻'),(i?'→ 4OH⁻':'→ 2H₂O'),"E°酸 = 1.229 V","E°碱 ≈ 1.229 − 0.828 = 0.401 V"],["反应物中都有氧气。","检查氧原子与电荷数。","表值取 25 ℃。","两种介质的差值与氢电极相同。"]);break}
 case 8:{options(...["银氯化银","甘汞"]);;show(stackArt(i+2),[(i?'Hg₂Cl₂ + 2e⁻':'AgCl + e⁻'),(i?'→ 2Hg + 2Cl⁻':'→ Ag + Cl⁻'),(i?'z = 2':'z = 1'),"E = E° − RT ln a(Cl⁻) / F"],["难溶盐参与反应。","生成金属和共同阴离子。","氯离子计量数与电子数相同。","氯离子活度升高时，电势降低。"]);break}
 case 9:{options(...["0.1 mol/L","1 mol/L","饱和"]);;show(calomel(i),["Hg₂Cl₂ + 2e⁻ → 2Hg + 2Cl⁻","E° = 0.26791 V",('KCl　'+fill[i]),('E = '+fm(ref[i],4)+' V')],["金属汞、甘汞和溶液构成三相。","标准电势对应氯离子活度为一。","不同填充液的氯离子活度不同。","读表值，不能把浓度直接当作活度。"]);break}
 case 10:{value("温度 / ℃");const g=graph('甘汞电极','t / ℃','E / V',20,30,.23,.35,5),f=j=>x=>ref[j]+coef[j]*(x-25);show(g.draw(seq(3,j=>g.series(f(j),j===2?signal:ink))+seq(3,j=>g.point(i,f(j)(i))),'由上至下为 0.1、1 mol/L 与饱和'),[('Δt = '+fm(i-25,1)+' ℃'),('0.1 mol/L　'+fm(f(0)(i),5)+' V'),('1 mol/L　'+fm(f(1)(i),5)+' V'),('饱和　'+fm(f(2)(i),5)+' V')],["比较温度与 25 ℃ 之差。","温度每升高一度，下降 0.070 mV。","这一档每度下降 0.24 mV。","饱和填充液每度下降 0.76 mV。"]);break}
 case 11:{value("电动势 / V");const f=x=>(x-.3335)/.05916,g=graph('0.1 mol/L KCl','E / V','pH',.4,.8,0,8);show(g.draw(g.series(f)+g.point(i,f(i)),'25 ℃'),["E_R = 0.3335 V","E_L = −0.05916 pH","E = 0.3335 + 0.05916 pH",('pH = '+fm(f(i)))],["选对甘汞电极。","氢气取标准压力。","右减左出现双负号。","先减 0.3335 V，再除以每单位 pH 的电压差。"]);break}
 case 12:{value("lg Ksp");const f=x=>.7971+.05916*x/2,g=graph('示例','lg Ksp','E° / V',-22,-10,.1,.55);show(g.draw(g.series(f)+g.point(i,f(i)),'改变假定的溶度积观察趋势'),["Hg₂Cl₂ → Hg₂²⁺ + 2Cl⁻","Hg₂²⁺ + 2e⁻ → 2Hg","E° = E°金属 + RT ln K_sp / (2F)",('示例 E° = '+fm(f(i),4)+' V')],["溶解的标准吉布斯函数变为 −RT ln Ksp。","加上亚汞离子的还原反应。","总和除以负的二倍法拉第常数。","取金属电势 0.7971 V。滑块改变假设参数，实际甘汞电极取表值。"]);break}
 case 13:{options(...["酸性","碱性"]);;show(stackArt(4).replace('H⁺',i?'OH⁻':'H⁺'),[(i?'Sb₂O₃ + 3H₂O + 6e⁻':'Sb₂O₃ + 6H⁺ + 6e⁻'),(i?'→ 2Sb + 6OH⁻':'→ 2Sb + 3H₂O'),"z = 6",(i?'E 随 OH⁻ 活度增大而降低':'E 随 H⁺ 活度增大而升高')],["氧化物参与反应。","检查两侧原子数。","每个锑接受三个电子。","酸与碱的标准电势相差 RT ln Kw / F。"]);break}
 case 14:{options(...["铁电对","锰电对"]);;show(stackArt(i+5),[(i?'MnO₄⁻ + 8H⁺ + 5e⁻':'Fe³⁺ + e⁻'),(i?'→ Mn²⁺ + 4H₂O':'→ Fe²⁺'),(i?'z = 5':'z = 1'),"铂不消耗"],["反应物在同一溶液中。","还原产物也在溶液中。","根据化合价配平。","导体只传递电子，须在工作范围内保持惰性。"]);break}
 case 15:{options(...["内液1","内液4","内液7"]);;show(probe(i,6),["内参比 Ag / AgCl",('内液 pH = '+[1,4,7][i]),"外侧样品 pH = 6",('Eₘ = '+fm(model.state(i,.5).E)+' mV')],["内参比保持稳定。","换一支内液不同的电极。","样品保持不变。","内外两侧活度比改变，膜电势随之变化。"]);break}
 case 16:{value("样品 pH");const f=x=>59.16*(4-x),g=graph('内液 pH = 4','样品 pH','膜电势 / mV',2,10,-400,200);show(g.draw(g.series(f)+g.point(i,f(i)),'25 ℃'),["Eₘ = RT ln(a₁/a₂) / (zF)","z = +1","Eₘ / mV = 59.16 (4 − pH)",('Eₘ = '+fm(f(i))+' mV')],["按外侧除以内侧。","氢离子带一个单位正电荷。","氢离子活度的负常用对数就是 pH。","两侧 pH 相同时理想膜电势为零。"]);break}
 case 17:{value("样品 pH");;show(probe(1,i),["E = E内 + Eₘ − E外","E = C − 59.16 pH　(mV)","E(7) = 0 mV　校准后",('相对读数 '+fm((7-i)*59.16)+' mV')],["只考虑内外参比和膜电势。","内液及两个参比项并入截距。","以 pH 为七的缓冲液为零点。","这是减去校准读数的相对电压。"]);break}
 case 18:{options(...["Na⁺","Ca²⁺","F⁻"]);const z=[1,2,-1][i];show(flow(COPY[p-1].title,["选择相应敏感膜","保持内液不变","外侧活度乘十","比较电势增量"],n),[('z = '+z),"Δ ln a = ln 10","ΔEₘ = 59.16 mV / z",('ΔEₘ = '+fm(59.16/z)+' mV')],["电荷数包括符号。","外侧活度增加一个数量级。","温度为 25 ℃。","电荷数的绝对值加倍，理想斜率的大小减半。"]);break}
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
