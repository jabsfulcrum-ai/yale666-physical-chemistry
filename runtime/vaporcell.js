import {ease,pose} from './system'
import {VE} from '../src/ve/science'
const full=[0,0,0,10.44,6.32,16,10,1],front=[0,0,0,9.4,5.8,0,0,0]
const dial=[2.12,.951,.45,4.72,2.59,0,0,0],cell=[-1.337,.145,0,3.87,5.11,-8,5,0],beam=[0,-1.65,1.42,8.26,2.08,0,0,0]
export const vaporcell={
 model:'vaporcell',title:'恒温气液平衡缸',en:'ISOTHERMAL FLASH',fig:'06 / 03',duration:24,
 stops:[[0,'液体','100 ℃，总量一摩尔，甲苯和苯等量。左表读压力，右表读气相占总物质的量的百分比。'],
 [3,'泡点','降到 127.135 kPa，第一泡蒸气刚要出现。它含苯约 70.8%，比原来的液体更富含苯。'],
 [5,'初沸','压力继续降低，活塞上移。液面缓缓下降，气相中苯的比例也开始降低。'],
 [9,'结线','在约 116.1 kPa 下，液相含苯 39.6%，气相含苯 61.4%。右表指的是气化率，约为 47.7%。'],
 [15,'露点','约 105.07 kPa 时，最后一滴液体消失。它含苯约 29.2%，其余是甲苯。'],
 [18,'蒸气','完全汽化后继续减压，蒸气膨胀。气相占比保持 100%，其中苯占一半。'],
 [20,'凝结','沿原路径加压，回到同一条结线。只要达到相同的平衡状态，两相组成和相量都相同。']],
 key:'橙点为苯，黑点为甲苯。底尺用百分数标出苯在液相 x、气相 y 和总体 z 中的摩尔分数。按理想溶液与理想气体计算。气相体积缩小显示，粒子与液面用于示意，不能按体积读摩尔比例。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const u=lab?c.S.phase:film?.15*e(1,3)+.35*e(4,9)+.35*e(10,15)+.15*e(16,18)-.5*e(18,20)-.5*e(21,24):.52+.275*Math.cos(c.clock*.68)
  const a=lab?c.S.amount:1,z=VE.state(a,u)
  r.at('pressure').rotation.z=(100-z.p)*Math.PI/150
  r.at('fraction').rotation.z=(50-100*z.q)*Math.PI/75
  for(const [key,frac] of [['liquidMark',z.x],['vaporMark',z.y],['feedMark',z.z]]){
   const pos=frac??(key==='liquidMark'?VE.pair(z.pd).x:VE.pair(z.pb).y)
   r.at(key,(pos-.5)*6.66).scale.setScalar(frac==null?0:1)
  }
  r.at('piston',0,z.liq+z.vap-2)
  r.at('stem').scale.y=2.854-z.liq-z.vap
  r.at('liquid').scale.y=z.liq
  const level=Math.min(1,z.liq/.025,z.vap/.025)
  r.at('surface',0,z.liq).scale.set(level?1:0,level,level?1:0)
  r.at('selector').rotation.z=(1-a)*Math.PI/2
  r.at('wheel').rotation.z=-u*1.5*Math.PI
  const tm=film?t:c.clock
  for(const gas of [0,1])for(const kind of [0,1]){
   const frac=gas?z.y:z.x,thick=gas?z.vap:z.liq
   if(!thick)continue
   const count=80*(gas?z.q:1-z.q)*(kind?1-frac:frac)
   for(let j=0;j<count;j++){
    const i=j+60*kind+120*gas,rad=.831*Math.sqrt(((i+.36)*.61803398875)%1),theta=i*2.39996+(gas?.42:.09)*Math.sin(i*3.7+tm*(gas?1.65:.69))
    const h=.17+.66*((i*37%79+.5)/79)+(gas?.045*Math.sin(i*7.39+tm*1.65):0)
    d.put([-1.337+rad*Math.cos(theta),-1.2+(gas?z.liq:0)+h*thick,rad*Math.sin(theta)],.104*Math.min(1,thick/.5),kind?2:0,Math.min(1,count-j,thick/.19),1)
   }
  }
  const view=film?pose(t,[0,full],[1,front],[3,dial],[4,dial],[5,cell],[7,cell],[8.5,beam],[9.5,beam],[10.5,dial],[12,front],[15,cell],[16,cell],[18,front],[20,beam],[21,beam],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   kPa   '+z.p.toFixed(3)+'    G   /   %   '+(100*z.q).toFixed(1)}
 }}
