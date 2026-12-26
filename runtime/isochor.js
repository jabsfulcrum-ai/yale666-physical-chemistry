import {ease,pose} from './system'
import {MX} from '../src/mx/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],cell=[1.78,0,0,4.9,4.95,-12,8,.84],meter=[-1.73,.18,.25,4.4,3.89,3,4,.35]
export const isochor={
 model:'isochor',title:'定容气体测压仪',en:'ISOCHORIC CELL',fig:'03 / 07',duration:24,
 stops:[[0,'封闭容器','示意装置装有 1 mol 理想气体，有效容积 10 L。'],[3,'冷端','初温 250 K，绝对压力 207.85 kPa。'],[4,'升温','右侧游标指示浴温。比较各个热平衡状态。'],[9,'中点','350 K 时为 290.99 kPa。刚性壁保持容积不变。'],[12,'压力表','左表量程 0 至 500 kPa。每一小格为 5 kPa。'],[17,'热端','450 K 时为 374.13 kPa。压差除以温差，得 0.8314 kPa/K。'],[19,'冷却','沿同一直线返回，观察温度游标与表针的联动。']],
 key:'依次展示平衡态，时间和容器外形不代表实际传热速度与几何尺寸。压力为绝对压力。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=MX.cell(lab?c.S.amount:1,u)
 r.at('cursor',0,2.8*u);r.at('pointer').rotation.z=z.a
 const view=film?pose(t,[0,full],[3,front],[4,cell],[9,cell],[12,meter],[16,meter],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,p:z.p,read:z.t.toFixed(1)+' K   /   '+z.p.toFixed(2)+' kPa'}
 }}
