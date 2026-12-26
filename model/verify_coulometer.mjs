// Run in the root with node model/verify_coulometer.mjs
import * as THREE from 'three'
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EA} from './src/ea/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EA,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/coulometer.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ea')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ea.json'))
assert.equal(film.length,577)
const instrument=station(row,EA)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,filmFrame){
 const {u,z,motion}=f
 const {ag,cu,Q}=z
 close(ag,Q/96485)
 close(2*cu,Q/96485)
 close(z.t,48242.5*u)
 close(z.Q,z.I*z.t)
 for(const [key,value] of Object.entries(f.motion)) {
  const obj=rig.parts[key]
  close(key.startsWith('coat')?obj.scale.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(.5-.75*rig.parts.left.rotation.z/Math.PI,ag)
 close(.5-.75*rig.parts.right.rotation.z/Math.PI,cu)
 rig.root.updateMatrixWorld(true)
 const bounds=[]
 for(const [el,axis,mole] of [['Ag',-2.72,ag],['Cu',2.72,cu]]){
  const [an,cat]=['P','N'].map(s=>new THREE.Box3().setFromObject(rig.parts['coat'+el+s]))
  close(an.min.x,axis-.81,.0001)
  close(cat.max.x,axis+.81,.0001)
  close(an.max.x,axis-.39-.30*mole,.0001)
  close(cat.min.x,axis+.69-.30*mole,.0001)
  close(cat.min.x-an.max.x,1.08,.0001)
  minGap=Math.min(minGap,an.min.y+1.41,cat.min.y+1.41,.471-an.max.y,.471-cat.max.y)
  bounds.push([an.max.x,cat.min.x])
 }
 for(let i=0;i<80;i++){
  const p=particle('ea',i,0,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,,size]=p,r=.0365*size
  if(i<70){
   const [lo,hi]=bounds[i<40?0:1]
   minGap=Math.min(minGap,x-lo-r,hi-x-r,y+1.308-r,.402-y-r,.41-Math.abs(w)-r)
  }else{
   minGap=Math.min(minGap,Math.abs(w-(i>=76?-.724:0))-r-(i>=76?.069:.059))
  }
 }
}
for(let amount=0;amount<3;amount++)for(let i=0;i<=1000;i++){
 const S={amount,phase:i/1000}
 const f=sample('ea',EA,0,S)
 close(f.z.Q,[48242.5,24121.25,96485][amount]*i/1000)
 instrument.render(rig,dot,{mode:'lab',clock:1,S})
 check(f)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ea',EA,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.1 coulometer 3003 states, 577 reverse film frames, 8 calibrated parts and',samples,'tracers',{minGap,maxError})
