import {clamp,ease,pose} from './system'
import {seed,fract} from './traces'
const display=[1,.51,0,13.14,6.73,15.4,10.2,1]
const flat=[1,.51,0,11.43,5.95,0,0,0]
const open=[1,.33,.36,13.3,7.51,-16,8,1]
const gas=[1.1,.59,0,10.21,5.79,0,0,0]
const bounce=u=>1-Math.abs(1-2*fract(u))
function sample(d,V,t){
 for(let i=0;i<106;i++){
  const r=.897*Math.sqrt(seed(i*4+1))
  const a=Math.PI*bounce(seed(i*4+2)+t*(.062+.145*seed(i+72)))
  const u=bounce(seed(i*4+3)+t*(.082+.21*seed(i*4+4)))
  d.put([-2.45+(.073*V-.1)*u,r*Math.cos(a),-.042-r*Math.sin(a)],.044+.022*seed(i+99),i%8?1:0,.94)
 }
}
import {EC} from '../src/ec/science'
export const adiabat={
 model:'adiabat',title:'恒外压绝热膨胀',en:'ADIABATIC EXPANSION',fig:'03 / 04',duration:24,
 stops:[[0,'绝热外套','左端有隔热层，右侧活塞杆传功。'],[2,'拆开前壳','外壳和内衬移开供观察，热力学边界仍然绝热。'],[4,'初态','两摩尔双原子理想气体，400 K、200 kPa。'],[6,'一次卸载','外压降到 150 kPa 并保持不变。'],[11,'边界功','观察气体体积增量。恒定外压乘体积增量就是气体对外做功。'],[16,'停稳','末温约 371.43 K。实际吸热为零，熵变仍然为正。'],[21,'读数复核','比较活塞左缘与底部升刻度，末态体积约 41.17 L。']],
 key:'固定演示教材例一。橙色粒子仅用于追踪，行程按体积插值，不给不可逆过程的中间态强指定平衡压强。',
 render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=c.time
 const phase=lab?c.S.phase:film?ease(t,6,16):.5-.5*Math.cos(c.clock*.75)
 const g=EC.gas(lab?c.S.press:150,phase),V=g.v,u=film?t:5
 const P=film&&t<6?200:g.P
 r.at('left').rotation.z=(.5-P/250)*Math.PI/.75
 r.at('right').rotation.z=(.5-P*(V-g.V0)/2000)*Math.PI/.75
 r.at('valve').rotation.z=(200-P)*Math.PI/140
 r.at('piston',.073*V-1.45)
 r.at('jacket',0,10*ease(u,1.91,3.45),2.67*ease(u,1,1.91))
 r.at('liner',0,-10*ease(u,2.97,4),1.69*ease(u,2.06,2.97))
 r.show('jacket',u<3.45);r.show('liner',u<4)
 if(u>2.06)sample(d,V,lab?phase*5:film?t:c.clock)
 const view=film?pose(t,[0,display],[1,display],[2,open],[4,open],[6,gas],[11,gas],[15,flat],[18,flat],[22,display]):lab?flat.slice():display.slice()
 return {view,phase,V,x:-2.5+.073*V,read:V.toFixed(2)+' L  /  '+(-g.P*(V-g.V0)).toFixed(0)+' J'}
 }}
