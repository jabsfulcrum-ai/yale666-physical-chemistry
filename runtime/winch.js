import {ease,pose} from './system'
import {AG} from '../src/ag/science'
const display=[0,-.14,0,10.3,6,17,10,1],flat=[0,-.14,0,9.4,5.45,0,0,0],detail=[1.78,.2,0,4.5,4.85,-15,8,.84],meter=[-1.73,.18,.25,4.4,3.89,3,4,.35]
export const winch={
 model:'winch',title:'电功与提升功演示仪',en:'ELECTRIC WORK',fig:'03 / 06',duration:24,
 stops:[[0,'输出侧','电池在画面外，电机和传动机构按无损处理。'],[3,'归零','看砝码和左侧的功表。本次演示取可逆极限。'],[4,'提升','缆绳在右侧卷入，卷筒逆时针转动。'],[9,'半程','负载重力 125 N，上升 4 cm，获得 5 J。'],[12,'读表','表针累计指示输出功，量程 10 J。'],[17,'终态','砝码升高 8 cm。电池对外做电功，按系统约定记为 −10 J。'],[19,'复位','退回起点用于重演，不表示电池能无损自发充电。']],
 key:'理想传动，卷筒半径 25 mm。动画时间仅为示意，可逆极限不表示有限功率。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const {h,ang,out}=AG.lift(lab?c.S.loss:0,u)
 r.at('load',0,h*20);r.at('wire').scale.y=1-h*10;r.at('drum').rotation.z=ang;r.at('pointer').rotation.z=Math.PI*(1.23-1.46*out/10)
 const view=film?pose(t,[0,display],[3,flat],[4,detail],[9,detail],[12,meter],[16,meter],[17,flat],[19,flat],[24,display]):lab?flat.slice():display.slice()
 return {view,phase:u,read:out.toFixed(2)+' J   /   '+(h*100).toFixed(2)+' cm'}
 }}
