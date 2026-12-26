const steps=Object.fromEntries(COPY.filter(x=>x.route||x.id===PLAN.pages.at(-1).id).filter(x=>x.id!=='E03').map(x=>[+x.id.slice(1),3]))

const fm=(x,d=2)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('-','−')
const labels=["吸热 / kJ", "剩冰 / g", "水量 / g"],modes=["冰 80 g", "冰 65 g", "冰 50 g"]
function live(u){
 const z=HE.state(S.amount,u),a=S.lock&&HE.state(S.lock.amount,S.lock.phase)
 return '<div class="cn-metrics">'+labels.map((l,j)=>kpi(l,z.vals[j])).join('')+'</div>'+hint(a?'锁定 '+modes[S.lock.amount]+'　'+a.read:'本次　/　'+modes[S.amount]+'　　读数随进度更新')
}
function lab(){
 return box(status('观察','熔冰量热池',btn(S.vector?'三维装置':'切换线稿','vector',S.vector))+
 '<div class="cn-machine" data-drag="cylinder">'+svg(620,263,rotors(S.phase),'class="rig en-fig" aria-label="熔冰量热池示意"')+'</div><div class="ec-live">'+live(S.phase)+'</div>',
 status('条件','切换对照组')+choice(modes.map((v,i)=>[i,v]),'amount',S.amount)+
 '<div class="cn-phase"><div>'+btn('起点','phase:0')+btn('半程','phase:0.5')+btn('终点','phase:1')+'</div>'+slider('phase',0,1,.0001,'演示进度，无量纲')+'</div>'+
 '<div class="between">'+btn(playing?'暂停':S.phase===1?'重新演示 ▷':S.phase?'继续演示 ▷':'开始演示 ▷','play',false,'major')+btn('复原','origin')+btn(S.lock?'解锁':'锁定','lock',!!S.lock)+btn('撤销','undo',false,'',airUndo.length?'':'disabled')+'</div>'+hint('白色冰芯缩小，水量增多。两相始终共存，温度和压力保持不变。'))
}
function lessonPage(p){
 if(p===3)return lab()
 const n=st(p),k=keyFor(p),i=S[k],F=fm
 let title,art,rows,note,extra=''
 const pick=(...items)=>choice(items.map((l,j)=>[j,l]),k,i)
 const range=label=>param(k,label,10**-limits[k][2])
 function show(t,img,eq,notes,input){title=t;art=Array.isArray(img)?ladder(img,n):img;rows=eq;note=notes[n];extra=input}
 switch(p){
 case 4:{const val=["固与液", "液与气", "固与气"][i];const x=[["固","液","熔化","凝固"],["液","气","蒸发","凝结"],["固","气","升华","凝华"]][i]
 show("第 49 页　/　实验",triangle(i),[`${x[0]} → ${x[1]}`,`${x[2]}`,`${x[1]} → ${x[0]}`,`${x[3]}`],[`相是物理、化学性质均一的部分。`,`同一物质从一相转成另一相称为相变。`,`反过来，始态和末态对调。`,`晶型转变同样属于相变。`],pick("固与液","液与气","固与气"));break}
 case 5:{
 show("第 49–50 页　/　实验",graph('冰熔化　/　0 °C','n','Q',x=>x,i/5),[`ΔH_m = H_m(液) − H_m(固)`,`熔化焓 = 6.008 kJ/mol`,`ΔH = n × 6.008 kJ/mol`,`Q_p = ${F(i*6.008,3)} kJ`],[`先取同一平衡温度和压力下的终相与初相之差。`,`冰熔化吸热，摩尔熔化焓取正值。`,`只有发生相变的那部分物质计入 n。`,`恒压且无其他功时，吸热量等于焓变。`],range("熔化量"));break}
 case 6:{const val=["蒸发", "凝结", "往返"][i];
 show("第 50 页　/　实验",bars('焓变　/　kJ',['蒸发','凝结','往返'],[40.668,-40.668,0],i),[`100 °C，101.325 kPa`,`水 → 蒸气　+40.668 kJ`,`蒸气 → 水　−40.668 kJ`,`${val}　${["吸热","放热","净热为零"][i]}`],[`本例以 1 mol 水为基准。`,`汽化后摩尔焓更高。`,`相同温度压力下反向，两个端点对调。`,`熔化与凝固、升华与凝华也遵循同样的关系。`],pick("蒸发","凝结","往返"));break}
 case 7:{
 show("第 50 页　/　分段",boil(0,'25','100','100'),[`ΔT = 100 − 25 = 75 K`,`C̄_pm = 75.6 J/(mol·K)`,`ΔH₁ = ${F(i,1)} × 75.6 × 75 J`,`ΔH₁ = ${F(i*5.67,1)} kJ`],[`起点和终点都是液态，终点刚好到沸点。`,`用 25 至 100 °C 的平均定压热容。`,`温差的开尔文数与摄氏度数相同。`,`单位换成 kJ，后续运算沿用未舍入数。`],range("水的量"));break}
 case 8:{const a=5.67*i,b=40.668*i
 show("第 50–51 页　/　分段",bars('水的加热　/　kJ',['升温','汽化','总计'],[a,b,a+b],n===3?2:1),[`ΔH₂ = n × 40.668 kJ/mol`,`ΔH₂ = ${F(b,1)} kJ`,`ΔH = ΔH₁ + ΔH₂`,`Q_p = ${F(a+b,1)} kJ`],[`第二段温度不变，不用热容乘以温差。`,`相变焓按实际水量放大。`,`液态水升温和汽化各算一次。`,`汽化占约 88%。3.5 mol 时教材先取 19.8 和 142.3，合计 162.1 kJ。这里末步舍入为 162.2 kJ。`],range("水的量"));break}
 case 9:{const w=i*8.314*373.15/1000,h=i*46.338
 show("第 51 页　/　分段",bars('能量分配　/　kJ',['ΔH','膨胀','ΔU'],[h,w,h-w],n===3?2:n===0?0:1),[`ΔU = ΔH − Δ(pV)`,`Δ(pV) ≈ p₂V₂ ≈ nRT₂`,`nRT₂ ≈ ${F(w,2)} kJ`,`ΔU ≈ ${F(h-w,1)} kJ`],[`采用理想蒸气近似。`,`比较的是末态气体与初态液体的压力与体积的乘积。`,`末温为 373.15 K，焦耳换成千焦。`,`3.5 mol 时，书中用 162.1 kJ 得 151.2 kJ。这里由未舍入的焓变算得 151.3 kJ。`],range("水的量"));break}
 case 10:{const val=["初相", "参考相变", "终相"][i];
 show("第 51 页　/　校温",bypass(i),[`α(T) → α(T₀)`,`α(T₀) → β(T₀)`,`β(T₀) → β(T)`,`ΔH总 = ΔH₁ + ΔH₂ + ΔH₃`],[`不同温度对应不同的相平衡压力。`,`参考温度的相变焓已知。`,`假设气相为理想气体，凝聚态的压力影响可忽略。`,`计算路径相加给出两端状态差，无须真的把物质这样操作。`],pick("初相","参考相变","终相"));break}
 case 11:{
 show("第 51–52 页　/　校温",bars('校正　/　kJ/mol',['初相','终相','总计'],[-1.8,i*.03,(i-60)*.03],n),[`ΔH₁ = −60 × 30 J/mol`,`ΔH₃ = ${i} × 30 J/mol`,`ΔC_p = ${i} − 60 = ${i-60}`,`校正 = ${F((i-60)*.03)} kJ/mol`],[`把初相积分反转上下限，所以带负号。`,`终相按目标温度减参考温度。`,`两条积分合成热容差的积分。这里按一摩尔计。`,`在本近似下，相变焓对温度的导数等于两相定压热容之差。`],range("终相热容"));break}
 case 12:{const t=i+273.15,c=-47.4+.01449*t-.000002022*t*t
 show("第 52 页　/　校温",bars('摩尔热容　/　J/(mol·K)',['蒸气','液水','差值'],[c+76.56,76.56,c],n-1),[`x = T/K = ${F(t)}`,`气相　29.16 + ax − bx²`,`液相　76.56`,`ΔC_p ≈ ${F(c)} J/(mol·K)`],[`热容数值都按 J/(mol·K) 计。`,`a = 0.01449，b = 0.000002022。`,`液态水热容在此区间近似为常量。`,`终相热容较小，提高温度时蒸发焓减小。`],range("平衡温度"));break}
 case 13:{const t=i+273.15,g=z=>-47.40*z+.01449*z*z/2-.000002022*z**3/3,d=(g(t)-g(373.15))/1000,h=40.67+d
 show("第 52 页　/　校温",graph('蒸发焓　/　纵轴从 38 kJ/mol 起','T','H',x=>(2.67+(g(373.15+42.9*x)-g(373.15))/1000)/3,(i-100)/42.9),[`F(x) = −47.40x + ax²/2 − bx³/3`,`校正 = [F(${F(t)}) − F(373.15)] / 1000`,`ΔH_m = 40.67 + (${F(d,3)})`,`蒸发焓 ≈ ${F(h)} kJ/mol`],[`沿用 a = 0.01449 和 b = 0.000002022。`,`除以 1000，把 J/mol 换成 kJ/mol。`,`参考蒸发焓按本例取 40.67 kJ/mol。`,`${i===142.9?"相对偏差 = (38.87 − 38.43) / 38.43 ≈ 1.14%。":"实测对照只适用于 142.9 °C，请将温度调至上限。"}`],range("平衡温度"));break}
 case 14:{const val=["液相升温", "沸点蒸发", "蒸气升温"][i];
 show("第 53 页　/　蒸发器",boil(i,'25','144.4','170'),[`沸点 144.4 °C`,`ΔT₁ = 144.4 − 25 = 119.4 K`,`ΔT₂ = 0 K`,`ΔT₃ = 170 − 144.4 = 25.6 K`],[`压力恒为 101.325 kPa。`,`液体的摩尔热容按 0.203 kJ/(mol·K) 计。`,`每摩尔液体蒸发需要 36.6 kJ。`,`蒸气的摩尔热容按 0.160 kJ/(mol·K) 计。`],pick("液相升温","沸点蒸发","蒸气升温"));break}
 case 15:{const a=i*.203*119.4,b=i*36.6,c=i*.16*25.6
 show("第 53 页　/　蒸发器",bars('分段焓变　/　kJ',['液相','蒸发','气相'],[a,b,c],n),[`ΔH₁ = ${i} × 0.203 × 119.4`,`ΔH₂ = ${i} × 36.6`,`ΔH₃ = ${i} × 0.160 × 25.6`,`Q_p ≈ ${F((a+b+c)/1000,2)} MJ`],[`各段以千焦计算。第一段用液相热容。`,`蒸发段用相变焓，不能乘以零温差。`,`最后一段用气相热容。`,`恒压且无其他功，总热量等于三段焓变之和。`],range("处理量"));break}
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

const predictions=[["温度不变，能持续吸热吗？", "能", "定压熔化时，能量用在改变物态，温度可以不变。", 5], ["水变成蒸气，能直接把恒压热作为内能差吗？", "不能", "恒压无其他功时，热等于焓差。还需扣掉 pV 的变化。", 9], ["换了沸点，能用热容差估计新的蒸发焓吗？", "能", "在气相理想、凝聚态压力效应可忽略时，积分两相热容差。", 13]],quizzes=[["冰水共存时温度不变，所以没有热量交换。", false, "定压熔化时，能量用在改变物态，温度可以不变。", 5], ["水汽化时，焓差与内能差通常不相等。", true, "恒压无其他功时，热等于焓差。还需扣掉 pV 的变化。", 9], ["新温度下的蒸发焓总与参考温度相同。", false, "在气相理想、凝聚态压力效应可忽略时，积分两相热容差。", 13]],keyFor=p=>({"4": "d4", "5": "d5", "6": "d6", "7": "d7", "8": "d7", "9": "d7", "10": "d10", "11": "d11", "12": "d12", "13": "d12", "14": "d14", "15": "d15"})[p]

