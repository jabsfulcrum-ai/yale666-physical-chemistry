const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=KL,modes=["0.2","1","2"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'入射 100 μmol 光子/s　/　指定产物量子产率 '+z.phi)
}
function lab(){
 return box(status('观察','光解吸收光路',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="光解吸收光路"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','量子产率')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'吸光度从零到三')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('单色光演示，忽略反射和散射。速率为指定产物每秒生成的微摩尔数，机理推导另按单位体积定义吸收速率。'))
}

const predictions=[["能用未被反应体系吸收的光直接激发分子吗？","不能","需要先吸收。",7],["一个光子能否通过次级过程带来多次反应？","能","链传递可再生活性粒子。",12],["能把光稳态组成只归因于温度吗？","不能","还要看光照条件。",19]]
const quizzes=[["量子产率的分母总是入射光子数。",false,"要用实际吸收量。",9],["激发态的碰撞失活可降低解离效率。",true,"失活与解离竞争。",14],["长链近似下例题的产物速率正比于吸收光强平方根。",true,"双自由基终止给出平方项。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["基态","单线态","三线态"]);;show(spinL(i),[(i?'电子进入较高能级':'低能级成对'),(i===2?'S = 1':'S = 0'),('多重度 2S + 1 = '+(i===2?3:1)),(['基态单线态','激发单线态','激发三线态'][i])],["先看占位。","总自旋。","计算多重度。","判断状态。"]);break}
 case 5:{options(...["荧光","磷光"]);;show(flow(COPY[p-1].title,["吸光","激发单线态",(i?'转为三线态':'直接辐射'),"回到基态"],n),["S₀ → S₁",(i?'S₁ → T₁':'保持单线态'),(i?'T₁ → S₀':'S₁ → S₀'),(i?'通常较慢':'通常较快')],["先激发。","看是否改变自旋。","辐射返回。","寿命只是典型趋势。"]);break}
 case 6:{options(...["光敏","猝灭"]);;show(flow(COPY[p-1].title,["吸光","激发态","分子碰撞",(i?'失活':'能量传递')],n),[(i?'A + hν → A*':'Hg + hν → Hg*'),(i?'A* + M → A + M':'Hg* + H₂ → Hg + 2H·'),(i?'无辐射返回':'受体解离'),(i?'截断去路':'间接激发')],["初级吸收。","简写碰撞结果。","观察另一物种。","区分作用。"]);break}
 case 7:{options(...["透过","吸收","强光"]);;show(flow(COPY[p-1].title,["光子入射","检查吸收","检查激发方式","检查后续反应"],n),[(['没有吸收','单光子吸收','可能多光子吸收'][i]),"ε = hν",(['无直接激发','一次活化','需另建模型'][i]),"活化不保证反应"],["分类。","每粒光子的能量。","通常采用单光子模型。","区分两条定律。"]);break}
 case 8:{value("波长 / nm");const f=x=>119626.6/x,g=graph('光子能量','λ / nm','E / (kJ/mol)',100,1000,0,1200,3,4);show(g.draw(g.series(f)+g.point(i,f(i)),'真空波长'),["ν = c/λ","ε = hc/λ","E = Lhc/λ",('E = '+fm(f(i),2)+' kJ/mol')],["频率。","单光子。","一摩尔。","短波能量更大。"]);break}
 case 9:{value("吸光度");const a=100*(1-10**(-i));show(lightL(i,2),["透射率 = 10⁻ᴬ",('吸收 '+fm(a,2)+' μmol/s'),('产物 '+fm(2*a,2)+' μmol/s'),(i?'产物量子产率 = 2':'无吸收，不能反推')],["假设无散射。","入射减透射。","选第三档。","分母检查。"]);break}
 case 10:{value("表中行号");const x=i-1,r=['氨分解','二氧化硫氯化','HI 分解','HBr 分解','溴化氢生成','臭氧生成','光气生成','氯化氢生成'][x];show(flow(COPY[p-1].title,["选择反应","查波长","读效率","检查条件"],n),[(r),(['210','420','207–282','207–253','＜600','170–253','400–436','400–436'][x]+' nm'),('φ = '+['0.25','1','2','2','2','1–3','约 10³','约 10⁶'][x]),(['压力可影响','按本行数据','宽温压范围','与上例类似','约二百摄氏度','近室温','随温度和压力变','受氢压和器壁影响'][x])],["按表顺序。","不同波长。","注意数量级。","避免无条件外推。"]);break}
 case 11:{options(...["HI 消耗","氢气生成"]);;show(bars('每摩尔吸收光子',['HI','H₂','I₂'],[2,1,1],2,'单位 mol',1,i),["HI + hν → H· + I·","H· + HI → H₂ + I·","2I· + M → I₂ + M",(i?'氢气产率为一':'HI 量子效率为二')],["光解。","第二分子参与。","第三体带走能量。","按物种计。"]);break}
 case 12:{options(...["引发","传递","终止"]);;show(flow(COPY[p-1].title,["产生自由基","夺氢","再生链载体","复合停止"],n),["Cl₂ + hν → 2Cl·","Cl· + H₂ → HCl + H·","H· + Cl₂ → HCl + Cl·",(['引发一次','两步可重复','2Cl· + M → Cl₂ + M'][i])],["分子光解。","链传递。","氯原子再生。","看对应阶段。"]);break}
 case 13:{options(...["生成","解离","失活"]);;show(flow(COPY[p-1].title,["吸收光子","分出两条去路","稳态净变化为零","解出激发态浓度"],n),["X = [A₂*]",(['生成 k₁Iₐ','解离 k₂X','失活 k₃X[A₂]'][i]),"0 ≈ k₁Iₐ − k₂X − k₃X[A₂]","X = k₁Iₐ/(k₂ + k₃[A₂])"],["记号缩短。","分支。","生成减消耗。","移项。"]);break}
 case 14:{value("失活与解离之比");const f=x=>1/(1+x),g=graph('分支竞争','k₃[A₂]/k₂','效率 φ',0,10,0,1,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'示例取 k₁ = 1'),["d[A·]/dt = 2k₂X","−d[A₂]/dt = k₂X","φ = k₁k₂/(k₂ + k₃[A₂])",('φ = '+fm(f(i),4))],["每次两个原子。","消耗一分子。","除以吸收速率。","失活多，效率低。"]);break}
 case 15:{options(...["氯原子","三氯甲基"]);;show(flow(COPY[p-1].title,["光引发产生两个自由基","传递一消一生","终止一次消耗两个","两种稳态式相加"],n),["R = [CCl₃·]，C = [Cl₂]",(i?'0 ≈ v₂ − v₃ − 2k₄R²C':'0 ≈ 2k₁Iₐ − v₂ + v₃'),"2k₁Iₐ = 2k₄R²C","R = √(k₁Iₐ/(k₄C))"],["缩写浓度。","切换两式，v₂ 夺氢、v₃ 再生氯。","相加抵消传递。","浓度取正根。"]);break}
 case 16:{options(...["传递","终止"]);;show(flow(COPY[p-1].title,["生成 CCl₄","代入自由基浓度","比较两项","长链时忽略较小项"],n),["v = k₃RC + 2k₄R²C",(i?'终止项 = 2k₁Iₐ':'传递项 = k₃√(k₁IₐC/k₄)'),"k = k₃√(k₁/k₄)","v ≈ k√(IₐC)"],["两种来源。","分别代入。","合并常数。","只在传递占优时。"]);break}
 case 17:{value("光强倍数");const g=graph('两种模型','吸收光强倍数','速率倍数',0,9,0,9,3,3);show(g.draw(g.series(x=>x,ink)+g.series(Math.sqrt,signal)+g.point(i,Math.sqrt(i)),'橙线为长链近似，直线为固定量子产率'),[('Iₐ 比值 '+i),('固定产率 '+i+' 倍'),"链反应 v ∝ √Iₐ",('长链 '+fm(Math.sqrt(i),3)+' 倍')],["固定其他条件。","按比例变化。","取平方根。","比较两条线。"]);break}
 case 18:{options(...["吸热","零","放热"]);const a=[40,0,-40][i];show(flow(COPY[p-1].title,["总常数写成乘积","取对数相加","分别求温度导数","看总和符号"],n),["k = k₁K","d ln k/dT = (Eₐ + ΔU°)/(RT²)",('表观能垒 '+(20+a)+' kJ/mol'),(i===2?'升温减慢':'升温加快')],["教材定容形式。","预平衡也有贡献。","取 Eₐ 为二十，内能变为正四十、零或负四十。","看导数符号。"]);break}
 case 19:{options(...["热逆反应","光逆反应"]);;show(flow(COPY[p-1].title,["正向吸光","逆向返回","速率相等","指定光源下组成恒定"],n),["A + B → Y + Z",(i?'逆向也受光驱动':'逆向为热反应'),"v正 = v逆","净速率为零"],["正向。","比较反向条件。","动力学平衡。","内部仍有变化。"]);break}
 case 20:{value("相对吸收光强");const g=graph('双蒽光稳态','相对 Iₐ','相对浓度',0,5,0,2.5,5,5);show(g.draw(g.series(x=>x/2)+g.point(i,i/2),'相对单位下取 k₁/k₋₁ = 0.5'),["v正 = k₁Iₐ","v逆 = k₋₁c双蒽","c双蒽 = k₁Iₐ/k₋₁",('相对浓度 '+fm(i/2,2))],["忽略荧光损失。","热分解一级。","两速率相等。","吸收光强固定才恒定。"]);break}
 case 21:{options(...["热分解","光分解"]);;show(bars('SO₃ 分解率',['热','光'],[30,35],40,'不同条件，单位 %',1,i),["2SO₃ ⇌ 2SO₂ + O₂",(i?'45 °C，指定光照':'630 °C，常压热平衡'),(i?'约 35%':'约 30%'),"不共用热平衡常数"],["比较同一总反应。","读条件。","读教材数值。","区分驱动力。"]);break}
 case 22:{options(...["OH","OD"]);const a=i?2724:3681;show(bars('振动吸收',['OH','OD','示例光'],[3681,2724,3644],4000,'波数 / cm⁻¹',0,i),[('带中心 '+a+' cm⁻¹'),"光波数 3644 cm⁻¹",('相差 '+Math.abs(a-3644)+' cm⁻¹'),(i?'离带较远':'靠近吸收带')],["甲醇同位素分子。","教材数值。","比较差值。","实际看光谱重叠。"]);break}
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
