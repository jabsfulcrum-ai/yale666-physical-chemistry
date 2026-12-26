// Run in the root with node model/verify_glassprobe.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EI} from './src/ei/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EI,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/glassprobe.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ei')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ei.json'))
assert.equal(film.length,577)
const instrument=station(row,EI)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.pH,2+8*u)
 close(z.E,59.16*Math.log10(10**(-z.pH)/10**(-z.inside)))
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXsample,3.3*u)
 close(f.motion.moveXinner,.341*m)
 if(Number.isInteger(m))close((f.motion.moveXpotential/3.3-.5)*1200,z.E)
 for(let i=0;i<80;i++){
  const p=particle('ei',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  const radius=Math.hypot(x+1.385,y+.746,w),outer=i%2===0
  assert.equal(color,outer?2:0)
  minGap=Math.min(minGap,(outer?1:-1)*(radius-.606)-r,.05-y-r,1.546+y-r,1.724-Math.hypot(x+2.172,w)-r)
 }
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('ei',EI,0,S)
  close(f.z.inside,1+3*amount)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('ei',EI,0,{amount,phase:1})
 close(f.z.E,[-532.44,-354.96,-177.48][amount])
 close((f.z.E-EI.state(amount,0).E)/8,-59.16)
 if(amount>0)close(EI.state(amount,(f.z.inside-2)/8).E,0)
 console.log('Mode',amount+1,'Em(mV) at sample pH 10',f.z.E)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ei',EI,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.8 glassprobe 3003 states, 577 reverse film frames, 5 calibrated parts and',samples,'tracers',{minGap,maxError})
