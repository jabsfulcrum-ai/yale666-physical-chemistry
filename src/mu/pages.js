const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['能用恒温恒压下加入少量组分引起的吉布斯函数变化来求化学势吗？','能','其他组分的量不变，取变化率的极限。',4],
 ['恒温恒容时，能直接用吉布斯函数最小判断平衡吗？','不能','封闭系统且无非体积功时，应使用亥姆霍兹函数。',10],
 ['过饱和溶液中的蔗糖能自发进入晶体吗？','能','溶液中蔗糖的化学势更高，析晶降低系统的吉布斯函数。',15]]
const quizzes=[
 ['混合物中每种组分的化学势都等于系统的平均摩尔吉布斯函数。',false,'平均值算 G/n。化学势看只增加该组分时 G 的变化率。',4],
 ['固定熵、体积和其余组分的量，内能对该组分物质的量的偏导数等于化学势。',true,'这正是内能基本方程中相应的系数。',7],
 ['相平衡时，所有不同组分的化学势彼此相等。',false,'应逐个组分比较它在可互通的各相中的化学势。',13]]
const keyFor=p=>({3:'amount',4:'delta',5:'kindX',6:'edge',7:'combo',8:'axis',9:'combo',10:'axis',11:'kindX',12:'axis',13:'addB',14:'axis',15:'amount',16:'axis'})[p]
const recipe=()=>choice([[0,'未饱和'],[1,'饱和'],[2,'过饱和']],'amount',S.amount)
const num42=x=>x.toFixed(2).replace('-','−')
function live(u){
 const a=MU.state(S.amount,u),z=S.lock&&MU.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('液相减固相',num42(a.v)+' kJ/mol')+kpi('转入液相',num42(a.q)+' mol')+kpi('系统 ΔG',num42(a.g)+' kJ')+'</div>'+hint(z?'锁定　/　Δμ = '+num42(z.v)+' kJ/mol　　ξ = '+num42(z.q)+' mol':a.v<0?'右表较低　/　糖晶溶解':a.v>0?'右表较高　/　溶液析晶':'两相共存　/　无净转移')
}
function lab(){
 return box(status('观察','双相化学势比较仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="化学势差比较"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','恒温恒压　/　有晶种')+recipe()+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('中途','phase:0.5')+btn('平衡','phase:1')+'</div>'+slider('phase',0,1,.001,'过程进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左表为晶体参照，右表为溶液中蔗糖的相对化学势。标尺向右表示溶解。数值为教学示意，倒放仅供复查。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),f=S.amount,j=S.kindX,e=S.edge,b=S.axis,i=S.combo,h=S.delta,v=S.addB
 const names=['G','U','H','A'],vars=['T, p','S, V','S, p','T, V'],diff=['−S dT + V dp','T dS − p dV','T dS + V dp','−S dT − p dV']
 let title,art,rows,note,tagNo='',opts
 function show(t,img,y,why,ref='',choices){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=y;note=why[n];tagNo=ref;opts=choices}
 const cond=['恒温恒压','恒温恒容']
 switch(p){
 case 4:show('取极限　/　局部算例',slope(h,n),['G = nB² + nB','ΔG / ΔnB = '+(3+h).toFixed(3),'ΔnB → 0　⇒　斜率 → 3','μB = (∂G/∂nB)固定 T,p,n其余'],['固定 T、p 和其余各组分的量。局部示例以 mol 和 J 为单位，考察 1 mol 处。','橙色割线连接加入前后两点，变化率的单位是 J/mol。','缩小加入量，割线逼近虚线所示的切线。','混合物要看切线斜率。纯物质 G = nGₘ，才可直接用 μ = Gₘ。'],'1');break
 case 5:show('单相　/　独立变量',['G(T, p, nB, nC, …)','温度项　−S dT','压力项　+V dp','组成项　Σ μB dnB'],['G = G(T, p, {n})','dG = Gₜ dT + Gₚ dp + Σᵢ Gₙᵢ dnᵢ','Gₜ = −S，Gₚ = V，GₙB = μB',['dG = −S dT + V dp + Σ μB dnB','dG = Σ μB dnB','dG = −S dT + V dp'][j]],['单相内，温度、压力与各组分的量可作为独立变量。','下标表示固定其余自变量求偏导。和号遍历所有组分。','前两项按固定各组分的量求导，第三项用化学势定义。',['适用于组成可变的封闭系统及开放系统。','温度与压力不变，只剩组成贡献。','每个组分的量都固定，组成项为零。'][j]],j?'':'2b',['一般情形','恒温恒压','各 n 固定']);break
 case 6:{
 const r=[2,1,3][e]
 show('乘积法则　/　'+names[r],['从 G 出发','d(TS) = T dS + S dT','d(pV) = p dV + V dp','保留 Σ μB dnB'],[['H = G + TS','dH = dG + T dS + S dT','−S dT + S dT = 0'],['U = H − pV','dU = dH − p dV − V dp','V dp − V dp = 0'],['A = U − TS','dA = dU − T dS − S dT','T dS − T dS = 0']][e].concat('d'+names[r]+' = '+diff[r]+' + Σ μB dnB'),['从左到右依次推导。每次都用前一个函数的基本方程。','对乘积求微分，两个因子的变化都要计入。','代入前式，消去等量反号的项。','对照另外两个函数，组成项始终是同一个和。'],['4','3','5'][e],['焓 H','内能 U','亥姆霍兹 A']);break}
 case 7:show('读出系数　/　'+names[i],[names[i]+' 的自然变量',vars[i]+' 固定','其余组分的量固定','只改变 nB'],['d'+names[i]+' = '+diff[i]+' + Σ μB dnB','固定 '+vars[i]+' 和其余组分的量','d'+names[i]+' = μB dnB','μB = (∂'+names[i]+'/∂nB)固定 '+vars[i]+',n其余'],['观察前两项中哪些量带微分。','令对应的微分为零。','和式中仅剩目标组分的一项。',i?'数值相同，但这里的固定条件不符合偏摩尔量定义。':'四个导数中，只有这一项的条件是恒温恒压。'],'6',names);break
 case 8:{
 const r=b?'β':'α'
 show('逐相列式　/　忽略界面',['相 '+r,'组分 B　/　μB dnB','组分 C　/　μC dnC','各相分别求和'],['G = G(α) + G(β)','dG('+r+') = −S('+r+') dT + V('+r+') dp','还需加上 Φ('+r+') = Σᵢ μᵢ('+r+') dnᵢ('+r+')','Φ = Φ(α) + Φ(β)'].map((s,l)=>l===1?s+' + Φ('+r+')':l===2?s.replace('还需加上 ',''):s),['先假定各相热平衡、力平衡，温度与压力相同。','每一相都适用单相基本方程，Φ 表示其组成微分项。','相同的组分在不同相中可以有不同的化学势。','先对组分求和，再对相求和。共同的温度和压力没有消去相别。'],'',['α 相','β 相']);break}
 case 9:show('多相　/　双重求和',['各相共用 T、p','S 与 V 分别加和','Φ = Σα ΣB μB(α) dnB(α)','系统总微分'],['d'+names[i]+' = Σα d'+names[i]+'(α)','S = Σα S(α)，V = Σα V(α)','Φ = Σα ΣB μB(α) dnB(α)','d'+names[i]+' = '+diff[i]+' + Φ'],['忽略相界面贡献，各相广度量可加。','若各相同温同压，温压项可以直接合并。','这里只用 Φ 缩写组成项，它不是额外的状态函数。','封闭或开放的多相系统均可用。若界面不可忽略，应另加界面项。'],String(7+i),names);break
 case 10:show('封闭系统　/　无非体积功',[cond[b],b?'选择 A':'选择 G','Φ < 0　自发方向','Φ = 0　内部平衡'],[b?'dA = −S dT − p dV + Φ':'dG = −S dT + V dp + Φ',b?'dT = dV = 0':'dT = dp = 0',b?'dA = Φ ≤ 0':'dG = Φ ≤ 0','Σα ΣB μB(α) dnB(α) ≤ 0'],['只有体积功时，按外界约束选择势函数。','固定对应的自然变量。','严格小于零指向自发变化，平衡时允许的双向微变使一阶项为零。',b?'恒温恒容，稳定平衡对应 A 最小。':'恒温恒压，稳定平衡对应 G 最小。'],b?'11b':'11a',cond);break
 case 11:show('允许的变化　/　内部平衡',['Φ = Σ μ dn','先查约束','检验独立方向','再查稳定性'],['Φ = Σα ΣB μB(α) dnB(α)',['全部 dn = 0','某个方向 Φ = 0','每个独立方向 Φ = 0'][j],['未检验非零变化','仍可能存在 Φ < 0','势函数一阶变化为零'][j],['静止 ≠ 平衡','单次抵消 ≠ 平衡','Σα ΣB μB(α) dnB(α) = 0'][j]],['只考察满足守恒和约束、正反方向都允许的微小变化。','改变试探方式，比较得到的信息。','一个方向上的抵消不能排除另一个方向仍可降低势函数。','平衡条件与到达平衡的路径无关。稳定性还要检查相应函数是否取极小值。'],j===2?'12':'',['不变化','单次抵消','逐项检验']);break
 case 12:{
 const l=b?'β':'α',r=b?'α':'β'
 show('同一组分 B　/　两相转移',[l+' → '+r,l+' 失去 dn',r+' 得到 dn','总量守恒'],['dn > 0，B('+l+') → B('+r+')','dn('+l+') = −dn，dn('+r+') = dn','Φ = μ'+l+' (−dn) + μ'+r+' dn','Φ = (μ'+r+' − μ'+l+') dn'],['选择一个试探方向。物质在两相中的分子式相同。','系统封闭、没有反应，两相的改变量大小相等、符号相反。','只考虑相间转移，省略共同的组分下标 B。','收方减去给方，再乘以正的转移量。方向改变，差值也要反号。'],'',['α → β','β → α']);break}
 case 13:show('试探 α → β　/　dn > 0',transfer(v,n),['Φ = (μβ − μα) dn','Δμ = '+num42(v)+' kJ/mol',v<0?'Φ < 0　　α → β':v>0?'Φ > 0　　应反向':'Φ = 0　　B 无净转移',v<0?'α → β　⇒　μα > μβ':v>0?'μβ > μα':'μα = μβ'],['把左相 α 中 B 的化学势设为零，两相用同一参照。','拖动差值，正负号按接收相减去给出相定义。','沿化学势降低的方向转移。相等时没有净转移驱动力。','多相共存达到平衡，同一组分在它能互相转移的各相中化学势相等。'],v===0?'14':v<0?'13':'');break
 case 14:show('纯水　/　相稳定性',[b?'汽液共存':'25 °C　/　101.325 kPa','气相　H₂O(g)','液相　H₂O(l)',b?'无净转移':'凝结'],['H₂O(g) → H₂O(l)','Φ = (μ液 − μ气) dn',b?'μ液 = μ气':'μ液 < μ气',b?'Φ = 0':'Φ < 0'],['封闭系统中考虑纯水，按恒温恒压条件讨论。','设凝结量 dn 为正。',b?'在给定温度的饱和蒸气压下，两相可以平衡共存。':'该条件下液水稳定，纯水蒸气的化学势较高。',b?'平衡时可发生微观交换，宏观上没有净转移。':'若维持此温压，纯蒸气将全部凝结。不能把这个判断直接套到湿空气上。'],b?'14':'',['室温常压','汽液共存']);break
 case 15:{
 const u=[0,.25,.65,1][n],z=MU.state(f,u)
 show('晶体充足　/　示意模型',well(f,u,n),['Δμ初 = '+num42(z.a)+' kJ/mol','ξ = '+num42(z.q)+' mol','Δμ = '+num42(z.v)+' kJ/mol','ΔG = '+num42(z.g)+' kJ'],['液相减固相。比较初始差值与零的关系，判断转移方向。',['溶解使 ξ 为正，溶液逐渐变浓。','起初已饱和，晶体与溶液间无净转移。','析晶使 ξ 为负，溶液逐渐变稀。'][f],'模型中 Δμ = Δμ初 + 2ξ。只要两相共存，差值趋近零。','净转移停止。ΔG 是全程变化，平衡时为零的是一阶微变。模型参数见依据。']);break}
 case 16:show('反应平衡　/　先有相平衡',['同一组分各相 μ 相等','dnB = Σα dnB(α)','Φ = ΣB μB dnB',b?'2B ⇌ C':'B ⇌ C'],['Σα ΣB μB(α) dnB(α) = 0','ΣB μB dnB = 0',b?'dnB = −2 dξ，dnC = dξ':'dnB = −dξ，dnC = dξ',b?'μC − 2μB = 0':'μC − μB = 0'],['同一组分已经达到相平衡，可提取相同的化学势。','先把各相物质的量变化相加，得到组分的总变化。下两步为原创计量示例。','本幕 ξ 改指反应进度。按化学计量数写出各组分的变化。','任意允许的反应微变都满足平衡条件。还要有热平衡和力平衡，系统才达热力学平衡。'],'',[ 'B ⇌ C','2B ⇌ C']);break
 }
 if(p===8)art=phaseMap(b,n)
 if(p===14)art=waterMap(b,n)
 if(p===16)art=stoich(b,n)
 const extra=k==='amount'?recipe():opts?choice(opts.map((v,i)=>[i,v]),k,S[k]):param(k,p===4?'加入量':'β 相相对值',p===4?.001:.01)
 const pretty=s=>s.replace(/([μGn])([BCαβ液气])/g,'$1<sub>$2</sub>').replace(/Σ([Bαᵢ])/g,'Σ<sub>$1</sub>').replace(/\)固定 (.+)$/g,')<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(pretty(j===n?row.split(/(Δμ|ΔG|Φ|dG|dU|dA|dH|∂G|dξ)/g).map((v,z)=>z%2?seg(v,v):v).join(''):row),j===n?(n===3?tagNo:({5:['','2a'],13:[],16:['','15']})[p]?.[n]||''):'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(note)+controls(p),'ec')
}
