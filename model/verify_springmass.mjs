// Run in the root with node model/verify_springmass.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QC} from './src/qc/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QC,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/springmass.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qc')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qc.json'))
assert.equal(film.length,577)
const instrument=station(row,QC)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.U+z.T,.02)
 close(z.U,2*z.x*z.x)
 close(z.T,z.m*z.velocity**2/2)
 close(z.period,2*Math.PI*Math.sqrt(z.m/4))
 close(z.time,z.period*u)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  if(key.startsWith('curve')){
   close(obj.scale.x,value[0]);close(obj.scale.y,value[1])
   assert.equal(obj.visible,value[0]>0)
   if(value.length===3){assert(Math.abs(obj.userData.pivot.x-.487)<2e-8);close(obj.position.x-obj.userData.pivot.x,value[2])}
   if(filmFrame)value.forEach((v,j)=>close(v,filmFrame[0][key][j]))
   continue
  }
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXcart,23.87*z.x)
 close(-3.87+3.64*f.motion.curveSpring[0],-.23+f.motion.moveXcart)
 close(f.motion.moveXU/4.24*20,z.U*1000)
 close(f.motion.moveXT/4.24*20,z.T*1000)
 const lights=[0,0]
 for(let i=0;i<80;i++){
  const p=particle('qc',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(color===0)lights[i<40?0:1]++
  minGap=Math.min(minGap,w-r-.919,3.961-Math.abs(.487+f.motion.moveXcart)-.784)
 }
 assert.equal(lights[0]+lights[1],40)
 assert(Math.abs(lights[0]-40*z.a)<=.501)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qc',QC,0,S)
  close(f.z.m,2**amount)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const period=QC.state(amount,0).period
 for(const [q,x] of [[0,0],[.25,.1],[.5,0],[.75,-.1],[1,0]]){
  const f=sample('qc',QC,[1,7,14][amount]+q*period)
  close(f.z.x,x)
  if(x)close(f.z.T,0)
  else close(f.z.U,0)
 }
 console.log('kg',2**amount,'period (s)',period,'total energy 20 mJ')
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qc',QC,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 8.3 springmass 3003 states, 577 reverse film frames, 8 calibrated parts and',samples,'tracers',{minGap,maxError})
