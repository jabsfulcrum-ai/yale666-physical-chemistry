import {ease,pose} from './system'
import {PR} from '../src/pr/science'
const full=[0,0,0,10.44,6.32,16,10,1],front=[0,0,0,9.4,5.8,0,0,0]
const dial=[0,.91,.4,8.84,3.24,0,0,0],cell=[0,.19,0,3.98,5.56,-9,6,0],panel=[2.86,-1.04,.75,2.55,2.07,0,0,0]
export const phaserule={
 model:'phaserule',title:'定压冰水池',en:'ICE CELL',fig:'06 / 01',duration:24,
 stops:[[0,'共存','定压下，纯冰和水在熔点共存。外壁透明，池内无气相。两只表分别读冰和水的质量百分数。'],
 [3,'熔冰','缓慢供热，冰的质量分数从 80% 降到 20%。液态水比冰密度大，活塞略微下移。'],
 [4,'读表','左表下降，右表上升。两表读数之和始终为 100%。两相共存期间温度保持在熔点。'],
 [9,'分块','切换到两块冰。设晶型、组成和温度相同，相隔的两块冰仍属于同一固相。'],
 [12,'复位','抽走热量，冰的质量分数恢复到 80%。选择器调节冰块数，不改变冰的总质量。'],
 [17,'四块','分成四块，再缓慢熔冰。冰块之间的水隙放大显示，忽略界面曲率和压力差。'],
 [19,'相律','纯水只有一个独立组分。冰水共存时只剩一个自由度，指定压力后温度就不能另选。']],
 key:'白色冰芯上的橙线为刻度，黑点示踪液态水。冰的比容约取液态水的 1.09 倍。分块及水隙为示意，演示时间不代表传热时间。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const u=lab?c.S.phase:film?e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22):.72+.28*Math.cos(c.clock*.7)
  const m=film?e(6,7)+e(12,14)-2*e(22,24):lab?c.S.amount:2
  const z=PR.state(m,u)
  r.at('frozen').rotation.z=(50-z.ice)*Math.PI/75
  r.at('melt').rotation.z=(50-z.water)*Math.PI/75
  r.at('piston',0,z.dy)
  r.at('selector').rotation.z=(1-m)*Math.PI/2
  r.at('wheel').rotation.z=-u*1.5*Math.PI
  z.cores.forEach(({h,y},i)=>r.at('ice'+i,0,y-(.55-.5*i)).scale.y=h)
  const tm=film?t:c.clock,b=z.cores[3]
  for(let i=0;i<64;i++){
   const rad=.84*Math.sqrt(((i+.36)*.61803398875)%1),a=i*2.39996+.24*Math.sin(i*3.7+tm*.92)
   const h=((i*37)%64+.5)/64+.02*Math.sin(i*7.39+tm*1.35)
   d.put([rad*Math.cos(a),-1.141+h*(b.y-.25*b.h+1.08),rad*Math.sin(a)],.078,2,1,1)
  }
  const view=film?pose(t,[0,full],[1,cell],[3,front],[4,dial],[5,dial],[6,panel],[7,panel],[8,front],[10,front],[12,panel],[14,panel],[15,cell],[16,cell],[17,front],[19,cell],[21,cell],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'ICE   /   %   '+z.ice.toFixed(1)+'    H₂O(l)   /   %   '+z.water.toFixed(1)}
 }}
