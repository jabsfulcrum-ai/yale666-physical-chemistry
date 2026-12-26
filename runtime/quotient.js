import {ease,pose} from './system'
import {EQ} from '../src/eq/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0]
const dials=[0,.525,.58,7.49,3.32,0,0,0],rail=[0,-1.33,.55,7.25,1.71,0,0,0],zero=[0,.525,.43,3.1,3.21,0,0,0]
export const quotient={
 model:'quotient',title:'压力商比较仪',en:'PRESSURE QUOTIENT',fig:'05 / 02',duration:24,
 stops:[[0,'初态','左表读 A，右表读 B。两种气体的分压之和恒为 100 kPa。'],[3,'比值','B 的分压只有 A 的四分之一，压力商为 0.25。'],[4,'正向','橙色游标在黑标左侧，正向反应能使系统的 G 减小。'],[9,'平衡','压力商和标准平衡常数都等于 1，中央指示器归零。'],[12,'换样','换成 B 较多的样品，压力商为 4。此时逆向反应自发。'],[17,'再平衡','从另一侧逼近平衡，两枚游标再次对齐。'],[19,'回看','换回起始样品。若选另一个反应，平衡时两个分压还相等吗？']],
 key:'理想气体 A ⇌ B，300 K，100 kPa，无非体积功。上标尺游标读 Jₚ，下标尺游标读 K°，中央显示 ΔᵣGₘ / RT。换样和回看不代表自发过程，时长不表示速率。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,10,12)-ease(t,12,17)-ease(t,19,23)):.5-.47*Math.cos(c.clock*.73)
  const z=EQ.state(lab?c.S.amount:0,u)
  r.at('needleA').rotation.z=(50-z.pA)*Math.PI/75
  r.at('needleB').rotation.z=(50-z.pB)*Math.PI/75
  r.at('drive',0,.44*z.ln)
  r.at('sample',5.2*(u-.5))
  r.at('target',5.2*(z.eq-.5))
  if(Math.abs(u-z.eq)>.008){
   for(let j=0;j<14;j++){
    const f=(((film?t:c.clock)*.76+j/14)%1+1)%1
    d.put([5.2*(u-.5+(z.eq-u)*f),-1.24,.625],.032,0,.86*Math.sin(Math.PI*f))
   }
  }
  const view=film?pose(t,[0,full],[2,dials],[3,dials],[4,rail],[7,rail],[9,zero],[10,front],[12,front],[14,rail],[16,dials],[17,dials],[19,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'Jₚ   /   K°     '+(z.j/z.k).toFixed(3)}
 }}
