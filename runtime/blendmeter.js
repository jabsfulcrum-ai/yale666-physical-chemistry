import {ease,pose} from './system'
import {IM} from '../src/im/science'
const full=[0,-.12,0,10.64,6.15,16,9,1],front=[0,-.12,0,9.5,5.69,0,0,0],cell=[-2.18,.055,0,4.83,4.35,-8,4,0],scales=[2.05,.055,.28,4.86,4.42,0,0,0],dial=[2.05,.055,.38,3.58,2.54,0,0,0]
export const blendmeter={
 model:'blendmeter',title:'气液组成比较仪',en:'IDEAL MIXTURE',fig:'04 / 06',duration:24,
 stops:[[0,'同温','取纯 A、纯 B 的饱和蒸气压分别为 40 和 80 kPa。'],[3,'纯 A','上尺读气相，下尺读液相。两相都只有 A。'],[4,'配比','下尺给定液相组成，上尺跟随平衡气相组成。'],[9,'等量','液相各占一半，B 却占平衡气相的三分之二。'],[12,'总压','20 与 40 kPa 相加得到 60 kPa。'],[17,'纯 B','两个标尺都指向 100%，总压为 80 kPa。'],[19,'倒放','比较不同配比的等温平衡样品。']],
 key:'标尺以 mol% 计。橙点代表 B，疏密仅作示意。每个位置对应独立样品。这里总压随组成改变，与后面的恒压混合过程不同。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=IM.state(lab?c.S.amount:0,u)
 r.at('total').rotation.z=(2-z.p/25)*Math.PI/3
 r.at('liquid',3.2*u);r.at('gas',3.2*z.y)
 const stamp=film?t:c.clock
 for(let i=0;i<54;i++){
  const gas=i<18,j=gas?i:i-18,n=gas?18:36
  const a=Math.PI*(j*.61803398875%1)*.915+.132,R=.225+.967*Math.sqrt((j+.29)*.41421356%1)
  const B=((j*13%n)+.5)<n*(gas?z.y:u)
  d.put([-2.18+R*Math.cos(a)+.047*Math.sin(i+stamp),.055+(gas?1:-1)*(.069+R*Math.sin(a)+.033*Math.sin(i*1.6+stamp)),.325*Math.cos(2.43*i+stamp)],.094,B?0:gas?2:1,1,1)
 }
 const view=film?pose(t,[0,full],[1.6,cell],[3,scales],[4,front],[7,cell],[9,scales],[12,dial],[14,dial],[17,scales],[19,front],[21,cell],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:u,read:'p   /   '+z.p.toFixed(2)+' kPa'}
 }}
