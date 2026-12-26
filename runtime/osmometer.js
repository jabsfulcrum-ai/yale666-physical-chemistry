import {ease,pose} from './system'
import {CO} from '../src/co/science'
import {seed} from './traces'

const full=[0,-.14,0,10.3,6,17,10,1],front=[0,-.14,0,9.4,5.45,0,0,0]
const cells=[-1.47,-.96,.75,4.66,2.69,0,0,0],tubes=[-1.47,.56,.43,4.79,2.97,0,0,0],dial=[2.11,.12,.4,4.84,3.55,0,0,0]
export const osmState=CO.state
export const osmometer={
 model:'osmometer',title:'渗透压差仪',en:'OSMOMETER',fig:'04 / 09',duration:24,
 stops:[[0,'初态','左室为纯水，右室为 1 mmol/L 的稀溶液。液面等高，外加压差为零。'],[3,'半透膜','白点代表能过膜的水，橙点代表截留在右室的溶质。'],[4,'渗透','水净流向右室。左液面下降，右液面上升。'],[9,'压头','液面相差约 25.3 cm，液柱压差已抵消渗透趋势。'],[12,'加压','缓慢提高右室气压，水逐渐回流。表针只读外加压差。'],[17,'等高','液面重新齐平，右室多承受的 2.48 kPa 正是渗透压。'],[19,'倒放','对比两次等高时的表针。哪一次没有净流动？']],
 key:'忽略细管引起的稀释，取两侧密度均为 1000 kg/m³。刻度 z 标示相对初始液面的高度。粒子数、位移及时间均为示意。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,12,17))*(1-ease(t,19,23)):.5-.5*Math.cos(c.clock*.83)
  const z=CO.state(lab?c.S.amount:0,u)
  r.at('total').rotation.z=(2-z.p/2)*Math.PI/3
  r.at('knob').rotation.z=-z.p*Math.PI/4
  for(const [key,v] of [['pure',z.x],['solution',z.y]]){
   r.at(key).scale.y=2*v
   r.at(key+'Top',0,1.8*(v-.5))
  }
  // Fixed seed for reproducible thermal motion. Only the white tracer population crosses the membrane.
  const a=film?t:c.clock
  for(let j=0;j<77;j++){
   const x=-1.47+1.59*Math.sin(seed(j+150)*6.283+.25*Math.cos(a*1.5+j))+.23*z.h
   const y=-1.258+.642*seed(j+300)+.06*Math.sin(j+a*2)
   d.put([x,y,.71],.054,1,.93)
  }
  for(let j=0;j<8*z.c;j++)d.put([-.5+.676*Math.sin(seed(j+800)*6.28+.32*Math.cos(a+j)),-.93+.32*Math.sin(j*5+a*.97),.726],.098,0,1)
  for(let j=0;j<4;j++)d.put([-2.01+1.08*z.h*9.81/z.pi,-.642-.106*j,.926],.06,1,1,1)
  const view=film?pose(t,[0,full],[3,cells],[4,cells],[6,tubes],[9,tubes],[11,front],[12,front],[15,dial],[17,front],[19,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'Δp   /   '+z.p.toFixed(2)+' kPa'}
 }}
