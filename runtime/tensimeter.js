import {ease,pose} from './system'
import {RH} from '../src/rh/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],left=[-2.43,.4,.45,3.75,2.8,0,0,0],right=[2.43,.4,.45,3.75,2.8,0,0,0]
export const tensimeter={
 model:'tensimeter',title:'蒸气分压比较仪',en:'VAPOUR PRESSURE BALANCE',fig:'04 / 05',duration:24,
 stops:[[0,'恒温','保持 97.11 ℃，从纯水开始。'],[3,'水','左表为水的分压，纯水为 91.3 kPa。'],[4,'配液','乙醇的液相摩尔分数增大，水的贡献逐渐减小。'],[9,'中途','乙醇占 1 mol% 时，分压为 9.3 kPa。'],[12,'合计','右表读数为两种蒸气的分压之和。'],[17,'预测','乙醇占 2 mol% 时，总压约 108.1 kPa。'],[19,'回放','反向调节组成，比较各表的读数。']],
 key:'三只表分别表示计算的水分压、溶质分压和总压。量程不同，请按刻度读数。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=RH.state(lab?c.S.amount:0,u)
 for(const [key,v,min,h] of [['water',z.a,88,1],['vapour',z.b,0,5],['total',z.p,88,6]])r.at(key).rotation.z=(2-(v-min)/h)*Math.PI/3
 r.at('dose',2.36*u)
 const view=film?pose(t,[0,full],[3,left],[4,front],[9,front],[12,right],[16,right],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:z.x,read:'p   /   '+z.p.toFixed(2)+' kPa'}
 }}
