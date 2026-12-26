import {ease,pose} from './system'
import {GP} from '../src/gp/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],side=[-2.24,.12,.4,4.5,3.9,4,4,0],centre=[2.24,.12,.5,4.5,3.9,0,0,0]
export const gasbench={
 model:'gasbench',title:'等温压缩台',en:'ISOTHERMAL COMPRESSION',fig:'04 / 03',duration:24,
 stops:[[0,'定温','300 K，组分 B 占一半。'],[3,'总压','左表从 100 kPa 起，右表从 50 kPa 起。'],[4,'开始压缩','活塞下行。体积越小，总压越高。'],[9,'中途','总压 250 kPa，分压 125 kPa，体积降为原来的 40%。'],[12,'读分压','配方不变，右表读数始终是左表的一半。'],[17,'终点','总压 400 kPa，分压 200 kPa。与起点相比，化学势增加 RT ln 4。'],[19,'回放','反向查看活塞和压力表，核对 pV 守恒。']],
 key:'封闭理想气体等温压缩，忽略活塞余隙。右表由配方计算，不是独立机械测量。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=GP.state(lab?c.S.amount:1,u)
 r.at('total').rotation.z=(2-z.p/100)*Math.PI/3;r.at('partial').rotation.z=(2-z.b/100)*Math.PI/3;r.at('head',0,2.12*(z.h-1))
 const view=film?pose(t,[0,full],[3,side],[4,front],[9,front],[12,centre],[16,centre],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:z.p,read:'pB   /   '+z.b.toFixed(1)+' kPa'}
 }}
