// Run in the root with node model/verify_thermocell.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EG} from './src/eg/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EG,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/thermocell.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='eg')
const film=JSON.parse(fs.readFileSync('artifacts/bench/eg.json'))
assert.equal(film.length,577)
const instrument=station(row,EG)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.T,288.15+20*u)
 close(z.E,1.136+z.slope*(z.T-298.15))
 close(z.Q,96.485*z.T*z.slope)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXtemp,2.882*u)
 close(Math.tan(f.motion.slope)*1.441*.0006,(m-1)*.000595)
 if(Number.isInteger(m))close(f.motion.moveYemf*.006+1.136,z.E)
 for(let i=0;i<80;i++){
  const p=particle('eg',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  assert(size>0)
  if(i===0){
   close(x,.804+f.motion.moveXtemp);close(y,.684+f.motion.moveYemf);assert.equal(color,0)
  }else if(i<28)close(y-.684,(x-2.245)*Math.tan(f.motion.slope))
  else {
   const radial=Math.hypot(x+2.31,w)
   minGap=Math.min(minGap,radial-r-.865,1.55-radial-r,y+1.49-r,.939-y-r,Math.hypot(x+3.565,w-.481)-r-.114)
  }
 }
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('eg',EG,0,S)
  close(f.z.slope,(amount-1)*.000595)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const state=EG.state(amount,.5)
 close(state.E,1.136)
 close(state.T,298.15)
 close((EG.state(amount,1).E-EG.state(amount,0).E)/20,state.slope)
 close(Math.round(state.Q*10)/10,(amount-1)*17.1)
 console.log('Mode',amount+1,'at 298.15 K, E(V)',state.E,'Q(kJ/mol)',state.Q)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('eg',EG,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.6 thermocell 3003 states, 577 reverse film frames, 5 calibrated parts and',samples,'tracers',{minGap,maxError})
