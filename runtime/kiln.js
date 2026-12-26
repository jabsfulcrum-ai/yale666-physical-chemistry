import {ease,pose} from './system'
import {VH} from '../src/vh/science'
const full=[0,-.12,0,10.47,6.18,16,9,1],front=[0,-.12,0,9.23,5.64,0,0,0]
const dial=[2.63,.73,.53,3.28,3.21,0,0,0],tube=[-1.41,.66,.36,5.24,3.13,0,0,0],scale=[0,-1.15,1.08,8.52,2.10,0,0,0],crossing=[1.28,-1.23,1.08,3.95,1.99,0,0,0]
export const kiln={
 model:'kiln',title:'石灰石分解平衡炉',en:'EQUILIBRIUM KILN',fig:'05 / 04',duration:24,
 stops:[[0,'起点','两种纯固相共存时，规定温度就能算出 CO₂ 的平衡分压。下方标尺以 kPa 为单位。'],[3,'测温','圆表读数为 900 K。此时 CO₂ 平衡分压约 1.11 kPa，远低于 101.325 kPa。'],[4,'加热','石灰石受热分解会吸热。加热丝变亮时，留意上方橙色游标的方向。'],[9,'交会','约 1110 K 时两标几乎对齐。橙标所示的平衡分压接近黑标所示的外压。'],[12,'高温','升到 1200 K，平衡分压约 430 kPa，已超过设定的外压。若实际 CO₂ 分压低于平衡值，分解有利。'],[17,'读标尺','整条标尺从 1 到 1000 kPa。每向右移动一个完整十倍区间，压力读数就乘十。'],[19,'降温','冷却时橙标左移，黑标保持不动。温度回到初值，平衡常数也随之恢复。']],
 key:'按标准反应焓 178.32 kJ/mol 不随温度变化估算。橙标表示平衡分压，黑标表示外压。比较两者采用纯 CO₂ 气氛，升温动画不表示反应速率。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const u=lab?c.S.phase:film?.7*ease(t,4,9)+.3*ease(t,9,12)-ease(t,17,22):.57-.42*Math.cos(c.clock*.74)
  const z=VH.state(lab?c.S.amount:0,u)
  r.at('needle').rotation.z=(1050-z.T)*Math.PI/225
  r.at('index',2.365*Math.log10(z.p))
  r.at('load',2.365*Math.log10(z.ext))
  r.at('heat').traverse(o=>{
   if(!o.isMesh)return
   if(!o.material.userData.own){
    const m=o.material=o.material.clone()
    m.userData.own=true;m.color.set('#A9320B');m.emissive.setRGB(1,.099,.012)
   }
   o.material.emissiveIntensity=.12+3.58*u*u
  })
  const view=film?pose(t,[0,full],[2,dial],[3,dial],[4,tube],[6,tube],[8,scale],[9,crossing],[10,crossing],[12,front],[14,front],[16,scale],[17,scale],[19,front],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'T   /   K   '+z.T.toFixed(1)+'     pₑq   /   kPa   '+z.p.toFixed(2)}
 }}
