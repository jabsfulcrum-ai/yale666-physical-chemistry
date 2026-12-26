import {ease,pose} from './system'
import {PM} from '../src/pm/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],side=[-1.25,0,.4,5.4,4.5,6,5,.4],centre=[0,.05,.5,4.6,4.12,0,0,0]
export const mixer={
 model:'mixer',title:'双路混合量筒',en:'MIXING CELL',fig:'04 / 01',duration:24,
 stops:[[0,'分装','左侧 B 是水，右侧 C 是乙醇。两份各 50 cm³。'],[3,'打开阀门','两侧同速进样。中央刻度按 100 cm³ 满量程标定。'],[4,'进样','观察两侧橙色浮标同时下降。'],[9,'半程','按固定配比取一半，总体积也减半。'],[12,'读数','中央量筒两条短线标出 97 与 100 cm³。'],[17,'混合后','恢复到 25 °C，读得约 97 cm³。体积缩小，质量守恒。'],[19,'回放','倒放观察指示位置。倒放不表示混合物能够自行分离。']],
 key:'将各次进样的恒温平衡读数连成动画。忽略管路余量，运动速度仅作演示。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=PM.dose(lab?c.S.amount:0,u)
 r.at('water',0,2.4*(z.left/50-1));r.at('alcohol',0,2.4*(z.right/50-1));r.at('mix',0,2.4*z.v/100)
 for(const k of ['left','right'])r.at(k).rotation.z=Math.PI/2*(film?ease(t,3,4)*(1-ease(t,17,18)):ease(u,0,.05)*(1-ease(u,.95,1)))
 const view=film?pose(t,[0,full],[3,front],[4,side],[9,side],[12,centre],[16,centre],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:z.v,read:'V   /   '+z.v.toFixed(2)+' cm³'}
 }}
