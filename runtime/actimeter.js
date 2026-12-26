import {ease,pose} from './system'
import {AC} from '../src/ac/science'
const full=[0,-.13,0,10.45,6.15,-18,11,1],front=[0,-.15,0,9.38,5.59,0,0,0],left=[2.065,.096,.18,4.98,3.92,0,0,0],right=[-2.245,.143,.4,4.29,3.87,0,0,0]
export const actimeter={
 model:'actimeter',title:'活度比较仪',en:'ACTIVITY METER',fig:'04 / 08',duration:24,
 stops:[[0,'参照','35 ℃，纯丙酮饱和蒸气压为 46.3 kPa。'],[3,'双尺','上尺是摩尔分数，下尺是活度，两者都放大 100 倍。'],[4,'双针','黑针为拉乌尔预测，橙针为模型分压。'],[9,'配方','丙酮摩尔分数为 0.60，下尺却只到 50.3。'],[12,'比压','黑针 27.78 kPa，橙针 23.30 kPa。'],[17,'纯端','纯丙酮端两针重合，活度和活度因子都为 1。'],[19,'倒放','留意指针间距怎样随配方改变。']],
 key:'只有例题配方的实测分压和纯液体数据来自教材。其余为单参数 Margules 模型示意。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?(.6*ease(t,4,9)+.4*ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=AC.state(lab?c.S.amount:0,u)
 r.at('reference').rotation.z=(2-z.ideal/15)*Math.PI/3
 r.at('total').rotation.z=(2-z.p/15)*Math.PI/3
 r.at('liquid',3.2*z.x);r.at('gas',3.2*z.y)
 r.at('leadX').rotation.x=8*Math.PI*z.x
 r.at('leadA').rotation.x=8*Math.PI*z.y
 const view=film?pose(t,[0,full],[3,left],[4,right],[6,front],[9,left],[12,right],[14,right],[17,front],[19,right],[21,left],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:u,read:'p   /   '+z.p.toFixed(2)+' kPa'}
 }}
