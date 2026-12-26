const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=QF,modes=["近距","标准","远距"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'核间距 '+z.R+' a₀　/　重叠 '+fm(z.S,4)+'　/　橙线 ψ₊，另一条 ψ₋')
}
function lab(){
 return box(status('观察','双中心轨道叠加台',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="双中心轨道叠加台"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','选择核间距 R / a₀')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('1/4','phase:0.25')+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'沿核轴从 −4 a₀ 扫到 4 a₀')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('近距、标准、远距依次为 1、2.02、4 a₀。固定指数 α = 1，振幅单位为 a₀ 的负二分之三次方。'))
}

const predictions=[["两个 1s 组合能在核间产生节点吗？","能","反相组合在中垂面相消。",15],["负振幅能解释为负电荷密度吗？","不能","振幅符号表示相位信息。",15],["电子总数为偶数还能有未成对电子吗？","能","O₂ 基态有两个未成对电子。",22]]
const quizzes=[["只用电子能量的最低点就能求平衡键长。",false,"还要加入核间排斥能。",10],["所有带 u 标记的轨道都反键。",false,"成键的 πu 是反例。",18],["向空的反键轨道填入一对电子会使键级少一。",true,"每个反键电子贡献负半级。",20]]
const controlsByScene={"4":"set4","5":"set5","6":"set6","7":"set7","8":"set8","9":"set9","10":"set10","11":"set11","12":"set12","13":"set13","14":"set14","15":"set15","16":"set16","17":"set17","18":"set18","19":"set19","20":"set20","21":"set21","22":"set22","23":"set23"}
function contents(p,i,n,options,value,show){
 switch(p){
 case 4:{options(...["固定核","移动核"]);;show(flow(COPY[p-1].title,["选一组核坐标 R","电子在给定核场中运动","逐点求电子能量","用总势能求核运动"],n),["mₑ / mₚ ≈ 1/1836","Ĥₑ ψ = Eₑ(R) ψ","U(R) = Eₑ(R) + 1/R",(i?'研究振动和转动':'先解电子问题')],["质量差提示时间尺度不同。","R 在这一步是参数。","加上核间排斥，采用原子单位。","两步计算彼此衔接。"]);break}
 case 5:{options(...["核 a 附近","正中","核 b 附近"]);const x=[-.75,0,.75][i],a=x+1,b=1-x;show(plate("核轴上的电子",line(94,178,526,178,2)+seq(2,j=>dot(94+j*432,178,8,paper)+mark(94+j*432,213,j?"b":"a"))+dot(310+216*x,178,7,signal,0)+mark(310+216*x,149,"e")+mark(310,72,"R = 2 a₀")+mark(310,289,"rₐ = "+fm(a)+"　　 rᵦ = "+fm(b))),["Ĥₑ = −∇²/2 − 1/rₐ − 1/rᵦ",('−1/rₐ = '+fm(-1/a,3)),('−1/rᵦ = '+fm(-1/b,3)),('轴上吸引势 '+fm(-1/a-1/b,3)+' Eₕ')],["以两核中点为坐标原点。","数值算例取电子在核轴上。","离哪个核近，哪一项更负。","还未计电子动能和核间排斥。"]);break}
 case 6:{value("横向位置");const q=ellipticMO(i);show(q.art,["ξ = (rₐ + rᵦ)/R","η = (rₐ − rᵦ)/R",('ξ = '+fm(q.xi,3)+'，η = '+fm(q.eta,3)),"0 ≤ φ < 2π"],["椭圆到两焦点的距离之和固定。","两距离之差的绝对值不超过 R。","电子移到中垂面，η 等于零。","绕轴一周回到原角度。"]);break}
 case 7:{value("投影绝对值");const o=['σ','π','δ','φ','γ'][i];show(flow(COPY[p-1].title,["分离两个距离变量","转过一整圈","取投影绝对值",('轨道标记 '+o)],n),["ψ ∝ L(ξ) M(η) exp(imφ)","exp(i2πm) = 1",('λ = '+i),(i?'m = ±'+i+'，两重简并':'m = 0，σ 轨道')],["方位角部分单独分离。","单值条件给出整数 m。","取核轴投影量子数的绝对值。","不同符号给出同一能量。"]);break}
 case 8:{options(...["对称 g","反对称 u"]);;show(orbitalMO(0,i),["ξ → ξ","η → −η","φ → φ + π",(i?'ψ(−r) = −ψ(r)':'ψ(−r) = ψ(r)')],["两核距离之和不变。","距离差变号。","方位角转半圈。","以两核中点为反演中心。"]);break}
 case 9:{options(...["相距很远","几乎重合"]);const Z=i+1;show(bars('类氢基态结合能',['H','He⁺'],[13.61,54.44],55,'单位 eV，图示能量绝对值',2,i),[(i?'R → 0':'R → ∞'),('Z = '+Z),"Eₙ = −13.61 Z²/n² eV",('E₁ = −'+fm(13.61*Z*Z)+' eV')],["比较电子哈密顿量的极限。","有效单中心核电荷。","使用类氢能级表达式。","这里只比较基态电子能量。"]);break}
 case 10:{value("核间距 R / a₀");const q=integralsMO(i);show(curveMO(i),[('Eₑ ≈ '+fm(q.e,4)+' Eₕ'),('U ≈ '+fm(q.U,4)+' Eₕ'),"精确 Rₑ = 106 pm","Dₑ ≈ 2.79 eV"],["数值取橙色的试探轨道。","另加 1/R。","精确最低点约为负 16.40 eV。","相对解离极限负 13.61 eV，约 269 kJ/mol。"]);break}
 case 11:{options(...["分离极限","合并极限"]);const a=i+1,g=graph('1s 轨道截线','r / a₀','振幅',0,4,0,1.8);show(g.draw(g.series(r=>Math.sqrt(a**3/Math.PI)*Math.exp(-a*r),signal),'α 越大，径向衰减越快'),["ψ = cₐ 1sₐ + cᵦ 1sᵦ","1s ∝ exp(−αr)",('α = '+a),(i?'ψ ∝ exp(−2r)':'1s ∝ exp(−r)')],["线性组合原子轨道，简称 LCAO。","α 允许轨道收缩。","比较两端的极限要求。","归一化因子为 √(α³/π)。"]);break}
 case 12:{value("核间距 R / a₀");const f=x=>(1+x+x*x/3)*Math.exp(-x),g=graph('轨道重叠','R / a₀','S',0,8,0,1);show(g.draw(g.series(f)+g.point(i,f(i)),'R 趋于零时两个基函数重合'),["S = ∫ 1sₐ 1sᵦ dτ","t = αR","S = (1 + t + t²/3) exp(−t)",('S = '+fm(f(i),5))],["采用实轨道。","本图 α 固定为一。","直接积分得到。","重合时不能再用这两项构造独立的差态。"]);break}
 case 13:{value("核间距 R / a₀");const q=integralsMO(i),g=graph('矩阵元','R / a₀','能量 / Eₕ',1,6,-1.5,0,5,3);show(g.draw(g.series(x=>integralsMO(x).H)+g.series(x=>integralsMO(x).K,signal),'橙线为非对角元，固定 α = 1'),["Hₐₐ = ⟨a｜Ĥₑ｜a⟩","Hₐᵦ = ⟨a｜Ĥₑ｜b⟩",('Hₐₐ = '+fm(q.H,4)+' Eₕ'),('Hₐᵦ = '+fm(q.K,4)+' Eₕ')],["同中心矩阵元，又称库仑积分。","不同中心矩阵元，又称交换积分。","取 α 为一时，等于 −1/2 − 1/R + (1 + 1/R) exp(−2R)。","取 α 为一时，等于 −S/2 − (1 + R) exp(−R)。"]);break}
 case 14:{options(...["同号","异号"]);const q=integralsMO(2.02,1,i);show(flow(COPY[p-1].title,["取能量期望的驻值","记 A = Hₐₐ − E","记 B = Hₐᵦ − ES",(i?'两系数异号':'两系数同号')],n),["A = Hₐₐ − E","A cₐ + B cᵦ = 0","A² − B² = 0",(i?'E₋ = (Hₐₐ − Hₐᵦ)/(1 − S)':'E₊ = (Hₐₐ + Hₐᵦ)/(1 + S)')],["同中心重叠为一，E 表示电子能量。","另有 B cₐ + A cᵦ = 0。","要求系数不全为零。",('在 R = 2.02 时，E = '+fm(q.e,5)+' Eₕ。')]);break}
 case 15:{options(...["同相","反相"]);const q=integralsMO(2.02,1.24,i),C=1/Math.sqrt(2*(1+(i?-q.S:q.S)));show(orbitalMO(0,i),[(i?'ψ₋ = C(1sₐ − 1sᵦ)':'ψ₊ = C(1sₐ + 1sᵦ)'),(i?'1 = C²(2 − 2S)':'1 = C²(2 + 2S)'),('C = '+fm(C,4)),(i?'σu* 1s，核间节点':'σg 1s，核间增强')],["取 R 为 2.02，α 为 1.24。","交叉项一共有两项。","归一化后可比较概率密度。","图示相对等值，线色表示振幅符号。"]);break}
 case 16:{value("轨道指数 α");const f=a=>integralsMO(2.02,a).U,g=graph('固定 R = 2.02 a₀','指数 α','U / Eₕ',1,1.5,-.6,-.52,5,4);show(g.draw(g.series(f)+g.point(i,f(i)),'先固定键长优化 α，再改变键长寻找最低点'),[('U = '+fm(f(i),5)+' Eₕ'),"∂E₊/∂α = 0","αₑ ≈ 1.24，Rₑ ≈ 107 pm","Dₑ ≈ 2.35 eV"],["按指数 α 缩放的归一化 1s 积分计算。","对固定 R 寻找极小值。","这是优化后的近似结果。","约 227 kJ/mol，比精确值少约 16%。"]);break}
 case 17:{options(...["成键","反键"]);;show(orbitalMO(1,i),["核轴为 z","m = 0，λ = 0",(i?'相向两瓣异号':'相向两瓣同号'),(i?'σu* 2p':'σg 2p')],["让两个 p 轨道沿核轴重叠。","绕轴旋转，图形不变。","比较两核之间的振幅符号。","成键与反键要结合核间节点和能量判断。"]);break}
 case 18:{options(...["成键","反键"]);;show(orbitalMO(2,i),["λ = 1","πx 与 πy 等能",(i?'反演后不变':'反演后变号'),(i?'πg* 2p':'πu 2p')],["实轨道来自正负 m 的线性组合。","两者相差绕核轴的直角旋转。","比较图中对角位置的符号。","星号与 g、u 判断不同性质。"]);break}
 case 19:{options(...["1s","2s","2p"]);const N=i===2?6:2;show(moLevels(i),[('原子轨道数 '+N),('分子轨道数 '+N),(i===2?'两条 σ，四条 π':'两条 σ'),('最多容纳 '+2*N+' 个电子')],["每个中心提供一组轨道。","线性独立组合数不变。","两条简并 π 分开计数。","每条空间轨道可容纳两个自旋相反的电子。"]);break}
 case 20:{options(...["H₂","He₂"]);const q=configMO(i);show(q.art,[('成键电子 '+q.bond),('反键电子 '+q.star),"键级 = (N成 − N反)/2",('键级 '+q.order)],["低能级先填。","反键轨道带星号。","一对成键电子贡献一级。",(i?'基态没有净共价键。':'形成一个 σ 键。')]);break}
 case 21:{options(...["B₂","C₂","N₂","N₂⁺","N₂⁻"]);const q=configMO([2,3,4,4,4][i],[0,0,0,-1,1][i]);show(q.art,[('σ 键级 '+q.sigma),('π 键级 '+q.pi),('未成对电子 '+q.unpaired),('总键级 '+q.order)],["2s 成键与反键相抵。","数两条 π 轨道的总占据。","只有单占轨道留下未成对电子。",(i>2?(i===3?"失去一个成键电子，键级少半级。":"多一个反键电子，键级少半级。"):"两类相加。N₂ 的三键有助于解释其稳定性。")]);break}
 case 22:{options(...["O₂","F₂"]);const q=configMO(i+5);show(q.art,[('成键 '+q.bond+'，反键 '+q.star),('总键级 '+q.order),('未成对电子 '+q.unpaired),(q.unpaired?'顺磁性':'抗磁性')],["内层成对抵消，表中只数价电子。","分别计算 σ 和 π 的净贡献。","观察两条 π 反键轨道。","磁性与是否单占有关。"]);break}
 case 23:{options(...["从头计算","半经验法"]);;show(flow(COPY[p-1].title,["固定核，先算电子","用原子轨道作基组","自旋轨道组成行列式","变分确定轨道系数"],n),["Ĥₑ Ψ = Eₑ Ψ","ψ = Σ cᵢ χᵢ","Ψ = det[ψᵢ(j)] / √(N!)",(i?'用参数近似部分积分':'按给定理论计算积分')],["异核体系通常没有反演中心。","允许不同原子系数不等。","这里用正交归一的自旋轨道。","两类方法仍要检查近似误差。"]);break}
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
  const text=row.split(/([A-Za-zα-ωΑ-Ω̂]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
