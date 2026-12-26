// Run in the root with node model/verify_rockingcell.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {EJ} from './src/ej/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,EJ,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/rockingcell.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='ej')
const film=JSON.parse(fs.readFileSync('artifacts/bench/ej.json'))
assert.equal(film.length,577)
const instrument=station(row,EJ)
let minGap=Infinity,maxError=0,samples=0
const close=(x,y,eps=1e-9)=>{const delta=Math.abs(x-y);assert(delta<eps,[x,y,delta].join(' '));maxError=Math.max(delta,maxError)}
const dot={put(p,d,j,on){assert(p.every(Number.isFinite));assert(j===0||j===1||j===2);assert(on===0||on===1);samples++}}
function check(f,T,filmFrame){
 const {u,z,m}=f
 close(z.f,z.b)
 close(z.a+z.b,1)
 for(const [key,value] of Object.entries(f.motion)){
  const obj=rig.parts[key]
  close(key.startsWith('moveX')?obj.position.x-obj.userData.pivot.x:key.startsWith('moveY')?obj.position.y-obj.userData.pivot.y:obj.rotation.z,value)
  if(filmFrame)close(filmFrame[0][key],value)
 }
 close(f.motion.moveXshare,3.826*z.f)
 const inRow=Array(5).fill(Infinity)
 for(let i=0;i<80;i++){
  const p=particle('ej',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  const [x,y,w,color,size]=p,r=.0365*size
  if(i>=40&&i<55){
   assert.equal(color,1);close(y,2.194);close(w,.176);assert(Math.abs(x)<=3.718)
  }else{
   assert.equal(color,0)
   minGap=Math.min(minGap,3.627-Math.abs(x)-r,.2095-.127-r)
   if(i>=55){assert(x<-.9);continue}
   if(z.f===0)assert(x<-.95)
   if(z.f===1)assert(x>.95)
   minGap=Math.min(minGap,inRow[i%5]-x-2*r)
   inRow[i%5]=x
   close(y,-.422+.419*(i%5))
  }
 }
}
for(let amount=0;amount<3;amount++){
 const last=Array(40)
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('ej',EJ,0,S)
  const right=[S.phase,1-S.phase,Math.sin(S.phase*Math.PI)**2][amount]
  close(f.z.f,right)
  close(f.z.dq,96.485*(right-(amount===1?1:0)))
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
  for(let k=0;k<40;k++){
   const x=particle('ej',k,0,f)[0]
   if(i>0)assert((x-last[k])*(amount===1||amount===2&&i>500?-1:1)>=-1e-10)
   last[k]=x
  }
 }
 console.log('Mode',amount+1,'net at u=1 (C)',EJ.state(amount,1).dq)
}
for(const [t,right] of [[0,0],[3,1],[6.5,1],[9,0],[13,0],[17,1],[20,0],[24,0]])close(sample('ej',EJ,t).z.f,right)
for(const [k,v] of Object.entries(film[0][0])) close(v,film[576][0][k])
film[0][1].forEach((point,i)=>point.forEach((v,j)=>close(v,film[576][1][i][j])))
for(const [amount,phase,sg] of [[0,.15,1],[1,.15,-1],[2,.25,1],[2,.75,-1]]){
 const read=p=>particle('ej',45,0,sample('ej',EJ,0,{amount,phase:p}))[0]
 assert((read(phase+.0001)-read(phase))*sg>0)
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('ej',EJ,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert(minGap>0,minGap)
assert.equal(samples,3580*80)
console.log('PASS 7.9 rockingcell 3003 states, 577 reverse film frames, 3 calibrated parts and',samples,'tracers',{minGap,maxError})
