// Run in the root with node model/verify_linebench.mjs
import {build} from 'esbuild'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {outputFiles}=await build({stdin:{contents:"export {sample,particle,station} from './runtime/series';export {QG} from './src/qg/science';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,station,QG,ExplodedViewController}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const g=fs.readFileSync('assets/glb/linebench.glb')
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const {scene}=await loader.parseAsync(g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength),'')
const rig=new ExplodedViewController(scene)
const row=JSON.parse(fs.readFileSync('model/series.json')).find(r=>r[0]==='qg')
const film=JSON.parse(fs.readFileSync('artifacts/bench/qg.json'))
assert.equal(film.length,577)
const instrument=station(row,QG)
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
  const p=particle('qg',i,T,f)
  if(filmFrame)p.forEach((x,j)=>close(x,filmFrame[1][i][j]))
  lights.push(p)
 }
 close(z.J,1+Math.round(7*u));close(z.J2-z.J,m===1?-1:1)
 close(z.wn,[20*(z.J+1),3000-20*z.J,3000+20*(z.J+1)][m])
 close(w.moveYlevel/1.592,(z.J-1)/7)
 close(w.moveXline/5.173*(m?400:200)+(m?2800:0),z.wn)
 close(w.curveIR[0],m?1:0);close(w.curveRot[0],m?0:1)
 if(m)assert(z.wn!==3000)
 assert.equal(lights.filter(p=>p[3]===0).length,10)
 for(const p of lights.filter(p=>p[3]===0))close(p[1],-1.668+w.moveYlevel)
}
for(let amount=0;amount<3;amount++){
 for(let i=0;i<=1000;i++){
  const S={amount,phase:i/1000}
  const f=sample('qg',QG,0,S)
  instrument.render(rig,dot,{mode:'lab',clock:1,S})
  check(f,1)
 }
}
for(let i=576;i>=0;i--){
 const t=i/24
 const f=sample('qg',QG,t)
 instrument.render(rig,dot,{mode:'film',time:t})
 check(f,t,film[i])
}
assert.equal(samples,3580*80)
console.log('PASS 8.7 linebench 3003 states, 577 reverse film frames,',Object.keys(film[0][0]).length,'calibrated parts and',samples,'tracers',{maxError})
for(let m=0;m<3;m++){
 const lines=Array.from({length:8},(_,i)=>QG.state(m,i/7).wn)
 for(let i=1;i<8;i++)close(lines[i]-lines[i-1],m===1?-20:20)
 console.log('mode',m,'cm^-1',lines.join(' '))
}
close(3000+2*10-QG.state(1,0).wn,40)
