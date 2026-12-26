import {ease,pose} from './system'
import {SP} from '../src/sp/science'
const full=[0,0,0,10.44,6.32,16,10,1],front=[0,0,0,9.4,5.8,0,0,0]
const dial=[-2.068,.24,.84,4.67,4.49,0,0,0],cell=[2.439,.09,0,3.99,5.76,11,5,0],panel=[-1.486,-1.015,.79,3.27,1.88,0,0,0]
export const phasecell={
 model:'phasecell',title:'恒压冷却相变池',en:'COOLING CELL',fig:'06 / 02',duration:24,
 stops:[[0,'蒸气','活塞将压力保持在 101.325 kPa。起点 a 是 120 ℃ 的纯水蒸气。左表读摄氏温度，右表读液水所占百分比。'],
 [3,'凝结','到 b 点，温度停在 100 ℃。继续移走热量，右表开始上升，活塞随蒸气凝结而下降。'],
 [5,'两相','液水已经占一半。汽液两相共存，固定压力就固定了温度，温度计还在 100 ℃。'],
 [9,'液水','凝结完成后，温度重新下降。经过 c 时，样品全为液水。'],
 [12,'凝固','现在到达 d 点。纯水开始结冰，温度停在 0.0025 ℃，接近左表零刻度。'],
 [14,'膨胀','右表指向 50%。这一次，另一半是冰。普通冰比水疏松，活塞向上移动。'],
 [19,'冰','最后一滴液水凝固后，温度继续下降。到 e 点，样品已是 −10 ℃ 的冰。最后四秒倒放复位。']],
 key:'右表读液相的物质的量分数。下方指示从蒸气 G 经液水 L 转到冰 S。颗粒和压缩行程示意相变，不按真实体积、晶格或时间比例绘制。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const u=lab?c.S.phase:film?.125*e(1,3)+.25*(e(3,7)+e(7,11)+e(12,16))+.125*e(16,19)-e(20,24):.46+.29*Math.sin(c.clock*.45)
  const z=SP.state(lab?c.S.amount:0,u)
  r.at('thermal').rotation.z=(55-z.t)*Math.PI/97.5
  r.at('water').rotation.z=(50-100*z.water)*Math.PI/75
  r.at('thermometer',0,(z.t-55)*2.88/130)
  r.at('piston',0,z.shift)
  r.at('selector').rotation.z=(z.gas-z.ice)*Math.PI/2
  r.at('wheel').rotation.z=-z.q*1.5*Math.PI
  for(let i=0;i<64;i++){
   const p=SP.particle(z,i,film?t:c.clock)
   p[0]+=2.588+2.198 // translate textbook lattice to the cold head
   d.put(p,.146,i%4===0?0:2,1,1)
  }
  const view=film?pose(t,[0,full],[1,front],[3,dial],[5,dial],[6,cell],[7,cell],[9,front],[11,dial],[12,dial],[13,front],[15,front],[16,front],[17,panel],[19,full],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'t  /  °C  '+z.t.toFixed(4)+'    L  /  %  '+(z.water*100).toFixed(1)}
 }}
