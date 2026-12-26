// Run in the root with node model/verify_eigenmeter.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QA} from './src/qa/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QA,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/eigenmeter.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qa')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qa.json'))
assert.equal(film.length,577)
const instrument=station(row,QA)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.theta,Math.PI*u/2)
 close(z.p1+z.p2,1)
 close(z.mean,1+3*Math.sin(z.theta)**2)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXamp,2.394*Math.cos(z.theta))
 close(f.motion.moveYamp,2.394*Math.sin(z.theta))
 close(f.motion.moveXp1/2.624,z.p1)
 close(f.motion.moveXp2/2.624,z.p2)
 close(f.motion.moveXmean*3/3.105+1,z.mean)
 close(f.motion.phase,m*Math.PI/2)
 const lights=[0,0,0,0]
 for(let i=0;i<80;i++){
  const p=particle('qa',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(color===0)lights[i<32?0:i<64?1:i<72?2:3]++
  minGap=Math.min(minGap,w-r-(i<64?.881:.942))
 }
 close(lights[0]+lights[1],32)
 close(lights[2]+lights[3],8)
 assert([0,8].includes(lights[2]))
 if(u===0)assert.equal(lights[2],8)
 if(u===1)assert.equal(lights[3],8)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qa',QA,0,S)
  close(f.z.mean,QA.state(0,S.phase).mean)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('qa',QA,[2,9,17][amount])
 close(f.z.mean,2.5)
 close(f.z.p1,.5)
 close(f.z.p2,.5)
 close(f.z.phi,amount*Math.PI/2)
 console.log('Phase',f.z.phi,'equal weights and mean',f.z.mean)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qa',QA,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 8.1 eigenmeter 3003 states, 577 reverse film frames, 9 calibrated parts and',samples,'tracers',{minGap,maxError})
