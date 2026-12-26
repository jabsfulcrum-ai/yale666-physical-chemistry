import {ease,pose,rad} from './system'
import {EN} from '../src/en/science'
const display=[0,.29,0,12.6,5.9,19,14,1],flat=[0,.64,0,11.2,4.95,0,0,0]
const front=[0,.34,.3,10.95,4.3,3,7,.65],side=[0,.32,0,12.3,6,-23,13,1]
const detail=[0,.93,0,3.9,2.8,14,13,1],dial=[-2.7,.21,1.21,4.59,2.54,-6,5,.68]
export const entropy={
 model:'entropy',title:'熵与克劳修斯不等式',en:'ENTROPY / HEAT EXCHANGE',fig:'03 / 03',duration:21,
 stops:[
  [0,'绝热箱','两块金属与外界隔绝，各自的热容为 100 J/K。表针在 400 K 时指向正上方。'],
  [1,'移开护板','护板向前退出，再向上升起。这里只打开观察视野，仍然忽略所有外界交换。'],
  [4,'落下导热桥','两只铜靴同时下移。导热面尚未接触，两块金属仍分别保持在 450 K 和 300 K。'],
  [6,'接通','两处接触面贴合。把桥看成热容可以忽略的导体，热从高温端流向低温端。'],
  [8,'一降一升','左表针逆时针转，右表针顺时针转。两块的热容相等，温度变化幅度也相等。'],
  [11.5,'已传递一半','A 降至 412.5 K，B 升至 337.5 K。已经传递 3750 J，继续传热仍能增加总熵。'],
  [15,'温差缩小','每传递一焦耳热量带来的熵增越来越小。判据由两块金属此刻的温度共同决定。'],
  [17,'达到热平衡','传递了 7500 J。两表同为 375 K，两个方向的微观能量交换相抵，净热流为零。'],
  [19,'总熵最大','内能总量保持不变。两块金属合计增加了 4.082 J/K 的熵，达到约束下的最大值。']
 ],
 key:'橙色亮点标出净热流方向。演示按传热进度推进，片长不代表换热时间。观察片采用默认初温，关闭后保留实验设置。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=film?c.time:9
  const phase=lab?c.S.phase:ease(t,6,17),gap=.484*(1-(lab?c.S.contact:ease(t,4,6)))
  const state=EN.pair(lab?c.S.hot:450,lab?c.S.sink:300,phase)
  const {A,B}=state
  r.at('left').rotation.z=(400-A)*.8*rad
  r.at('right').rotation.z=(400-B)*.8*rad
  r.at('bridge',0,gap)
  r.at('shield',0,7*ease(t,2.12,3.59),1.06*ease(t,1,2.1));r.show('shield',t<3.59)
  if(gap===0&&A>B&&phase>0){
   const shift=film?(t-6)*.92:lab?phase*9:c.clock*.63
   for(let i=0;i<4;i++){
    const s=(shift+i*.25)%1
    d.put([-.76+1.52*s,.69,.368],.042,1,Math.sin(s*Math.PI)*Math.min(1,(A-B)/22))
   }
  }
  const view=film?pose(t,[0,display],[1,display],[2.4,side],[3.4,side],[4,detail],[6.9,detail],[8.5,dial],[9,dial],[10.8,flat],[12.2,flat],[14.4,front],[17,flat],[18.2,flat],[20.5,display]):lab?flat.slice():display.slice()
  return {...state,view,phase,gap,read:A.toFixed(1)+' K   /   '+B.toFixed(1)+' K'}
 }
}
