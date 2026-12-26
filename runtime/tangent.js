import {ease,pose} from './system'
import {RE} from '../src/re/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0]
const plate=[-1.43,0,.37,4.9,3.86,0,0,0],detail=[-1.325,-.63,.38,4.3,2.44,0,0,0],dial=[2.11,.12,.4,4.84,3.55,0,0,0]
const SX=3.36,SY=.82
export const tangent={
 model:'tangent',title:'吉布斯切线仪',en:'GIBBS TANGENT',fig:'05 / 01',duration:24,
 stops:[[0,'左侧','从反应进度 0.14 mol 出发，判断哪个方向能使 G 减小。'],[3,'切线','橙杆向右下倾。表头显示斜率，负值表示正向反应自发。'],[4,'正向','沿轨道向右移动，留意切线的倾角和表针。'],[9,'谷底','反应进度为 0.50 mol。切线水平，摩尔反应吉布斯函数为零。'],[12,'右侧','换到 0.86 mol 重新出发。斜率为正，逆向反应自发。'],[17,'回到平衡','从两侧趋近同一最低点，净推动力都逐渐消失。'],[19,'回看','倒放只用于检查位置。向左离开最低点时，系统的 G 怎样变？']],
 key:'恒温恒压，无非体积功。A ⇌ B 共 1 mol，纵轴相对最低点计。橙色光点标示降低 G 的方向。换起点、倒放及演示时长均不代表反应动力学。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const u=lab?c.S.phase:film?.1+.4*(ease(t,4,9)+ease(t,10,12)-ease(t,12,17)-ease(t,19,23)):.5-.39*Math.cos(c.clock*.73)
  const i=lab?c.S.amount:0,z=RE.state(i,u)
  for(let j=0;j<3;j++)r.show('track'+j,j===i)
  const dx=(z.x-.5)*SX,dy=z.g*SY
  r.at('trolley',dx)
  r.at('probe',dx,dy)
  r.at('beam',dx,dy).rotation.z=Math.atan(z.slope*SY/SX)
  r.at('total').rotation.z=-z.slope*Math.PI/15
  if(Math.abs(z.x-z.q)>.008){
   const time=film?t:c.clock
   for(let j=0;j<15;j++){
    const f=((time*.8+j/15)%1+1)%1,x=z.x+(z.q-z.x)*f
    d.put([-3.005+SX*x,-.95+RE.at(i,x).g*SY,.308],.044,0,.84*Math.sin(Math.PI*f))
   }
  }
  const view=film?pose(t,[0,full],[2,plate],[3,plate],[4,plate],[7,detail],[9,detail],[10,front],[12,front],[14,dial],[16,front],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'ΔᵣGₘ   /   '+(Math.abs(z.slope)<.005?0:z.slope).toFixed(2)+' kJ/mol'}
 }}
