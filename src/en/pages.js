const steps={4:3,5:2,6:2,7:2,9:2,10:3,12:3,13:4,14:3,15:2,19:3}
const predictions=[
 ['两块金属只彼此换热，能从低温向高温自发传热吗？','不能','逆向传热虽守恒，却会让孤立整体的熵下降。',16],
 ['一个封闭系统不吸热也不放热，熵能增加吗？','能','理想气体向真空自由膨胀，Q = 0，熵变为正。',14],
 ['一个过程自发进行时，系统自身的熵能减少吗？','能','放热的一侧可以熵减。把环境也计入，合计熵增。',17]]
const quizzes=[
 ['循环回到原态，工质的熵变为零，所以热温商之和一定为零。',false,'只有可逆循环取等号。不可逆循环中工质熵变仍为零，热温商之和却小于零。',12],
 ['不可逆过程的熵变，可以沿连接相同端态的可逆路径来算。',true,'熵只取决于状态。可以更换计算路径，实际途径的热量却不能照搬。',13],
 ['一块金属降温时熵减少，所以它一定不可能自发冷却。',false,'还要算环境的熵变。较冷的一侧接受同样的热，增加的熵更多。',17]]
const metrics=(...a)=>'<div class="cn-metrics">'+a.map(x=>kpi(...x)).join('')+'</div>'
const strip=(t,v)=>`<div class="en-strip"><span>${t}</span><b>${v}</b></div>`
const result=(e,t)=>mathBlock(e,t,'cn-result')
const q1=()=>seg('q1',frac('Q₁','T₁')),q2=()=>seg('q2',frac('Q₂','T₂'))
const rdiv=()=>frac('δQᵣ','T'),divQ=()=>frac('δQ','T')
const integrate=(rev=false,b=false)=>`<span class="en-int">∫<sub>${b?2:1}</sub><sup>${b?1:2}</sup></span> ${rev?rdiv():divQ()}`
const loop=rev=>'∮ '+(rev?rdiv():divQ())
const guide=(i,total)=>`<b class="en-step">${pad(i+1)}　/　${pad(total+1)}</b>`
const eqSteps=(p,lines,extra='',before='')=>{
 const [f,why,num]=lines[st(p)]
 return status('推导','逐步核对',guide(st(p),steps[p]))+before+result(f,num)+extra+hint(why)+controls(p)
}
const fig=(id,title,drawing,cap='',action='')=>status(id,title,action)+`<div class="en-plate">${drawing}</div><div class="cn-legend">${cap}</div>`
const entropyValue=x=>x&&Math.abs(x)<.001?fmt(x,Math.abs(x)<.00001?8:6):fmt(x,3)
const qText=s=>(s.q/1000).toFixed(3)+' kJ'
const showT=t=>t.toFixed(1)+' K'
function meters(s){
 return metrics(['A　/　左表',showT(s.A)],['B　/　右表',showT(s.B)],['已传递',qText(s)])+
 metrics(['ΔUᴬ / J',fmt(-s.q,1)],['ΔUᴮ / J',fmt(s.q,1)],['ΔU合 / J','0'])
}
function rigCaption(s){
 return strip(S.contact===1?(s.A===s.B?'同温　/　净热流为零':'接通　/　A → B'):S.contact>0?'导热桥下移':'导热桥断开','ΔT = '+(s.A-s.B).toFixed(1)+' K')
}
function contactLab(){
 const s=EN.pair(S.hot,S.sink,S.phase)
 return box(status('01','绝热箱　·　双温度表',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 `<div class="cn-machine" data-drag="cylinder">${svg(620,263,outlineBody(s),'class="rig en-fig" aria-label="导热桥与两只温度表"')}</div><div class="en-transfer">${transferLine(s)}</div>`,
 status('实验','热容各为 100 J/K')+`<div class="en-info">${rigCaption(s)+meters(s)}</div>`+
 `<div class="cn-phase"><div>${['初态','一半','平衡'].map((v,i)=>btn(v,'phase:'+i/2,i/2===S.phase)).join('')}</div>${slider('phase',0,1,.001,'传热进度')}</div>`+
 `<div class="between">${btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.contact===0?'接通并运行 ▷':'继续传热 ▷','play',false,'major')}${btn('断开并复原','origin')}</div>`+
 hint('系统与外界没有热和功的交换。把同样多的能量反向传递，守恒关系会改变吗？'),'en-lab')
}
function balanceData(s){
 const k=S.lock,prev=k&&EN.pair(k.hot,k.sink,k.phase)
 return metrics(['ΔSᴬ',entropyValue(s.a)],['ΔSᴮ',entropyValue(s.b)],['合计　J/K',entropyValue(s.total)])+
 strip('A '+showT(s.A)+'　B '+showT(s.B),'Q = '+s.q.toFixed(1)+' J')+
 (prev?strip('锁定值　'+k.hot+' / '+k.sink+' K',entropyValue(prev.total)+' J/K'):'')
}
function equilibriumLab(){
 const s=EN.pair(S.hot,S.sink,S.phase)
 return box(status('03','孤立系统　/　总熵变')+`<div class="cn-plot" data-drag="curve">${equilibrium()}</div>`+
 `<div class="cn-legend"><b>传热进度</b>${slider('phase',0,1,.001,'传热进度')}${btn('至同温','phase:1')}</div>`,
 param('hot','初温 A')+param('sink','初温 B')+`<div class="en-info">${balanceData(s)}</div>`+
 `<div class="between">${btn(S.lock?'取消锁定':'锁定比较','lock',!!S.lock)}${btn('撤销','undo',false,'',airUndo.length?'':'disabled')}${btn('初态','phase:0')}</div>`+
 result('ΔS<sub>孤</sub> ≥ 0','6')+hint('每块 ΔS = C ln(T末 / T初)。同温时总熵最大。若再传热，沿虚线试算的总熵会下降。'),'en-balance')
}
function lessonPage(p){
 const n=st(p)
 switch(p){
 case 3:return contactLab()
 case 4:return box(fig('01','可逆热机',thermalMachine(50,true),'热量以工质吸热为正，温度以 K 为单位。'),
  eqSteps(p,[
   [seg('q1','Q₁')+' + '+seg('q2','Q₂')+' = 300 J','工质回到初态，内能变化为零。两份热量的和恰好等于输出功。'],
   [seg('q1',frac('600','600'))+' + '+seg('q2',frac('−300','300'))+' = 0','分别除以换热时的温度，得到 +1 J/K 和 −1 J/K。两项恰好抵消。'],
   [q1()+' + '+q2()+' = 0','把 ηᵣ = 1 + Q₂/Q₁ 与 1 − T₂/T₁ 相等，整理就得到上式。它适用于任意可逆卡诺循环。'],
   [seg('q1',frac('δQᵣ₁','T₁'))+' + '+seg('q2',frac('δQᵣ₂','T₂'))+' = 0','把循环做得很小，热量写成微元。下标 r 表示可逆，δ 提醒我们热量与路径有关。']
  ],metrics(['吸热段','+1 J/K'],['放热段','−1 J/K'])))
 case 5:return box(fig('图 3.3.1','可逆循环的分割',partition(),'<b>选中窄带</b>'+slider('strip',0,99,1,'选中窄带'),btn('放大 ↗','scan:1')),
   eqSteps(p,[
    [seg('sum','δQᵣ₁ / T₁ + δQᵣ₂ / T₂')+' = 0','橙色窄带有两条等温线和两条可逆绝热线。绝热段上 δQᵣ = 0，只剩两段换热。'],
    [seg('sum','∑ '+rdiv())+' = 0','把小循环相加。相邻绝热线的重合部分方向相反，互相抵消。加密分割，看外沿怎样贴近原曲线。','1'],
    [seg('sum',loop(true))+' = 0','分割趋于无限细，求和就变成环路积分。可逆换热时的 T 也是系统的热力学温度。','2']
   ],'',choice([4,8,16,40].map(x=>[x,x+' 条']),'cells',S.cells)))
 case 6:return box(fig('02','相同端态的两条可逆路',returning(false,n),'记 ω = δQᵣ / T，甲、乙两路都可逆。'),
  eqSteps(p,[
   [seg('a','∫₁² ω')+' = A','从状态 1 走到状态 2，先把甲路的积分记成 A。假如换一条路，结果会怎样？'],
   [seg('a','A')+' + '+seg('b','∫₂¹ ω')+' = 0','沿乙路返回。甲去乙回构成可逆循环，闭合积分为零。'],
   [seg('a','A')+' = −∫₂¹ ω = '+seg('b','∫₁² ω'),'乙路可逆，调换积分限只变符号。任意两条可逆去程的积分相等，ω 因而是某个状态函数的全微分。']
  ],mathBlock(loop(true)+' = 0','2')))
 case 7:return box(fig('03','两条可逆路径',tsPlot(),'<b>等温段</b>'+slider('isot',300,600,10,'等温段温度')+'<b>'+S.isot+' K</b>'),
  eqSteps(p,[
   [seg('ds','dS')+' = '+seg('w',rdiv()),'把这个状态函数叫做熵，用 S 表示，单位是 J/K。可逆绝热段上 δQᵣ = 0，所以竖直段等熵。','3a'],
   [seg('ds','ΔS = S₂ − S₁')+' = '+seg('w',integrate(true)),'用任何可逆路径连接初末态。橙色等温段的温度升高，曲线下的面积增大，所需的热也变多。','3b'],
   [seg('ds','ΔS')+' = '+seg('w',frac(2*S.isot+' J',S.isot+' K'))+' = 2 J/K','两条路的熵变相同。热量可以改变，熵变仍等于横向跨度。对不可逆过程也能用这条可逆替代路径。']
  ],metrics(['300 K 直达','600 J'],['选定路径',2*S.isot+' J'],['熵变','2 J/K'])))
 case 8:{
  const n=S.count,k=S.opened?2**n:1
  return box(fig('04','等概率位置模型',particles(),'<b>粒子数</b>'+slider('count',1,8,1,'粒子数')+'<b>'+n+' 个</b>'),
   status('玻尔兹曼','微观状态数')+result('S = k ln Ω')+
   '<div class="between">'+choice([[0,'隔开'],[1,'开放']],'opened',S.opened)+btn('下一种分配','shuffle',false,'',S.opened?'':'disabled')+'</div>'+
   metrics(['Ω　/　位置分配',k+' 种'],['ΔS / k',Math.log(k).toFixed(3)])+
   hint('k 是玻尔兹曼常数。只数带编号粒子所在的半室，开放后共有 2ⁿ 种分配。切换其中一种不会改变可能的总数。'))
 }
 case 9:return box(fig('05','恒压可逆加热',phases(),'同一份纯物质　/　粒子活动范围示意'),
  eqSteps(p,[
   ['T > 0，　'+seg('q','δQᵣ > 0')+' ⇒ dS > 0','可逆吸热使熵增加。固体中粒子通常局限在格点附近，先让温度升到熔点。'],
   [seg('q','ΔS<sub>熔</sub>')+' = '+frac('ΔH<sub>熔</sub>','T<sub>熔</sub>')+' > 0','在熔点可逆熔化。虽然温度不变，吸收的潜热仍让熵增加，粒子能在液体中移动。'],
   [seg('q','ΔS<sub>汽</sub>')+' = '+frac('ΔH<sub>汽</sub>','T<sub>沸</sub>')+' > 0','继续加热至沸点再可逆汽化。沿这条路径，气态的熵大于液态，液态又大于固态。']
  ],mathBlock(['S<sub>固</sub>','S<sub>液</sub> > S<sub>固</sub>','S<sub>气</sub> > S<sub>液</sub> > S<sub>固</sub>'][n])))
 case 10:return box(fig('01','两热源间的一般热机',thermalMachine(40),'T₁ > T₂ > 0　　Q₁ > 0　　Q₂ < 0'),
  eqSteps(p,[
   [seg('e','η')+' ≤ '+seg('r','ηᵣ'),'同一对热源间任意热机的效率都不超过可逆机。用卡诺定理确定不等号的方向。'],
   [seg('e',frac('Q₁ + Q₂','Q₁'))+' ≤ '+seg('r',frac('T₁ − T₂','T₁')),'左边是净输出功与吸热量之比。右边是可逆效率。Q₂ 保留负号，不再额外减一次。'],
   [seg('e',frac('Q₂','Q₁'))+' ≤ −'+seg('r',frac('T₂','T₁')),'两边各减 1。接下来同乘正数 Q₁/T₂，不等号方向保持不变。'],
   [seg('r',frac('Q₁','T₁'))+' + '+seg('e',frac('Q₂','T₂'))+' ≤ 0','把右边移到左边。可逆循环等于零，不可逆循环严格小于零。这里的 T₁、T₂ 是热源温度。']
  ],metrics(['热机效率','40%'],['可逆上限','50%'])))
 case 11:{
  const e=EN.engine(S.eta),sign=S.eta===50?'=':S.eta>50?'>':'<'
  return box(fig('02','效率与热温商',enginePlot(),'<b>效率 η</b>'+slider('eta',0,70,1,'热机效率')+'<b class="en-eta">'+S.eta+'%</b>'),
   status('试算',sign==='>'?'违反第二定律':sign==='='?'可逆极限':'不可逆',btn('回到上限','set:eta:50'))+
   metrics(['Q₁','+600 J'],['Q₂',fmt(e.release,0)+' J'],['输出功',e.out+' J'])+
   mathBlock(frac('600','600')+' + '+frac(fmt(e.release,0),'300')+' = '+fmt(e.sum,2)+' J/K')+
   result('∑ Qᵢ / Tᵢ　'+sign+' 0')+hint(sign==='>'?'能量仍然守恒，热温商之和却为正。这只是假设，不能制成这样的热机。':sign==='='?'每吸收 600 J 热量，可逆机输出 300 J 功。再增加输出就会越过上限。':'比可逆机少输出 '+(300-e.out)+' J 功，冷源便多收到 '+(300-e.out)+' J 热量。两个热源合计增加 '+(-e.sum).toFixed(2)+' J/K 的熵。'))
 }
 case 12:{
  const r=EN.bank(S.loss)
  return box(fig('03','同一循环的三次换热',reservoirs(),'温度取各次换热对应的热源温度。'),
  eqSteps(p,[
   ['∑ᵢ '+frac('Qᵢ','Tᵢ')+' ≤ 0','用可逆辅助机抵消各热源的换热，只留参考热源 T₀。组合循环从它吸热 T₀Σ(Qᵢ/Tᵢ)。按开尔文说法，这个量不能为正。'],
   [seg('sum','600 / 600 = +1'),'第一站吸热。此时尚未完成一周，部分和可以为正。'],
   [seg('sum','1 + 180 / 450 = +1.4'),'第二站仍然吸热。不同温度下的热量要先各自除以热源温度，再相加。'],
   [seg('sum',loop(false))+' ≤ 0','末站放热，全周净输出功为 '+r.out+' J。热源足够多、每份热量趋于无穷小时，求和变成循环积分。']
  ],strip(n===3?'全周合计':'已计入',fmt(r.sum(n),2)+' J/K'),choice([[0,'可逆'],[1,'不可逆']],'loss',S.loss)))
 }
 case 13:return box(fig('图 3.3.2','补足可逆回程',returning(true,n),'虚线只连接端态，不能读取中间平衡压强。',btn('放大 ↗','scan:2')),
  eqSteps(p,[
   [seg('a','Iₐ = '+integrate()),'先算实际不可逆去程 a 的热温商积分。每一项的分母是对应热源的温度。'],
   [seg('a','Iₐ')+' + '+seg('b',integrate(true,true))+' < 0','接上可逆回程 b。只要去程不可逆，整个循环就不可逆，循环积分严格小于零。'],
   [seg('a','Iₐ')+' < '+seg('b',integrate(true))+' = ΔS','只将可逆回程调换积分上下限。右边变成沿 b 从 1 到 2 的熵变，端态和 a 相同。'],
   [seg('b','ΔS')+' ≥ '+seg('a',integrate()),'再把可逆去程的等号包括进来。这就是克劳修斯不等式的积分形式。','4a'],
   [seg('b','dS')+' ≥ '+seg('a',divQ()),'微小过程也服从这个关系。等号对应可逆，严格大于号对应不可逆。','4b']
  ]))
 case 14:{
  const e=EN.vacuum(S.ratio)
  return box(fig('04','向真空自由膨胀',freePlot(),'<b>V₂ / V₁</b>'+slider('ratio',1.2,4,.1,'体积比')+'<b>'+S.ratio.toFixed(1)+'</b>'),
   eqSteps(p,[
    ['V₂ = '+S.ratio.toFixed(1)+' V₁','左侧有 1 mol 理想气体，右侧是真空。抽开隔板后，气体不必克服外压，也没有热量穿过外壁。'],
    ['Q = W = 0　⇒　T₂ = T₁','理想气体的内能只由温度决定。末态仍为 300 K，气体占据的体积却更大。'],
    ['Qᵣ = ∫₁² p dV = RT ln '+frac('V₂','V₁'),'另走一条可逆等温路径。代入 p = RT/V，积分得到输出功和为保持等温所需的吸热量。'],
    ['ΔS = '+frac('Qᵣ','T')+' = R ln '+frac('V₂','V₁')+' > 0','两条路径的熵变相同。实际路径没有吸热，熵却增加了。这正是严格不等号的例子。']
   ],metrics(['实际 Q','0 J'],['可逆 Qᵣ',n>=2?e.heat.toFixed(1)+' J':'—'],['ΔS',n===3?e.delta.toFixed(2)+' J/K':'—'])))
 }
 case 15:return box(fig('01','三种过程',adiabats(),'对封闭系统检查热交换与熵产生。'),
   eqSteps(p,[
    ['δQ = 0　⇒　ΔS ≥ 0','先代入绝热条件。若同时可逆，熵变恰好为零。气体仍能做功并降温。','5'],
    ['ΔS > 0','绝热不保证等熵。向真空自由膨胀时没有热交换，却产生了熵。','5'],
    ['ΔS = 0，　Q < 0','搅拌密闭刚性容器中的液体，同时放热使液体回到初态。放热带走了搅拌产生的熵。等熵未必绝热。']
   ],mathBlock('ΔS ≥ '+integrate(),'4a')))
 case 16:return equilibriumLab()
 case 17:{
  const f=S.flip?-1:1,own=f*[-1,2,1][S.boundary]
  return box(fig('04','移动系统边界',boundary(),choice([[0,'高温端'],[1,'低温端'],[2,'全部']],'boundary',S.boundary)),
   choice([[0,'高温 → 低温'],[1,'反向试算']],'flip',S.flip)+metrics(['ΔS系',fmt(own,0)+' J/K'],['ΔS环',fmt(f-own,0)+' J/K'],['合计',fmt(f,0)+' J/K'])+
   result('ΔS<sub>系</sub> + ΔS<sub>环</sub> ≥ 0','7a')+mathBlock('dS<sub>系</sub> + dS<sub>环</sub> ≥ 0','7b')+
   hint(S.flip?'在没有外界补偿的条件下，总熵变为负。这样的逆向传热不能自发发生。':'若只选一端，另一端是恒温环境，ΔS环 = −Q系 / T环。合计熵增为正，与边界的选择无关。'))
 }
 }
}
