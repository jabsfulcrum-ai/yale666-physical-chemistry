const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const model=ED,modes=["KCl","K₂SO₄","校验电阻"]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:Math.abs(z.delta)<.0001?'已平衡　/　R = '+fm(z.R,1)+' Ω':z.delta>0?'触点向左移动':'触点向右移动')
}
function lab(){
 return box(status('观察','交流滑线电桥',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="交流滑线电桥"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('切换','换接待测支路')+'<div class="va-labels">'+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+'</div>'+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('调零','phase:'+((model.state(S.amount,0).x0-.1)/.8))+btn('半程','phase:0.5')+btn('3/4','phase:0.75')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'滑线触点位置')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('用校验电阻练习调零。切到样液后先手动找平衡，再点调零精确定位。'))
}

const predictions=[
 ['只改变两极间距，能改变电导吗？','能','电导还取决于几何尺寸。',5],
 ['稀释时，电导率降低，摩尔电导率能升高吗？','能','单位体积中的离子变少，每摩尔的贡献却可能增大。',6],
 ['能把弱电解质的曲线直接按强电解质的直线外推吗？','不能','解离度随稀释改变，曲线明显弯曲。',11]]
const quizzes=[
 ['同一温度下，换一只电导池就一定要改变样品的电导率。',false,'需重标的是池系数。',9],
 ['同样的物质的量浓度以 mol/m³ 表示，数值是 mol/L 的一千倍。',true,'1 m³ 等于 1000 L。',7],
 ['水也导电，计算微溶盐溶解度时应测空白。',true,'信号很弱时水的贡献可能不可忽略。',18]]
const controlsByScene={4:'res',5:'geo',6:'conc',7:'unitChoice',8:'sample',9:'cal',10:'cal',11:'salt',12:'anion',13:'kindIon',14:'species',15:'kindIon',16:'alpha',17:'alpha',18:'blank'}
function contents(p,i,n,options,value,show){
 const unit='S·m²/mol'
 switch(p){
 case 4:{
 value('电阻 / Ω')
 const g=graph('倒数曲线','R / Ω','G / mS',0,500,0,100,5)
 show(g.draw(curve(locus(u=>[g.X(10+490*u),g.Y(1000/(10+490*u))],180))+g.point(i,1000/i),'同一电压下，电导越大，电流越大'),['G = 1 / R','1 S = 1 Ω⁻¹','G = 1 / '+i+' S','G ≈ '+fm(1000/i,3)+' mS'],['电阻描述阻碍作用。','西门子是电导单位。','代入以欧姆计的电阻。','把西门子换为毫西门子。']);break}
 case 5:{
 options('原尺寸','面积加倍','间距加倍')
 show(geometry(i),['G ∝ A','G ∝ 1 / l','G = κ A / l','G / G₀ = '+[1,2,.5][i]],['间距固定，横截面越大越容易导电。','面积固定，路径越长电阻越大。','比例系数 κ 称为电导率，单位 S/m。','这里比较同一溶液，κ 保持不变。']);break}
 case 6:{
 options('0.1','1','10','100','1000')
 const cc=[.1,1,10,100,1000],k=[.001489,.01469,.1413,1.289,11.19]
 show(bars('KCl　/　浓度以 mol/m³ 计',cc.map(String),k.map((v,j)=>1000*v/cc[j]),16,'摩尔电导率 / (mS·m²/mol)',2,i),['c = '+cc[i]+' mol/m³','κ = '+k[i]+' S/m','Λ_m = κ / c','Λ_m = '+fm(k[i]/cc[i],6)+' '+unit],['比较 25 ℃ 时同一种溶液。','浓度增大，单位体积载流离子增加。','在很稀的范围内电导率与浓度近似成正比。','向左稀释，κ 下降而 Λ_m 上升。']);break}
 case 7:{
 options('从 mol/L 换算','直接用 SI')
 show(flow('同一浓度的两种写法',['先看体积单位','统一到立方米','用电导率除以浓度','核对量纲'],n),[i?'c = 2.5 mol/m³':'c = 0.0025 mol/L',i?'κ = 0.06996 S/m':'c = 0.0025 × 1000 mol/m³','Λ_m = 0.06996 / 2.5','Λ_m ≈ 0.02798 '+unit],['硫酸钾水溶液，25 ℃。','1 m³ = 1000 L。','分母必须与分子的长度单位匹配。','若漏乘 1000，结果偏大一千倍。']);break}
 case 8:{
 options('KCl','K₂SO₄','校验')
 const z=model.state(i,0)
 show(bridge(z.x0,z.x0),['R₁ / Rₓ = R₃ / R₄','R₃ / R₄ = AC / CB','Gₓ = (AC / CB) / R₁','Gₓ ≈ '+fm(1000/z.R,3)+' mS'],['交流电桥平衡，检测支路无电流。','滑线均匀，电阻比等于长度比。','本例 R₁ 固定为 100 Ω。','未知电阻为 '+fm(z.R,1)+' Ω。']);break}
 case 9:{
 options('标液实测','假设间距加倍')
 const R=i?164.8:82.4
 show(geometry(i?2:0),['K_cell = l / A','κ = G K_cell','K_cell = 0.2768 × '+R,'K_cell ≈ '+fm(.2768*R)+' m⁻¹'],['有效几何尺寸决定池系数。','G 取电阻的倒数。','25 ℃ 下标液电导率为 0.2768 S/m。',i?'理想平行板的间距加倍，池系数也加倍。':'同一只电导池测其他溶液时可沿用此值。']);break}
 case 10:{
 options('先取池系数','直接用比值')
 const k=(i?82.4*.2768:22.81)/326
 show(bars('同一电导池',['KCl','K₂SO₄'],[82.4,326],340,'电阻 / Ω',1),[i?'κₓ / κ₀ = R₀ / Rₓ':'κₓ = K_cell / Rₓ',i?'κₓ = 0.2768 × 82.4 / 326':'κₓ ≈ 22.81 / 326','κₓ ≈ '+fm(k,5)+' S/m','Λ_m ≈ '+fm((i?.06996:.2768*82.4/326)/2.5,5)+' '+unit],['标液与待测液的温度一致。','两条路径只有中间精度不同。','切换后比较末位。',i?'教材用 0.06996 除以 2.5，得 0.02798。':'保留原始读数全精度，得 0.0279857，末位因舍入而异。']);break}
 case 11:{
 options('强电解质','弱电解质')
 show(extrapolate(i,Math.round(10*n/3)),i?['浓度降低','解离度增大','Λ_m 曲线向上弯','改用离子独立运动定律']:['选足够稀的区间','Λ_m = Λ_m∞ − A √c','令 √c → 0','截距 = Λ_m∞'],['横轴是浓度的平方根。','强电解质在稀区可用科尔劳施经验式。','稀释时离子间相互作用减弱。','弱电解质不能照搬这条直线。']);break}
 case 12:{
 options('氯化物','硝酸盐')
 const a=i?[.0145,.01101]:[.01499,.0115]
 show(bars('无限稀释，25 ℃',['钾盐','锂盐'],a,.016,unit,5),['钾盐 '+fm(a[0],5),'锂盐 '+fm(a[1],5),'相减消去共同阴离子','差值 0.00349 '+unit],['比较同一阴离子的两种盐。','每摩尔盐含一摩尔阳离子。','换成另一种共同阴离子再计算。','差值相同，支持极限下各离子独立贡献。']);break}
 case 13:{
 options('组合强电解质','直接加离子')
 show(flow('乙酸的极限摩尔电导率',i?['氢离子贡献 349.65','乙酸根贡献 40.90','按一比一相加','表值之和 390.55']:['盐酸提供氢离子','乙酸钠提供乙酸根','减去氯化钠','保留氢离子与乙酸根'],n),[i?'H⁺　349.65':'HCl + CH₃COONa',i?'CH₃COO⁻　40.90':'减去 NaCl 的贡献','Λ_m∞ = Σ νᵢ λᵢ∞','Λ_m∞ = 0.039055 '+unit],['只组合极限电导数据，不实际混合溶液。','表中数值要乘 10⁻⁴。','每种离子按一份电解质解离所得的数目加权。','替换计算路径，核对结果。']);break}
 case 14:{
 options('Mg²⁺','Ca²⁺','Fe³⁺')
 const z=i===2?3:2,l=[53,59.47,68][i]
 show(bars('统一计量基准',['单位电荷','整离子'],[l,z*l],210,'单位为 10⁻⁴ S·m²/mol',2),['|z| = '+z,'表值 '+fm(l),'整离子贡献 = '+z+' × '+fm(l),'结果 '+fm(z*l)+' × 10⁻⁴'],['先看表头采用的基本单元。','表值按每摩尔基本电荷计。','一摩尔这种离子携带 '+z+' 摩尔基本电荷。','若以每摩尔盐计，还要乘离子的化学计量数。']);break}
 case 15:{
 options('KCl','HCl')
 const l=i?349.65:73.48
 show(relay(i,n),['λ₊∞　'+l,'λ₋∞　76.31','t₊∞ = λ₊∞ / Λ_m∞','t₊∞ ≈ '+fm(l/(l+76.31),3)],['25 ℃，表值单位为 10⁻⁴ S·m²/mol。','两种盐有共同的氯离子。','两种离子计量数都是 1。',i?'氢离子与氢氧根的异常高值与质子接力有关。':'KCl 两个迁移数接近，有利于减小液接电势。']);break}
 case 16:{
 value('极限值的百分比')
 const a=i/100
 show(bars('每摩尔乙酸',['已解离','未解离'],[a,1-a],1,'物质的量 / mol',2,0),['Λ_m = κ / c','Λ_m∞ = 0.039055','Λ_m = '+fm(.039055*a,6),'α ≈ Λ_m / Λ_m∞ = '+fm(a)],['稀溶液中只有已解离部分显著导电。','单位为 S·m²/mol。','改变相对读数，这是一个自拟测量场景。','近似采用极限离子迁移率。']);break}
 case 17:{
 value('解离度 / %')
 const a=i/100
 show(bars('乙酸解离',['乙酸','氢离子','乙酸根'],[10*(1-a),10*a,10*a],10,'平衡浓度 / (mmol/L)',2),['酸　c (1 − α)','两种离子各 c α','K° ≈ α² c / [(1 − α) c°]','K° ≈ '+fm(.01*a*a/(1-a),7)],['分析浓度固定为 0.010 mol/L。','按一比一生成。','用浓度与标准浓度的比代替活度。','自拟数据，不同解离度代表不同假设读数。']);break}
 case 18:{
 options('扣除空白','遗漏空白')
 const k=i?3.41:1.81
 show(bars('饱和 AgCl 溶液',['总读数','水空白','计入盐'],[3.41,1.6,k],3.5,'电导率 / (10⁻⁴ S/m)',2),[i?'全部归给盐':'3.41 − 1.60 = 1.81','λ 合计 61.90 + 76.31','c ≈ '+k+' / 138.21','c ≈ '+fm(k/138.21,5)+' mol/m³'],['温度为 25 ℃。','忽略水的电导会高估结果。','两组表值中的 10⁻⁴ 相消。',i?'这是漏扣空白的错误结果。':'溶解度约 1.31 × 10⁻⁵ mol/L。']);break}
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
  const text=row.split(/([A-Za-zα-ωΑ-Ω]+(?:_[A-Za-z0-9]+|[₀-₉ᵣᵢᵥₐₓ]+)?[²³]?)/g).map((v,t)=>{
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
