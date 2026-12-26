const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const fm=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('-','−')
const labels=["温度 / K", "吸热 / J", "温升 / K"],modes=["1.5 R", "2.5 R", "3 R"]
function live(u){
 const z=HD.state(S.amount,u),a=S.lock&&HD.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+labels.map((l,j)=>kpi(l,z.vals[j])).join('')+'</div>'+hint(a?'锁定 '+modes[S.lock.amount]+'　'+a.read:'本次　/　'+modes[S.amount]+'　　读数随进度更新')
}
function lab(){
 return box(status('观察','热容量热缸',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="热容量热缸示意"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('条件','切换对照组')+choice(modes.map((v,i)=>[i,v]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'演示进度，无量纲')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('R 约为 8.314 J/(mol·K)。使用同样大小的定容缸，排除体积功。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 switch(p){
 case 4:{
 show("第 41–42 页　/　实验",graph('吸热量与温升　/　自拟','ΔT','Q',x=>(400*x+20*x*x)/420,i/20),[`Q_V = 20 ΔT + 0.05 ΔT²`,`Q_V = ${F(20*i+.05*i*i,3)} J`,`平均值 = ${F(20+.05*i,3)} J/(mol·K)`,`ΔT → 0，极限为 20`],[`仅讨论单相、单纯 pVT 变化，无非体积功。`,`把各微小温段吸收的热量相加。`,`对一摩尔除以温差即可得到区间平均值。`,`起点斜率描述该温度下的摩尔热容。`],range("温升"));break}
 case 5:{
 show("第 42 页　/　实验",[`温度改变 dT`,`测量微量吸热`,`除以温变和物质的量`,`比较摩尔量与总量`],[`C_Vm = δQ_V / (n dT)`,`δQ_V = dU`,`C_Vm = (∂U/∂T)_V / n`,`C_V = n C_Vm = ${20*i} J/K`],[`摩尔热容的单位为 J/(mol·K)，这里取 20。`,`恒容且无非体积功时，微量热数值等于内能微变。`,`也可以写成摩尔内能对温度的恒容偏导。`,`总热容随样品增多而增大，摩尔热容保持不变。`],range("物质的量"));break}
 case 6:{
 show("第 42 页　/　实验",bars('内能变化　/　J',['1 mol','2 mol'],[20*(i-300),40*(i-300)],1),[`dU = n C_Vm dT　（定容）`,`ΔU = n ∫ C_Vm dT`,`ΔU = 2 × 20 × (${i} − 300)`,`Q_V = ΔU = ${(i-300)*40} J`],[`固定初温 300 K。`,`下限是初温，上限是末温。`,`这里是恒定热容近似。`,`末温低于初温，积分为负，系统放热。`],range("末温"));break}
 case 7:{
 show("第 42–43 页　/　理想气体",detour(i,n),[`ΔU = ΔUₐ + ΔUᵦ`,`ΔUₐ = n ∫ C_Vm dT`,`ΔUᵦ = 0`,`ΔU = 1 × 20 × 50 = 1000 J`],[`给定 1 mol 理想气体，初体积 10 L，摩尔定容热容按 20 计。`,`沿 a 路径保持体积不变，积到 350 K。`,`沿 b 路径改变体积，温度保持 350 K。`,`这样求出的是内能差。原路径的实际热量还要看做功情况。`],range("末体积"));break}
 case 8:{const val=["理想气体", "真实气体"][i];
 show("第 43 页　/　理想气体",[`内能 U(T,V)`,`分别求偏导`,`检查气体模型`,`再判断积分路径`],[`A = (∂U/∂V)_T`,`dU = n C_Vm dT + A dV`,`${i?"A 一般未必为零":"A = 0"}`,`${i?"变容时需另算第二项":"dU = n C_Vm dT"}`],[`固定组成和量。`,`第一项是恒容温度贡献，第二项是恒温体积贡献。`,`只有理想模型保证内能与体积无关。`,`若体积不变，即使是真实气体，第二项也会消失。`],pick("理想气体","真实气体"));break}
 case 9:{
 show("第 43–44 页　/　理想气体",graph('定量理想气体　/　恒定热容','ΔT','ΔH',x=>x,i/100),[`C_pm = δQ_p / (n dT)`,`C_pm = (∂H/∂T)_p / n`,`H = U(T) + nRT`,`ΔH = n ∫ C_pm dT = ${29*i} J`],[`先在恒压、无非体积功下量热。`,`用微小焓变替代这一路径的微量热。`,`理想气体的 pV 等于 nRT。`,`只要始末温度相同，另选路径也有相同焓差。`],range("升温"));break}
 case 10:{const d=i-25,u=2*25.29*d,h=2*33.60*d
 show("第 44 页　/　理想气体",bars('空气压缩　/　J',['ΔU','ΔH','W'],[u,h,u],n-1),[`ΔT = ${i} − 25 = ${d} K`,`ΔU = 2 × 25.29 × ${d} ≈ ${F(u,1)} J`,`ΔH = 2 × 33.60 × ${d} ≈ ${F(h,1)} J`,`Q ≈ 0，W ≈ ${F(u,1)} J`],[`空气视为理想气体。滑动后只作给定温差的能量对比。`,`取摩尔定容热容 25.29 J/(mol·K)。`,`取摩尔定压热容 33.60 J/(mol·K)。`,`既不恒压也不恒容，两个积分都能求状态差，却不能直接给出热。`],range("末温"));break}
 case 11:{const val=["液体", "固体", "压差很大"][i];
 show("第 44 页　/　理想气体",[`${val}`,`检查压力影响`,`检查体积功尺度`,`选择能用的近似`],[`ΔH = ΔU + Δ(pV)`,`${i===2?"先核实压强效应":"ΔH ≈ n ∫ C_pm dT"}`,`${i===2?"检查 Δ(pV)":"若 Δ(pV) 可忽略"}`,`${i===2?"不能直接套用近似":"ΔU ≈ ΔH"}`],[`保持同一物态，排除化学反应。`,`压力影响不大时，可用同温区的定压热容估计焓差。`,`还需检验压力体积乘积的变化量。`,`小体积变化不意味着两种热容接近。`],pick("液体","固体","压差很大"));break}
 case 12:{
 show("第 45 页　/　热容差",graph('外压贡献　/　100 kPa','B','pB',x=>x,i/.1),[`H_m = U_m + pV_m`,`B = (∂V_m/∂T)_p`,`C_pm = (∂U_m/∂T)_p + pB`,`pB = ${F(i*100,1)} J/(mol·K)`],[`固定压力 100 kPa，体积斜率按一摩尔计。`,`恒压求导时，p 提到导数外面。`,`最后一项对应体积膨胀克服外压所需的能量。`,`还要比较恒压、恒容两种方式下内能的变化。`],range("体积斜率"));break}
 case 13:{
 show("第 45 页　/　热容差",bars('热容差　/　J/(mol·K)',['AB','pB','总差'],[50*i,100*i,150*i],n-1),[`A = (∂U_m/∂V_m)_T`,`dU_m = C_Vm dT + A dV_m`,`(∂U_m/∂T)_p = C_Vm + AB`,`C_pm − C_Vm = (A + p)B`],[`取 100 kPa 外压，A、B 为自拟局部数据。`,`在恒压路径上用 dT 除两边。`,`体积对温度的导数就是 B。`,`代回上一幕，减去定容热容。总差为 ${F(i*150,2)} J/(mol·K)。`],range("体积斜率"));break}
 case 14:{const val=["单原子", "双原子"][i];const m=i+1.5
 show("第 45–46 页　/　热容差",bars('常温理想气体　/　以 R 为单位',['定容','定压','差值'],[m,m+1,1],n),[`A = 0，V_m = RT/p`,`B = R/p`,`C_pm − C_Vm = p × R/p = R`,`C_Vm = ${m}R，C_pm = ${m+1}R`],[`理想模型忽略分子间相互作用。`,`固定压力对温度求导。`,`摩尔热容之差等于气体常数。`,`常温近似对应氦或氮等气体，实际计算优先用可靠物性数据。`],pick("单原子","双原子"));break}
 case 15:{const val=["四氯化碳", "二硫化碳", "汞"][i];const r=[5.09,3.43,.51][i]
 show("第 46 页　/　热容差",bars('液体热容差　/　以 R 为单位',['CCl₄','CS₂','Hg'],[5.09,3.43,.51],i),[`B = (∂V_m/∂T)_p`,`D = (∂p/∂T)_V`,`C_pm − C_Vm = TBD`,`${val}　约 ${r} R`],[`每升高一开尔文，液体体积通常只略有改变。`,`但保持体积严格不变时，压强响应可能很大。`,`这里引用热力学基本方程的结果作预告。`,`热容差不能一概忽略，更不能直接取 R。`],pick("四氯化碳","二硫化碳","汞"));break}
 case 16:{const a=.049888*i,b=.048870*i,u=a+b
 show("第 46 页　/　算例",bars('内能变化　/　kJ',['氩','铜','总计'],[a,b,u],n-1),[`C_Vm(Ar) = 20.786 − 8.314`,`ΔU氩 = 4 × 12.472 × ${i}`,`ΔU铜 ≈ 2 × 24.435 × ${i}`,`ΔU ≈ ${F(u,3)} kJ`],[`热容均取 J/(mol·K)，忽略温度依赖。`,`氩的摩尔热容差为 R。`,`铜的压力效应和 pV 变化忽略。`,`前两项用焦耳，相加后换算成千焦。`],range("末温"));break}
 case 17:{const h=.132014*i,u=.098758*i
 show("第 46 页　/　算例",bars('量热　/　kJ',['ΔH','ΔU','Q'],[h,u,u],n-1),[`ΔH氩 = 4 × 20.786 × ${i} J`,`ΔH铜 ≈ ${F(48.87*i,1)} J`,`ΔH ≈ ${F(h,3)} kJ`,`W = 0，Q_V ≈ ${F(u,3)} kJ`],[`焓变对两种物质都使用定压热容计算。`,`铜近似取焓差等于内能差。`,`把两种物质的焓变相加。`,`整个容器恒容且没有其他功，吸热等于总内能增加量。`],range("末温"));break}
 case 18:{const val=["固态", "液态", "气态"][i];
 show("第 46–47 页　/　算例",chlorine(i),[`${val}　同一相内查表`,`横轴 T，纵轴 C_pm`,`C_pm = a + bT + cT²`,`或再加 dT³`],[`经验式只在指定物态和温度范围内有效。`,`曲线下有向面积可给出单相摩尔焓变。`,`各系数须与温度单位配套。`,`分段拟合不宜盲目外推，尤其不能跨越相界。`],pick("固态","液态","气态"));break}
 case 19:{const val=["理想气体", "真实气体", "凝聚态"][i];
 show("第 47 页　/　算例",[`${val}`,`固定压力`,`计算体积曲率`,`判断压力影响`],[`Z = (∂²V_m/∂T²)_p`,`(∂C_pm/∂p)_T = −TZ`,`${["V_m = RT/p","Z 可能不为零","Z 常很小"][i]}`,`${["严格不依赖 p","需检查压力效应","常近似忽略压力影响"][i]}`],[`这里临时用 Z 记曲率，不指压缩因子。`,`引用式 2.4.10，热力学推导见第三章。`,`理想气体的摩尔体积与温度成正比。`,`理想气体的二阶导数为零，热容本身仍可依赖温度。`],pick("理想气体","真实气体","凝聚态"));break}
 case 20:{const t=i+273.15,cv=5.836+.075496*t-.00001799*t*t
 show("第 47–48 页　/　算例",graph('甲烷摩尔定容热容','T','Cᵥ',x=>{const t=323.15+x*480;return(5.836+.075496*t-.00001799*t*t)/60},(i-50)/480),[`n = 1000 / 0.016 = 62500 mol`,`x = T/K = ${F(t)}`,`C_pm = 14.15 + a x − b x²`,`C_Vm = ${F(cv)} J/(mol·K)`],[`摩尔质量用 kg/mol。`,`起点 803.15 K，末温按摄氏温度加 273.15 换算。`,`a = 0.075496，b = 0.00001799，适用 298 至 1500 K。`,`减去 R = 8.314 J/(mol·K) 得定容热容。`],range("末温"));break}
 case 21:{const t=i+273.15,g=x=>5.836*x+.075496*x*x/2-.00001799*x*x*x/3,u=(g(t)-g(803.15))/16,h=u+8.314*(i-530)/16
 show("第 48 页　/　算例",bars('甲烷　/　MJ',['ΔU','Q','ΔH'],[u,u,h],n-1),[`F(x) = 5.836x + ax²/2 − bx³/3`,`ΔU = n [F(${F(t)}) − F(803.15)]`,`Q_V = ΔU = ${F(u,2)} MJ`,`ΔH = ΔU + nRΔT = ${F(h,2)} MJ`],[`沿用上一幕 a 与 b，原函数 F 的数值按 J/mol 计。`,`先末态后初态，乘物质的量。`,`封闭恒容且没有其他功，热量与内能差相等。`,`也可直接积分定压热容，结果一致。`],range("末温"));break}
 case 22:{const val=["0 至 100 °C", "0 至 1000 °C"][i];
 show("第 48–49 页　/　平均值",graph('等面积矩形　/　区间平均值','T','C',x=>i?.79:.7375,1,true),[`Q_p = n ∫ C_pm dT`,`C̄_pm = ∫ C_pm dT / ΔT`,`C̄_pm = ${i?31.6:29.5} J/(mol·K)`,`1 mol 吸热 ${i?31.6:2.95} kJ`],[`恒压且无其他功，CO 无相变或反应。`,`定义等面积矩形的高度。`,`平均热容离不开对应温区。`,`将平均值乘温差与物质的量。`],pick("0 至 100 °C","0 至 1000 °C"));break}
 case 23:{
 show("第 49 页　/　平均值",[`每摩尔`,`整份`,`计算质量`,`每千克`],[`C_pm = 29.5 J/(mol·K)`,`C_p = n C_pm = ${F(i*29.5,1)} J/K`,`m = nM = ${F(i*.028,3)} kg`,`c_p = C_pm / M ≈ 1054 J/(kg·K)`],[`先看分母中的单位。`,`整份热容乘以物质的量。`,`由物质的量乘摩尔质量得到样品质量。`,`质量热容是每千克对应的热容，与样品大小无关。`],range("物质的量"));break}
 }
 const pretty=s=>s.replace(/_([A-Za-z₀-₉]+)/g,'<sub>$1</sub>').replace(/\^([αβγδ])/g,'<sup>$1</sup>')
 const equations=rows.slice(0,n+1).map((row,j)=>{
  const seen=new Map()
  const text=j===n?row.split(/(Δ?[A-Za-z]+(?:_[A-Za-z₀-₉]+)?[₀-₉]*|_[A-Za-z₀-₉]+|δ|ξ|Δ)/g).map((v,t)=>{
   if(t%2===0)return pretty(v)
   const count=seen.get(v)||0;seen.set(v,count+1)
   return seg(v+count,pretty(v))
  }).join(''):pretty(row)
  return mathBlock(row.length>22?'<span class="'+(row.length>29?'eq-long':'eq-wide')+'">'+text+'</span>':text,'',j===n?'cn-result':'')
 }).join('')
 return box(status(pad(p),title,btn('重置','reset'))+'<div class="en-plate">'+art+'</div>'+extra,status('推演',pad(n+1)+'　/　04')+'<div class="ec-work">'+equations+'</div>'+hint(pretty(note))+controls(p),'ec')
}

const predictions=[["气体不恒容，能用定容热容算内能差吗？", "能", "定量理想气体的内能只取决于温度。", 7], ["液体膨胀很小，能断定两种热容相等吗？", "不能", "体积响应很小，另一个因子却可能很大。", 15], ["一个温区的平均热容能任意换到别的温区吗？", "不能", "热容可随温度改变，平均值必须注明起止温度。", 22]],quizzes=[["定量理想气体变容时，也能用定容热容算 ΔU。", true, "定量理想气体的内能只取决于温度。", 7], ["凝聚态物质的两种热容总相等。", false, "体积响应很小，另一个因子却可能很大。", 15], ["CO 不同温区的平均热容可能不同。", true, "热容可随温度改变，平均值必须注明起止温度。", 22]],keyFor=p=>({"4": "d4", "5": "d5", "6": "d6", "7": "d7", "8": "d8", "9": "d9", "10": "d10", "11": "d11", "12": "d12", "13": "d12", "14": "d14", "15": "d15", "16": "d16", "17": "d16", "18": "d18", "19": "d19", "20": "d20", "21": "d20", "22": "d22", "23": "d23"})[p]

