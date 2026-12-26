import {ease,pose} from './system'
import {seed} from './traces'
import {SM} from '../src/sm/science'
const full=[0,-.18,0,10.44,6.2,17,10,1],front=[0,-.15,0,9.4,5.3,0,0,0]
const dial=[1.98,.839,.6,4.9,2.64,0,0,0],cell=[-2.227,.1,0,3.5,4.65,-9,6,0],panel=[1.98,-.955,.75,4.85,2.0,0,0,0]
const reflect=u=>1-Math.abs((u%2+2)%2-1)
export const coupler={
 model:'coupler',title:'同时平衡仪',en:'COUPLED EQUILIBRIA',fig:'05 / 06',duration:24,
 stops:[[0,'抽空','容器已抽空，底部有过量碘化铵固体。温度保持在 675.65 K，容积不变。'],
 [3,'联立','两条反应共用同一份 HI。先沿满足第二条平衡式的方向试算，直到第一条也满足。'],
 [4,'读表','总压为 2x。用未舍入的 x 得 106.085 kPa，教材先取 x 为 53.042 kPa，得到 106.084 kPa。'],
 [9,'固定 x','保持氨分压，增大 HI 已分解量对应的压力 y。两个半份气体合计正好补回 y，总压不动。'],
 [12,'标尺','标尺读出 y 约为 11.404 kPa。氢气与碘蒸气的分压各为一半。'],
 [17,'固定 y','保持氢气与碘蒸气的分压不变，改变 x。每增加一份氨，就同时生成一份 HI。'],
 [19,'回代','两表指向同一组解。将 41.638 kPa 同时代入两条平衡式，就能核对两个反应商。']],
 key:'橙点为 HI，白点为氨，深色点为氢气，金色点为碘蒸气。粒子只作示意。旋钮切换试算路径，动画时间不代表反应时间。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const mode=lab?c.S.amount:film?(t<4||t>=20?0:t<12?1:2):0
  const u=lab?c.S.phase:film?(mode===0?e(1,3)-e(20,22):mode===1?1-e(4,6)+e(7,9):1-e(12,14)+e(16,17)):.73+.27*Math.cos(c.clock*.7)
  const z=SM.state(mode,u),m=film?e(5,7)+e(13,15)-2*e(21,24):mode
  r.at('total').rotation.z=(60-z.p)*Math.PI/90
  r.at('partial').rotation.z=(30-z.hi)*Math.PI/45
  r.at('cursor',.18*z.y)
  r.at('valve').rotation.z=(1-m)*Math.PI/3
  const tm=film?t:c.clock
  for(const [kind,count] of [[1,z.nh3],[0,z.hi],[2,z.h2],[3,z.i2]]){
   for(let j=0;j<count;j++){
    const i=j+100*kind,rad=.965*Math.sqrt(seed(i)),theta=seed(i+400)*6.283+(i%2?1:-1)*tm*(.35+.75*seed(i+800))
    const y=-.59+1.67*reflect(seed(i+1200)*2+tm*(.15+.27*seed(i+1600)))
    d.put([-2.227+rad*Math.cos(theta),y,rad*Math.sin(theta)],kind===3?.123:kind===2?.074:.09,kind,ease(count,j,j+1),1)
   }
  }
  const view=film?pose(t,[0,full],[1,front],[3,front],[4,dial],[6,dial],[7,front],[9,front],[11,panel],[12,panel],[14,front],[15,cell],[17,cell],[19,dial],[21,dial],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   kPa   '+z.p.toFixed(3)+'    HI   /   kPa   '+z.hi.toFixed(3)}
 }}
