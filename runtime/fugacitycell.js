import {ease,pose} from './system'
import {seed} from './traces'
import {RG} from '../src/rg/science'
const full=[0,-.13,0,10.44,6.2,16,10,1],front=[0,-.15,0,9.4,5.3,0,0,0]
const dial=[1.98,.839,.6,4.9,2.64,0,0,0],cell=[-2.198,.14,0,4.2,4.8,-10,6,0],panel=[1.98,-.955,.75,4.85,2.0,0,0,0]
const reflect=u=>1-Math.abs((u%2+2)%2-1)
export const fugacitycell={
 model:'fugacitycell',title:'高压合成氨平衡仪',en:'HIGH PRESSURE CELL',fig:'05 / 07',duration:24,
 stops:[[0,'配料','温度为 500 ℃，氮气和氢气按 1 ∶ 3 的物质的量比进料。先从 1.01 MPa 看起。'],
 [3,'升压','调压阀转向高压端。沿教材表中 500 ℃ 这一行，压力升至 30.4 MPa 时，Kφ 降到 0.773。'],
 [4,'读表','左表指示总压，右表指示平衡时氨的摩尔百分数。这里读到约 26.1%，接近实测的 26.4%。'],
 [9,'理想','把逸度因子都设为 1，同样升到 30.4 MPa。这次右表只指到约 22.3%。'],
 [12,'标尺','下方标尺读的是逸度因子按计量数幂乘后的 Kφ。理想气体对应标尺最右端的 1。'],
 [17,'修正','保持总压不变。把 Kφ 从 1 调到表值 0.773，平衡压力商随之增大，氨的平衡含量上升。'],
 [19,'对照','压力没变，氨含量的计算值从 22.3% 升至 26.1%。改变的是计算模型，给定温度下的标准平衡常数不变。']],
 key:'橙点为氨，黑点为氮气，白点为氢气。粒子和观察窗为示意。表间线性插值及修正量过渡仅用于对照，时间轴不表示反应速率。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const u=lab?c.S.phase:film?e(1,3)-e(4,6)+e(7,9)-e(20,22):.83+.17*Math.cos(c.clock*.7)
  let z=RG.state(lab?c.S.amount:0,u)
  if(film)z=RG.solve(z.p,1+(z.phi-1)*(1-e(6,7)+e(13,17)))
  r.at('pressure').rotation.z=(20-z.p)*Math.PI/30
  r.at('ammonia').rotation.z=(15-100*z.y)*Math.PI/22.5
  r.at('cursor',8.64*(z.phi-.75))
  r.at('valve').rotation.z=(16-z.p)*Math.PI/32
  const tm=film?t:c.clock
  // One mole of N2 plus three of H2. Extent: n = (1-a,3-3a,2a).
  for(const [kind,count] of [[2,20*(1-z.alpha)],[1,60*(1-z.alpha)],[0,40*z.alpha]]){
   for(let j=0;j<count;j++){
    const i=j+100*kind,rad=.978*Math.sqrt(seed(i)),theta=seed(i+400)*6.283+(i%2?1:-1)*tm*(.38+.78*seed(i+800))
    const depth=-.51+1.33*reflect(seed(i+1200)*2+tm*(.15+.27*seed(i+1600)))
    d.put([-2.198+rad*Math.cos(theta),.035+rad*Math.sin(theta),depth],kind===1?.077:kind===2?.095:.11,kind,ease(count,j,j+1),1)
   }
  }
  const view=film?pose(t,[0,full],[1,cell],[3,front],[4,dial],[6,dial],[7,front],[9,front],[11,panel],[13,panel],[15,cell],[17,front],[19,dial],[21,dial],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   MPa   '+z.p.toFixed(2)+'    NH₃   /   %   '+(z.y*100).toFixed(1)}
 }}
