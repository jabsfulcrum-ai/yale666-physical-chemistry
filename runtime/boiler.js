import {ease,pose} from './system'
import {CP} from '../src/cp/science'
const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0],cell=[1.78,0,0,4.9,4.95,-12,8,.84],meter=[-1.73,.18,.25,4.4,3.89,3,4,.35]
export const boiler={
 model:'boiler',title:'水蒸气压测定仪',en:'VAPOUR CELL',fig:'03 / 08',duration:24,
 stops:[[0,'测压室','密闭测压室内只有液态水和水蒸气。'],[3,'起点','80 °C。饱和蒸气压低于设定外压 78.50 kPa。'],[4,'水浴','右侧游标依次指示平衡温度。'],[9,'中点','90 °C 时，水的饱和蒸气压约为 70.62 kPa。'],[12,'对准','表针指向外压标记时，读出该外压下的沸点。'],[17,'终点','100 °C 时饱和蒸气压为 101.325 kPa。这个温度已高于高原沸点。'],[19,'冷却','降温时再找一次表针与标记重合的位置。']],
 key:'密闭室测量饱和蒸气压，外压仅作比较。恒蒸发焓近似，时间为示意。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
 const z=CP.cell(lab?c.S.amount:78.5,u)
 r.at('target').rotation.z=z.b;r.at('cursor',0,2.8*u);r.at('pointer').rotation.z=z.a
 const view=film?pose(t,[0,full],[3,front],[4,cell],[9,cell],[12,meter],[16,meter],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:u,p:z.p,read:z.t.toFixed(1)+' K   /   '+z.p.toFixed(2)+' kPa'}
 }}
