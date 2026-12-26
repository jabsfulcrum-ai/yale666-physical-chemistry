import {ease,pose} from './system'
import {seed} from './traces'
import {SH} from '../src/sh/science'
const full=[0,-.22,0,10.44,6.1,17,10,1],front=[0,-.21,0,9.4,5.24,0,0,0]
const dial=[1.98,.839,.6,4.9,2.64,0,0,0],cell=[-1.643,.1,0,3.5,4.5,0,0,0],panel=[1.98,-.955,.75,4.85,2.0,0,0,0]
const reflect=u=>1-Math.abs((u%2+2)%2-1)
export const shiftbench={
 model:'shiftbench',title:'平衡移动实验台',en:'EQUILIBRIUM SHIFT',fig:'05 / 05',duration:24,
 stops:[[0,'初态','投料为 1 mol 甲烷。三次实验都从 101.325 kPa 下的平衡态出发，甲烷转化率约为 30.7%。'],
 [3,'降压','总压减半，活塞上移，甲烷转化率升至 41.5%。'],
 [4,'读表','氢气的量增加了，体积增大的比例更高。右表的氢气分压从 47.6 降至 29.7 kPa。'],
 [9,'恒压','恢复初态后，保持总压不变，加入 1 mol 氩。留意活塞的位置。'],
 [12,'读标尺','甲烷转化率升至 38.9%。在相同的温度和总压下，加入氩使反应气体的分压降低。'],
 [17,'恒容','再次恢复初态，锁住活塞，加入同样多的氩。气体占据的体积保持在 82.9 L。'],
 [19,'对照','左表的总压升至 178.9 kPa，右表的氢气分压仍为 47.6 kPa。甲烷转化率保持不变。']],
 key:'773.15 K，理想气体，纯固态碳存在，K° = 0.421。白点代表甲烷，橙点代表氢气，深色点代表氩。仪表逐点显示平衡态，动画不表示反应速率。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const mode=lab?c.S.amount:film?(t<6.5||t>=23?0:t<14.5?1:2):1
  const u=lab?c.S.phase:film?e(1,3)-e(4,6)+e(7,9)-e(12,14)+e(16,17)-e(19,21):.5-.47*Math.cos(c.clock*.7)
  const z=SH.state(mode,u),L=.016*z.v
  const m=film?e(6,7)+e(14,15)-2*e(22,24):mode
  const lock=film?e(15,16)-e(21,22):+(mode===2)
  r.at('ram',0,L);r.at('stem').scale.y=2.995-L
  r.at('total').rotation.z=(100-z.p)*Math.PI/150
  r.at('partial').rotation.z=(30-z.pH2)*Math.PI/45
  r.at('cursor',10.8*(z.alpha-.25))
  r.at('valve').rotation.z=(1-m)*Math.PI/3
  r.at('latch',-.242*lock)
  const tm=film?t:c.clock
  for(const [kind,count] of [[1,35*(1-z.alpha)],[0,70*z.alpha],[2,35*z.inert]]){
   for(let j=0;j<count;j++){
    const i=j+100*kind,rad=.68*Math.sqrt(seed(i)),theta=seed(i+400)*6.283+(i%2?1:-1)*tm*(.35+.75*seed(i+800))
    const y=.14+(L-.22)*reflect(seed(i+1200)*2+tm*(.15+.27*seed(i+1600)))
    d.put([-1.643+rad*Math.cos(theta),-1.58+y,rad*Math.sin(theta)],.068,kind,ease(count,j,j+1))
   }
  }
  const view=film?pose(t,[0,full],[1,front],[3,front],[4,dial],[6,dial],[7,front],[9,front],[11,panel],[12,panel],[14,front],[15,cell],[17,cell],[19,dial],[21,dial],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   kPa     '+z.p.toFixed(1)+'     α   '+z.alpha.toFixed(4)}
 }}
