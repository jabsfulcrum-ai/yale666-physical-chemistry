import {ease,pose} from './system'
import {LQ} from '../src/lq/science'
const full=[0,0,0,10.44,6.32,16,10,1],front=[0,0,0,9.4,5.8,0,0,0]
const dial=[2.02,.79,.6,4.64,2.94,0,0,0],cell=[-2.198,.12,0,3.8,5.65,-10,6,0],panel=[2.02,-1.088,1.0,4.55,1.93,0,0,0]
export const liquidcell={
 model:'liquidcell',title:'液相高压平衡池',en:'LIQUID EQUILIBRIUM',fig:'05 / 08',duration:24,
 stops:[[0,'基准','一摩尔理想液态混合物中，B 与 C 可相互转化。298.15 K 下设 K° = 1，在 0.1 MPa 时两者各占一半。'],
 [3,'升压','每转化一摩尔 B，液体体积就减小 20 cm³。升压时，平衡向生成 C 的方向移动，活塞随之下降。'],
 [4,'读表','左表读压力，右表读 C 的摩尔百分数。升至 100 MPa，C 从 50.0% 增至 69.1%。'],
 [9,'等容','换成反应体积为零的体系。同样升至 100 MPa，右表仍指向 50.0%，活塞高度也不变。'],
 [12,'复位','回到标准压力，再把选择器拨到正值。这一次，每转化一摩尔 B，液体体积增大 20 cm³。'],
 [17,'反向','升压后 C 减少，生成 B 的逆反应使液体总体积减小。观察活塞，它依然向下移动。'],
 [19,'对照','同为 100 MPa，反应体积由负变正，C 的平衡含量由 69.1% 换成 30.9%。三组实验的 K° 都是 1。']],
 key:'黑点为 B，橙点为 C。自拟模型中两组分摩尔体积各自恒定，活塞只反映组成变化引起的体积差。选择器切换不同体系，粒子运动不表示反应速率。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time,e=(a,b)=>ease(t,a,b)
  const u=lab?c.S.phase:film?e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22):.72+.28*Math.cos(c.clock*.7)
  const z=film?LQ.solve(.1+99.9*u,20*(e(6,7)+e(12,14)-2*e(22,24)-1)):LQ.state(lab?c.S.amount:0,u)
  r.at('pressure').rotation.z=(50-z.p)*Math.PI/75
  r.at('composition').rotation.z=(50-100*z.x)*Math.PI/75
  r.at('pressIndex',0,(z.p/100-.5)*1.747)
  r.at('moleIndex',0,(z.x-.5)*1.747)
  r.at('piston',0,.02*(z.v-100))
  r.at('selector').rotation.z=-z.dv*Math.PI/40
  r.at('wheel').rotation.z=-u*1.5*Math.PI
  const tm=film?t:c.clock
  for(const [kind,count] of [[2,100*(1-z.x)],[0,100*z.x]]){
   for(let j=0;j<count;j++){
    const i=kind?99-j:j,rad=.848*Math.sqrt(((i+.36)*.61803398875)%1),a=i*2.39996+.24*Math.sin(i*3.7+tm*.92)
    const h=((i*37)%100+.5)/100+.018*Math.sin(i*7.39+tm*1.35)
    d.put([-2.198+rad*Math.cos(a),-1.069+h*(.02*z.v-.262),rad*Math.sin(a)],.13,kind,ease(count,j,j+1),1)
   }
  }
  const view=film?pose(t,[0,full],[1,cell],[3,front],[4,dial],[5,dial],[6,panel],[7,panel],[8,front],[10,front],[12,panel],[14,panel],[15,cell],[16,cell],[17,front],[19,dial],[21,dial],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   MPa   '+z.p.toFixed(1)+'    xC   /   %   '+(z.x*100).toFixed(1)}
 }}
