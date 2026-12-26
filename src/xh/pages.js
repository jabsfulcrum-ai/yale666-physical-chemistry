const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))
const predictions=[
 ['没有潜热，能发生相变吗？','能','经典二级相变的熵连续，仍可出现热容跃变。',9],
 ['只测平衡点两相的化学势，能分出一级与二级吗？','不能','两者在平衡点的化学势都相等，还要比较导数。',5],
 ['能从体膨胀系数和压缩率的跃变求相界斜率吗？','能','有限跃变且压缩率差不为零时，用第二条埃伦菲斯特方程。',14]
]
const quizzes=[
 ['自发磁化归零，说明每个原子的磁矩都已消失。',false,'宏观平均为零也可能来自不同取向相互抵消。',3],
 ['纯物质的二级相变处，化学势的定压温度偏导连续。',true,'这个偏导等于负的摩尔熵，两相的摩尔熵相同。',6],
 ['相变焓和摩尔体积变化都为零，就可断定相界斜率为零。',false,'原方程给出的是恒等式，不能用零除以零。',11]
]
const keyFor=p=>p>=4&&p<=15?'d'+p:null

const fm=(v,d=2)=>((Math.abs(v)<1e-12?0:v).toFixed(d)).replace('-','−')
const model=XH,modes=["转变 300 K", "转变 250 K", "转变 350 K"]
function live(u){
 const z=model.state(S.amount,u),a=S.lock&&model.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+measure(z).map(([key,val])=>kpi(key,val)).join('')+'</div>'+hint(a?'锁定 · '+modes[S.lock.amount]+'　'+a.read:'示意　/　零外场　/　橙、黑表示相反取向')
}
function lab(){
 return box(status('观察','磁序测量仪',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="磁序测量仪"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('样品','自拟转变温度')+choice(modes.map((x,i)=>[i,x]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'升温进度')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('左表读温度，右表读相对 200 K 的自发磁化强度 M。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title=COPY[p-1].en,art,rows,note,notes,extra
 const show=(pic,...eq)=>{art=Array.isArray(pic)?ladder(pic,n):pic;rows=eq}
 const adjust=unit=>param(k,unit,10**-limits[k][2])
 const pick=(...labels)=>choice(labels.map((s,j)=>[j,s]),k,i)
 switch(p){
 case 4:{
 extra=pick('磁性合金','超导金属','有序合金')
 notes=['这些例子对应特定材料和特定实验条件。图中纵轴是各自的观察量。','把温度从低往高读，比较两侧状态。','先选能看见转变的量，再问热力学势怎样改变。','实验观察给出线索，分级还要比较化学势的导数。']
 show(instances(i),['一定组成的铁镍合金','某些金属　零外磁场','一定组成的铜锌合金'][i],['低温　铁磁体','低温　超导态','低温　长程有序'][i],['高温　顺磁体','高温　正常态','高温　长程无序'][i],['看自发磁化','看电阻','看长程有序度'][i]);break}
 case 5:{
 extra=adjust('温度 T / K')
 notes=['选纯物质。β、γ 分别表示低温相与高温相。图中转变温度自拟为 300 K。','两相平衡时，化学势相等。','移回 300 K，比较两张图的拼接处。','扣除两侧共有的光滑背景，不改变导数差。观察折角是否存在。']
 show(slopes(2,1,(i-300)/20),'β ⇌ γ　定压','平衡处　μ(β) = μ(γ)','Δμ = μ(γ) − μ(β) = 0',i===300?'比较此处的左右斜率':i<300?'当前在低温一侧':'当前在高温一侧');break}
 case 6:{
 extra=adjust('相变焓 / (kJ·mol⁻¹)')
 notes=['纯物质的化学势等于摩尔吉布斯函数。图中以 β 侧切线为基准。','定压求导，将 γ 侧减去 β 侧。','转变点处 ΔGₘ 为零，所以 ΔSₘ = ΔHₘ / T。此例 T 取 300 K。','先把千焦换成焦耳。拖到零看折角消失，再检查体积条件。']
 show(slopes(0,i/6),'dμ = −Sₘ dT + Vₘ dp','Δ(∂μ/∂T)ₚ = −ΔSₘ','−ΔSₘ = −ΔHₘ / T','斜率差 '+F(-1000*i/300,2)+' J/(mol·K)');break}
 case 7:{
 extra=adjust('体积减少量 / (cm³·mol⁻¹)')
 notes=['本幕另选恒温加压情形，β 在低压侧，γ 在高压侧。','定温时只剩压力项。','加压后体积减小，γ 减 β 得负值。图中扣除了 β 侧切线。','若体积连续，还需再看温度偏导是否也连续。']
 show(slopes(3,i/6),'dμ = −Sₘ dT + Vₘ dp','(∂μ/∂p)ₜ = Vₘ','Δ(∂μ/∂p)ₜ = ΔVₘ','ΔVₘ = '+F(-i,1)+' cm³/mol');break}
 case 8:{
 extra=adjust('温度 T / K')
 notes=['图中取 300 K 附近的示例，扣除共同背景，仅保留两侧曲率差。','在转变点，沿温度和压力两个方向的一阶导数都连续。','比较转变点两侧的二阶导数。','图中右侧向下弯得更多。看准第一次出现不连续的是哪一阶。']
 show(slopes(1,1,(i-300)/20),'平衡点　Δμ = 0','ΔSₘ = 0，ΔVₘ = 0','Δ(∂²μ/∂T²)ₚ ≠ 0','经典二级相变');break}
 case 9:{
 extra=adjust('热容差 / (J·mol⁻¹·K⁻¹)')
 notes=['在每一相内，摩尔熵等于化学势对温度偏导的负值。','定压时，熵对温度的偏导等于定压热容除以温度。','两侧相减，负号保留。此例温度固定在 300 K。','结果单位为 J/(mol·K²)。热容差越大，熵曲线两侧的斜率相差越大。']
 show(slopePlot('S',i/20),'(∂μ/∂T)ₚ = −Sₘ','(∂Sₘ/∂T)ₚ = C_p,m / T','Δ(∂²μ/∂T²)ₚ = −ΔC_p,m / T','曲率差　'+F(-i/300,5));break}
 case 10:{
 extra=pick('恒压升温','恒温加压')
 notes=['两侧的摩尔体积连续，转变点的共同值记作 Vₘ。',i?'压缩率 κ 描述单位压力增量引起的相对体积减小。':'体膨胀系数 α 描述单位温度增量引起的相对体积增加。','先对压力求偏导得到 Vₘ，再对所选方向求导。','在转变点分别取极限，再作 γ 减 β。不要丢掉压缩率定义中的负号。']
 show(slopePlot(i?'p':'T',.6),'(∂μ/∂p)ₜ = Vₘ',i?'(∂Vₘ/∂p)ₜ = −κVₘ':'(∂Vₘ/∂T)ₚ = αVₘ',i?'Δ(∂²μ/∂p²)ₜ':'Δ(∂²μ/∂T∂p)',i?'= −Vₘ Δκ':'= Vₘ Δα');break}
 case 11:{
 extra=pick('一级示例','二级情形')
 notes=['在平衡线上，两边化学势相等。线上的相邻点也如此。','沿线微分，用各相的熵、体积展开。','移项，把压强变化集中放在左边。',i?'两个系数都为零，不能相除。下一步改用熵和体积的连续性。':'示例取体积变化非零的一般一级相变，才可除以体积差。']
 show(phasePath('相邻平衡点　/　局部示意',n),'dμ(β) = dμ(γ)','−ΔSₘ dT + ΔVₘ dp = 0','ΔVₘ dp = ΔSₘ dT',i?'0 · dp = 0 · dT':'dp/dT = ΔHₘ / (T ΔVₘ)');break}
 case 12:{
 extra=pick('看温度项','看压力项')
 notes=['沿二级相变线，熵不只在一个点相等。','把两侧摩尔熵分别作全微分。',i?'由混合偏导相等，得熵的压力偏导等于体积温度偏导的负值。':'温度项来自定压热容。压力项要用麦克斯韦关系。','把两项都保留，下一幕将 γ 相减去 β 相。']
 show(phasePath(i?'压力方向的贡献':'温度方向的贡献',n),'Sₘ(β) = Sₘ(γ)','dSₘ(β) = dSₘ(γ)',i?'(∂Sₘ/∂p)ₜ = −αVₘ':'(∂Sₘ/∂T)ₚ = C_p,m / T','dSₘ = (C_p,m/T)dT − αVₘ dp');break}
 case 13:{
 extra=adjust('热容差 / (J·mol⁻¹·K⁻¹)')
 const m=i/(300*20e-6*2e-4)*1e-6
 notes=['相邻平衡点的熵仍然相等。两相的熵微分相减，得到零。','把温度项移到一边，体积取两相的共同值。','要求膨胀系数差非零。取 T = 300 K，Vₘ = 20 cm³/mol，Δα = 0.0002 K⁻¹。','20 cm³ 换为 0.000020 m³。算出的 Pa/K 除以一百万，得到 MPa/K。']
 show(['ΔCₚ,ₘ　'+F(i,1)+' J/(mol·K)','T　300 K','Vₘ　20 cm³/mol','Δα　0.0002 K⁻¹'],'dSₘ(γ) − dSₘ(β) = 0','(ΔC_p,m/T)dT = Vₘ Δα dp','dp/dT = ΔC_p,m / (T Vₘ Δα)','斜率　'+F(m,3)+' MPa/K');break}
 case 14:{
 extra=adjust('压缩率差 / (10⁻¹⁰ Pa⁻¹)')
 const m=2/i
 notes=['转变点上两相摩尔体积相等。沿线移动，体积的微分也相等。','由膨胀系数和压缩率的定义展开两项。','两侧相减，将压力项移到右边，再约去共同的摩尔体积。','Δα 仍为 0.0002 K⁻¹，要求 Δκ 非零。把压缩率差调到一格单位，和上一幕默认值对照。']
 show(['沿相界线走到邻点','保留体积的两个响应项','两侧都含共同的 Vₘ','dp/dT = Δα / Δκ'],'dVₘ(γ) = dVₘ(β)','dVₘ = Vₘ(α dT − κ dp)','Δα dT = Δκ dp','斜率　'+F(m,3)+' MPa/K');break}
 case 15:{
 extra=pick('原始数据','热容差减半','压缩率差加倍')
 const d=model.example(300),cp=i===1?d.cp/2:d.cp,dk=i===2?2*d.dk:d.dk,a=cp*1e4/(d.t*d.V*d.da),b=d.da/dk
 notes=['本幕独立算例。T 取 300 K，Vₘ 取 20 cm³/mol，Δα 取 0.0002 K⁻¹。','热容差单位为 J/(mol·K)，压缩率差以 10⁻¹⁰ Pa⁻¹ 为单位。','实线由熵条件计算，橙色虚线由体积条件计算。斜率单位为 MPa/K。',i?'两条线分开。先核量纲和实验条件，再判断有限跃变模型是否合适。':'两线重合，数据通过一致性检查。它仍不能单独证明转变级数。']
 show(matchLines(a,b),'ΔC_p,m = '+F(cp,1)+'　Δκ = '+dk,'熵条件　'+F(a,2)+' MPa/K','体积条件　'+F(b,2)+' MPa/K',i?'斜率不一致，重新核查':'两式给出相同斜率');break}
 }

 note=notes[n]
 const pretty=s=>s.replace(/_(p,m|[A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/([A-Za-zα-ωΑ-Ω]+(?:_(?:p,m|[A-Za-z0-9]+)|[₀-₉ᵣᵢᵥₐₓₘₚₜ]+)?[²³]?)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>20?'<span class="'+(row.length>26?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}
