// Run in the root with node model/verify_dischargeorder.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EM} from './src/em/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EM,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/dischargeorder.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='em')
const film=JSON.parse(fs.readFileSync('artifacts/bench/em.json'))
assert.equal(film.length,577)
const instrument=station(row,EM)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.EH,-.02958*Math.log10(1.01325/(10**(-2*z.pH)))-.7*u)
 close(z.EZn,-.762)
 close(z.gap,z.EH-z.EZn)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 if(Number.isInteger(m))close(f.motion.moveYhydrogen/3.12-1.2,z.EH)
 const winner=Math.abs(z.EH+.762)<1e-12?0:z.EH>-.762?-1:1
 close(f.motion.moveXchoice,.726*winner)
 assert.equal(z.winner,winner===0?'并列':winner<0?'H₂':'Zn')
 const lights=[0,0]
 for(let i=0;i<80;i++){
  const p=particle('em',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  close(Math.hypot(Math.abs(x)-2.782,y-.633),1.138)
  if(color===0)lights[x<0?0:1]++
  minGap=Math.min(minGap,w-r-.849)
 }
 assert.deepEqual(lights,winner<0?[40,0]:winner>0?[0,40]:[40,40])
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('em',EM,0,S)
  close(f.z.pH,5+amount)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('em',EM,[2,8,16][amount])
 close(f.z.gap,0)
 assert.equal(f.z.winner,'并列')
 assert.equal(EM.state(amount,f.u-.0001).winner,'H₂')
 assert.equal(EM.state(amount,f.u+.0001).winner,'Zn')
 console.log('pH',amount+5,'tie eta',f.z.eta,'EH at eta .7 V',EM.state(amount,1).EH)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('em',EM,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.12 dischargeorder 3003 states, 577 reverse film frames, 4 calibrated parts and',samples,'tracers',{minGap,maxError})
