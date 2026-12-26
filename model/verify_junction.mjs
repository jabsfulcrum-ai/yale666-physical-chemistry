// Run in the root with node model/verify_junction.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EH} from './src/eh/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EH,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/junction.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='eh')
const film=JSON.parse(fs.readFileSync('artifacts/bench/eh.json'))
assert.equal(film.length,577)
const instrument=station(row,EH)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.ratio,Math.pow(10,-u))
 close(z.E,(1-2*z.t)*8.314*298.15/96.485*u*Math.log(10))
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXactivity,2.726*z.ratio)
 close(f.motion.moveYoffset,.385*z.E)
 for(let i=0;i<80;i++){
  const p=particle('eh',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  assert.equal(color,i%2===0?0:2)
  minGap=Math.min(minGap,2.818-Math.abs(x+1.115)-r,.824-Math.abs(y-.301)-r,.562+w-r,.57-w-r)
 }
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('eh',EH,0,S)
  close(f.z.t,.47+.03*amount)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 const f=sample('eh',EH,0,{amount,phase:1})
 const x=(i,t)=>particle('eh',i,t,f)[0]
 close(x(0,0)-x(1,0),.256*(1-amount))
 close(x(0,.1)-x(0,0),x(1,.1)-x(1,0))
 assert(x(0,.1)<x(0,0))
 close(f.z.E,(1-amount)*3.54937570061)
 console.log('Mode',amount+1,'E(mV)',f.z.E,'same direction, equal steady tracer velocity')
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('eh',EH,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.7 junction 3003 states, 577 reverse film frames, 4 calibrated parts and',samples,'tracers',{minGap,maxError})
