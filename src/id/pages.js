const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const predictions=[["同温同体积时，能靠分子间吸引增大壁上受到的压力吗？","不能","吸引使接近壁面的分子受向内的拉力，减弱冲击。",5],["能让真实气体在零压附近几乎没有一阶偏差吗？","能","在玻意耳温度，低压端 pVₘ 对压力的初始斜率为零。",4],["能把三次方程的每个实根都直接看成稳定状态吗？","不能","先排除不合物理条件的解，还要核对相平衡与稳定性。",14]]
const quizzes=[["一个分子的实际几何体积就等于摩尔参数 b。",false,"b 是每摩尔的排除体积参数，并非单粒子体积。",6],["给定甲烷的温度与压力，范德华模型可能需要解三次方程。",true,"清除分母后，未知摩尔体积的最高次数是三。",15],["两种位力展开中同阶系数可以不换单位直接互代。",false,"展开变量一个是压力，一个是摩尔密度，各阶系数的量纲随之改变。",17]]
const keyFor=p=>["d4","d5","d5","d5","d8","d9","d10","d11","d11","d13","d14","d15","d15","d17","d18","d19","d20"][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=ID,R=model.R,modes=["只计排斥","完整模型","理想参照"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'甲烷　/　203 K　/　Z = pVₘ/(RT)')
}
function lab(){
 return box(status('观察','实气对照缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="实气对照缸"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','等温压缩')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'压缩行程')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('拖动滑杆，比较起点与终点。换档后再试一次，留意哪一个量不变。'))
}

function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 switch(p){
 case 4:{
 extra=choice([[0,"低于 TB"],[1,"等于 TB"],[2,"高于 TB"]],k,i); notes=["不同气体的玻意耳温度不同。","沿同一条等温线从零压端开始读。","归一化只是同温除以一个正常数，不改变斜率符号。","即使低压端水平，压力升高仍有偏离。"];
 show(units(i),'p → 0，pVₘ → RT','看定温下 pVₘ 的初始斜率',['初始下降','初始水平','初始上升'][i],['吸引修正占优','称为玻意耳温度','排斥修正占优'][i]);break}
 case 5:{
 extra=param(k,"摩尔体积 / L·mol⁻¹",10**-limits[k][2]); notes=["内部平均受力对称，临近壁面则不对称。","分子对的作用带来密度平方项。","a 表示吸引修正强度。","由体积 1 L 每摩尔改为 0.5，压力降低量增至四倍。"];
 show(graph('甲烷吸引修正　/　MPa','Vₘ','Δp',.2,1,0,6,v=>A/v**2/1000,i),'分子数密度 ∝ 1 / Vₘ','压力降低量 ∝ 1 / Vₘ²','Δp = a / Vₘ²','= '+F(A/i**2/1000,3)+' MPa');break}
 case 6:{
 extra=param(k,"摩尔体积 / L·mol⁻¹",10**-limits[k][2]); notes=["总体积由容器确定。","模型把每摩尔的排除体积记为 b。","只有摩尔体积大于 b 时形式才有意义。","同温下分母变小，仅考虑排除体积会抬高压力。"];
 show(columns('每摩尔体积　/　L',['总体','排除','可用'],[i,B,i-B],n===0?0:n===1?1:2,4),'Vₘ = '+F(i)+' L/mol','b = 0.0431 L/mol','Vₘ − b = '+F(i-B,4)+' L/mol','RT / (Vₘ − b) > RT / Vₘ');break}
 case 7:{
 extra=param(k,"摩尔体积 / L·mol⁻¹",10**-limits[k][2]); notes=["基准是理想气体压强。","先扣掉排除体积，再把压力损失移到左侧。","同乘可用摩尔体积，得到范德华方程。","取这里的体积，切回实验核对三档。"];
 const v=R*203/(i-B);show(columns('压力　/　MPa',['理想','排斥','完整'],[R*203/i/1e3,v/1e3,vd(i)/1e3],Math.min(n,2),3),'p₀ = RT / Vₘ','p + a/Vₘ² = RT / (Vₘ − b)','(p + a/Vₘ²)(Vₘ − b) = RT','p = '+F(vd(i)/1000,3)+' MPa');break}
 case 8:{
 extra=choice([[0,"1 mol"],[1,"2 mol"],[2,"4 mol"]],k,i); notes=["把上幕的 Vₘ 都改为总体积除以 n。","平方项带来 n 的平方。","移去整体分母，得到 n 摩尔形式。","保持温度和摩尔体积，体积、物质的量同比增加。"];
 const n0=2**i;show(['代入 Vₘ = V/n','每摩尔改成总量','两边同时乘 n','检查强度性质'],'p + a/Vₘ² = p + an²/V²','Vₘ − b = (V − nb) / n','(p + an²/V²)(V − nb) = nRT','V = '+F(n0*S.d5)+' L，p 不变');break}
 case 9:{
 extra=choice([[0,"拐点左侧"],[1,"临界点"],[2,"拐点右侧"]],k,i); notes=["这里的撇号表示沿等温线对 v 求导。","第二项是负常数乘 v 的负二次幂。","临界点切线水平，两项恰好相消。","把温度留在左侧，供下一幕消元。"];
 show(critical([.87,1,1.4][i]),'p = RT / (v − b) − a/v²','p′ = −RT / (v − b)² + 2a/v³','临界点　p′ = 0','RT_c = 2a(v_c − b)² / v_c³');break}
 case 10:{
 extra=choice([[0,"拐点左侧"],[1,"临界点"],[2,"拐点右侧"]],k,i); notes=["第二次求导仍固定温度和模型参数。","两项幂次都再降低一次。","临界点也是拐点，二阶导数为零。","重新整理，得到同一个 RT_c 的另一种表示。"];
 show(critical([.87,1,1.4][i]),'p′ = −RT/(v − b)² + 2a/v³','p″ = 2RT/(v − b)³ − 6a/v⁴','临界点　p″ = 0','RT_c = 3a(v_c − b)³ / v_c⁴');break}
 case 11:{
 extra=param(k,"排除体积 b / mL·mol⁻¹",10**-limits[k][2]); notes=["临界体积大于 b，故所除因子不为零。","左侧剩二倍临界体积，右侧剩三倍可用体积。","展开括号，把同类项移到一侧。","这一比例是范德华模型的结果。"];
 show(columns('模型临界体积　/　mL·mol⁻¹',['b','3b'],[i,3*i],1,1),'同除 a(v_c − b)² / v_c⁴','2v_c = 3(v_c − b)','v_c = 3b','= '+F(3*i,1)+' mL/mol');break}
 case 12:{
 extra=param(k,"排除体积 b / mL·mol⁻¹",10**-limits[k][2]); notes=["体积改用升每摩尔。","约掉两个 b 并除以 R。","把温度和体积都代回压力式。","同分母相减，最后把千帕换成兆帕。"];
 const b=i/1000;show(['v_c = 3b','v_c − b = 2b','代回一阶条件','代回原方程'],'RT_c = 2a(2b)² / (3b)³','T_c = 8a / (27Rb) = '+F(8*A/(27*R*b),1)+' K','p_c = RT_c / (2b) − a/(9b²)','p_c = a / (27b²) ≈ '+F(A/(27000*b*b),3)+' MPa');break}
 case 13:{
 extra=choice([[0,"甲烷"],[1,"二氧化碳"],[2,"氮气"]],k,i); notes=["采用近似临界数据。","临界压力用千帕，温度用开尔文。","将 RT_c 除以 p_c 可得八倍 b。","利用 a = 27p_c b² 消去 b。"];
 const t=[190.6,304.2,126.2][i],p=[4600,7375,3390][i],b=R*t/(8*p);show(['读临界温度','读临界压力','两式相除求 b','回代求 a'],'T_c = '+t+' K，p_c = '+p+' kPa','b = RT_c / (8p_c) ≈ '+F(b,5)+' L/mol','a = 27R²T_c² / (64p_c)','a ≈ '+F(27*p*b*b,2)+' kPa·L²/mol²');break}
 case 14:{
 extra=choice([[0,"液体端"],[1,"中间根"],[2,"蒸气端"]],k,i); notes=["虚线取模型共存压力，并非任意水平线。","小体积端对应高密度液体。","实验平衡路径在两端之间走水平段。","高于临界温度时，物理区内只剩一个体积解。"];
 show(critical([.6034019,1.090527,2.348842][i],1),'T / T_c = 0.90','共存压力约为 0.647 p_c','横线与模型有三个交点',['最小根　饱和液体','中间根　不稳定','最大根　饱和蒸气'][i]);break}
 case 15:{
 extra=param(k,"压力 / kPa",10**-limits[k][2]); notes=["按例题使用 a = 230.3，b = 0.0431，单位配千帕和升。","两边乘 v² 再除以 p。","在物理区间二分求根，2533.1 kPa 时约 0.5594 L/mol。","以未舍入的解回代，教材末位差来自取数精度。"];
 const v=methane(i);show(graph('甲烷　/　203 K','v','p',.25,1.75,0,5,x=>vd(x)/1e3,v,null,'L·mol⁻¹　/　MPa'),'(p + a/v²)(v − b) = RT','v³ − (b + RT/p)v² + av/p − ab/p = 0','v ≈ '+F(v,5)+' L/mol','回代 p = '+F(vd(v),1)+' kPa');break}
 case 16:{
 extra=param(k,"压力 / kPa",10**-limits[k][2]); notes=["在完全相同的温压下比较体积。","温度不变，压力来自上一幕。","以理想值作基准，比值就等于压缩因子。","此算例范围中吸引修正使体积更小。"];
 const v=methane(i),w=R*203/i;show(columns('摩尔体积　/　L·mol⁻¹',['理想','范德华'],[w,v],1,4),'v(理) = RT / p','= '+F(w,4)+' L/mol','v(范) / v(理) = '+F(v/w,4),'相对理想值减少 '+F(100*(1-v/w),2)+'%');break}
 case 17:{
 extra=choice([[0,"压力"],[1,"摩尔密度"]],k,i); notes=["位力系数取决于物种和温度。","压力趋零时摩尔密度也趋零。","两种展开里各项都要无量纲。","第二位力系数反映成对作用，第三项还含三分子关联。"];
 show(['选择小量','常数项为一','再加一次修正','继续到二次修正'],'Z = pVₘ / RT',i?'ρ = 1 / Vₘ':'变量为 p',i?'Z = 1 + B′ρ + C′ρ² + …':'Z = 1 + Bp + Cp² + …',i?'B′ 的单位为 L/mol':'B 的单位为 kPa⁻¹');break}
 case 18:{
 extra=param(k,"压力 / MPa",10**-limits[k][2]); notes=["左端 0 对应外推极限。","第二位力项给出初始斜率。","加入第三位力系数后产生曲率。","压力加倍，二次项影响增至四倍。"];
 show(graph('虚线保留一次项　/　示意','p','Z',0,4,.8,1.04,x=>1-.04*x+.006*x*x,i,x=>1-.04*x),'低压极限　Z → 1','1 + Bp = '+F(1-.04*i,4),'1 + Bp + Cp² = '+F(1-.04*i+.006*i*i,4),'两式差值 = '+F(.006*i*i,4));break}
 case 19:{
 extra=choice([[0,"范德华"],[1,"R–K"],[2,"贝塞罗"]],k,i); notes=["三种写法共用相似的排除体积结构。","吸引项的体积和温度依赖不同。","这里比较的是固定摩尔体积的情形。","R–K 方程常用于非极性或弱极性气体。"];
 show(['排除体积','吸引项 D','检查温度依赖','查配套常数'],'p = RT / (v − b) − D',['D = a / v²','D = a / [√T v(v + b)]','D = a / (T v²)'][i],['无显式温度项','与 √T 成反比','与 T 成反比'][i],['范德华','Redlich–Kwong','贝塞罗'][i]);break}
 case 20:{
 extra=choice([[0,"低密项"],[1,"高次项"],[2,"指数项"]],k,i); notes=["B–W–R 表示本尼迪克特、韦布和鲁宾方程。","切换选项分别核对不同项的参数。","除基础多项式外还含六次项。","八个参数带来灵活性，使用前需检查拟合物质与条件。"];
 show(['理想基项','二次与三次','高次排斥','指数修正'],'p = RTρ + A₂ρ² + A₃ρ³ + Δ',['A₂ = B₀RT − A₀ − C₀/T²','A₃ = bRT − a','s = γρ²'][i],'Δ = aαρ⁶ + E','E = cρ³(1 + γρ²)exp(−γρ²)/T²');break}
 }
 note=notes[n]
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
