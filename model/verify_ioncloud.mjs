// Run in the root with node model/verify_ioncloud.mjs
import * as THREE from 'three'
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EE} from './src/ee/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EE,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/ioncloud.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ee')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ee.json'))
assert.equal(film.length,577)
const instrument=station(row,EE)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z}=f
 close(z.I,.015*u*u)
 close(z.lg,-.509*Math.sqrt(z.I)*z.product)
 close(z.gamma,10**z.lg)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(.02*(.5-.75*rig.parts.left.rotation.z/Math.PI),z.I)
 close(.5-.75*rig.parts.right.rotation.z/Math.PI,z.gamma)
 for(let i=0;i<80;i++){
  const p=particle('ee',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(!u)close(size,0)
  if(!size)continue
  assert.equal(color,i%2?0:2)
  const sep=Math.hypot(x,y-.487,w)
  minGap=Math.min(minGap,sep-.305-r,1.53-sep-r)
 }
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('ee',EE,0,S)
  close(f.z.molality*[1,3,4][amount],f.z.I)
  close(f.z.product,[1,2,4][amount])
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('ee',EE,0,{amount,phase:1}),near=[0,0]
 const inner=new Set(),outer=new Set()
 for(let j=0;j<576;j++)for(let i=0;i<80;i++) {
  const [x,y,w]=particle('ee',i,j/24,f),r=Math.hypot(x,y-.487,w)
  if(r<.8){near[i%2]++;inner.add(i)}
  if(r>1.16)outer.add(i)
 }
 assert(near[0]>near[1])
 assert.equal(outer.size,80)
 assert(inner.size>=40)
 console.log('Mode',amount+1,'gamma',f.z.gamma,'mean near -/+',near.map(x=>x/576),'passing inside/outside',inner.size,outer.size)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ee',EE,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.4 ioncloud 3003 states, 577 reverse film frames, 5 calibrated parts and',samples,'tracers',{minGap,maxError})
