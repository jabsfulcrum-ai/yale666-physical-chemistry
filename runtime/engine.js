import {rad,clamp,ease,mix,pose} from './system'
import {path,seed,fract} from './traces'
const TAU=Math.PI*2
export const axial=[0,0,0,12,6,0,0,0],display=[-.24,.10,0,13.6,7.5,-23,12,1]
export function linkage(a){
 const sin=Math.sin(a),tilt=-Math.asin(sin/3.52)
 const x=3.16+Math.cos(a)-Math.sqrt(3.52**2-sin**2)
 return {tilt,x,stroke:(.64-x)/2,piston:x-3.39}
}
function mechanism(r,a){
 const l=linkage(a)
 r.at('piston',l.x-.64)
 r.at('rod',l.x-.64).rotation.z=l.tilt
 r.at('wheel').rotation.z=-a
 return l
}
// Integrate the acceleration ramp so angular velocity is continuous at steady speed.
function startAngle(t){
 const u=Math.max(0,t-7.9),v=2.16
 return 195*rad+2.44*(u<v?u*u/(2*v):u-v/2)
}
const lines=[
 path([[-7.46,-1.94,.72],[-7.46,1.84,.72],[-7.46,3.19,-.28],[-7.34,3.37,-.28],[-7.15,3.46,-.3],[-4.51,3.46,-1.16],[-4.25,3.37,-1.22],[-4.18,3.15,-1.2],[-4.18,2.66,.14]]),
 path([[-4.18,2.66,.16],[-4.18,2.22,.22],[-4.18,1.65,.63],[-4.18,1.09,.64]]),
 path([[-3.33,1.08,.65],[-3.33,1.8,.64],[-3.33,2.66,.17],[-3.33,3.19,-1.12],[-3.23,3.38,-1.19],[-2.99,3.46,-1.16],[6.91,3.46,-.23],[7.17,3.35,-.24],[7.25,3.16,-.2],[7.25,1,.73],[7.25,-2.12,.73]]),
 path([[7.25,-2.12,.73],[7.25,-3.92,.17],[7.16,-4.15,.17],[6.9,-4.23,.17],[.88,-4.23,.17],[.1,-4.23,.78],[-.67,-4.23,.18],[-7.13,-4.23,.17],[-7.38,-4.13,.17],[-7.46,-3.88,.17],[-7.46,-1.94,.73]])]
const loopPose=[-.13,-.76,0,19.9,10.4,-6,5,1]
const timing=[
 [0,'整机','静止时，先认出汽缸、十字头与飞轮。'],
 [3.12,'端盖','紧固件先沿轴向退出，随后移开左端盖。'],
 [5.32,'半剖','前半壳径向移开。端盖与螺柱复位后再通汽。'],
 [7.72,'进汽','蒸汽经汽室分配。压力差作用在活塞上，曲柄即将起动。'],
 [10.44,'连杆','十字头只沿导轨移动，曲柄销沿圆周运动。两销间距恒为 352。'],
 [13.7,'轴瓦','看曲柄销、轴瓦和连杆大头怎样一起转动。'],
 [17.9,'循环','锅炉吸热 → 汽缸膨胀做功 → 冷凝器放热 → 给水泵耗功。飞轮转一圈并不标志工质回到初态。'],
 [23.7,'正交','回到轴向教学图。角度与活塞位移由同一个几何约束给出。']]
export const engine={
 model:'engine',title:'往复式蒸汽机',en:'RECIPROCATING STEAM ENGINE',fig:'03 / 01',duration:24,stops:timing,
 key:'橙点沿汽、水通路指示方向，浅点示意汽腔中的工质。示踪节奏与曲柄转速分别设定。',
 render(r,d,c){
  const {time:t,mode,clock,S}=c,story=mode==='film',room=['room','catalog'].includes(mode)
  const loop=story?ease(t,15,17.35)*(1-ease(t,20.6,22.85)):mode==='circuit'?1:0
  const a=story?startAngle(t):mode==='lab'||mode==='circuit'?S.angle*rad:mode==='poster'?c.posterAngle:Math.PI*.5+clock*1.02
  r.show('heat',false)
  const motion=mechanism(r,a)
  const out=story?ease(t,1.81,2.71)*(1-ease(t,5.87,6.74)):0
  const cap=story?ease(t,1.99,3.02)*(1-ease(t,5.66,6.5)):0
  const lift=story?ease(t,3.23,4.21):mode==='poster'&&S.p===1?ease(c.intro,1.25,2.07):1
  const rise=story?ease(t,4.1,5.16):mode==='poster'&&S.p===1?ease(c.intro,2.05,3.03):1
  r.at('studs',-1.86*out);r.at('bonnet',-1.10*cap)
  const closed=mode==='lab'&&S.shell
  r.at('cover',0,closed?0:rise*4.36,closed?0:lift*2.02)
  r.show('cover',closed||story&&t<6.98||rise<1)
  r.show('loop',loop>.001);r.parts.loop.position.y=-11*(1-loop)
  let view=room?display:mode==='circuit'?loopPose:axial
  const flow=story?ease(t,6.59,7.45):closed?0:rise
  const phase=story?Math.floor(clamp((t-17.1)/4)*3.999):S.phase
  if(flow){
   const sec=story?t-6.58:clock
   d.line(lines[1],sec*.87,4,.115,0,flow,.028)
   if(!loop)d.line(u=>[-3.33,1.11+1.51*u,u<.68?.63:.19],sec*.67,4,.086,1,flow*.8,.029)
   const min=-5.223,max=motion.piston-.307
   for(let i=0;i<58;i++){
    const m=seed(i*37),b=seed(162+i)*TAU+sec*.67+m
    const y=Math.sin(b)*m*.76,z=-Math.abs(Math.cos(b))*m*.75
    if(max>min+.04)d.put([mix(min+.02,max-.02,fract(seed(i*125)+sec*.133)),y-.01,z],.025+seed(28+i)*.055,i%8?1:0,.81*flow)
   }
  }
  if(loop>.005)lines.forEach((fn,i)=>{
   if(i!==1)d.line(u=>{const v=fn(u);v[1]-=11*(1-loop);return v},(story?t:clock)*[.23,.61,.167,.139][i],[16,3,31,25][i],i===phase?.18:.117,i===phase?0:1,loop,.006)
  })
  if(story){
   const cyl=[-3.92,.5,.12,6.75,4.9,-14,6,1],pin=[3.16+Math.cos(a)*.77,-.01-Math.sin(a)*.77,.88,4.55,3.5,19,14,1]
   view=pose(t,[0,display],[1.82,[-1.36,.1,0,13.85,7.3,-34,14,1]],[3.1,[-2.13,.29,.18,14.25,7.6,-34,14,1]],[5.28,[-2.57,1.29,.62,14.1,9.4,-23,14,1]],[5.69,[-2.57,1.29,.62,14.1,9.4,-23,14,1]],[7.38,cyl],[8.35,cyl],[10.46,[-.08,.05,.25,12.88,7.12,-10,8,1]],[11.57,[-.08,.05,.25,12.88,7.12,-10,8,1]],[13.56,pin],[14.48,pin],[15.98,display],[17.58,loopPose],[20.42,loopPose],[23.5,axial])
  }
  const read=loop>.86?['01　锅炉　+Q₁','02　汽缸　−W','03　冷凝器　−|Q₂|','04　给水泵　+W'][phase]:`θ  ${(a/rad%360).toFixed(1)}°   /   x  ${((1-motion.stroke)*200).toFixed(1)}`
  return {view,read,a,motion,phase}
 }
}

// Deliberately separate the transfer coordinate and the specimen vibration clock.
export const heat={
 model:'engine',title:'热平衡与微观热运动',en:'THERMAL EQUILIBRIUM',fig:'03 / 01',duration:12,
 stops:[[0,'接触','两个物体的热容各为 1 kJ/K。甲为 360 K，乙为 300 K。系统与外界隔热。'],[2.2,'传热','净热量从甲传向乙。甲每降温 1 K，乙就升温 1 K。'],[5.7,'趋近','两边温差逐渐减小。金色短线随之减弱，直到温差消失。'],[8.25,'平衡','两边都达到 330 K。微观热运动仍在继续，两边的净传热为零。']],
 key:'点的振动是微观运动示意，振幅经放大。时间轴只供回看，不表示热量能自发逆向传递。',
 render(r,d,c){
  Object.entries(r.parts).forEach(([k,v])=>v.visible=k==='heat')
  const t=c.time,s=1-(1-clamp(t/8))**2,q=30*s,temp=[360-q,300+q]
  for(let j=0;j<2;j++)for(let i=0;i<180;i++){
   const k=i+180*j,w=(temp[j]-300)/60,x=(j?1:-1)*(.23+i%10*.34),y=(Math.floor(i/10)%6-2.5)*.387,z=-Math.floor(i/60)*.34
   const a=.049+.063*w,phase=seed(k)*6.283+t*(7+seed(k+88)*3+3*w)
   d.put([x+a*Math.cos(phase),y+a*Math.sin(1.49*phase),z+.045*Math.sin(.79*phase)],.084,1,.94-.28*Math.floor(i/60))
  }
  for(let i=0;i<7;i++){
   const u=fract(t*.91+seed(30+i))
   d.trace(v=>[mix(-.65,.65,v),(i-3)*.321,.565],u,.093,3,(1-s)*Math.sin(Math.PI*u),false,.034)
  }
  const whole=[0,0,0,8.65,4.68,-12,10,1],close=[0,0,0,5.92,3.7,6,5,1]
  return {view:pose(t,[0,whole],[4,close],[7.26,close],[9.45,[0,0,0,8.28,4.18,0,0,0]]),s,q,temp,read:`甲 ${temp[0].toFixed(1)} K   /   乙 ${temp[1].toFixed(1)} K`}
 }
}
