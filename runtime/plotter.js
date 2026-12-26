import {ease,pose} from './system'
import {FG} from '../src/fg/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],side=[-2.28,-.94,.4,3.3,2.25,0,0,0],centre=[.75,.15,.5,5.4,3.5,0,0,0]
export const plotter={
 model:'plotter',title:'逸度绘图仪',en:'FUGACITY PLOTTER',fig:'04 / 04',duration:24,
 stops:[[0,'校准','横轴为压力，纵轴为逸度。两轴单位均为 kPa。'],[3,'原点','低压处真实曲线与橙色理想线相切。'],[4,'升压','跟随绘图头比较两条曲线。'],[9,'中途','压力 200 kPa，逸度约 170.4 kPa。'],[12,'比较','竖向差距为 p − f，逸度因子是比值 f/p。'],[17,'终点','压力 400 kPa，示例逸度约 290.5 kPa。'],[19,'回放','沿原曲线倒放，跟踪两条线逐渐靠近。']],
 key:'绘图仪按等温示意函数移动，代表计算结果。两轴比例不同，不能凭视角估算斜率。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const i=lab?c.S.amount:0,z=FG.state(i,u)
 r.at('rail',5.2*u);r.at('tip',5.2*u,.0056*z.f);r.at('wheel').rotation.z=-2*Math.PI*u;r.show('trace',i===0)
 const view=film?pose(t,[0,full],[3,side],[4,front],[9,front],[12,centre],[16,centre],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,v:z.p,read:'f   /   '+z.f.toFixed(1)+' kPa'}
 }}
