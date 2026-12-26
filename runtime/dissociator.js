import {ease,pose} from './system'
import {seed} from './traces'
import {BC} from '../src/bc/science'
const full=[0,-.22,0,10.44,6.1,17,10,1],front=[0,-.21,0,9.25,5.24,0,0,0]
const dial=[2.76,.716,.53,3.28,3.18,0,0,0],tube=[-1.16,.09,.7,5.69,3.53,0,0,0],index=[2.76,-1.16,.79,3.15,1.54,0,0,0]
const reflect=u=>1-Math.abs((u%2+2)%2-1)
export const dissociator={
 model:'dissociator',title:'解离平衡仪',en:'DISSOCIATION CELL',fig:'05 / 03',duration:24,
 stops:[[0,'起点','初始投料为 1 mol N₂O₄。这里从 100 kPa 下已经平衡的混合气体开始。'],[3,'总压','圆表指示总压。下方小标尺指示 NO₂ 分压，初值约 31.6 kPa。'],[4,'读体积','活塞左缘与橙标对齐。平衡气体的总量超过 1 mol，体积约 29.4 L。'],[9,'膨胀','总压降到 75 kPa，解离度增加。气体总量和体积都随之增大。'],[12,'低压','50 kPa 时，约 26% 的 N₂O₄ 已解离，NO₂ 摩尔分数约 41%。'],[17,'辨色','NO₂ 占比升高，分压却降至约 20.7 kPa。固定温度和光程下，棕色反而变浅。'],[19,'回压','提高总压，比较解离度、分压和气体体积。回到原压力时，读数也恢复。']],
 key:'298.15 K，理想气体，K° = 0.1456。各点均为平衡态，活塞扫描不表示反应速率。白色双点和橙色单点示意 N₂O₄ 与 NO₂，颜色仅作相对比较。',
 render(r,d,c){
  const film=c.mode==='film',lab=c.mode==='lab',t=c.time
  const u=lab?c.S.phase:film?.5*(ease(t,4,9)+ease(t,9,12))-ease(t,17,22):.5-.47*Math.cos(c.clock*.73)
  const m=lab?c.S.amount:0,z=BC.state(m,u),L=.065*z.v
  r.at('needle').rotation.z=(60-z.p)*Math.PI/90
  r.at('ram',L);r.at('shaft').scale.x=4.192-L
  r.at('index',.048*z.pNO2)
  const gas=r.at('gas')
  gas.scale.x=L
  const opacity=1-Math.exp(-.021*z.pNO2)
  gas.traverse(o=>{
   if(!o.isMesh)return
   if(!o.material.userData.own){
    const mat=o.material=o.material.clone()
    mat.userData.own=true;mat.color.set('#984514');mat.transparent=true;mat.depthWrite=false
    mat.metalness=0;mat.roughness=.55;mat.clearcoat=0;o.renderOrder=-1
   }
   o.material.opacity=opacity
  })
  const count=[80,60,40][m],tm=film?t:c.clock
  const pos=i=>[-3.41+(L-.12)*reflect(seed(i)*2+(.13+.07*seed(i+340))*tm),.46+.77*reflect(2*seed(i+200)+tm*.21)*Math.cos(i*2.4+tm*.64),.77*reflect(2*seed(i+200)+tm*.21)*Math.sin(i*2.4+tm*.64)]
  for(let i=0;i<count;i++){
   const a=ease(count*z.alpha,i,i+1),[x,y,w]=pos(i),q=i*1.29+tm
   if(a<1)for(let j of [-1,1])d.put([x+j*.027*Math.cos(q),y+j*.027*Math.sin(q),w],.063,1,.87*(1-a))
   if(a>0){d.put([x,y,w],.084,0,a);d.put(pos(i+100),.084,0,a)}
  }
  const view=film?pose(t,[0,full],[2,dial],[3,dial],[4,tube],[9,tube],[12,front],[14,front],[16,index],[17,index],[19,front],[22,front],[24,full]):lab?front.slice():full.slice()
  return {view,phase:u,v:u,read:'p   /   kPa     '+z.p.toFixed(1)+'     α   '+z.alpha.toFixed(4)}
 }}
