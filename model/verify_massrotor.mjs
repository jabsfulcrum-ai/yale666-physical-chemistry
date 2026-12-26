// Run in the root with node model/verify_massrotor.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QD} from './src/qd/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QD,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/massrotor.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qd')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qd.json'))
assert.equal(film.length,577)
const instrument=station(row,QD)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f,w=f.motion
 for(const [key,value] of Object.entries(w)){
  const obj=rig.parts[key],p=obj.userData.pivot
  if(key.startsWith('curve')){
   close(obj.scale.x,value[0]);close(obj.scale.y,value[1]);assert.equal(obj.visible,value[0]>0)
   if(value.length===3)close(obj.position.x-p.x,value[2])
  }else if(key.startsWith('planar')){
   close(obj.position.x-p.x,value[0]);close(obj.position.y-p.y,value[1]);close(obj.rotation.z,value[2]);close(obj.scale.x,value[3])
  }else if(key.startsWith('move')){
   const axis=key[4].toLowerCase();close(obj.position[axis]-p[axis],value)
  }else close(obj.rotation[key.startsWith('turn')?key[4].toLowerCase():'z'],value)
  if(filmFrame){
   if(Array.isArray(value))value.forEach((v,j)=>close(v,filmFrame[0][key][j]))
   else close(filmFrame[0][key],value)
  }
 }
 const lights=[]
 for(let i=0;i<80;i++){
  const p=particle('qd',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  lights.push(p)
 }
 const [a,b]=[w.planarSilver,w.planarCopper],mass=2**m
 close(Math.hypot(a[0]-b[0],a[1]-b[1]),2.249)
 for(let j=0;j<2;j++){
  close(a[j]+mass*b[j],0)
  close((a[j]+b[j])/2,w.planarBeam[j])
 }
 close(b[3]**3,mass)
 close(w.moveXbalance/2.326,mass/(1+mass))
 close(z.I,z.r1**2+z.m2*z.r2**2)
 close(z.mu,z.I)
 if(Number.isInteger(m))close(z.r1,w.moveXbalance/2.326)
 assert.equal(lights.filter(p=>p[3]===0).length,40)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qd',QD,0,S)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qd',QD,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert.equal(samples,3580*80)
console.log('PASS 8.4 massrotor 3003 states, 577 reverse film frames,',Object.keys(film[0][0]).length,'calibrated parts and',samples,'tracers',{maxError})
