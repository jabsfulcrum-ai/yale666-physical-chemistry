const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QE,modes=["1s","2p(z)","3d(xz)"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'能量 '+fm(z.E,3)+' eV　/　此轨道的径向峰位 '+z.peak+' a₀')
}
function lab(){
 return box(status('观察','氢原子轨道观测台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="氢原子轨道观测台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择氢原子的实轨道')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'从核向外扫描至 18 个玻尔半径')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左侧两色区分波函数正负，各轨道独立缩放。拖动半径查看薄球壳的读数。'))
}

const predictions=[["能把轨道图当成电子经过的路线吗？","不能","图给出空间振幅，未给出经过各点的时间。",11],["只给氢原子的能量，能唯一确定 3p 的朝向吗？","不能","理想氢原子同一层的空间轨道简并。",9],["两个电子能同时占据 1s 空间轨道吗？","能","需配成彼此不同的空间自旋轨道。",29]]
const quizzes=[["氢原子 1s 在核处的径向分布最大。",false,"核处空间密度最大，径向分布却为零。",16],["3p 有一个位于核外的径向节点。",true,"径向因子 6 减 x 在 x 等于六时变号。",18],["把同一空间自旋轨道写成斯莱特行列式的两列，仍可归一化。",false,"行列式恒为零，得不到有效波函数。",30]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23","24":"set24","25":"set25","26":"set26","27":"set27","28":"set28","29":"set29","30":"set30","31":"set31"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["H","He⁺","Li²⁺"]);const Z=i+1,g=graph('单电子吸引势','r / a₀','V / eV',.5,5,-165,0,5,3),f=x=>-27.22*Z/x;show(g.draw(g.series(f)+g.point(1,f(1)),'橙点固定在一个玻尔半径处'),["κ = e²/(4πε₀)","V = −Zκ/r",('Z = '+Z),('V(a₀) = '+fm(f(1))+' eV')],["采用国际单位制。","库仑吸引给出负号。","每档仍只有一个电子。","以同一 r 作比较，κ/a₀ 约为 27.22 eV。"]);break}
 case 5:{options(...["s","p","d"]);const L=i*(i+1),g=graph('径向有效势','r / a₀','V<tspan dy="4" font-size="70%">eff</tspan><tspan dy="-4"> </tspan> / (κ/a₀)',1,9,-1,2,4,3);show(g.draw(g.series(x=>-1/x,ink,1.5,'5 4')+g.series(x=>-1/x+L/(2*x*x),signal),'氢原子　/　虚线仅含库仑势'),["ψ = R(r) Y(θ,φ)",('L² 本征值 '+L+' ℏ²'),"V_eff = V + ℏ²l(l+1)/(2μr²)","−ℏ²u″/(2μ) + V_eff u = Eu"],["角函数选用球谐函数。","轨道角量子数依次为零、一、二。","角向运动在径向方程中留下这一项。","令 u 等于 rR，径向方程就只含二阶导数和 u。"]);break}
 case 6:{value("主量子数 n");const E=-13.61/i**2;show(levels(i),["E_n = −13.61 Z²/n² eV",('H 的 n = '+i),('E = '+fm(E,3)+' eV'),('电离能 '+fm(-E,3)+' eV')],["类氢体系只含一个电子。","氢的 Z 为一。","横线给出相对于电离限的能量。","终态取零能，减去当前能量。"]);break}
 case 7:{options(...["1s","2s","3p"]);const j=[0,1,4][i],N=[1,2,3][i],l=[0,0,1][i];show(rtable(j),["ρ = 2Zr/(na₀)","R = N ρˡ exp(−ρ/2) L",('n − l − 1 = '+(N-l-1)),('L 正比于 '+['1','2 − ρ','4 − ρ'][i])],["距离按电子层和核电荷缩放。","N 为归一化常数，L 为连带拉盖尔多项式。","可归一化的束缚解要求级数终止，这就是多项式的次数。","常数倍并入 N。多项式的正根对应核外节点。"]);break}
 case 8:{value("主量子数 n");;show(manifold(i),[('n = '+i),('l 可取 '+Array.from({length:i},(_,a)=>a).join('、')),"m = −l, …, l",('最下一行有 '+(2*i-1)+' 个 m')],["n 从一开始。","每个 l 对应一行。","每次增加一，正负取值都保留。","取 l 等于 n 减一，代入 2l 加一。"]);break}
 case 9:{value("主量子数 n");;show(manifold(i),["g_l = 2l + 1","g_n = Σ(2l + 1)",('g = '+Array.from({length:i},(_,a)=>2*a+1).join(' + ')),('g = n² = '+i*i)],["每个给定的 l 都有这么多个 m。","从 l 等于零加到 n 减一。","前 n 个奇数相加。","在没有外场的类氢模型中，这些轨道同能。"]);break}
 case 10:{value("表中序号");const j=i-1,N=Number(rn[j][0]),l=[0,0,1,0,1,2][j];show(rtable(j),[(rn[j]+'　x = r/a₀'),('R a₀³ᐟ² = f(x) exp(−x/'+N+')'),('f = '+['2','(2 − x)/(2√2)','x/(2√6)','2(27 − 18x + 2x²)/(81√3)','4x(6 − x)/(81√6)','4x²/(81√30)'][j]),('核外节点 '+(N-l-1)+' 个')],["按 1s、2s、2p、3s、3p、3d 排列。","表中氢原子的指数因子都按 n 改变。","保留径向归一化系数。","只数正根，不把原点算进去。"]);break}
 case 11:{options(...["波函数","概率密度"]);const g=graph('2p 沿 z 轴的取值','z / a₀',i?'相对密度':'相对振幅',-8,8,i?0:-1,1,4,4),f=t=>t*Math.exp(1-Math.abs(t)/2)/2;show(g.draw(g.series(t=>f(t)**(i+1),signal)+line(101,g.Y(0),533,g.Y(0)),'沿 z 轴取样，核位于零点'),["ψ = R Y","ψ 正比于 z exp(−r/2a₀)",(i?'密度 = ψ* ψ':'ψ(−z) = −ψ(z)'),(i?'两侧密度相等':'两侧振幅反号')],["这里只比较 2p_z 的形状。","在 z 轴上，r 等于 z 的绝对值。","实函数的平方模就是平方。","零平面把两瓣隔开。"]);break}
 case 12:{options(...["pₓ","pᵧ","p(z)"]);const a=['sin θ cos φ','sin θ sin φ','cos θ'][i];show(pAxes(i),["Y± 正比于 sin θ exp(±iφ)",(['Yₓ = (Y₊ + Y₋)/√2','Yᵧ = (Y₊ − Y₋)/(i√2)','Y_z = Y₁,₀'][i]),('Y 正比于 '+a),(i===2?'L_z 本征值为零':'L_z 没有确定值')],["Y± 指 l 为一、m 为正负一的球谐函数。","两种复角函数的和与差分别给出余弦和正弦。","再乘共同的径向函数，得到完整实轨道。","三个方向都对应相同的角动量平方。"]);break}
 case 13:{options(...["1s","2p(z)","3d(z²)"]);;show(orbital(i),["截面 y = 0",('ψ 正比于 '+['exp(−r/a₀)','z exp(−r/2a₀)','(3z² − r²) exp(−r/3a₀)'][i]),(['没有节点','节面 z = 0','节锥 3z² = r²'][i]),(['沿 x 轴取样','沿 z 轴取样','沿 z 轴取样'][i])],["留下 x、z 两个坐标。","只省去整体常数。","寻找波函数等于零的位置。","右图为穿过原点的一维切线读数，左图保留二维等值线。"]);break}
 case 14:{options(...["3d(x²−y²)","3d(xz)","3p(z)"]);;show(orbital(i+3),[(i?'截面 y = 0':'截面 z = 0'),('共同因子 exp(−r/3a₀)'),('再乘 '+['x² − y²','xz','(6 − r/a₀) z'][i]),(['节面 x = ±y','节面 x = 0 或 z = 0','节面 z = 0 及 r = 6a₀'][i])],["用左图的坐标确定取样平面。","三种轨道都属于第三层。","这里 x、y、z 表示实际长度。","右图依次沿 x 轴、x 与 z 相等的方向、z 轴取样。"]);break}
 case 15:{value("半径 / a₀");;show(shellSlice(i),["dτ = r² sin θ dr dθ dφ","dP = ∣R∣² ∣Y∣² dτ","∫∣Y∣² sin θ dθ dφ = 1","P(r) dr = r² ∣R∣² dr"],["三个方向的微小长度相乘。","概率密度乘体积。","对全部方向积分，角函数按立体角归一化。","P 是单位半径的概率密度，乘 dr 才是薄层概率。"]);break}
 case 16:{value("半径 / a₀");;show(shells(i,0),["x = r/a₀","P a₀ = 4x² exp(−2x)","斜率正比于 x(1 − x) exp(−2x)",('P a₀ = '+fm(pr(0,i),4))],["换成无量纲半径。","代入 1s 径向函数。","x 从小于一变为大于一时，斜率由正变负。","读数按原式计算，图中两条曲线分别除以自己的峰值。"]);break}
 case 17:{options(...["1s","2s","3s"]);const j=[0,1,3][i];show(orbitFamily(false,i),[('n = '+(i+1)+'，l = 0'),('节点数 n − l − 1 = '+i),(i?'节点 r/a₀ = '+rnodes[j].map(x=>fm(x,3)).join('，'):'核外无节点'),('共有 '+(i+1)+' 个峰')],["只改变主量子数。","各根来自径向多项式。","3s 的两个正根由二次方程求出。","每两个相邻峰之间隔着一个节球面。"]);break}
 case 18:{options(...["2p","3p"]);;show(orbitFamily(true,i),[('n = '+(2+i)+'，l = 1'),(i?'R 正比于 x(6 − x) exp(−x/3)':'R 正比于 x exp(−x/2)'),"P(r) = r² ∣R∣²",(i?'核外节点 r = 6a₀':'峰位 r = 4a₀')],["图中 x 为 r 除以 a₀。","检查正半径内的根。","波函数改号，概率始终非负。","同一 p 亚层各方向对应同一径向分布。"]);break}
 case 19:{value("积分上限 / a₀");const ans=1-(1+2*i+2*i*i)*Math.exp(-2*i);show(shells(i,1),["x = r/a₀","F = ∫₀ˣ 4t² exp(−2t) dt","F = 1 − (1 + 2x + 2x²) exp(−2x)",('球内概率 '+fm(100*ans,2)+'%')],["积分变量 t 也以玻尔半径作单位。","每一小段都要乘宽度。","分部积分两次，或求导并核对 F 在零点的值。","一个玻尔半径内约有 32.33% 的概率。"]);break}
 case 20:{options(...["α","β"]);;show(projection(i),["s = 1/2","S² 本征值 s(s+1)ℏ²",(i?'m_s = −1/2':'m_s = +1/2'),(i?'S_z 本征值 −ℏ/2':'S_z 本征值 +ℏ/2')],["电子的固有自旋量子数不能任意调节。","代入后得到四分之三乘 ℏ²。","m_s 才有两个取值。","沿 z 轴的分量为 m_s 乘 ℏ。"]);break}
 case 21:{value("主量子数 n");;show(manifold(i,true),["χ = ψ α 或 ψ β","量子数 n，l，m，m_s",('空间轨道 '+i*i+' 个'),('空间自旋轨道 '+(2*i*i)+' 个')],["同一个空间函数可配两种自旋函数。","前三个量子数描述空间部分。","给定 n 共有 n² 个。","作为可占据的不同单电子态来计数。"]);break}
 case 22:{options(...["He","Li","Be"]);const N=i+2;show(atomPairs(N),["T = −ℏ² Σ∇ᵢ²/(2mₑ)","V_核 = −Σ Zκ/rᵢ","V_排 = Σ κ/rᵢⱼ",('不同电子对 '+N*(N-1)/2+' 对')],["第一项是各电子的动能。","第二项是核吸引。","只取 j 大于 i，距离同时含两个坐标。","N 个电子共有 N 乘 N 减一再除以二对。"]);break}
 case 23:{options(...["保留排斥","略去排斥"]);;show(atomPairs(2,!i),["H₀ = h₁ + h₂","H = H₀ + κ/r₁₂",(i?'H ≈ H₀':'r₁₂ = ∣r₁ − r₂∣'),(i?'Ψ₀ = ψ₁(1) ψ₂(2)':'两个坐标相互耦合')],["h 包含单电子动能和核吸引势。","先取氦的双电子情形。","去掉排斥项，才能按单电子方程直接分开。","这里先写零级空间乘积，交换要求稍后补上。"]);break}
 case 24:{value("屏蔽常数 σ");const g=graph('固定 n = 2','屏蔽常数 σ','近似能量 / eV',0,2,-32,0),f=x=>-13.61*(3-x)**2/4;show(g.draw(g.series(f)+g.point(i,f(i)),'自拟参数　/　核电荷数为三'),["Z_eff = Z − σ",('Z_eff = '+fm(3-i)),"V = −Z_eff κ/r",('E ≈ '+fm(f(i),3)+' eV')],["把平均屏蔽写成核电荷的折减。","屏蔽越强，有效核电荷越小。","吸引仍为负。","这里采用常数有效核电荷的简化模型。"]);break}
 case 25:{options(...["电子一","电子二","电子三"]);const a=i+1,b=[1,2,3].filter(t=>t!==a);show(flow(COPY[p-1].title,["选定电子的坐标","其余电子给出各自的密度","对每一团密度作积分","把两个平均排斥势加起来"],n),["Ψ = Π ψⱼ(j)","ρⱼ = ψⱼ* ψⱼ","Vᵢⱼ = κ ∫ ρⱼ/rᵢⱼ dτⱼ",('V'+a+' = V'+a+b[0]+' + V'+a+b[1])],["先采用哈特里乘积。","用概率密度对排斥作用加权。","积分以后只剩电子 i 的位置变量。","三电子示例中每个电子只受另两个电子的平均排斥。"]);break}
 case 26:{options(...["初次求解","继续迭代"]);const j=i+1;show(flow(COPY[p-1].title,[(i?'用上一轮输出作为输入':'先猜一组轨道'),"按密度计算平均排斥势","解各个单电子方程","检查新旧轨道是否相容"],n),[(i?'输入上一轮轨道':'输入初猜轨道'),"hᵢ = Tᵢ − Zκ/rᵢ + Vᵢ","hᵢ ψᵢ = εᵢ ψᵢ",(i?'检查变化量是否足够小':'把新轨道作为下一轮输入')],["可从类氢轨道开始。","先固定平均场再求解。","每个电子在更新的势场中求轨道。","若未收敛就重复，比较时应统一轨道的相位。"]);break}
 case 27:{options(...["对称","反对称"]);;show(flow(COPY[p-1].title,["交换两个粒子的所有坐标","再交换一次","两次后原波函数恢复",(i?'取负根，波函数反号':'取正根，波函数不变')],n),["P₁₂ Ψ = λΨ","P₁₂² Ψ = λ² Ψ","λ² = 1",(i?'λ = −1':'λ = +1')],["全同粒子的交换不改变物理状态。","相同交换连续作用两次。","原波函数不恒为零。","对称态和反对称态的概率密度都不因交换而变。"]);break}
 case 28:{options(...["电子","光子","氮十四核","氮十五核"]);const odd=[0,3].includes(i);show(flow(COPY[p-1].title,["选定粒子",(['半整数自旋','整数自旋','七个质子和七个中子','七个质子和八个中子'][i]),(odd?'费米子':'玻色子'),(odd?'交换反号':'交换不变')],n),[(['电子','光子','氮十四核','氮十五核'][i]),(['s = 1/2','s = 1','7 + 7 = 14','7 + 8 = 15'][i]),(odd?'λ = −1':'λ = +1'),(odd?'费米–狄拉克统计':'玻色–爱因斯坦统计')],["交换指同种粒子之间交换。","复合粒子按费米子数目的奇偶判断。","奇数个费米子组成费米子，偶数个组成玻色子。","不同交换对称性对应不同的统计规律。"]);break}
 case 29:{options(...["相反自旋","相同自旋"]);;show(detChart(i,false),[(i?'a = b = 1s α':'a = 1s α，b = 1s β'),"A = a(1)b(2)","B = a(2)b(1)",(i?'A − B = 0':'Ψ = (A − B)/√2')],["先选两个空间自旋轨道。","先写简单乘积。","交换两电子的所有坐标。","相同状态时两项恒等，差无法归一化。这就是泡利不相容原理。"]);break}
 case 30:{options(...["原排列","交换两行","复制一列"]);;show(detChart(i===2,i===1,3),["Mᵢⱼ = χⱼ(i)","Ψ = det M / √(N!)","N = 3，√(3!) = √6",(['三列正交归一','交换后 Ψ 变为 −Ψ','两列相同，det M = 0'][i])],["行给电子坐标，列给占据的空间自旋轨道。","不同列对应的轨道正交归一时使用此式。","本例用三阶行列式演示。","只有非零的态才能作归一化处理。"]);break}
 case 31:{options(...["简单乘积","单行列式"]);;show(flow(COPY[p-1].title,[(i?'构造反对称行列式':'指定每个电子的轨道'),"计算其他电子造成的平均作用",(i?'计入交换项并更新轨道':'按平均静电势更新轨道'),"直到输入与输出自洽"],n),[(i?'Ψ = det M / √(N!)':'Ψ = Π ψⱼ(j)'),(i?'P₁₂ Ψ = −Ψ':'交换后未必等于 −Ψ'),(i?'平均库仑项与交换项':'平均库仑项'),(i?'哈特里–福克方法':'哈特里方法')],["比较多电子试探波函数。","行列式自动给出正确的交换符号。","交换项来自反对称性。","两者都用自洽迭代，单行列式一般仍有相关误差。"]);break}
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
 const pretty=s=>s.replace(/_([A-Za-z0-9一-鿿]+)/g,'<sub>$1</sub>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9一-鿿]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
