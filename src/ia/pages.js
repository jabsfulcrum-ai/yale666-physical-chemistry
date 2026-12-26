const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const predictions=[["定温定量，能用体积减半使理想气体的压力加倍吗？","能","乘积 pV 不变，两个量成反比。",4],["能用摄氏温度的数值直接判断体积比吗？","不能","恒压、定量时，体积之比等于热力学温度之比。",5],["同温时，能断定氢分子和氧分子的方均根速率相等吗？","不能","平均平动动能相同，质量越小，方均根速率越大。",18]]
const quizzes=[["定量理想气体在恒温下的 pV 是常数。",true,"写出 pV = nRT，检查等式右侧。",4],["天然气管线估算密度时，可将表压直接代入状态方程。",false,"必须先转为绝对压力，再使用热力学温度。",9],["只要分子间合力为零，分子间势能就一定为零。",false,"势阱底部斜率为零，势能可以是负值。",11]]
const keyFor=p=>["d4","d5","d6","d7","d8","d9","d10","d11","d12","d13","d13","d15","d16","d17","d18"][p-4]
const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=IA,R=model.R,modes=["300 K","375 K","450 K"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'理想模型　/　各档分别恒温　/　绝对压力')
}
function lab(){
 return box(status('观察','恒温压缩缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="恒温压缩缸"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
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
 extra=param(k,"体积 V / L",10**-limits[k][2]); notes=["玻意耳定律要求物质的量和温度都不变。","除以末体积，压力比就是体积比的倒数。","取 24 L 为起点，移到 12 L 检查。","千帕乘升恰好是焦耳，沿曲线乘积不变。"];
 show(graph('1 mol　/　300 K','V','p',12,24,100,220,v=>R*300/v,i,null,'L　/　kPa'),'p₁V₁ = p₂V₂','p₂ = p₁V₁ / V₂','p₂ = '+F(300*R/i)+' kPa','p₂V₂ = '+F(300*R,1)+' J');break}
 case 5:{
 extra=param(k,"温度 T / K",10**-limits[k][2]); notes=["盖·吕萨克定律把体积和绝对温度联系起来。","摄氏零点比热力学零点高 273.15 K。","保持压力与物质的量，直线斜率固定。","把 300 K 调到 600 K，比较两次体积。"];
 show(graph('1 mol　/　100 kPa','T','V',200,600,15,51,t=>R*t/100,i,null,'K　/　L'),'T = '+i+' K','t = '+F(i-273.15)+' °C','V / T = 0.08314 L/K','V = '+F(i*R/100)+' L');break}
 case 6:{
 extra=choice([[0,"氢气"],[1,"氮气"],[2,"氧气"]],k,i); notes=["阿伏加德罗定律比较同温同压下的理想气体。","更换种类时质量跟着变化。","等物质的量意味着分子数相同。","选任一气体，若把量加倍，所需体积也加倍。"];
 const m=[2.016,28.01,32][i];show(columns('同温同压　/　1 mol 各占多少升',['H₂','N₂','O₂'],[24.942,24.942,24.942],i,3),'T = 300 K，p = 100 kPa','m = '+m+' g','n = m / M = 1 mol','V = 24.942 L');break}
 case 7:{
 extra=choice([[0,"1 mol"],[1,"2 mol"],[2,"3 mol"]],k,i); notes=["把两种状态用三段过程相连。","依次改变压力和温度，将各段体积比相乘。","最后把气体的量改为选定值。","得到 pV 与 nT 成正比，系数记作 R，末行代入所选摩尔数。"];
 show(['固定 n 与 T','再固定 n 与 p','再固定 T 与 p','合并比例关系'],'V ∝ 1 / p','V ∝ T','V ∝ n','pV = '+(i+1)+' RT');break}
 case 8:{
 extra=choice([[0,"Pa·m³"],[1,"kPa·L"],[2,"Pa·L"]],k,i); notes=["压力用绝对压力，温度用开尔文。","帕等于牛顿每平方米。","升等于千分之一立方米。","本课 R 取 8.314 J 每摩尔每开尔文。"];
 show(['压力 × 体积','帕换成牛顿每平方米','体积换成立方米','得到能量单位'],['1 Pa·m³','1 kPa·L','1 Pa·L'][i],['1 Pa × 1 m³','1000 Pa × 0.001 m³','1 Pa × 0.001 m³'][i],i===2?'0.001 N·m':'1 N·m',i===2?'0.001 J':'1 J');break}
 case 9:{
 extra=param(k,"绝对压力 / kPa",10**-limits[k][2]); notes=["先用质量除以摩尔质量代替 n，另有摩尔体积 Vₘ = V/n。","两侧同除体积并整理。","压力按绝对值 200 kPa 可重现实例。","同温加压时，理想气体密度同比增加。"];
 const f=p=>p*16.04/(R*298.15);show(graph('甲烷　/　298.15 K','p','ρ',100,400,0,3,f,i,null,'kPa　/　kg·m⁻³'),'pV = (m / M)RT','ρ = m / V = pM / RT','ρ = '+i+' × 16.04 / (8.314 × 298.15)','ρ = '+F(f(i),3)+' kg/m³');break}
 case 10:{
 extra=choice([[0,"稀疏"],[1,"中等"],[2,"拥挤"]],k,i); notes=["比较三个容器的局部示意，间距不同而分子尺度相同。","真实系统在三维空间里分布。","自身大小相对于间距越小，体积修正越弱。","两条近似都成立，才适合按理想模型计算。"];
 const w=155-52*i;show(plate('间距示意',seq(8,j=>dot(310+w*(j%4-1.5),158+w*(Math.floor(j/4)-.5),17,j===0?signal:ink))+mark(310,322,'分子大小未改变')), '固定分子数和温度','平均间距 ∝ V 的立方根','间距大时，可略去自身容积','还需忽略分子间相互作用');break}
 case 11:{
 extra=param(k,"间距 r / r₀",10**-limits[k][2]); notes=["伦纳德–琼斯势中吸引项为负，短程排斥上升更快。","取距离增大为力的正方向。","曲线上值为负并不等于斜率为负。","试在最低点两侧各取一个距离，比较力的方向。"];
 const f=r=>r**-12-2*r**-6;show(graph('势阱深度 ε　/　最低点 r₀','r/r₀','E/ε',.9,2,-1,1,f,i,null,'远处势能取零'),'E = −A/r⁶ + B/r¹²','F = −dE / dr','E / ε = '+F(f(i),3),i<1?'F > 0　净排斥':i===1?'F = 0　平衡间距':'F < 0　净吸引');break}
 case 12:{
 extra=choice([[0,"趋势甲"],[1,"趋势乙"],[2,"趋势丙"]],k,i); notes=["实验可在若干有限压力下测量摩尔体积。","不同气体低压斜率可以不同。","外推截距除以热力学温度。","换气体仍得到同一摩尔气体常数。"];
 show(graph('自拟趋势　/　300 K','p','pVₘ',0,2,2200,2800,p=>2494.2+[120,-80,20][i]*p,.1,null,'MPa　/　J·mol⁻¹'),'pVₘ 随压力而变','p → 0，pVₘ → 2494.2 J/mol','R = 2494.2 / 300','R = 8.314 J/(mol·K)');break}
 case 13:{
 extra=param(k,"速率 v / m·s⁻¹",10**-limits[k][2]); notes=["大量质点做无规运动，除弹性碰撞外不计相互作用。","取向右为正，右壁反弹后速度向左。","碰后动量减碰前动量，分子动量减少。","壁获得大小相等、方向相反的冲量。"];
 show(impact(i,n),'碰前　mv','碰后　−mv','Δp(分子) = −2mv','壁得冲量　2mv');break}
 case 14:{
 extra=param(k,"速率 v / m·s⁻¹",10**-limits[k][2]); notes=["这里用单粒子沿法向往返的简化轨迹。","单位时间内的碰撞次数取长时间平均。","力等于单位时间传给这面壁的动量。","速率增大既让单次冲量变大，也让相同时间内的碰撞更多。"];
 show(impact(i,n),'往返时间　2ℓ / v','频率　v / (2ℓ) = '+i/2+' Hz','平均力　2mv × v / (2ℓ)','= mv² / ℓ');break}
 case 15:{
 extra=param(k,"第三份速率 / m·s⁻¹",10**-limits[k][2]); notes=["气体速率有分布，三份样本只演示平均方法。","压力贡献与速度的平方相关。","按粒子数加权，这里三份权重相同。","最后才开方，比较首尾两行。"];
 const m=(8e4+i*i)/3;show(columns('速率　/　m·s⁻¹',['甲','乙','丙'],[200,200,i],2,0),'速率均值 = '+F((400+i)/3,1),'均方 = (2 × 200² + '+i+'²) / 3','= '+F(m,1)+' m²/s²','方均根 = '+F(Math.sqrt(m),1)+' m/s');break}
 case 16:{
 extra=choice([[0,"x 方向"],[1,"y 方向"],[2,"z 方向"]],k,i); notes=["三个正交速度分量的平方相加。","平衡且无宏观流动时三个方向统计等价。","将向一面壁的平均力相加，再除以壁面积。","立方体体积为边长的三次方。"];
 const s=['x','y','z'][i];show(columns('三个均方分量各占总均方的比例',['x','y','z'],[1/3,1/3,1/3],i,3),'⟨v²⟩ = ⟨v_x² + v_y² + v_z²⟩','⟨v_'+s+'²⟩ = ⟨v²⟩ / 3','p = Nm⟨v²⟩ / (3ℓ³)','pV = Nm⟨v²⟩ / 3');break}
 case 17:{
 extra=param(k,"温度 T / K",10**-limits[k][2]); notes=["ε 表示单个分子的平均平动动能。","N 是分子数，n 是物质的量。","用 N = nN_A 消去 n，玻尔兹曼常数 k = R/N_A。","多原子分子还可能有转动和振动能。"];
 show(graph('每摩尔平动动能','T','E',200,600,2,8,t=>1.5*R*t/1000,i,null,'K　/　kJ·mol⁻¹'),'ε = m⟨v²⟩ / 2','pV = 2Nε / 3 = nRT','ε = 3kT / 2','N_A ε = '+F(1.5*R*i/1000,3)+' kJ/mol');break}
 case 18:{
 extra=choice([[0,"氢气"],[1,"氮气"],[2,"氧气"]],k,i); notes=["左右两边同时乘阿伏加德罗常数。","把单个分子质量换成摩尔质量。","用千克每摩尔配合焦耳。","开方后得到速率，同温下它与摩尔质量的平方根成反比。"];
 const m=[.002016,.02801,.032],v=m.map(t=>Math.sqrt(3*R*300/t));show(columns('方均根速率　/　m·s⁻¹',['H₂','N₂','O₂'],v,i,1),'m⟨v²⟩ = 3kT','M⟨v²⟩ = 3RT','M = '+m[i]+' kg/mol','√⟨v²⟩ = '+F(v[i],1)+' m/s');break}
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
