import * as lessonRig from './lessonRig'
import quantumLayout from '../model/quantum-layout.json'
import * as quantumNew from './quantumNew'
import electroLayout from '../model/electro-layout.json'
import * as electroNew from './electroNew'
import gasLayout from '../model/gas-layout.json'
import heatLayout from '../model/heat-layout.json'
import thermalLayout from '../model/thermal-layout.json'
import phaseLayout from '../model/phase-layout.json'
import introLayout from '../model/intro-layout.json'
import * as thermalNew from './thermalNew'
import * as phaseNew from './phaseNew'
import * as introNew from './introNew'
export const rigs={...lessonRig.layout,...quantumLayout,...electroLayout,...gasLayout,...heatLayout,...thermalLayout,...phaseLayout,...introLayout}
const special=k=>['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em'].includes(k)?electroNew:['hd','he','hh','hj'].includes(k)?thermalNew:['va','vc','vd','xe','vf','vg','xh'].includes(k)?phaseNew:['oa','ob','oc'].includes(k)?introNew:null
import {ease,pose} from './system'
const rightCell=k=>['xe','vg','ob','oc'].includes(k)
export function sample(k,science,t,S){
 if(lessonRig.layout[k])return lessonRig.sample(k,science,t,S)
 if(quantumLayout[k])return quantumNew.sample(k,science,t,S)
 const e=(a,b)=>ease(t,a,b)
 const sweep=e(1,3)-e(4,6)+e(7,9)-e(10,12)+e(15,17)-e(20,22)
 const mode=S?S.amount:t<6.5||t>=23?0:t<13?1:2
 const u=S?S.phase:k==='em'?electroNew.orderScan(science.state(mode,0).crossing,e):k==='ek'?electroNew.onsetScan(e):k==='ej'?electroNew.rockingScan(mode,e):k==='ef'?electroNew.nullScan(science.state(mode,0).E,e):k==='ed'?sweep*(science.state(mode,0).x0-.1)/.8:sweep
 const m=S?S.amount:e(6,7)+e(12,14)-2*e(22,24)
 const z=science.state((k==='eg'||k==='ei'||k==='el'||k==='em')?Math.round(m):mode,u)
 const fluid=['hf','hg','hh','hi'].includes(k),ice=k==='he',crit=k==='ic'
 const v=fluid?.91:z.v,top=-1.2+2*v
 const fill=ice?top-2*v*1.09*z.h/(1+.09*z.h):crit?-1.2+2*v*z.h:top
 const motion={left:(.5-z.a)*Math.PI/.75,right:(.5-z.b)*Math.PI/.75,selector:(1-m)*Math.PI/2,wheel:-u*1.5*Math.PI}
 if(['vd','xe','vf','vg'].includes(k))motion.line=-1.2+2.2*z.h
 else if(['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em','oa','ob','oc','xh'].includes(k)){}
 else if(k==='vc')motion.line=z.two?-1.2+2.2*z.h:-1.46
 else if(k==='va'||k==='vb'){} // fixed liquid surface and fixed trays
 else if(!fluid)motion.piston=top-.8
 else motion.rotor=-Math.PI*6*z.v
 if(k==='hf')motion.dose=2.11-1.88*u
 if(k==='hc'){const open=.45*Math.min(1,m);motion.catchL=-open;motion.catchR=open}
 if(ice)motion.core=[(top+fill)/2,top-fill]
 if(crit)motion.line=z.h>.001&&z.h<.999?fill:-1.46
 const f={u,m,z,top,fill,motion};if(k==='el')f.turns=electroNew.stirring(t,S);return special(k)?.adjust(k,f)??f
}
export function particle(k,i,T,f){
 if(lessonRig.layout[k])return lessonRig.tracer(k,i,T,f)
 if(quantumLayout[k])return quantumNew.tracer(k,i,T,f)
 if(['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em'].includes(k))return electroNew.tracer(k,i,T,f)
 const pt=stock(k,i,T,f)
 return special(k)?.tracer(k,i,T,f,pt)??pt
}
function stock(k,i,T,{top,fill,z}){
 if(['vd','xe','vf','vg','xh','oa','ob','oc'].includes(k)){
  const axis=rightCell(k)?2.292:-2.198
  const frozen=['vd','xe','vf'].includes(k),liquid=k==='vg',mag=k==='xh'
  const layer=frozen||liquid, h=layer?z.h:0
  const n=Math.round(80*h),bottom=i<n,j=bottom?i:i-n,N=bottom?n:80-n
  const fraction=((83*j)%N+.5)/N
  let color=2, size=1
  if(liquid){
   const c=bottom?z.low:z.high
   color=fraction<c[0]?2:fraction<c[0]+c[1]?1:0
  }else if(k==='oc'){
   if(i>=Math.round(80*z.h))return [axis,-1.62,0,2,0]
   color=i%2?0:2
  }else color=fraction<(frozen?(bottom?z.y:z.x):mag?(1+z.h)/2:k==='oa'?z.x:z.h)?0:2
  const split=-1.2+2.2*h,L=bottom?-1.2:split,H=bottom?split:1
  const pad=Math.min(.055,(H-L)/2)
  size=pad/.055
  if((bottom&&frozen)||mag){
   const row=Math.floor(j/8),column=j%4,back=Math.floor(j/4)%2,rows=Math.ceil(N/8)
   const height=(H-L)/rows
   return [axis+(column-1.5)*.36+(back?-.058:.058),mag?-.62+.15*row:L+(row+.5)*height,(back?-.226:.226),color,Math.min(size,height/.09,1.32)]
  }
  const r=Math.sqrt(.013+.535*((i*.61803398875+.025)%1)),q=2.399963*i+.6*Math.sin(T*.67+i*3.2)
  const depth=.5+.493*Math.sin(T*(k==='oc'?1.95:.655)+i*4.146)
  return [axis+r*Math.cos(q),L+pad+depth*(H-L-2*pad),r*Math.sin(q),color,size]
 }
 if(k==='va'||k==='vb'||k==='vc'){
  const angle=i*2.39996+.37*Math.sin(i*7.29+T),r=Math.sqrt(.015+.626*((i*.61803398875+.1)%1))
  if(k==='vb'){
   const up=i<40, q=((i+.29)*.61803398875+T*(up?.29:-.19))%1
   const y=-1.09+((q+1)%1)*2.40
   // Vapour uses centre holes. Downcomers are on the two sides.
   const side=i%2?1:-1, dx=up?((i%3)-1)*.34:side*.749,dz=up?(Math.floor(i/3)%3-1)*.32:.1
   return [-2.198+dx+.015*Math.cos(angle),y,dz+.012*Math.sin(angle),up?0:2,.83]
  }
  const phase=k==='va'?.5:z.two?z.h:0,count=k==='va'?40:Math.round(phase*80)
  const lower=i<count,level=-1.2+2.2*phase
  let lo=lower?-1.2:level,hi=lower?level:1
  const frac=k==='va'?(lower?z.x:z.y):(lower?z.y:z.x)
  // Stratify each phase independently. 83 is coprime to all group sizes 1..80.
  const n=lower?count:80-count
  const ink=(((lower?i:i-count)*(k==='va'?17:83))%n+.5)/n<frac
  const pad=Math.min(.063,(hi-lo)/2)
  const depth=.5+.49*Math.sin(i*4.23+T*(k==='va'&&!lower?1.88:.65))
  return [-2.198+r*Math.cos(angle),lo+pad+depth*(hi-lo-2*pad),r*Math.sin(angle),ink?0:2,Math.max(.001,pad/.063)]
 }
 const gas=k[0]==='i'||k==='hj'||k<'he', dense=k==='ic'&&i<Math.round(80*z.l)
 const low=k==='hh'?.61:k==='hg'||k==='hi'||k==='hf'?.28:.10
 const rad=Math.sqrt(low*low+(.84*.84-low*low)*(((i+.36)*.61803398875)%1))
 const a=i*2.39996+(gas?.66:.21)*Math.sin(i*3.7+T*1.13)+(gas?0:T*.39)
 const p=.5+.485*Math.sin(i*7.39+T*(dense?.75:gas?1.77:1.12))
 const lo=k==='ic'&&!dense?fill:-1.2,hi=dense||k==='he'?fill:top
 const ink=k==='ib'?i<80*z.x:dense||k==='hg'&&i<80*z.b||k==='hi'&&i%2
 if(k==='hg')return [(p-.5)*2.612,-.633+rad*Math.cos(a),rad*Math.sin(a),ink?0:2,1]
 const edge=Math.min(.04,(hi-lo)/2)
 return [(rigs[k]?.axis??-2.198)+rad*Math.cos(a),lo+edge+p*(hi-lo-2*edge),rad*Math.sin(a),ink?0:2,Math.max(.001,edge/.04)]
}
export function station(row,science){
 const [k,topic,model,title,en,sub,L,R,first,second,third,explain,ranges]=row
 const full=[0,0,0,10.44,6.32,16,10,1],front=[0,0,0,9.4,5.8,0,0,0]
 const dial=[1.98,.839,.6,5.1,2.8,0,0,0],cell=[-2.198,.12,0,4.1,5.95,-10,6,0],panel=[1.98,-.955,.75,4.85,2.0,0,0,0]
 if(rightCell(k)){dial[0]-=4.058;panel[0]-=4.058;cell[0]+=4.49;full[5]=-15}
 if(rigs[k])for(const [n,arr] of Object.entries({cell,dial,panel,full,front}))if(rigs[k][n])arr.splice(0,arr.length,...rigs[k][n])
 return {model,title,en,fig:topic.split('.').map(v=>v.padStart(2,'0')).join(' / '),duration:24,
 stops:lessonRig.layout[k]?lessonRig.stops[k]:quantumLayout[k]?quantumNew.stops[k]:k==='em'?electroNew.orderStops:k==='el'?electroNew.polarStops:k==='ek'?electroNew.onsetStops:k==='ej'?electroNew.rockingStops:k==='ei'?electroNew.glassStops:k==='eh'?electroNew.junctionStops:k==='eg'?electroNew.thermoStops:k==='ef'?electroNew.potStops:k==='ee'?electroNew.cloudStops:k==='ed'?electroNew.bridgeStops:[[0,'起点',first+'。'+explain],[3,'第一档',first+'。记下终点读数，比较两根指针的位置。'],[4,'刻度','双表均分 100 格。'+(rigs[k]?.vertical||['ha','hf','ic'].includes(k)?'上下':'左右')+'量程依次为'+ranges],[9,'第二档',second+'。沿同一进度再读一次，留意哪一项改变。'],[12,'复位','第二档回到起点。回放只用于对照，不代表实际过程可逆。'],[17,'第三档',third+'。对照前两次终点读数。'],[19,'比较',explain]],
 key:lessonRig.layout[k]?lessonRig.keys[k]:quantumLayout[k]?quantumNew.keys[k]:' I / II / III　'+[first,second,third].join(' · ')+'。点为示踪示意，时间轴不表示真实速率。',render(r,d,c){
 const film=c.mode==='film',lab=c.mode==='lab',t=film?c.time:lab&&k==='el'?c.clock:1.9+.74*Math.sin(.55*c.clock)
 const frame=sample(k,science,t,lab?c.S:null)
 for(const [key,b] of Object.entries(frame.motion)){
 if(key.startsWith('move'))r.at(key,...['X','Y','Z'].map(a=>key[4]===a?b:0))
 else if(key.startsWith('turnX')||key.startsWith('turnY'))r.at(key).rotation[key[4].toLowerCase()]=b
 else if(key.startsWith('planar')){
  const item=r.at(key,b[0],b[1]);item.rotation.z=b[2];item.scale.setScalar(b[3])
 }
 else if(key.startsWith('curve')){
  const item=r.at(key,b[2]??0);item.visible=b[0]>0;item.scale.set(b[0],b[1],b[0]?1:0)
 }
 else if(key.startsWith('coat'))r.at(key).scale.x=b
 else if(key==='dose')r.at(key).scale.y=b
 else if(key==='catchL'||key==='catchR')r.at(key,b)
 else if(key==='piston'||key==='line')r.at(key,0,b)
 else if(key==='core')r.at(key,0,b[0]).scale.y=b[1]
 else if(key==='rotor')r.at(key).rotation[k==='hg'?'x':'y']=b
 else r.at(key).rotation.z=b
 }
 for(let i=0;i<80;i++){const [x,y,z,j,radius]=particle(k,i,film?t:c.clock,frame);d.put([x,y,z],.073*radius,j,radius?1:0,1)}
 const view=film?pose(t,[0,full],[1,cell],[3,front],[4,dial],[5,dial],[6,panel],[7,panel],[8,front],[10,front],[12,panel],[14,panel],[15,cell],[16,cell],[17,front],[19,dial],[21,dial],[22,front],[24,full]):lab?front.slice():full.slice()
 return {view,phase:frame.u,v:frame.u,read:frame.z.read}
 }}
}
