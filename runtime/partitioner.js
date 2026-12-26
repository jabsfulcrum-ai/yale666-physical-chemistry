import {ease,pose} from './system'
import {DS} from '../src/ds/science'
const full=[0,-.04,0,10.4,6.45,-14,9,1],front=[0,-.04,0,9.18,5.86,0,0,0],a=[-2.75,-.14,.24,3.88,4.68,-4,0,0],b=[2.75,-.14,.24,3.88,4.68,4,0,0],dial=[0,1.02,.3,3.4,2.82,0,0,0]
export const partitioner={
 model:'partitioner',title:'两相分配仪',en:'PARTITION BALANCE',fig:'04 / 07',duration:24,
 stops:[[0,'分层','两相互不相溶，各有 1 kg 溶剂。'],[3,'调零','尚未投料，两相浓度之比未定义。'],[4,'投料','总表以 mmol 计，双尺以 mmol/kg 计。'],[9,'半程','50 mmol 分成约 33.33 和 16.67 mmol。'],[12,'守恒','两相中溶质的物质的量之和等于投料量。'],[17,'加倍','两相读数都加倍，浓度比仍为 2。'],[19,'倒放','退回零点前，留意两支标尺的行程比。']],
 key:'左管为 α 相，右管为 β 相。橙点示意溶质浓度。取 K = 2。每帧对应独立的恒温恒压平衡样品，时间轴不代表传质速率。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=DS.state(lab?c.S.amount:0,u)
 r.at('total').rotation.z=(2-z.p/25)*Math.PI/3
 r.at('liquid',0,3.04*z.x);r.at('gas',0,3.04*z.y)
 const stamp=film?t:c.clock
 for(let i=0;i<80;i++){
  const j=i%40,alpha=i<40,rho=.427*Math.sqrt(((j+.084)*.618034)%1),a=j*2.31+stamp*.31
  d.put([(alpha?-1:1)*2.239+rho*Math.cos(a),-.195+1.331*Math.sin(j*3.76+stamp*.639),rho*Math.sin(a)],.094,j+.5<60*(alpha?z.x:z.y)?0:1,1,1)
 }
 const view=film?pose(t,[0,full],[2,a],[3,front],[4,dial],[6,front],[7,a],[9,front],[12,dial],[13.5,front],[15,b],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:u,read:'n   /   '+z.p.toFixed(2)+' mmol'}
 }}
