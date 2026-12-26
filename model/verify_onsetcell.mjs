// Run in the root with node model/verify_onsetcell.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EK} from './src/ek/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EK,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/onsetcell.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ek')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ek.json'))
assert.equal(film.length,577)
const instrument=station(row,EK)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.V,2.5*u)
 close(z.I,Math.min(60,Math.max(0,(2500*u-1670)/z.R)))
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveYtap,2.145*u)
 close(60*(.5-.75*rig.parts.right.rotation.z/Math.PI),z.I)
 const gas=[0,0]
 for(let i=0;i<80;i++){
  const p=particle('ek',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  assert.equal(color,2)
  if(z.I===0)assert.equal(r,0)
  if(!size)continue
  const sg=i%3===0?-1:1
  gas[sg===-1?0:1]+=size**3
  minGap=Math.min(minGap,.505-Math.hypot(x-.811*sg,w)-r,.737-y-r,y+1.286-r,w-.082-r)
 }
 close(gas[0]*2,gas[1])
 if(z.I>0)assert(gas[0]>0)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('ek',EK,0,S)
  close(f.z.R,[5,10,20][amount])
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('ek',EK,0,{amount,phase:1})
 close(f.z.I,[60,60,41.5][amount])
 assert.equal(EK.state(amount,.668).I,0)
 console.log('Mode',amount+1,'mA at 2.50 V',f.z.I,'H2:O2=2:1 when evolving')
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ek',EK,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.10 onsetcell 3003 states, 577 reverse film frames, 4 calibrated parts and',samples,'tracers',{minGap,maxError})
