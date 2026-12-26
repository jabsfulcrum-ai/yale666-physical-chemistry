const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['温度、压力不变，只改起始组成，反应能反向进行吗？','能','从最低点左边出发要增大进度，从右边出发要减小进度，G 才会下降。',8],
 ['只看平衡条件，能断定反应物与产物等量吗？','不能','平衡时斜率为零，最低点未必在中间。',11],
 ['只知道化学亲和势，能算出反应有多快吗？','不能','它描述热力学推动力，速率还取决于反应途径。',12]]
const quizzes=[
 ['恒温恒压下，斜率为正就说明正反应能自发进行。',false,'无非体积功时，减小进度才能降低 G。',8],
 ['约束与守恒总量相同，本例的两份配方可从两侧趋向同一平衡点。',true,'左边正向，右边逆向，都让 G 减小。',11],
 ['化学亲和势越大，反应就一定越快。',false,'热力学不提供速率常数。',12]]
const keyFor=p=>p>=4&&p<=14?'d'+p:null
const fm=(v,d=2)=>(Math.abs(v)<1e-10?0:v).toFixed(d).replace('-','−')
const sense=z=>z.slope<0?'正向':z.slope>0?'逆向':'平衡'
function live(u){
 const a=RE.state(S.amount,u),z=S.lock&&RE.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('ξ　/　mol',fm(a.x,3))+kpi('相对 G　/　kJ',fm(a.g,3))+kpi('斜率　/　kJ·mol⁻¹',fm(a.slope,3))+'</div>'+hint('趋势　'+sense(a)+(z?'　锁定　ξ = '+fm(z.x,3)+'，斜率 '+fm(z.slope,3)+' kJ/mol':'　横轴向右表示进度增大'))
}
function lab(){
 return box(status('观察','吉布斯切线仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="反应进度与吉布斯函数曲线上的切线"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('模型','300 K　/　平衡进度　mol')+choice([[0,'0.50'],[1,'0.30'],[2,'0.70']],'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('左端','phase:0')+btn('中点','phase:0.5')+btn('平衡','equilibrium')+btn('右端','phase:1')+'</div>'+slider('phase',0,1,.001,'沿反应进度扫描')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('A ⇌ B，初始纯 A 为 1 mol。仪器逐点扫描不同组成，扫描方向和速度由操作者决定。最低点的 G 取零。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm,x=i/100
 let title,art,rows,note,extra='',tagNo=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>limits[k].length>3?param(k,label):group(label,'')+slider(k,...limits[k].slice(0,2),1,label)
 const positionBar=()=>range('ξ = '+F(x)+' mol')
 function show(t,img,eq,notes,input,ref=''){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input;tagNo=ref}
 switch(p){
 case 4:{const ext=['','−S dT + ','V dp + '][i]
 show('约束　/　逐相核对',['封闭　W′ = 0',['dT = 0　dp = 0','dT ≠ 0　dp = 0','dT = 0　dp ≠ 0'][i],'气相与液相分别计入',i?'还要保留外界变量项':'只剩组成项'],['dG = −S dT + V dp + Σ μB dnB','Σ μB dnB = Σ气 μB dnB + Σ液 μB dnB',['dT = dp = 0','dp = 0','dT = 0'][i],'dG = '+ext+'Σ μB dnB'],['各相取共同的温度和压力。B 泛指每个相中的各组分。','例如气液两相反应。即使化学式相同，也要逐相核算。','只把保持不变的量的微分置零。',i?'现在不能只按组成项判断。切回恒温恒压再比较。':'无非体积功。各相中所有反应物与产物都包括在求和内。'],pick('恒温恒压','变温恒压','恒温变压'),i?'':'1a');break}
 case 5:{const u=i/1000
 show('2 A ⇌ B　/　投料 1 mol A',amountPlot(1-2*u,u,'nA + 2 nB = 1 mol'),['νA = −2　　νB = +1','ΔnA = −2 Δξ　　ΔnB = Δξ','ΔnA / νA = ΔnB / νB','Δξ = '+F(u,3)+' mol'],['计量数带符号，反应物为负，产物为正。','初始没有 B。区分物质的量的变化和图中的现有量。','把变化量除以各自的计量数，得到同一个进度增量。',u===.5?'A 恰好用完。这是计量上限，不能据此断定已达平衡。':'A 消耗 '+F(2*u,3)+' mol，B 生成 '+F(u,3)+' mol。'],range('进度增量'));break}
 case 6:{const rx=['A ⇌ B','2 A ⇌ B','A ⇌ 2 B'][i],sum=['μB − μA','μB − 2μA','2μB − μA'][i]
 show('一个独立反应',[rx,'νA = −'+(i===1?2:1)+'　　νB = +'+(i===2?2:1),'dG = ('+sum+') dξ','Σ νB μB = '+sum],['0 = Σ νB B','dnB = νB dξ','dG = Σ μB νB dξ','dG = (Σ νB μB) dξ'],['左边用 A、B 表示两种物质，右边的 B 泛指组分。','各组分共用同一进度变化，系数由反应式给出。','把每个 dnB 代入式（5.1.1a）。','进度微分对所有项都相同。化学势仍取当前组成处的值。'],pick('1 ∶ 1','2 ∶ 1','1 ∶ 2'),'1b');break}
 case 7:{const h=i/1000,z=RE.at(0,.2),sec=(RE.at(0,.2+h).g-z.g)/h
 show('局部取样　/　kJ·mol⁻¹',localSlope(h),['ΔG / Δξ = '+F(sec,4),'Δξ → 0　　斜率 = '+F(z.slope,4),'(∂G/∂ξ)Tp = Σ νB μB','ΔrGm = (∂G/∂ξ)Tp'],['从 ξ = 0.20 mol 出发。两点间 G 的变化除以进度差，就是割线斜率。','缩短间隔，看割线靠近切线。切线值取自解析导数。','在固定温度、压力下，将式（5.1.1b）两侧同除以 dξ。','摩尔反应吉布斯函数是按每摩尔进度折算的局部变化率。要算整段的变化，须对斜率积分。'],range('取样间隔'),'2');break}
 case 8:{const z=RE.at(0,x),h=S.trial?-.001:.001,v=(RE.at(0,x+h).g-z.g)*1000
 show('可行微移　/　A ⇌ B',gChart(x),['ΔrGm = '+F(z.slope,3)+' kJ/mol','Δξ = '+(h<0?'−1':'+1')+' mmol','ΔG = '+F(v,5)+' J',z.slope?'自发　ΔrGm dξ < 0':'ΔrGm = 0'],['沿曲线找负斜率、零斜率和正斜率。','沿选定方向试移一步。正向时进度增加。',v<0?'这一步降低了 G，和自发方向相符。':'这一步使 G 升高，不能自发走这一步。',z.slope?'自发方向是'+sense(z)+'。进度变化与斜率须异号，才能使 G 下降。':'稳定内点平衡。两侧有限微移都使 G 增大。'],choice([[0,'正向试移'],[1,'逆向试移']],'trial',S.trial)+positionBar());break}
 case 9:{const s=i-1
 show('反例　/　固定各化学势',straight(s),['dμA = dμB = 0','ΔrGm = μB − μA = '+F(s,0)+' kJ/mol','G(ξ) = G(0) + ΔrGm ξ',['ΔrGm < 0','ΔrGm = 0','ΔrGm > 0'][i]],['暂时令每种物质的化学势都与组成无关。','A ⇌ B 的计量数不变，斜率于是恒定。','恒定的斜率积分后给出直线。',['向右一直下降，直至计量边界。区间内部没有最低点。','所有位置等高。单靠这条水平线无法选出唯一平衡组成。','向左一直下降，直至计量边界。区间内部没有最低点。'][i]],pick('负斜率','水平','正斜率'));break}
 case 10:{const z=RE.at(0,x)
 show('理想模型　/　kJ·mol⁻¹',potentials(x),['μA = '+F(z.muA,4),'μB = '+F(z.muB,4),'ΔrGm = μB − μA = '+F(z.slope,4),'∂²G/∂ξ² > 0'],['进度增大，反应物 A 减少，化学势降低。','产物 B 增多，化学势升高。两条曲线使用同一能量参照。','两者之差随进度增大。切线斜率随之改变。','本例曲线向上弯，斜率从负变正，过零处就是最低点。'],positionBar());break}
 case 11:{const q=RE.at(i,.5).q,t=[0,.48,.82,1][n],l=.1+(q-.1)*t,r=.9+(q-.9)*t
 show('两侧逼近　/　ξ 以 mol 计',gChart(l,i,r),['ξ左 = 0.10　　ξ右 = 0.90','左侧　ΔrGm < 0　　dξ > 0','右侧　ΔrGm > 0　　dξ < 0','ξ平衡 = '+F(q)+'　　ΔrGm = 0'],['总量都是 1 mol，同一档位使用同一组温度、压力和物质。','左侧向右移。每按一步只示意靠近平衡，时间不按比例。','右侧向左移。撤回一步，看看两条切线的斜率。','两边到达同一个极小值。换一档模型，再从第一步开始。'],pick('0.50 mol','0.30 mol','0.70 mol'));break}
 case 12:{const z=RE.at(0,x)
 show('推动力　/　kJ·mol⁻¹',gChart(x),['ΔrGm = '+F(z.slope,3),'−ΔrGm = '+F(z.a,3),'A = −(∂G/∂ξ)Tp','A = −ΔrGm = '+F(z.a,3)],['先读曲线沿进度增加方向的斜率。','把符号反过来，让正向的推动力取正值。','这就是化学亲和势。越接近平衡，曲线越平，推动力越接近零。','这里对应'+sense(z)+'。亲和势不能单独给出反应速度，速率还取决于活化势垒等因素。'],positionBar(),'3');break}
 case 13:{const f=i?'A':'G',j=i?'V':'p'
 show('约束　/　封闭系统',[i?'恒温恒容':'恒温恒压','无非体积功','系统函数 '+f+'　/　kJ','亲和势 A　/　kJ·mol⁻¹'],[i?'A = U − TS':'G = H − TS',i?'dA = −S dT − p dV + Σ μB dnB':'dG = −S dT + V dp + Σ μB dnB','d'+f+' = (Σ νB μB) dξ','(∂'+f+'/∂ξ)T'+j+' = Σ νB μB'],[i?'这里的 A 是亥姆霍兹函数。':'温度、压力给定，用吉布斯函数。','多组分系统的全微分保留组成项。','固定 T、'+j+'，只剩与反应进度有关的项。','稳定平衡取相应函数的极小值。教材也用 A 表示亲和势，要看定义和单位。'],pick('恒温恒压','恒温恒容'));break}
 case 14:{const a=.3*i,b=.7*i
 show('教学示例　/　A ⇌ B',['投料 A　'+i+' mol','平衡 A　'+F(a,1)+' mol','平衡 B　'+F(b,1)+' mol','转化率　70 %'],['nA,0 = '+i+' mol　　nB,0 = 0','xB,平衡 = 0.70','Δξ = '+F(b,1)+' mol','转化率 = Δξ / nA,0 = 70 %'],['只投入纯 A，计量数为 −1。','沿用平衡时 B 占七成的理想模型，此比例为已知条件。','总量不变，生成 B 的量等于消耗 A 的量。','增大投料可增加产量，转化率不变。设计时还要看温度、压力对平衡组成的影响。'],range('初始投料'));break}
 }
 const pretty=s=>s.replace(/ΔrGm/g,'Δ<sub>r</sub>G<sub>m</sub>').replace(/([μνnx])([AB])(,0)?/g,(_,a,b,c)=>a+'<sub>'+b+(c||'')+'</sub>').replace(/\)T([pV])/g,')<sub>T,$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>mathBlock(j===n?row.split(/(ΔrGm|μA|μB|dξ|νA|νB|nA,0|nB,0|Δξ|ΔG)/g).map((v,t)=>t%2?seg(v,pretty(v)):pretty(v)).join(''):pretty(row),j===n&&n===3?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
