// Run in the root with node model/verify_hittorf.mjs
import * as THREE from 'three'
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EB} from './src/eb/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EB,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/hittorf.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='eb')
const film=JSON.parse(fs.readFileSync('artifacts/bench/eb.json'))
assert.equal(film.length,577)
const instrument=station(row,EB)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,filmFrame){
 const {u,z,motion}=f
 const {cat,an,mid,t,q}=z
 close(cat+an+mid,18-q)
 close(cat-6,-q*(1-t))
 close(an-6,-q*t)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(6*(.5-.75*rig.parts.left.rotation.z/Math.PI),cat)
 close(6*(.5-.75*rig.parts.right.rotation.z/Math.PI),an)
 const counts=[[0,0,0],[0,0,0]]
 for(let i=0;i<80;i++){
  const p=particle('eb',i,0,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(!size)continue
  assert(i<36)
  counts[i<18?0:1][x< -1.125?0:x<1.125?1:2]++
  minGap=Math.min(minGap,3.425-Math.abs(x)-r,.774-Math.hypot(y-.522,w)-r)
 }
 if(u===0||u===1)for(const ions of counts)assert.deepEqual(ions,[cat,mid,an])
}
for(let amount=0;amount<3;amount++)for(let i=0;i<=1000;i++){
 const S={amount,phase:i/1000}
 const f=sample('eb',EB,0,S)
 close(f.z.q,4*i/1000)
 close(f.z.t,[.75,.5,.25][amount])
 const p=particle('eb',9,0,f),n=particle('eb',27,0,f)
 close(.1875-p[0],.375*f.z.t*f.z.q)
 close(n[0]+.1875,.375*(1-f.z.t)*f.z.q)
 instrument.render(rig,dot,{mode:'lab',clock:1,S})
 check(f)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('eb',EB,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.2 hittorf 3003 states, 577 reverse film frames, 6 calibrated parts and',samples,'tracers',{minGap,maxError})
