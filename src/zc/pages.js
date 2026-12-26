const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ZC,modes=["10粒子","20粒子","100粒子"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'正好各半的概率 '+fm(z.B,6)+'　/　A 所占比例 '+fm(z.M/z.N,3))
}
function lab(){
 return box(status('观察','等能双态概率仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="等能双态概率仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择定域粒子总数')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'从全部在 B 扫描至全部在 A')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('A、B 是同一能级上的两个态。右表按本档峰值归一，比较真实概率请看下方读数。'))
}

const predictions=[["微态等概率，能保证所有分布也等概率吗？","不能","各个分布包含的微态数不同。",5],["最概然分布的单项概率能低于一半吗？","能","十个粒子正好平分的概率约为四分之一。",11],["微态不断变化时，宏观状态能保持稳定吗？","能","占比涨落可小到无法从宏观分辨。",17]]
const quizzes=[["十个等能双态粒子只有十种占据分布。",false,"还要包括 M 为零的情形。",7],["用各自的峰值归一后，可以直接比较绝对概率。",false,"图中每一组的峰值都被除成一。",13],["总数很大时，随机平分的相对涨落趋小。",true,"占比的标准差正比于总数平方根的倒数。",16]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["Ⅰ","Ⅱ","Ⅲ"]);;show(columnsC(i),["Σ P = 1","Ω P = 1","P = 1/Ω","P = 1/10"],["把所有可及微态的概率相加。","假设每列等概率。","求出单列概率。","切换分布也不改变它。"]);break}
 case 5:{options(...["Ⅰ","Ⅱ","Ⅲ"]);const w=[1,3,6][i];show(columnsC(i),[('W_D = '+w),"P_D = W_D P","P_D = W_D / Ω",('P_D = '+fm(w/10,1))],["选定一组。","组内各列互斥。","代入单列概率。","三组相加为一。"]);break}
 case 6:{options(...["Ⅰ","Ⅱ","Ⅲ"]);const w=[1,3,6];show(bars('分布概率',['Ⅰ','Ⅱ','Ⅲ'],[.1,.3,.6],1,'同一个 Ω 下，最长的一栏最可能',1,i),[('当前 W_D = '+w[i]),"Ω = 10","W_B = 6","P_B = 0.6"],["下标 D 表示所选分布。","分母保持不变。","三个数中六最大。","分布Ⅲ是最概然分布。"]);break}
 case 7:{value("A 中的粒子数");;show(histC(10,i),["N = 10",('M = '+i),('N − M = '+(10-i)),"分布数 N + 1 = 11"],["每个位置独立。","指定 A 的占据数。","其余都在 B。","把两个端点都计入。"]);break}
 case 8:{value("A 中的粒子数");;show(histC(10,i),["W = N!/[M!(N−M)!]",('W = 10!/('+i+'! × '+(10-i)+'!)'),('W = '+binC(10,i)),"W(M) = W(N − M)"],["固定位置互相可辨。","组内交换不增加选择。","零的阶乘也为一。","比较镜像的两栏。"]);break}
 case 9:{options(...["10 粒子","20 粒子"]);const a=i?20:10;show(histC(a,a/2),["(x+y)ᴺ = Σ C(N,M)xᴹyᴺ⁻ᴹ","x = y = 1","Ω = Σ C(N,M) = 2ᴺ",('Ω = '+2**a)],["M 从零到 N。","每项的幂都变成一。","与逐个位置计数一致。","切换粒子总数核对。"]);break}
 case 10:{value("A 中的粒子数");;show(histC(10,i),["R = W(M+1)/W(M)","R = (N − M)/(M + 1)",('R = '+fm((10-i)/(i+1),4)),(i<5?'下一栏更高':'下一栏更低')],["选中当前栏。","两个组合数相除并消去阶乘。","比值大于一表示上升。","十粒子的峰在五。"]);break}
 case 11:{options(...["10 粒子","20 粒子"]);const a=i?20:10;show(histC(a,a/2),[('M = '+a/2),('W_B = '+binC(a,a/2)),('Ω = '+2**a),('P_B = '+fm(lawC(a,a/2),6))],["在偶数中心比较。","中央组合数。","总数的增长更快。","峰值从约 0.246 降到约 0.176。"]);break}
 case 12:{options(...["10 粒子","20 粒子","100 粒子"]);const a=[10,20,100][i];show(histC(a,0,false,.1),["0.4 ≤ M/N ≤ 0.6",('M 从 '+a*.4+' 到 '+a*.6),('共 '+(a/5+1)+' 项'),('概率和 '+fm(windowC(a,.1),6))],["端点也在范围内。","乘总数换算成人数。","相邻数相差一。","加的是各项实际概率。"]);break}
 case 13:{options(...["10 粒子","20 粒子","100 粒子"]);const a=[10,20,100][i];show(relativeC(i),["x = M/N","y = P_D / P_B","y = W_D / W_B",('x = 0.4 时 y = '+fm(lawC(a,.4*a)/lawC(a,.5*a),5))],["统一横坐标。","统一峰高。","总微态数在分式中相消。","相同比例偏差下，越大的系统降得越快。"]);break}
 case 14:{options(...["10 粒子","20 粒子","100 粒子"]);const a=[10,20,100][i],b=Math.sqrt(2/(Math.PI*a));show(bars('中央一项的概率',['精确','近似'],[lawC(a,a/2),b],.3,'斯特林近似与直接计数比较',6),["N! ≈ √(2πN)(N/e)ᴺ","W_B = N! / [(N/2)!]²","W_B ≈ 2ᴺ √[2/(πN)]",('P_B ≈ '+fm(b,6))],["只用于足够大的整数。","这里 N 取偶数。","约去相同的指数因子。","除以二的 N 次方。"]);break}
 case 15:{options(...["10⁶","10¹²","10²⁴"]);const a=[6,12,24][i],f=x=>Math.log10(2)-x/2,g=graph('相对偏差','lg N','lg(2/√N)',6,24,-12,0,3,4);show(g.draw(g.series(f)+g.point(a,f(a)),'纵轴为常用对数'),["M = N/2 + m",('取 m = 2 × 10^'+a/2),('m/N = 2 × 10^−'+a/2),('P_B ≈ 7.98 × 10^−'+(a/2+1))],["只写上边界，下边界对称。","绝对偏差随根号 N 增加。","比例偏差随根号 N 减小。","这里计算的是精确居中的单项概率。"]);break}
 case 16:{options(...["1σ","2σ","4σ"]);const a=[1,2,4][i],g=graph('大 N 近似','相对中心的标准差数','概率密度',-5,5,0,.4,5,4),f=t=>Math.exp(-t*t/2)/Math.sqrt(2*Math.PI);show(g.draw(g.series(f)+curve(locus(t=>[g.X((2*t-1)*a),g.Y(f((2*t-1)*a))],120),4,signal),'橙色曲线下的面积表示区间概率'),["Var(M) = N/4","σ = √N / 2",('左右各取 '+a+'σ'),('区间概率约 '+[.682689,.9545,.999937][i])],["每个位置的方差为四分之一，独立相加。","标准差是方差的平方根。","四个标准差对应两倍根号 N。","这里给出标准正态积分的近似结果。"]);break}
 case 17:{options(...["10 粒子","100 粒子"]);const a=i?100:10;show(histC(a,0,false,.1),[('单项峰值 '+fm(lawC(a,a/2),5)),('中心区间 '+fm(windowC(a,.1),5)),('占比标准差 '+fm(1/(2*Math.sqrt(a)),5)),"大系统取最概然分布作代表"],["恰好平分的概率。","A 占四成至六成。","总数增加，比例涨落减小。","宏观不可分辨的邻近分布一起贡献。"]);break}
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
 const pretty=s=>s.replace(/\^([−+0-9-]+)/g,'<sup>$1</sup>').replace(/_([A-Za-z0-9\u4e00-\u9fff]+)/g,'<sub>$1</sub>')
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
