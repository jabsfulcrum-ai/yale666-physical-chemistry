// Run in the root with node model/verify_acbridge.mjs
import * as THREE from 'three'
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {ED} from './src/ed/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,ED,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/acbridge.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ed')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ed.json'))
assert.equal(film.length,577)
const instrument=station(row,ED)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,motion}=f
 close(z.x,.1+.8*u)
 close(z.R*z.x0,100*(1-z.x0))
 close(z.delta,z.x-z.x0)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(.5-.75*rig.parts.left.rotation.z/Math.PI,z.x)
 close(-1.5*rig.parts.right.rotation.z/Math.PI,z.delta)
 close((rig.parts.moveXcontact.position.x+3.746)/4.54,z.x,.00001)
 const counts=[0,0,0]
 for(let i=0;i<80;i++){
  const p=particle('ed',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(!size||i===79)continue
  counts[color]++
  minGap=Math.min(minGap,.4835-Math.abs(x-2.868)-r,.8-y-r,y+1.25-r,.886-Math.hypot(x-2.868,w)-r)
 }
 assert.deepEqual(counts,z.R===100?[0,0,0]:z.R===326?[8,0,4]:[32,0,32])
}
for(let amount=0;amount<3;amount++)for(let i=0;i<=1000;i++){
 const S={amount,phase:i/1000}
 const f=sample('ed',ED,0,S)
 const T=i/1000
 instrument.render(rig,dot,{mode:'lab',clock:T,S})
 check(f,T)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ed',ED,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
 if([3,9,17].includes(t))close(f.z.delta,0)
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.3 acbridge 3003 states, 577 reverse film frames, 6 calibrated parts and',samples,'tracers',{minGap,maxError})
