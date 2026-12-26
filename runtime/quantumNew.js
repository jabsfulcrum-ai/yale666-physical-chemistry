import {ease} from './system'
// §8.1. These axes denote coefficient magnitudes in an orthogonal energy
// basis, not spatial paths. The phase setting is an independent control.
export function sample(k,science,t,S){
 if(k==='qg')return spectrumScan(science,t,S)
 if(k==='qf')return pairScan(science,t,S)
 if(k==='qe')return radialScan(science,t,S)
 if(k==='qd')return massTurn(science,t,S)
 if(k==='qc')return oscillator(science,t,S)
 if(k==='qb')return boxSample(science,t,S)
 const e=(a,b)=>ease(t,a,b)
 const u=S?S.phase:.5*(e(1,2)+e(3,4)-e(4.7,5.7)-e(20,22))
 const m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const z=science.state(Math.round(m),u)
 const motion={angle:z.theta,moveXamp:2.394*Math.sqrt(z.p1),moveYamp:2.394*Math.sqrt(z.p2),
  phase:m*Math.PI/2,moveXp1:2.624*z.p1,moveXp2:2.624*z.p2,moveXmean:3.105*(z.mean-1)/3,
  wheel:-u*1.5*Math.PI,selector:(1-m)*Math.PI/2}
 return {u,m,z,top:0,fill:0,motion}
}
// Reproducible illustrative shots. One lamp bank per eigenvalue. Each
// shot refers to a separately prepared copy, never to continuous tracking.
export function shot(T,p1){
 const index=Math.floor(T*2)
 const r=((index+1)*.618033988749895+.137)%1
 return r<p1?1:4
}
export function tracer(k,i,T,{z}){
 if(k==='qg')return spectrumMark(i,z)
 if(k==='qf')return pairMark(i,z)
 if(k==='qe')return radialMark(i,z)
 if(k==='qd')return massLamps(i,z)
 if(k==='qc')return energyLights(i,z)
 if(k==='qb')return boxPoints(i,z)
 if(i<64){
  const row=i<32?0:1,j=i%32,p=row?z.p2:z.p1
  const lit=(j+.5)/32<p
  return [1.083+2.624*(j+.5)/32,1.351-row*.856,.931,lit?0:2,.862]
 }
 const left=i<72,chosen=left===(shot(T,z.p1)===1)
 return [(left?1.136:2.747)+.083*(i%8),-.308,.984,chosen?0:2,.917]
}
export const keys={
 qa:'I / II / III　相对相位 0、π/2、π。单次结果灯按预设样本演示，每次都重新制备同一状态。灯光不表示粒子轨迹。'
}
export const stops={
 qa:[[0,'本征态','只有第一种分量。每次测量能量都得到 1。'],
 [2,'等概率','指针转到 45°，两个概率幅的模相同。每次重新制备相同状态，测量结果只可能是 1 或 4。'],
 [4,'另一端','只有第二种分量。现在每次测量都得到 4。'],
 [6,'平均值','回到等概率叠加。平均能量是 2.5，单次测量不会得到 2.5。'],
 [9,'相对相位','保持 θ 不变，相对相位改为 π/2。两个能量概率仍各为一半。'],
 [17,'符号改变','相对相位变成 π，第二个系数反号，两条能量概率标尺都不变。'],
 [19,'测量基底','这里测量的是能量。相对相位对其他可观测量的统计可能有影响。']]
}

// §8.2. Independent stationary states. Only L and the selected integer
// eigenstate enter a profile. There is no time-dependent well evolution.
function boxSample(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const u=S?S.phase:e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 const m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const z=science.state(S?m:t<6.5||t>=23?0:t<13?1:2,u)
 const motion={moveXwall:3.486*u,curvePlate:[z.L,1],moveXenergy:2.206*z.a,
  moveXgap:2.206*z.b,wheel:-1.5*Math.PI*u,selector:(1-m)*Math.PI/2}
 for(let j=1;j<=3;j++){
  motion['curvePsi'+j]=j===z.n?[z.L,1/Math.sqrt(z.L)]:[0,0]
  motion['curveRho'+j]=j===z.n?[z.L,1/z.L]:[0,0]
 }
 return {u,m,z,top:0,fill:0,motion}
}
function boxPoints(i,{n,L}){
 // Forty samples per trace with positions aligned on exact nodes.
 const rho=i>=40,j=i%40
 if(j>36){
  if(j-36>=n)return [-3.367,1.062,.98,2,0]
  return [-3.367+3.486*L*(j-36)/n,rho?-.492:1.062,.82,rho?2:0,1.849]
 }
 const psi=Math.sin(n*Math.PI*j/36)/Math.sqrt(L)
 const node=(n*j)%36===0
 return [-3.367+3.486*L*j/36,rho?-.492+.71*psi**2:1.062+.704*psi,.823,
  rho?0:2,node?(j===0||j===36?1.33:0):.684]
}
keys.qb='I / II / III　n = 1、2、3。上黑下橙分别为 ψ 和 |ψ|²；点只是曲线上的取样位置。调宽时比较各自的定态。'
stops.qb=[
 [0,'箱壁','两端波函数都为零。基态在内部没有节点，能量仍大于零。'],
 [3,'调宽','同一量子数下，箱宽加倍，能量与相邻能级差都降至原来的四分之一。'],
 [4,'归一化','曲线变宽，波函数振幅减小，概率密度曲线下的总面积保持为 1。'],
 [9,'一个节点','第二个定态在中点换号。那里概率密度也为零，其余位置的概率密度非负。'],
 [12,'比较能级','箱宽相同时，能量与 n² 成正比。从第 n 级到下一级的差与 2n + 1 成正比。'],
 [17,'两个节点','第三个定态有两个内部节点，分别在箱宽的三分之一和三分之二处。'],
 [19,'读图','这里把定态并列比较。图上的点标记函数值，沿曲线连起来不能得到粒子运动轨迹。']
]

// §8.3. One complete cycle at physical speed per mass. End-of-cycle
// pauses separate the three preparations. Not a quantum trajectory.
function oscillator(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const amount=S?m:t<6.5||t>=23?0:t<13?1:2
 const u=S?S.phase:Math.min(1,Math.max(0,(t-[1,7,14][amount])/science.state(amount,0).period))
 const z=science.state(amount,u),dx=23.87*z.x
 const extra=Math.min(1,m),second=Math.max(0,m-1)
 const motion={moveXcart:dx,curveSpring:[1+dx/3.64,1],curvePlus1:[extra?1:0,extra,dx],
  curvePlus2:[second?1:0,second,dx],moveXU:4.24*z.a,moveXT:4.24*z.b,
  selector:(1-m)*Math.PI/2,wheel:-2*Math.PI*u}
 if(!Number.isInteger(m))z.read='暂停演示，更换配重'
 return {u,m,z,top:0,fill:0,motion}
}
function energyLights(i,z){
 const row=i<40?0:1,j=i%40
 const n=Math.round(40*z.a),lit=j<(row?40-n:n)
 return [-2.12+4.24*(j+.5)/40,-1.084-.451*row,.963,lit?0:2,1.069]
}
keys.qc='仅演示经典振子。I / II / III　质量为 1、2、4 kg。每档按相应周期演示一周，切换时定格。U 为势能，T 为动能，灯条表示能量份额。'
stops.qc=[
 [0,'经典模型','给滑块一个初速度，从平衡位置向右出发。把气轨上的摩擦忽略。'],
 [1+Math.PI/4,'右端','弹簧伸得最长。滑块瞬间静止，20 mJ 全部是势能。'],
 [1+Math.PI/2,'回到中点','弹簧恢复原长，滑块向左运动。此时动能最大。'],
 [1+3*Math.PI/4,'左端','弹簧被压缩，回复力向右。虽然速度为零，加速度却不为零。'],
 [7,'加到 2 kg','保持劲度系数和振幅不变，周期变为原来的 √2 倍。'],
 [14,'加到 4 kg','与 1 kg 相比，完成一周所需时间加倍，总能量仍为 20 mJ。'],
 [14+2*Math.PI,'模型边界','滑块轨迹用于说明经典谐振子。量子定态的概率密度不能解释为这样的运动轨迹。']
]

// §8.4. Point masses viewed from the positive rotation axis. The
// orientation angle is a control coordinate, not a quantum orbit.
function massTurn(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const u=S?S.phase:e(1,4)+e(7,10)+e(15,18)
 const z=science.state(Math.round(m),S?u:u>0&&Number.isInteger(u)?1:u%1)
 const angle=u*2*Math.PI
 const m2=2**m,r1=m2/(1+m2),r2=1-r1
 const p=(r,s=1)=>[2.249*r*Math.cos(angle),2.249*r*Math.sin(angle),angle,s]
 const motion={angleGuide:angle,planarBeam:p(.5-r1),planarSilver:p(-r1),planarCopper:p(r2,Math.cbrt(m2)),
  moveXbalance:2.326*r1,moveXmass:.564*m,selector:(1-m)*Math.PI/2,wheel:angle}
 if(!Number.isInteger(m))z.read='保持间距，调整质量比'
 return {u:z.u,m,z,top:0,fill:0,motion}
}
function massLamps(i,z){
 const row=i<40?0:1,j=i%40,n=Math.round(z.r1*40)
 return [1.152+2.326*(j+.5)/40,.603-.422*row,.988,j<(row?40-n:n)?0:2,1.113]
}
keys.qd='银球与橙球的质量比分别为 1∶1、1∶2、1∶4。球表示质点；只计质点的转动惯量。转台角度表示取向。'
stops.qd=[
 [0,'等质量','两球球心相距一个长度单位。等质量时质心就在连线中点。'],
 [2,'固定距离','转动连杆，两个质点到轴的距离保持不变。'],
 [4,'质心尺','右侧直尺把两端固定，橙色游标标出质心。上、下两排分别表示 r₁ 和 r₂。'],
 [7,'质量加倍','银球质量不变。让橙球质量加倍，质心就移到从银球算起的三分之二处。'],
 [13,'再加配重','改变质量比时，连杆总长不变，支点向较重的一端移动。'],
 [17,'一比四','橙球离轴近，银球离轴远。两边质量与力臂的乘积相等。'],
 [19,'转动惯量','在这三个例子中，球心距取 1，因此转动惯量和折合质量的数值相等。']
]

// §8.5. The isosurface is a signed wavefunction, the trace is r²|R|².
import {QE} from '../src/qe/science'
function radialScan(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const m=S?S.amount:Math.round(e(6,7)+e(12,14)-2*e(22,24))
 const u=S?S.phase:e(1,2)/18+17*e(2.9,4.5)/18-e(5,6)+4*e(7,8.5)/18+14*e(9,11)/18-e(11,12)+.5*(e(14,16)+e(17,19))-e(21,22)
 const z=science.state(m,u)
 const motion={moveXradius:3.49*u,moveYdensity:1.998*z.b,wheel:-u*1.5*Math.PI,selector:(1-m)*Math.PI/2}
 for(let j=0;j<3;j++)motion['curveOrbital'+j]=m===j?[1,1]:[0,0]
 return {u,m,z,top:0,fill:0,motion}
}
const radialTable=[0,1,2].map(l=>Array.from({length:79},(_,i)=>QE.state(l,i/78).b))
function radialMark(i,z){
 const u=i===79?z.u:i/78,b=i===79?z.b:radialTable[z.l][i]
 return [.405+3.49*u,-.421+1.998*b,i===79?1.023:.863,i===79?0:2,i===79?1.585:.639]
}
keys.qe='橙色和银灰色分别表示实轨道的正、负号。等值面取各自最大绝对值的 22%，分图缩放。右图横轴为 r/a₀，纵轴为 P(r)·a₀。'
stops.qe=[
 [0,'核距为零','1s 轨道在核处的概率密度最大，但半径为零的球壳没有面积。'],
 [2,'径向峰值','把同一半径上各方向的贡献加起来，1s 的径向分布在 a₀ 处达到峰值。'],
 [4,'沿半径读数','游标沿横轴移动，读出单位半径间隔内的概率。它没有描出电子轨迹。'],
 [6.5,'换到 2p','两个叶片分列在节点平面两侧，实波函数符号相反。'],
 [8.5,'第二个峰位','对 2p 轨道，最可能的核距增大到 4a₀。'],
 [13,'两张节面','3d 轨道的四个叶片由两个节点平面分隔。颜色区分正负号。'],
 [16,'第三个峰位','3d 的径向概率密度在 9a₀ 处最大。图中三个轨道的展示比例不同。'],
 [19,'图外也有概率','扫描到 18a₀ 时，3d 的径向概率密度还没有降到零。']
]

// §8.6. Each setting selects a matched pair of signed LCAO isosurfaces.
function pairScan(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const m=S?S.amount:t<6.5||t>=23?0:t<13?1:2
 const u=S?S.phase:.5*(e(1,2.5)+e(3.4,5)-2*e(5.3,6.3)+e(7,8.5)+e(9,11)-2*e(11.4,12.5)+e(14,16)+e(17,19)-2*e(21,22.5))
 const z=science.state(m,u)
 const motion={moveXslice:4.32*u,moveYadd:1.442*z.plus,moveYsub:1.442*z.minus,wheel:-u*1.5*Math.PI,selector:(1-m)*Math.PI/2}
 for(let j=0;j<3;j++)motion['curvePair'+j]=m===j?[1,1]:[0,0]
 return {u,m,z,top:0,fill:0,motion}
}
function pairMark(i,z){
 const j=i%40,f=(j-19.5)*.04,y=i<40?z.plus:z.minus
 return [i<40?2.267:3.567,.684+1.442*f,1.004,f*y>0&&Math.abs(f)<=Math.abs(y)?0:2,.696]
}
keys.qf='上下两层分别为同相与反相组合，取 |ψ| = 0.094 a₀⁻³ᐟ²。橙正、银灰负，黑色圆标为核在轴上的投影。右尺按轴上波函数值指示。'
stops.qf=[
 [0,'两个中心','两颗核放在原点两侧，核间距为 1 a₀。两层采用相同的长度和振幅单位。'],
 [2.5,'核间中点','两个 1s 分量在中点相等。同相组合在这里增强，反相组合恰好为零。'],
 [4,'越过中点','反相组合变号，右侧的减号标尺降到零线下方。负号表示相位，概率密度依然非负。'],
 [6.5,'改变间距','让两个核相距 2.02 a₀，仍用相同的氢原子 1s 函数构成组合。'],
 [8.5,'看清节面','下层两侧颜色不同。垂直核轴、平分两核的整个平面都是节点。'],
 [13,'再拉开','核间距变为 4 a₀。两侧波函数的重叠减小。'],
 [16,'比较相加和相减','中点的同相组合仍然不为零。反相组合在这里始终完全相消。'],
 [19,'读数与图形','等值面只标出选定的振幅。面外的波函数仍可能不为零。']
]

// §8.7. The gas-cell cutaway is schematic. Both vibrational levels use
// the same B. Heights here are deliberately independent of line strengths.
function spectrumScan(science,t,S){
 const e=(a,b)=>ease(t,a,b)
 const m=S?S.amount:t<6.5||t>=23?0:t<13?1:2
 const u=S?S.phase:e(1,4)-e(5,6.3)+e(7,10)-e(11.2,12.6)+e(15,18)-e(21,22.5)
 const z=science.state(m,u)
 const motion={moveXline:5.173*z.b,moveYlevel:1.592*z.a,wheel:-z.a*1.5*Math.PI,selector:(1-m)*Math.PI/2,
  curveRot:m?[0,0]:[1,1],curveIR:m?[1,1]:[0,0]}
 return {u,m,z,top:0,fill:0,motion}
}
function spectrumMark(i,z){
 const j=Math.floor(i/10)
 return [-3.681+.042*(i%10),-1.668+1.592*j/7,1.057,j===z.J-1?0:2,.513]
}
keys.qg='左标尺选下态 J，右标尺读波数，单位 cm⁻¹。等高线只标位置。纯转动和 R 支均包含 J = 0 起的背景线。上部为吸收池示意。'
stops.qg=[
 [0,'吸收池','以有永久偶极矩的异核双原子分子作例子。改变下态转动量子数，找出对应的吸收线。'],
 [2,'转动跃迁','纯转动吸收使 J 增加 1。相邻谱线的波数相差 2B，这里是 20 cm⁻¹。'],
 [4,'看第一条线','下态 J 从 1 开始选，左边还保留了从 0 跃迁到 1 的谱线。'],
 [6.5,'换到振转光谱','标尺切换到振动基频两侧。先看 P 支，吸收时振动量子数加 1，转动量子数减 1。'],
 [9,'向低波数移动','下态 J 越大，P 支的谱线离中央越远，波数越低。'],
 [13,'换到 R 支','吸收时两个量子数都加 1。R 支的波数高于振动基频。'],
 [17,'向高波数移动','下态 J 增大，R 支的波数升高。只比较位置，图中未表示谱线强度。'],
 [19,'中间少一条','在本模型中没有 ΔJ = 0 的谱线。最靠近中央的 P(1) 和 R(0) 相隔 4B。']
]
