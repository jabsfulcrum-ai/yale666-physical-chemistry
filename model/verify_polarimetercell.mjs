// Run in the root with node model/verify_polarimetercell.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EL} from './src/el/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EL,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/polarimetercell.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='el')
const film=JSON.parse(fs.readFileSync('artifacts/bench/el.json'))
assert.equal(film.length,577)
const instrument=station(row,EL)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.J,9*u)
 close(z.eta+z.E,-.762)
 close(z.f,10**(-z.eta/.02958))
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:key==='turnYpaddle'?obj.rotation.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXcurrent,2.333*u)
 close(f.motion.moveYvolts/1.855*.035-.795,z.E)
 let activity=0
 for(let i=0;i<80;i++){
  const p=particle('el',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(i<26){
   close((y+.232)*.035/1.855-.795,-.762+.02958*Math.log10(1-(x+3.524)/2.333*9/z.lim))
   if(!i)close(y+.232,f.motion.moveYvolts)
  }else{
   const d=Math.hypot(x-.932,w)
   minGap=Math.min(minGap,1.809-x-r,x-.055-r,.501-y-r,y+1.149-r,d-.066-r,1.348-d-r)
   if(i>=50)activity+=(size/1.208)**3
  }
 }
 close(activity/30,z.f)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('el',EL,1,S)
  close(f.z.lim,[10,15,25][amount])
  close(f.motion.turnYpaddle,2*Math.PI*(48/53)*amount)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('el',EL,0,{amount,phase:1})
 close(f.z.f,[.1,.4,.64][amount])
 close(EL.state(amount,0).eta,0)
 console.log('Mode',amount+1,'J=9, f, E, eta (V)',f.z.f,f.z.E,f.z.eta)
}
close(film[576][0].turnYpaddle,48*Math.PI)
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('el',EL,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.11 polarimetercell 3003 states, 577 reverse film frames, 5 calibrated parts and',samples,'tracers',{minGap,maxError})
