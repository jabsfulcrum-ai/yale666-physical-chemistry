import {ease,pose} from './system'
import {TD} from '../src/td/science'
const display=[0,-.17,0,10.7,6.6,17,10,1],flat=[0,-.08,0,9.4,5.72,0,0,0],detail=[-.75,.58,0,5.6,3.35,-15,8,.8]
export const crystal={
 model:'crystal',title:'一氧化氮晶体取向模型',en:'MOLECULAR ORIENTATION',fig:'03 / 05',duration:24,
 stops:[[0,'观察样品架','一排四个格点。亮端表示氧，暗端表示氮。'],[3,'识别方向','每个分子的亮端都在右侧。观察转轴中心。'],[5,'局部转动','四个分子绕中心转动半圈。格点位置保持不变。'],[8,'局部反向','对照左上角的两个分子，判断原来的平移规律是否保持。'],[11,'其余转动','让其他八个分子也反向。'],[15,'整体反向','十二个分子再次同向排列。仅凭翻转数判断熵会有什么问题？'],[22,'恢复初态','数一数可独立选择的取向，再讨论可能的排列数。']],
 key:'取向教学模型。转动由操作者控制，不表示真实晶体在零开尔文下自行翻转。亮点标记氧端。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const count=lab?c.S.flip:4,u=lab?c.S.phase:film?ease(t,5,8):.5-.5*Math.cos(c.clock*1.06)
 let flipped=0
 for(let j=0;j<12;j++){
 const a=film?(TD.spin(j,4,1)?u:ease(t,11,15))*(1-ease(t,18,22)):TD.spin(j,count,u)
 r.at('rotor'+j).rotation.z=Math.PI*a
 if(a>.999)flipped++
 if(a>0&&a<1)d.put([(j%4-1.5)*1.6+.303*Math.cos(a*Math.PI),(1-Math.floor(j/4))*1.19+.303*Math.sin(a*Math.PI),.435],.073,1,.93)
 }
 const view=film?pose(t,[0,display],[3,flat],[5,detail],[8,detail],[11,flat],[15,flat],[18,display],[24,display]):lab?flat.slice():display.slice()
 return {view,phase:u,flipped,read:flipped+' / 12   ·   '+Math.round(180*u)+'°'}
 }}
