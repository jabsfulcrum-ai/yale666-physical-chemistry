const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['能把可逆路径上的 T dS 直接当作不可逆过程的实际热量吗？','不能','替代路径保留端态差，热和功可能不同。',8],
 ['能用定容测压结果求恒温下熵对体积的偏导吗？','能','从 A 的混合偏导得到两个斜率相等。',14],
 ['低压下真实与理想氨的熵差趋零，能说各自的熵趋零吗？','不能','两条路径中的对数项相消，有限的是差值。',25]]
const quizzes=[
 ['封闭系统可逆膨胀时，环境对系统做的体积功为正。',false,'膨胀时 dV > 0，体积功为 −p dV。',4],
 ['液态汞近似不可压缩，所以它的定压热膨胀系数也为零。',false,'定温压力响应和定压温度响应不同。',17],
 ['理想气体定温膨胀时内能不变。',true,'理想气体的内能只随温度变化。代入 p = RT/Vₘ，也可验证 T(∂p/∂T)ᵥ − p = 0。',20]]
const keyFor=p=>({3:'amount',9:'p2',10:'fn',11:'axis',13:'fn',14:'amount',15:'axis',17:'hgp',18:'hgp',20:'vol',22:'bend',25:'decade',26:'nh'})[p]
function live(u){
 const {p,t,s}=MX.cell(S.amount,u),a=S.lock&&MX.cell(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+kpi('容积','10 L')+kpi('温度',t.toFixed(1)+' K')+kpi('绝对压力',p.toFixed(2)+' kPa')+'</div>'+hint(a?'对照 '+a.t.toFixed(1)+' K　/　'+a.p.toFixed(2)+' kPa　'+(S.amount!==S.lock.amount?'装气量不同':Math.abs(t-a.t)<.01?'改变温度再比较':'Δp/ΔT = '+s.toFixed(4)+' kPa/K'):'固定装气量　 /　 在不同温度下读表')
}
function lab(){
 return box(status('观察','刚性容器',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="定容测压仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('操控','理想气体　/　定容')+param('amount','装气量',.01)+
 '<div class="cn-phase"><div>'+['250 K','350 K','450 K'].map((v,i)=>btn(v,'phase:'+i/2)).join('')+'</div>'+slider('phase',0,1,.001,'浴温进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续升温 ▷':'开始升温 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('锁定初态，再升温。表盘每小格 5 kPa。游标指示浴温，读数取热平衡值。更改装气量会开始另一组对照。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),D=(x,d=2)=>fmt(x,d,false),{T,R,P}=MX,gas=MX.cell(S.amount,S.phase),h=MX.mercury(S.hgp),v=S.vol,c=MX.vd(v,S.real?360:0),a=S.axis,i=S.fn,[F,X,Y,B,C,L,M]=pots[i],b=MX.path(S.decade)
 let title,art,rows,note,tagNo='',extra
 function show(t,img,r,why,ref=''){title=t;art=img;rows=r;note=Array.isArray(why)?why[n]:why;tagNo=ref}
 const opt=(m,key)=>choice(m.map((v,i)=>[i,v]),key,S[key])
 
 const model=()=>opt(['理想气体','范德华气体'],'real')
 const diff=(f,x,y)=>'(∂'+f+'/∂'+x+')<sub>'+y+'</sub>'
 const Vt=diff('V','T','p'),pt=diff('p','T','V'),ut=diff('U','V','T'),sv=diff('S','V','T'),sp=diff('S','p','T')
 
 switch(p){
 case 4:show('热力学能　/　U',square(0,n),['dU = δQᵣ + δWᵣ','δWᵣ = −p dV','δQᵣ = T dS',diffs[0]],['封闭系统，取无非体积功的可逆变化。δ 标记过程量的微小传递。','环境对系统做功为正。膨胀时 dV 为正，系统所受功为负。','可逆时热量除以绝对温度等于熵变。','U 的自然变量是 S 和 V。四个基本方程都从这一式出发。'],1);break
 case 5:show('焓　/　H',square(1,n),['H = U + pV','dH = dU + p dV + V dp','dH = T dS − p dV + p dV + V dp',diffs[1]],['加上 pV 以便把体积换成压力。','压力和体积都可能变化，两个微分项都要保留。','代入 dU，正负两个 p dV 相消。','自然变量变为 S 和 p。恒压时只剩 T dS。'],2);break
 case 6:show('亥姆霍兹函数　/　A',square(2,n),['A = U − TS','dA = dU − T dS − S dT','dA = T dS − p dV − T dS − S dT',diffs[2]],['从热力学能扣除温熵乘积。','整个乘积带负号，两个微分项都要变号。','消去一正一负的 T dS。','自然变量为 T 和 V。系数分别为负熵和负压力。'],3);break
 case 7:show('吉布斯函数　/　G',square(3,n),['G = H − TS','dG = dH − T dS − S dT','dG = T dS + V dp − T dS − S dT',diffs[3]],['也可沿图的下边由 G = A + pV 得到。','对定义求全微分。','代入焓的基本方程，温度乘熵微分两项相消。','自然变量为 T 和 p。恒温时只剩 V dp。'],4);break
 case 8:show('相同端态　/　不同路径',pathDiagram(n),['ΔU = U₂ − U₁','ΔU = ∫ᵣ (T dS − p dV)','Qᵣ = ∫ᵣ T dS','通常 Q实际 ≠ Qᵣ'],['实际过程未必有一系列可定义的平衡压力，虚线只连接端点。','构造可逆路径再积分。U、H、A、G 的差只由端态决定。','热和功各自与路径有关，不能移用可逆路径上的读数。','常用形式取固定组成。可逆相变及平衡反应需满足相应平衡约束。一般变组成还要计入 Σ μᵢ dnᵢ。']);break
 case 9:{
 const P2=S.p2,li=S.fluid,dg=li?.018*(P2-100):R*T*Math.log(P2/100)
 show('恒温变压　/　298.15 K',comp(P2,li),[diffs[3],'ΔG = ∫ V dp',li?'V ≈ 常数，ΔG ≈ V Δp':'V = nRT/p，ΔG = nRT ln(p₂/p₁)','ΔG '+(li?'≈ ':'= ')+D(dg)+' J'],['固定温度和组成。初始压力为 100 kPa。','横轴是压力，曲线下的有向面积表示 ΔG。真实物质可用相应状态方程积分。',li?'自拟液体体积 0.018 L，忽略压缩性。':'自拟 1 mol 理想气体。压力比为正且无量纲。','升压时 G 增加。液体虽小，压差很大时仍不能轻易忽略。'],n===1?5:'');break}
 case 10:show('一阶偏导　/　'+F,square(i,n),[F+' = '+F+'('+X+', '+Y+')',diffs[i],diff(F,X,Y)+' = '+B,diff(F,Y,X)+' = '+C],['先认出独立变量。在固定组成的单相区域把函数展开。','全微分中每个微分项的系数，就是固定另一个变量的偏导。','令 d'+Y+' = 0，仅保留 d'+X+' 项。',i===3?'通常 S 为正，定压升温使 G 降低。V 为正，恒温加压使 G 增加。':'反过来固定 '+X+'。切换函数可核对另三组关系。'],6+i);break
 case 11:{
 const f=a?'A':'G',y=a?'V':'p',e=a?'U':'H'
 show('吉布斯–亥姆霍兹方程',square(a?2:3,n),[diff(f+'/T','T',y)+' = '+diff(f,'T',y)+'/T − '+f+'/T²','= −S/T − '+f+'/T²','= −(TS + '+f+')/T²',diff(f+'/T','T',y)+' = −'+e+'/T²'],['对比值求导，第二项来自分母，不可漏掉。','从一阶偏导表读出 −S。','通分后把负号提出。','由定义 TS + '+f+' = '+e+'。这一关系可用来研究温度对平衡的影响。'],10+a);break}
 case 12:show('连续二阶偏导',cross(0,n),['U = U(S,V)',diff('U','S','V')+' = T，'+diff('U','V','S')+' = −p','∂ᵥ(∂ₛU) = ∂ₛ(∂ᵥU)',pots[0][5]+' = '+pots[0][6]],['在单相光滑区域，要求二阶混合偏导连续。','沿左路先对 S 求导，沿右路先对 V 求导。','再对另一变量求导。左右两路交换次序，结果相同。','负号来自 −p dV。沿不连续的相界不能直接套用。'],12);break
 case 13:show('麦克斯韦关系式',cross(i,n),[diffs[i],diff(F,X,Y)+' = '+B+'，'+diff(F,Y,X)+' = '+C,diff(B,Y,X)+' = '+diff(C,X,Y),L+' = '+M],['先找自然变量，暂时别背符号。','把两个一阶系数分别记在两条支路上。','对另一个自然变量求偏导，混合偏导相等。',i>=2?'将两侧同时变号。左边含熵，右边只需测量 p、V、T。':'保持负号原位，再与另三条关系对照。'],12+i);break
 case 14:show('定容实验　/　10 L',chart('理想气体　/　p 对 T','T','p',S.phase,u=>MX.cell(S.amount,u).p/500,'250 → 450 K　 /　 定容'),['p = nRT / V',pt+' = nR/V',sv+' = '+pt,'= '+gas.s.toFixed(4)+' J/(L·K)'],['沿用第三幕的装气量和温度游标。用两端压力差除以 200 K。','压力斜率为 '+gas.s.toFixed(4)+' kPa/K。理想气体的等容线是直线。','注意左侧恒温，右侧恒容。二者在同一状态点相等。','1 kPa·L = 1 J。若要求有限熵变，沿等温线对体积积分。'],n===2?14:'');break
 case 15:{
 const y=a?'V':'p',f=a?'U':'H',c=a?'Cᵥ,ₘ':'Cₚ,ₘ'
 show('热容与熵',square(a?0:1,n),[diffs[a?0:1],'d'+y+' = 0，d'+f+' = T dS',diff(f,'T',y)+' = n'+c,diff('S','T',y)+' = n'+c+'/T'],['固定物质的量和组成，区分系统热容和摩尔热容。','固定 '+y+' 后，基本方程只剩热项。','沿受约束路径对 T 求导，用摩尔热容的定义。','把温度除到右边。若热容随温度变化，须把它保留在积分内。'],a?16:17);break}
 case 16:show('循环公式',cycleFig(n),['dz = zₓ dx + zᵧ dy','dz = 0，(∂x/∂y)𝓏 = −zᵧ/zₓ','(∂y/∂z)ₓ = 1/zᵧ','(∂z/∂x)ᵧ (∂x/∂y)𝓏 (∂y/∂z)ₓ = −1'],['把 z 写成 x、y 的函数。zₓ 表示固定 y 的偏导，zᵧ 同理。','沿等值线移项，负号由此产生。','固定 x，将 y 对 z 的偏导写成倒数。需要分母非零。','把 z、x、y 换成 U、S、V，就得到教材中的热力学形式。'],18);break
 case 17:show('例 3.7.1　/　Hg(l)',chart('298.15 K　/　熵减少量','p','−ΔS',(S.hgp-100)/900,u=>.9*u,'100 → '+S.hgp+' kPa'),['Vₘ = M/ρ ≈ 14.82 × 10⁻⁶ m³/mol','αᵥ = (∂Vₘ/∂T)ₚ / Vₘ','dSₘ = −Vₘ αᵥ dp','ΔSₘ = '+D(h.s*1000,3)+' mJ/(mol·K)'],['M = 200.59 g/mol，ρ = 13534 kg/m³。先把质量换算成 kg。','给定 αᵥ = 1.82 × 10⁻⁴ K⁻¹。忽略体积随压力的变化，不等于忽略热膨胀。','用第四条麦克斯韦关系。取体积和膨胀系数近似不随压力改变。','将压差换成 Pa，再乘 −Vₘ αᵥ。1 MPa 时为 −2.43 × 10⁻³ J/(mol·K)。']);break
 case 18:show('例 3.7.1　/　五个增量',bars('液态汞　 /　 '+S.hgp+' kPa',[['ΔGₘ',h.g],['ΔUₘ',h.u],['ΔHₘ',h.h]],'J/mol',n),['ΔAₘ = −∫p dVₘ ≈ 0','ΔGₘ ≈ Vₘ Δp = '+D(h.g)+' J/mol','ΔUₘ ≈ T ΔSₘ = '+D(h.u)+' J/mol','ΔHₘ ≈ ΔUₘ + ΔGₘ = '+D(h.h)+' J/mol'],['沿用上幕熵变 '+D(h.s*1000,3)+' mJ/(mol·K)。恒温且摩尔体积近似不变。',S.hgp===100?'终压等于初压，五个状态函数的变化量都为零。':'升压使吉布斯函数增大。',S.hgp===100?'没有压差，ΔAₘ 和 ΔSₘ 都为零，所以 ΔUₘ 也为零。':'按 ΔUₘ = ΔAₘ + T ΔSₘ 核算，熵减使内能略降。',S.hgp===1000?'教材先舍入再相加，13.34 − 0.72 = 12.62 J/mol。这里保留中间精度，得 12.61 J/mol。':'也可直接由 ΔHₘ = T ΔSₘ + Vₘ Δp 复算。']);break
 case 19:show('例 3.7.2　/　内压力',cross(2,n),['dU = nCᵥ,ₘ dT + '+ut+' dV',ut+' = T '+sv+' − p',sv+' = '+pt,'dU = nCᵥ,ₘ dT + [T '+pt+' − p] dV'],['U 视作 T、V 的函数。温度项的系数由定容热容给出。','回到 dU = T dS − p dV，固定 T 后除以 dV。','用第三条麦克斯韦关系替换熵的偏导数。','代回全微分。括号里是定温内能对体积的偏导，量纲为压力。'],19);break
 case 20:{
 const real=S.real
 show('例 3.7.2　/　状态方程',chart('1 mol　 /　 298.15 K','V','∂U',(v-1)/7,u=>real?.9/(1+7*u)**2:0,'定温体积偏导　 /　 kPa'),[real?'p = nRT/(V − nb) − n²a/V²':'p = nRT/V',pt+' = '+(real?'nR/(V − nb)':'nR/V'),ut+' = '+(real?'n²a/V²':'nRT/V − p = 0'),'内压力 = '+D(real?c.du:0)+' kPa'],[real?'演示取 a = 360 kPa·L²/mol²，b = 0.04 L/mol。参数为教学设值。':'理想气体，固定物质的量。比较温度斜率和压力。','对温度求偏导，体积不变，吸引项的温度导数为零。','乘 T 再减压力。理想气体完全抵消，范德华气体留下吸引项。',real?'吸引参数为正，定温膨胀时内能上升。':'理想气体内能只随温度变化。切换模型，观察体积项。']);break}
 case 21:show('例 3.7.3　/　通式',cross(3,n),['dS = '+diff('S','T','p')+' dT + '+sp+' dp','dS = nCₚ,ₘ dT/T − '+Vt+' dp','dH = T dS + V dp','dH = nCₚ,ₘ dT + [V − T '+Vt+'] dp'],['S 取 T、p 为变量。分别求两个系数。','第一项用热容公式，第二项用第四条麦克斯韦关系。','把熵的通式代入焓的基本方程。','合并压力项。与内能通式一起，只需热容和 pVT 数据即可计算。'],[null,20,2,21][n]);break
 case 22:show('例 3.7.4　/　定压热容',heatgraph(S.bend,n),['Cₚ,ₘ = T (∂Sₘ/∂T)ₚ','(∂Cₚ,ₘ/∂p)ₜ = T (∂/∂T)ₚ (∂Sₘ/∂p)ₜ','(∂Cₚ,ₘ/∂p)ₜ = −T (∂²Vₘ/∂T²)ₚ',['曲率 < 0，压力偏导 > 0','Vₘ = RT/p，压力偏导 = 0','曲率 > 0，压力偏导 < 0'][S.bend]],['先用熵的温度偏导表示摩尔热容。','固定 T 对 p 求导，再交换求导次序。外层温度偏导保持压力不变。','代入 (∂Sₘ/∂p)ₜ = −(∂Vₘ/∂T)ₚ。再求一次温度偏导。','曲率示意。理想气体定压时体积与温度成正比，所以热容不随压力改变。']);break
 case 23:show('★ 例 3.7.5　/　氨',routeFig(n),['ΔS = Sₘ(pg) − Sₘ(g)','ΔS₁　真实气体　p → ε','ΔS₂　同温低压　g → pg','ΔS₃　理想气体　ε → p'],['pg 表示假想理想气体，g 为真实氨。两端均取 298.15 K、101.325 kPa。','先沿真实气体等温线降到同一很小的正压力 ε。','低压极限下，两种描述的差异趋零。这是比较参考态的辅助步骤。','沿理想气体等温线升回原压。熵是状态函数，所以 ΔS = ΔS₁ + ΔS₂ + ΔS₃。']);break
 case 24:show('★ 例 3.7.5　/　贝特洛方程',chart('定温　 /　 相对偏差示意','p','δ',n/3,u=>.85*u,'δ = (∂Vₘ/∂T)ₚ ÷ (R/p) − 1'),['B = 9 RT꜀ / (128 p꜀)','Vₘ = RT/p + B [1 − 6(T꜀/T)²]','(∂Vₘ/∂T)ₚ = R/p + 12 B T꜀²/T³','= R/p + (27R/32p꜀)(T꜀/T)³'],['T<sub>c</sub>、p<sub>c</sub> 为临界常数。将方程中的常数合并为 B。','原式 pVₘ = RT[1 + (Bp/RT)(1 − 6T<sub>c</sub>²/T²)]。除以压力即可分离理想项。','定压求导。T 的负二次方求导给出负二倍的负三次方。','代回 B，12 × 9/128 = 27/32。第二项与压力无关，下一幕记为 K。']);break
 case 25:show('★ 例 3.7.5　/　共同下限',bars('ε = p × 10⁻'+['','¹','²','³','⁴','⁵','⁶','⁷','⁸'][S.decade],[['ΔS₁',b.x],['ΔS₃',b.z],['两支和',b.d]],'J/(mol·K)',n),['K = (27R/32p꜀)(T꜀/T)³','ΔS₁ = R ln(p/ε) + K(p − ε)','ΔS₃ = −R ln(p/ε)','ΔS₁ + ΔS₃ = '+D(b.d,6)],['用 dSₘ = −(∂Vₘ/∂T)ₚ dp。下限始终取正，暂不令压力为零。','真实支从 p 降至 ε。积分方向使两项都为正。','理想支沿反向升压，发散的对数项完全抵消。','单位 J/(mol·K)。中间项 Kε = '+b.y.toExponential(2)+'，随 ε 趋零。先合并，再取极限。']);break
 case 26:show('★ 例 3.7.5　/　数值验证',chart('NH₃　 /　 298.15 K','p','ΔS',S.nh/P,u=>u*.87,'理想值减真实值　/　J/(mol·K)'),['ΔS = lim K(p − ε) = Kp','T꜀ = 405.5 K，p꜀ = 11350 kPa','ΔS = (27/32) R (p/p꜀)(T꜀/T)³','ΔS = '+D(MX.ammonia(S.nh),3)+' J/(mol·K)'],['取 ε → 0⁺，中间参考态熵差同时趋零。','教材临界压力为 1.135 × 10⁷ Pa。与输入压力统一为 kPa。','保留压力比和温度比，单位由 R 给出。',S.nh===0?'零压点表示差值的极限，并非有限体积下的气体状态。':'教材 101.325 kPa 下约为 0.158 J/(mol·K)。正号说明理想模型给出的熵更高。']);break
 }
 const opts={fn:['U','H','A','G'],axis:['恒压','恒容'],bend:['下弯','直线','上弯']}
 const labels={p2:'终压',amount:'装气量',hgp:'终压',vol:'体积',decade:'降压数量级',nh:'压力'}
 extra=opts[k]?opt(opts[k],k):k?param(k,labels[k],({vol:.01,amount:.01,nh:.001})[k]||1):hint(({4:'δ　过程量　　　 d　状态函数的微分',5:'沿上边向右　 /　 U → H',6:'沿左边向下　 /　 U → A',7:'两条路径　 /　 H → G 或 A → G',8:'虚线只连接初态和终态',12:'固定组成　/　单相光滑区域',16:'各偏导存在，分母非零',19:'由 A 的混合偏导消去熵项',21:'由 G 的混合偏导消去熵项',23:'沿实线方向走过三个步骤',24:'纵轴表示相对于理想项的偏差'})[p])
 const toggle=p===9?opt(['气体','液体'],'fluid'):p===20?model():''
 const pretty=row=>row.replace(/\)([ᵥₜₛₚ𝓏])/gu,(_,v)=>')<sub>'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p','𝓏':'z'})[v]+'</sub>').replace(/꜀/g,'<sub>c</sub>').replaceAll('Cᵥ,ₘ','C<sub>V,m</sub>').replaceAll('Cₚ,ₘ','C<sub>p,m</sub>').replaceAll('∂ₜ','∂<sub>T</sub>').replaceAll('∂ᵥ','∂<sub>V</sub>').replaceAll('∂ₛ','∂<sub>S</sub>')
 const equations=rows.slice(0,n+1).map(pretty).map((row,j)=>mathBlock(j===n?row.split(/(dU|dG|dH|dA|dS|T dS|S dT|p dV|V dp|ΔS₁|ΔS₃|ΔS|δQᵣ)/g).map((v,z)=>z%2?seg(v,v):v).join(''):row,j===n&&(n===3||[9,21].includes(p))?tagNo:'',j===n?'cn-result':'')).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+toggle+'<div class="ec-work">'+equations+'</div>'+hint(note)+controls(p),'ec')
}
