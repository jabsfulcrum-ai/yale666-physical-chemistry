// Run in the root with node model/verify_orbitalpair.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QF} from './src/qf/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QF,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/orbitalpair.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qf')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qf.json'))
assert.equal(film.length,577)
const instrument=station(row,QF)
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
  const p=particle('qf',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  lights.push(p)
 }
 close(z.x,8*u-4)
 close(w.moveXslice,4.32*u);close(w.moveYadd,1.442*z.plus);close(w.moveYsub,1.442*z.minus)
 close(z.plus*Math.sqrt(2*(1+z.S)),z.A+z.B)
 close(z.minus*Math.sqrt(2*(1-z.S)),z.A-z.B)
 close(z.rhoPlus,z.plus**2);close(z.rhoMinus,z.minus**2)
 const mirrored=QF.state(m,1-u)
 close(mirrored.plus,z.plus);close(mirrored.minus,-z.minus)
 for(const [j,y] of [z.plus,z.minus].entries()){
  assert(Math.abs(y)<.8)
  const dots=lights.slice(40*j,40*j+40).filter(p=>p[3]===0)
  assert(Math.abs(dots.length-Math.abs(y)/.04)<=.501)
  assert(dots.every(p=>(p[1]-.684)*y>0))
 }
 for(let j=0;j<3;j++)close(w['curvePair'+j][0],m===j?1:0)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qf',QF,0,S)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qf',QF,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert.equal(samples,3580*80)
console.log('PASS 8.6 orbitalpair 3003 states, 577 reverse film frames,',Object.keys(film[0][0]).length,'calibrated parts and',samples,'tracers',{maxError})
for(let m=0;m<3;m++){
 const z=QF.state(m,.5)
 assert(z.plus>.094);close(z.minus,0)
 console.log('R',z.R,'overlap',z.S,'midpoint',z.plus,z.minus)
}
