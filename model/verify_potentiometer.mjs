// Run in the root with node model/verify_potentiometer.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EF} from './src/ef/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EF,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/potentiometer.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ef')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ef.json'))
assert.equal(film.length,577)
const instrument=station(row,EF)
let maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.U,1.70*u)
 close(z.delta,z.E-z.U)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXtap,7.6*u)
 close(f.motion.moveXpair,.625*m)
 close(-3.75*rig.parts.needle.rotation.z/Math.PI,f.connected*z.delta)
 const counts=[0,0]
 for(let i=0;i<80;i++){
  const p=particle('ef',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p
  if(!size)continue
  counts[color]++
  if(color===1){assert(Math.abs(x)<=3.80);close(y,-1.18);close(w,1.064)}
  else {assert.equal(color,0);close(x,1.89);close(w,.771);assert(y<=.82&&y>=-.532)}
 }
 assert(counts[1]>19)
 assert.equal(counts[0]===0,!z.delta||!f.connected)
}
for(let amount=0;amount<3;amount++){
 const E=[1.0186,1.10,.85][amount]
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('ef',EF,0,S)
  close(f.z.E,E)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const t=[3,9,17][amount]
 const f=sample('ef',EF,t)
 close(f.u,E/1.7)
 close(f.z.delta,0)
 assert(sample('ef',EF,t-2).motion.needle<0)
 assert(sample('ef',EF,t-1).motion.needle>0)
 for(const phase of [0,1]){
  const q=sample('ef',EF,0,{amount,phase})
  const drift=i=>particle('ef',i,.001,q).map((x,j)=>x-particle('ef',i,0,q)[j])
  assert(drift(10)[0]<0)
  assert(drift(24)[1]*q.z.delta<0)
 }
 console.log('Mode',amount+1,'null at',100*f.u,'cm, working flow on, detection flow off')
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ef',EF,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 if(t===23){close(f.connected,0);close(f.motion.needle,0)}
 check(f,t,film[i])
}

assert.equal(samples,3580*80)
console.log('PASS 7.5 potentiometer 3003 states, 577 reverse film frames, 4 calibrated parts and',samples,'tracers',{maxError})
