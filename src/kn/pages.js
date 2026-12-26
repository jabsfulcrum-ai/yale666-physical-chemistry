const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KN,modes=["1","3","6"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'Kₘ = '+z.Km+' mmol/L　/　极限速率 100 μmol/min')
}
function lab(){
 return box(status('观察','酶底物饱和台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="酶底物饱和台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','米氏常数，毫摩尔每升')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'底物浓度从零到十二毫摩尔每升')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('同体积下比较初始生成量速率，最大值相同。教材用浓度速率，二者相差固定体积因子。'))
}

const predictions=[["单相催化能否通过链机理进行？","能","气相碘催化为例。",5],["能把米氏常数无条件看成解离平衡常数吗？","不能","还包含催化常数。",15],["能由半速点找到米氏常数吗？","能","读半高处对应的底物浓度。",17]]
const quizzes=[["在例中提高氯离子浓度一定加快乙烯氧化。",false,"其余游离浓度固定，氯离子浓度平方在分母。",11],["ES 稳态要求其生成与解离两项单独相等。",false,"还要加上形成产物的速率。",14],["固定底物浓度时，简单米氏速率正比于总酶浓度。",true,"最大速率包含总酶浓度。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["碘键","碳碳键","碳氢键"]);;show(bars('教材近似键能',['I—I','C—C','C—H'],[153,335,420],450,'单位 kJ/mol',0,i),["CH₃CHO → CH₄ + CO",(['I—I','C—C','C—H'][i]),('键能 '+[153,335,420][i]+' kJ/mol'),"碘键较易断裂"],["总反应。","选择一根键。","比较数值。","改变链引发。"]);break}
 case 5:{options(...["直接夺氢","经过碘甲烷"]);;show(flow(COPY[p-1].title,["碘分子解离","从乙醛夺氢","生成甲烷","核对再生"],n),["I₂ ⇌ 2I·","I· + CH₃CHO → HI + CH₃· + CO",(i?'CH₃· + I₂ → CH₃I + I·':'CH₃· + HI → CH₄ + I·'),(i?'CH₃I + HI → CH₄ + I₂':'碘原子已再生')],["引发。","生成甲基。","两条支路。","总计量相同。"]);break}
 case 6:{options(...["通式","酯化"]);;show(flow(COPY[p-1].title,["接受质子","形成中间体","与另一反应物作用","释放质子"],n),[(i?'S 为乙酸，R 为甲醇':'S + H⁺ ⇌ SH⁺'),(i?'羰基氧接受质子':'形成 SH⁺'),(i?'甲醇进攻羰基碳':'SH⁺ + R → P + H⁺'),(i?'生成乙酸甲酯与水':'酸再生')],["选底物。","活化。","进攻。","催化循环。"]);break}
 case 7:{options(...["仅酸固定","R 也固定"]);;show(flow(COPY[p-1].title,["质子化平衡","用游离量表示","代入慢步","合并不变量"],n),[('[SH⁺] = K_c[S][H⁺]'),"v = kK_c[S][H⁺][R]",(i?'v = k′[S]':'v = k′[S][R]'),(i?'准一级':'准二级')],["快速平衡。","按游离浓度。","确定固定项。","看剩余浓度次数。"]);break}
 case 8:{options(...["水受质子","水给质子","乙酸根"]);;show(flow(COPY[p-1].title,["辨认供体","辨认受体","检查共轭对","确定角色"],n),[(['NH₄⁺ + H₂O','H₂O + NH₃','NH₂NO₂ + CH₃COO⁻'][i]),(['⇌ NH₃ + H₃O⁺','⇌ OH⁻ + NH₄⁺','⇌ HNNO₂⁻ + CH₃COOH'][i]),(['水为碱','水为酸','乙酸根为碱'][i]),"质子转移"],["先看反应物。","再看产物。","检查谁接受。","共轭对相差一个质子。"]);break}
 case 9:{options(...["取代","脱质子","进攻"]);;show(flow(COPY[p-1].title,["乙烯配位","水取代氯离子","配位水失去质子","羟基进攻乙烯"],n),[('[PdCl₄]²⁻'),"[C₂H₄PdCl₃]⁻","[C₂H₄PdCl₂(H₂O)]",(['已释放两个 Cl⁻','配位水转为羟基','羟基进攻为慢步'][i])],["起始配离子。","第一次取代。","第二次取代。","看下一步。"]);break}
 case 10:{options(...["钯","铜"]);;show(flow(COPY[p-1].title,["乙烯生成乙醛","二价铜氧化钯","氧气氧化一价铜","催化剂再生"],n),["C₂H₄ + PdCl₂ + H₂O → CH₃CHO + Pd + 2HCl","Pd + 2CuCl₂ → PdCl₂ + 2CuCl","2CuCl + ½O₂ + 2HCl → 2CuCl₂ + H₂O",(i?'消去铜盐，氧气为氧化剂':'消去钯，C₂H₄ + ½O₂ → CH₃CHO')],["还原钯。","恢复钯盐。","恢复铜盐。","相加。"]);break}
 case 11:{value("氯离子倍数");const f=x=>1/(x*x),g=graph('其余浓度固定','氯离子浓度倍数','速率倍数',.5,3,0,4,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'教材简化机理'),["两次取代给 [Cl⁻]⁻²","脱质子给 [H⁺]⁻¹","v ∝ [PdCl₄²⁻][C₂H₄]/([Cl⁻]²[H⁺])",('相对速率 '+fm(f(i),4))],["取平衡关系。","水并入常数。","代入慢步。","看负级数。"]);break}
 case 12:{options(...["活性","分离"]);;show(flow(COPY[p-1].title,["催化中心分散","接触反应物","反应后分离","考虑固载"],n),[(i?'同相不易分开':'局部环境较一致'),(i?'回收需要额外步骤':'选择性可提高'),"固载化改变接触条件","注意传质"],["均相的特点。","应用取舍。","换载体。","检查新限制。"]);break}
 case 13:{options(...["游离","结合","释放"]);;show(enzymeN(i),["E + S ⇌ ES","ES → E + P",(['酶空闲','底物已结合','产物离开'][i]),"[E]₀ = [E] + [ES]"],["结合可逆。","催化。","选择状态。","总酶守恒。"]);break}
 case 14:{options(...["结合","解离","反应"]);;show(flow(COPY[p-1].title,["写出结合通量","减去两条消耗","代入总酶守恒","解出络合物"],n),[(['k₁[E][S]','k₋₁[ES]','k₂[ES]'][i]),"d[ES]/dt ≈ 0","k₁[E][S] ≈ (k₋₁ + k₂)[ES]","[E] = [E]₀ − [ES]"],["选一路。","稳态。","生成与消耗相抵。","代入消元。"]);break}
 case 15:{value("催化与解离速率常数比");;show(bars('相对解离常数',['Kᴅ','Kₘ'],[1,1+i],6,'以解离常数为一',2),["Kₘ = (k₋₁ + k₂)/k₁","Kᴅ = k₋₁/k₁","Kₘ/Kᴅ = 1 + k₂/k₋₁",('相差 '+fm(i*100,1)+'%')],["米氏常数。","解离常数。","取比。","以解离常数为参照。"]);break}
 case 16:{value("底物 / mmol每升");;show(curveN(i,3),[('[ES] = [E]₀[S]/(Kₘ + [S])'),"v = k₂[ES]","vₘ = k₂[E]₀",('v/vₘ = '+fm(i/(3+i),4))],["代入酶守恒。","按浓度速率。","极限。","比值与体积无关。"]);break}
 case 17:{options(...["第一档","第二档","第三档"]);const a=[1,3,6][i];show(curveN(a,a),["v/vₘ = 1/2","2[S] = Kₘ + [S]",('[S] = Kₘ = '+a+' mmol/L'),"v = 50 μmol/min"],["取半高。","交叉相乘。","解出横坐标。","按装置总量。"]);break}
 case 18:{options(...["低浓度","半速","高浓度"]);const x=[.01,1,100][i];show(bars('相对速率',['实际','极限'],[x/(1+x),1],1,'v / vₘ',4,0),[('[S]/Kₘ = '+x),(['v ≈ vₘ[S]/Kₘ','v = vₘ/2','v ≈ vₘ'][i]),('占上限 '+fm(100*x/(1+x),2)+'%'),(['近似一级','过渡区','近似零级'][i])],["选区间。","比较分母。","用原式核对。","仅指底物。"]);break}
 case 19:{value("底物 / mmol每升");const g=graph('双倒数图','1/[S] / (L/mmol)','1/v / (min/μmol)',0,1,0,.04),f=x=>.01+.03*x;show(g.draw(g.series(f)+g.point(1/i,f(1/i)),'装置第二档'),["1/v = 1/vₘ + (Kₘ/vₘ)/[S]","截距 0.01，斜率 0.03","vₘ = 100 μmol/min","Kₘ = 3 mmol/L"],["倒数变换。","按图示单位。","截距倒数。","斜率除以截距。"]);break}
 case 20:{value("初浓度 / mmol每升");;show(curveN(i,3),[('[S]₀ ≫ [E]₀'),"[S] ≈ [S]₀","v₀ = vₘ[S]₀/(Kₘ + [S]₀)",('初速 '+fm(100*i/(i+3),3)+' μmol/min')],["酶量很少。","消耗还少。","取初速。","固定同一体积。"]);break}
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
