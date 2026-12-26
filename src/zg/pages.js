const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZG,modes=["4个","8个","12个"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'左室 '+z.n+'　/　右室 '+(z.N-z.n)+'　/　总计 '+2**z.N+' 种左右安排')
}
function lab(){
 return box(status('观察','双室微态组合器',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双室微态组合器"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','设定可辨认粒子总数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'改变左室粒子数')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('只区分每个粒子在左或右。表上 Ω 指指定左室人数下的微态数，正文以 W 标出该项。'))
}

const predictions=[["两独立部分的微态数能直接相乘吗？","能","约束各自固定时，每种组合都可配对。",4],["最大项能普遍取代未经对数的总数吗？","不能","近似针对两者的对数。",6],["统一移动能量零点能改变熵吗？","不能","配分函数和能量两项的改变量抵消。",11]]
const quizzes=[["同温同压下氖和氮的平动熵一定相同。",false,"平动熵还与质量有关。",17],["常温下氮气振动熵远小于转动熵。",true,"振动特征温度远高于室温。",21],["晶体取向来不及调整，可能留下残余熵。",true,"被冻结的方向使微态数大于一。",23]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23","24":"set24"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{value("第二部分微态数");;show(bars('可配对的安排',['第一部分','第二部分','组合'],[4,i,4*i],36,'两部分分别保持给定约束',0,2),["Ω = Ω₁Ω₂",('Ω = '+4*i),"ln Ω = ln Ω₁ + ln Ω₂","S = c ln Ω"],["第一部分固定四种。","每种搭配都算一次。","对数把乘法变为加法。","与熵的加和性一致。"]);break}
 case 5:{value("左室粒子数");const w=waysZG(8,i);show(binZG(8,i),["W = N!/[n!(N−n)!]",('W = '+w),"Ω = ΣW = 2⁸ = 256",('概率 '+fm(w/256,5))],["从八个可辨认编号中选出。","只看当前一项。","每个编号独立二选一。","除以全部等可能安排。"]);break}
 case 6:{options(...["4 个","8 个","12 个"]);const N=4*(i+1),w=waysZG(N,N/2);show(binZG(N,N/2),[('最大项 '+w),('总数 '+2**N),('最大项占比 '+fm(w/2**N,4)),('两对数之比 '+fm(Math.log(w)/(N*Math.LN2),4))],["最可能分配在正中。","对所有人数求和。","只看单项的占比。","比较取对数后的相对大小。"]);break}
 case 7:{value("表中行号");const N=50*10**(i-1),a=N*Math.LN2,d=.5*Math.log(Math.PI*N/2),g=graph('最大项的对数比','表中行号','比值',1,6,.93,1,5,2),f=x=>1-.5*Math.log(Math.PI*50*10**(x-1)/2)/(50*10**(x-1)*Math.LN2);show(g.draw(g.series(f)+g.point(i,f(i)),'N = '+N+'，相邻行粒子数相差十倍'),["ln N! ≈ N ln N − N + ln(2πN)/2",('ln Ω = '+fm(a,3)),('ln W ≈ '+fm(a-d,3)),('比值 '+fm(1-d/a,7))],["保留对数修正。","N 乘以 ln 2。","减去 ln(πN/2) 的一半。","复算保留更多位，末位与原表略有差异。"]);break}
 case 8:{options(...["唯一微态","两种取向","四种取向"]);const w=2**i;show(bars('熵与状态数',['1','2','4'],[0,Math.LN2,2*Math.LN2],1.5,'单位 k，三种不同约束',4,i),[('Ω = '+w),"S = k ln Ω",('S/k = '+fm(Math.log(w),5)),(i?'多种可达安排':'熵为零')],["固定宏观条件。","等可能微态的统计表达式。","自然对数。","若唯一有序，微态数为一。"]);break}
 case 9:{options(...["取对数","用近似"]);;show(flow(COPY[p-1].title,["固定平衡占据数","计入各级简并度","消除重复排列","对数转为逐项求和"],n),["W = ∏ gᵢⁿⁱ/nᵢ!","ln W = Σ(nᵢ ln gᵢ − ln nᵢ!)","ln nᵢ! ≈ nᵢ ln nᵢ − nᵢ",(i?'ln W ≈ Σ nᵢ[ln(gᵢ/nᵢ)+1]':'先保留阶乘项')],["离域粒子的经典计数。","不同能级的因子取对数。","占据数充分大时使用。","选第二档代入近似。"]);break}
 case 10:{options(...["粒子数","能量"]);;show(flow(COPY[p-1].title,["代入平衡分布","消去显式简并度","分别求和","乘以 k"],n),["nᵢ = Ngᵢ exp(−εᵢ/kT)/q","ln(gᵢ/nᵢ) = ln(q/N) + εᵢ/kT","ln W ≈ N ln(q/N) + U/kT + N","S ≈ Nk ln(q/N) + U/T + Nk"],["取平衡布居。","相同的 gᵢ 约掉。",(i?'Σ nᵢ εᵢ = U。':'Σ nᵢ = N。'),"教材离域熵式。"]);break}
 case 11:{value("整体上移 ε₀/kT");const g=graph('两项互抵','ε₀ / kT','每粒子改变量 / k',0,4,-4,4);show(g.draw(g.series(x=>x,signal)+g.series(x=>-x)+g.point(i,i)+g.point(i,-i),'橙线来自 U/T，另一项来自配分函数'),["q = q⁰ exp(−ε₀/kT)",('Δln q = −'+fm(i,1)),('ΔU/(NkT) = '+fm(i,1)),"ΔS = 0"],["各级统一增加 ε₀。","配分函数变化。","能量项反向变化。","两项之和不变。"]);break}
 case 12:{options(...["定域","离域"]);;show(flow(COPY[p-1].title,["按格点区分粒子","比较有无 N! 因子","用斯特林近似","写出相应熵式"],n),["W定 = N! W离","ln N! ≈ N ln N − N","S定 − S离 ≈ k ln N!",(i?'S离 = Nk ln(q/N) + U/T + Nk':'S定 = Nk ln q + U/T')],["比较同一组形式上的布居。","粒子数足够大。","代入离域表达式。",(i?'离域粒子需要消除重复排列。':'格点提供区分标记。')]);break}
 case 13:{options(...["平动","内部运动"]);;show(flow(COPY[p-1].title,["配分函数因子相乘","热力学能分项相加","隔离平动的计数差别","合并其余各项"],n),["S = Sₜ + Sᵣ + Sᵥ + Sₑ + Sₙ","Sₜ = Nk ln(qₜ/N) + Uₜ/T + Nk","Sᵢ = Nk ln qᵢ + Uᵢ/T",(i?'i 取转、振、电、核':'平动含额外计数项')],["依赖各运动可分离。","只在平动项处理一次。","其他四项的共同形式。","不能对每个分项都除以 N。"]);break}
 case 14:{options(...["初态","末态"]);;show(plate('真空膨胀',rect(73,95,474,151)+line(310,95,310,246,2,i?'5 5':'')+seq(24,j=>dot(93+(j%6)*(i?84:37),119+32*Math.floor(j/6),5,signal,0))+mark(310,307,i?'两室共同容纳气体':'左室有气体，右室真空')),["Q = 0，W = 0","ΔU = 0，ΔT = 0","ΔS = R ln(V₂/V₁)",(i?'ΔS = R ln 2':'V₁ = V')],["隔热自由膨胀。","理想气体的内能只依赖温度。","借可逆等温膨胀算状态差。","终态体积为两倍。"]);break}
 case 15:{value("体积比");const g=graph('一摩尔自由膨胀','体积比','ΔS / (J/K)',1,4,0,12,3),f=x=>Rzg*Math.log(x);show(g.draw(g.series(f)+g.point(i,f(i)),'原书算例取体积比二'),["q₂/q₁ = V₂/V₁","ΔS = cNₐ ln(V₂/V₁)","c = R/Nₐ = k",('ΔS = '+fm(f(i),4)+' J/K')],["只有平动项改变。","一摩尔有 Nₐ 个粒子。","与热力学表达式比较。","两条路径给出同一结果。"]);break}
 case 16:{options(...["非简并","氧气","一氧化氮"]);const g=[1,3,2][i];show(bars('电子基态熵',['g = 1','O₂','NO'],[0,Rzg*Math.log(3),Rzg*Math.log(2)],10,'单位 J/(mol K)，采用教材简并度模型',3,i),["S统计 ≈ Sₜ + Sᵣ + Sᵥ",('电子简并度 '+g),"Sₑ,ₘ = R ln g",('另计 '+fm(Rzg*Math.log(g),3)+' J/(mol K)')],["三项式适用于电子贡献可忽略时。","按基态简并模型。","未热激发仍可有简并熵。","量热法由热容积分和相变项获得。"]);break}
 case 17:{value("压力 / kPa");const f=p=>partsZG(298.15,.0280134,p*1000)[0],g=graph('氮气平动熵','压力 / kPa','J/(mol K)',50,200,143,157,3,2);show(g.draw(g.series(f)+g.point(i,f(i)),'温度 298.15 K'),["Sₜ,ₘ/R = ln(qₜ/N) + 5/2","Vₘ = RT/p，m = M/Nₐ","Sₜ,ₘ/R = 1.5 ln M + 2.5 ln T − ln p + 20.723",('Sₜ,ₘ = '+fm(f(i),3)+' J/(mol K)')],["平动能再加计数常项。","理想气体代换。","数值取指定国际单位。","压强增大，平动熵减小。"]);break}
 case 18:{options(...["教材值","复算值"]);const s=i?partsZG(298.15,.0201797)[0]:146.32;show(bars('氖气标准摩尔熵',['统计','量热'],[s,146.6],155,'单位 J/(mol K)',3,0),["M = 0.0201797 kg/mol","T = 298.15 K，p = 10⁵ Pa",('统计熵 '+fm(s,3)),('相对偏差 '+fm((s/146.6-1)*100,3)+'%')],["先统一质量单位。","标准压力取一百千帕。","单原子气体只计平动。","以量热值 146.6 作分母。"]);break}
 case 19:{options(...["σ = 1","σ = 2"]);const a=partsZG(298.15)[1];show(bars('转动对称数',['σ = 1','σ = 2'],[a+Rzg*Math.LN2,a],55,'固定 θᵣ 为 2.863 K，温度 298.15 K',3,i),["qᵣ = T/(σθᵣ)","Uᵣ,ₘ/T = R","Sᵣ,ₘ = R ln qᵣ + R",('转动熵 '+fm(a+(1-i)*Rzg*Math.LN2,3)+' J/(mol K)')],["转动高温近似。","转动能为 RT。","两项相加。","同核氮气取二。"]);break}
 case 20:{value("温度 / K");const g=graph('氮气振动熵','T / K','J/(mol K)',100,1500,0,4,4),f=t=>partsZG(t)[2];show(g.draw(g.series(f)+g.point(i,f(i)),'特征温度 3352 K'),["x = θᵥ/T","ln qᵥ⁰ = −ln(1 − exp(−x))","Sᵥ,ₘ/R = ln qᵥ⁰ + x/(exp x − 1)",('振动熵 '+fm(f(i),5)+' J/(mol K)')],["使用基态为零点。","对几何级数求和。","第二项来自振动热能。","升温后再与常温比较。"]);break}
 case 21:{options(...["平动","转动","振动"]);const a=partsZG(298.15);show(n2ZG(298.15,i),["M = 0.0280134 kg/mol","θᵣ = 2.863 K，σ = 2","θᵥ = 3352 K",('复算合计 '+fm(a.reduce((s,v)=>s+v,0),3)+' J/(mol K)')],["先计算平动项。","氮气是同核双原子分子。","此项保留到小数点后五位。","教材值采用原书分项舍入，末位略有不同。"]);break}
 case 22:{options(...["Ne","O₂","HCl","HI","Cl₂"]);const a=[146.32,205.15,186.88,206.80,223.16][i],b=[146.6,205.14,186.3,206.59,223.07][i];show(entropyZG(i),[('统计熵 '+fm(a)),('量热熵 '+fm(b)),('差值 '+fm(a-b)),('相对差 '+fm(100*(a/b-1),3)+'%')],["从分子数据计算。","由量热实验获得。","统计值减量热值。","以量热值为基准。"]);break}
 case 23:{options(...["CO","NO","H₂"]);const a=[4.18,2.51,6.28];show(bars('原书两法的差值',['CO','NO','H₂'],a,7,'单位 J/(mol K)',2,i),["Ω理想 = 2ᴺ","S理想,ₘ = R ln 2",('理想二取向 '+fm(Rzg*Math.LN2,3)),('所选实测差 '+fm(a[i]))],["先假设独立取向。","这是二取向的理想模型。","只作为 CO 取向无序的参照。","其他物质的差值不能直接套这个模型。"]);break}
 case 24:{options(...["高温平衡","低温平衡","低温冻结"]);;show(bars('正氢与仲氢',['正氢','仲氢'],i===1?[0,1]:[.75,.25],1,'高温极限与低温极限，冻结档保留高温比例',2,i===1?1:0),["高温 正∶仲 ≈ 3∶1","平衡低温趋向仲氢",(i===2?'转化受阻':'平衡参考态'),(i===2?'可能低估量热熵':'对照组成变化')],["核自旋组合不同。","比较趋于零温的平衡状态。","冻结档仅示意转化很慢。","量热起点需要说明。"]);break}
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
 const pretty=s=>s.replace(/\^([−+∞0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9\u4e00-\u9fff]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
