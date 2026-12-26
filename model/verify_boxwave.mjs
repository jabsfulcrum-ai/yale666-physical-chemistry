// Run in the root with node model/verify_boxwave.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QB} from './src/qb/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QB,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/boxwave.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qb')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qb.json'))
assert.equal(film.length,577)
const instrument=station(row,QB)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.E*z.L**2,z.n**2)
 close(z.gap*z.L**2,(z.n+1)**2-z.n**2)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  if(key.startsWith('curve')){
   close(obj.scale.x,value[0]);close(obj.scale.y,value[1])
   assert.equal(obj.visible,value[0]>0)
   if(filmFrame)value.forEach((v,j)=>close(v,filmFrame[0][key][j]))
   continue
  }
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXwall,3.486*u)
 close(f.motion.moveXenergy/2.206*9,z.E)
 close(f.motion.moveXgap/2.206*7,z.gap)
 close(rig.parts['curvePsi'+z.n].scale.y,1/Math.sqrt(z.L))
 close(rig.parts['curveRho'+z.n].scale.y,1/z.L)
 let integral=0,nodes=0
 for(let i=0;i<80;i++){
  const p=particle('qb',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size,j=i%40
  if(j>36){if(i<40&&size>0)nodes++;continue}
  close(x,-3.367+3.486*z.L*j/36)
  const psi=Math.sqrt(2/z.L)*Math.sin(z.n*j*Math.PI/36)
  if(i<40)close((y-1.062)*Math.SQRT2/.704,psi)
  else{close((y+.492)*2/.71,psi**2);integral+=(y+.492)*2/.71*z.L/36}
  close(w,.823);minGap=Math.min(minGap,w-r-.697)
 }
 close(integral,1);assert.equal(nodes,z.n-1)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qb',QB,0,S)
  close(f.z.n,amount+1)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
 close(QB.state(amount,1).E*4,QB.state(amount,0).E)
 close(QB.state(amount,1).gap*4,QB.state(amount,0).gap)
 console.log('n=',amount+1,'normalized, internal nodes',amount,'width doubling factor 1/4 for both E, gap')
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qb',QB,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 8.2 boxwave 3003 states, 577 reverse film frames, 12 calibrated parts and',samples,'tracers',{minGap,maxError})
