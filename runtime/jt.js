import {clamp,ease,pose,mix} from './system'
import {seed,fract} from './traces'
const display=[-.12,.27,0,15.15,5.05,-19,11,1],flat=[0,.36,0,12,4,0,0,0]
export const aligned=[0,-.02,0,12,8.68,0,0,0]
const holes=[]
for(let j=0;j<=5;j++)for(let k=-5;k<=5;k++)if(Math.hypot(j*.16,k*.16)<=.871)holes.push([j,k])
// Each sample has a fixed bore index. The offset never exceeds .022 inside a neck of radius >=.034.
export function bore(x,j,k,f=0){
 const cone=ease(Math.abs(x),.081,.304)
 const spread=ease(Math.abs(x),.306,.62)
 const a=.009+.011*cone+.058*spread
 const dy=f===0?0:a*Math.sin(f+2.15*x)
 const dz=f===0?.006:a*(.68+.19*Math.sin(f+3.7*x))
 return [x,k*.16+dy,-j*.16-dz]
}
function chamber(d,l,h,amount,t,side){
 if(h-l<=.036)return
 for(let i=0;i<amount;i++){
  const m=i+side*153,r=.845*Math.sqrt(seed(m*3+1)),angle=Math.PI*seed(m*3+2)
  const s=clamp(seed(m*3+3)+.035*Math.sin(1.54*t+m),0,1)
  d.put([mix(l+.017,h-.017,s),r*Math.cos(angle)+.023*Math.cos(t*1.22+m),-r*Math.sin(angle)],.04+.029*seed(i+89),i%11===0?0:1,.76)
 }
}
const follow=t=>-.692+.381*ease(t,6.53,8.39)+.244*ease(t,8.39,10.01)+.144*ease(t,10.01,11.66)+.234*ease(t,11.66,13.18)+.39*ease(t,13.18,14.76)
export const jt={
 model:'jt',title:'双活塞与多孔塞',en:'JOULE–THOMSON / SECTION',fig:'02 / 11',duration:18,
 stops:[[0,'实验筒','两支取压管分别连通上游和下游。先从斜前方看完整的隔热筒。'],
 [2.55,'保温层','外套与保温层先沿剖面法向移开，再打开内衬，露出两侧气腔。'],
 [4.7,'气腔','高压侧在左，低压侧在右。两只活塞与多孔塞共同限定气体所在的空间。'],
 [6.69,'孔口','斜着看多孔塞。端面的小孔和剖面上的沟槽属于同一组贯通孔道。'],
 [8.39,'收缩','跟随橙色示踪点，从左侧孔口进入逐渐收缩的通道。'],
 [10.85,'孔喉','这里是最窄处。镜头放慢以便观察，点的亮度和疏密不表示温度或压力。'],
 [13.53,'流出','通道向右逐渐展宽，示踪点进入低压腔。能否降温还要看气体性质和初态。'],
 [17.9,'正交','恢复轴向剖面。课件中的 s 仍表示已传递的物质份额，镜头回看不改变它。']],
 key:'独立观察采用半程构型。橙点用于跟踪，浅点衬出空间位置。孔道按几何约束示踪，未求解流场。',
 render(r,d,c){
  const {mode,clock,S,time:t}=c
  const film=mode==='film',lab=mode==='lab',micro=mode==='pore',hero=['catalog','room'].includes(mode)
  const s=lab?S.s:hero?.5+.115*Math.sin(clock*.92):.5
  const left=-.3-2.48*(1-s),right=.3+3.04*s
  r.at('left',left+1.54);r.at('right',right-1.82)
  const start=mode==='poster'?ease(c.intro,1.15,3.05):1
  const peel=film?ease(t,.89,3.26):mode==='catalog'?ease(c.activation,0,1.11):start
  const jacket=film?ease(t,2.73,4.01):peel
  r.at('insulate',0,ease(peel,.37,1)*5.69,ease(peel,0,.49)*3.61)
  r.at('cover',0,-ease(jacket,.44,1)*5.27,ease(jacket,0,.52)*2.13)
  r.show('insulate',peel<1);r.show('cover',jacket<1)
  const mass=Math.round(112*s),u=lab?s*3:clock*.3
  if(!micro&&jacket>.07){
   chamber(d,left,-.3,112-mass,lab?s*4:clock,0)
   chamber(d,.3,right,mass,lab?s*4:clock,1)
  }
  const active=film?ease(t,4.8,6.34):1
  const x0=Math.max(left+.024,-.71),x1=Math.min(right-.024,.71)
  if(s>.009&&s<.991){
   for(let i=0;i<holes.length;i++){
    const [j,k]=holes[i]
    if(!j&&!k)continue
    if(hero&&j>0)continue
    const fn=p=>bore(mix(x0,x1,p),j,k,.56+i*.87)
    d.trace(fn,fract(u*(1+seed(i)*.15)+seed(i+24)),.029,i%3?1:0,active*(j?.66:.98),false,.018)
   }
   const lead=film?follow(t):mix(x0,x1,fract(u+.43)),fn=p=>bore(mix(x0,x1,p),0,0)
   d.trace(fn,clamp((lead-x0)/(x1-x0)),film||micro?.039:.063,0,active,true,.0105)
   for(let i=0;i<5;i++)d.trace(fn,fract(u+i*.2),.021,1,.65*active,false,.008)
  }
  const tip=follow(t),hole=[-.072,0,-.08,1.85,1.42,-48,13,1],entry=[tip+.064,0,0,.77,.55,-27,8,1],neck=[tip,0,0,.452,.30,-3,6,1],exit=[tip-.045,0,0,.84,.59,26,8,1]
  const axial=[0,.15,0,13.8,4.68,0,0,0]
  let view=mode==='poster'?aligned:hero?display:micro?[0,0,0,1.13,1.12,-31,9,1]:flat
  if(film)view=pose(t,[0,display],[.99,display],[2.56,[-.32,2.01,.91,15.25,10.7,-28,12,1]],[4.42,[-.22,.34,.1,9.76,5.58,-16,10,1]],[4.9,[-.22,.34,.1,9.76,5.58,-16,10,1]],[6.58,hole],[7.1,hole],[8.33,entry],[9.18,entry],[10.56,neck],[11.40,neck],[13.44,exit],[14.45,exit],[15.42,[.16,0,-.18,2.21,1.87,38,10,1]],[17.89,axial])
  return {view,read:film&&t>6&&t<15?'p₁ > p₂   /   高压 → 低压':'s = '+s.toFixed(3)+'   /   p₁ > p₂',s,left,right,mass,tip}
 }
}
