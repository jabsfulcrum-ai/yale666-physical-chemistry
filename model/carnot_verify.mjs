// Validate the shipped Meshopt geometry, deterministic seeking and thermodynamic agreement.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {build} from 'esbuild'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const test=await build({
 stdin:{contents:"export {carnot} from './runtime/carnot';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},
 write:false,bundle:true,platform:'node',format:'esm',define:{__CATALOG__:'{}'}
})
const {carnot,ExplodedViewController:Rig}=await import('data:text/javascript;base64,'+Buffer.from(test.outputFiles[0].contents).toString('base64'))
const {gas}=vm.runInNewContext(fs.readFileSync('src/cn/science.js','utf8')+'; CN')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const data=fs.readFileSync('assets/glb/carnot.glb')
const {scene}=await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const rig=new Rig(scene)
const names=Object.keys(rig.parts)
assert.deepEqual(names.sort(),['cold','frame','hot','jacket','liner','piston'])
let tris=0,draws=0
scene.traverse(o=>{if(o.isMesh){draws++;tris+=o.geometry.index.count/3}})
const v=new T.Vector3()
function vertices(part,fn){
 rig.parts[part].traverse(o=>{
  if(!o.isMesh)return
  const p=o.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
   fn(v.x,Math.hypot(v.y,v.z),o.material.name)
  }
 })
}
let heatFace=Infinity,base=-Infinity,maxPad=-Infinity,coldPad=-Infinity
vertices('frame',(x,r,m)=>{
 if(m==='Bronze'&&x<-2.4&&r<1.01){heatFace=Math.min(heatFace,x);base=Math.max(base,x)}
})
vertices('hot',x=>maxPad=Math.max(maxPad,x))
vertices('cold',x=>coldPad=Math.max(coldPad,x))
let front=Infinity,retainer=-Infinity,rodRadius=0,sealRadius=0
vertices('piston',(x,r,m)=>{
 front=Math.min(front,x)
 if(x<0&&r>.22)retainer=Math.max(retainer,x)
 if(m==='Chrome')rodRadius=Math.max(rodRadius,r)
 if(m==='Rubber')sealRadius=Math.max(sealRadius,r)
})
let liner=Infinity
vertices('liner',(x,r)=>liner=Math.min(liner,r))
assert(sealRadius<liner&&liner-sealRadius<.003)
assert(rodRadius<.217&&rodRadius>.212)
const report={bytes:data.length,tris,draws,names,sealGap:liner-sealRadius,wiperGap:.217-rodRadius}
const abs=Math.abs
let maxV=0,maxT=0,maxPosition=0,maxContact=0,minGap=1,particleChecks=0
const points=[]
const d={put(p,r){points.push([...p,r/2])}}
function sample(mode,t){
 points.length=0
 rig.reset()
 const q=carnot.render(rig,d,{mode,time:t,S:{phase:t},clock:t})
 rig.root.updateMatrixWorld(true)
 const {V,T,phase,hot,cold,x}=q
 const ref=gas(phase)
 maxV=Math.max(maxV,abs(V-ref.V))
 maxT=Math.max(maxT,abs(T-ref.T))
 assert(q.view.every(Number.isFinite))
 const dx=rig.parts.piston.position.x+1.05
 const h=rig.parts.hot.position.x+3.35,c=rig.parts.cold.position.x+3.35
 maxPosition=Math.max(maxPosition,abs(front+dx-x),abs(base+2.5))
 minGap=Math.min(minGap,2.096-retainer-dx)
 maxContact=Math.max(maxContact,abs(heatFace-maxPad-h-.57*(1-hot)),abs(heatFace-coldPad-c-.57*(1-cold)))
 assert(!(hot*cold))
 if(phase%1>0){
  assert.equal(hot,+(phase<1))
  assert.equal(cold,+(phase>2&&phase<3))
 }
 if(mode==='lab'||mode==='film'&&t>=4&&t<=22)assert.equal(points.length,106)
 for(const [px,y,z,r] of points){
  particleChecks++
  assert(px-r>base&&px+r<front+dx&&Math.hypot(y,z)+r<liner)
 }
 return JSON.stringify([q,points,names.map(n=>[rig.parts[n].visible,rig.parts[n].position.toArray()])])
}
for(let i=0;i<=4000;i++)sample('lab',i/1000)
for(let i=0;i<=1440;i++)sample('film',i/60)
for(const mode of ['room','catalog','poster'])sample(mode,5)
for(const [t] of carnot.stops){
 const a=sample('film',t)
 sample('film',23.17-t)
 assert.equal(a,sample('film',t))
}
assert(maxV<1e-10&&maxT<1e-10&&maxPosition<.0003&&maxContact<.0003&&minGap>.01)
Object.assign(report,{labSamples:4001,filmSamples:1441,seeks:carnot.stops.length,maxV,maxT,maxPosition,maxContact,minGap,particleChecks})
const {data:alpha,info}=await sharp('artifacts/bench/carnot.png').extractChannel('alpha').raw().toBuffer({resolveWithObject:true})
const {width:w,height:h}=info
let L=w,R=0,U=h,D=0
for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(alpha[y*w+x]>8){L=Math.min(L,x);R=Math.max(R,x);U=Math.min(U,y);D=Math.max(D,y)}
report.cover={w,h,left:L,right:w-1-R,top:U,bottom:h-1-D}
assert(Math.min(L,w-1-R,U,h-1-D)>30)
fs.writeFileSync('artifacts/carnot-runtime.json',JSON.stringify(report,null,2)+'\n')
console.log(report)
