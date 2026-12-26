// Validate the shipped Meshopt geometry, deterministic seeking and thermodynamic agreement.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {build} from 'esbuild'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const test=await build({
 stdin:{contents:"export {entropy} from './runtime/entropy';export {ExplodedViewController} from './runtime/system'",resolveDir:process.cwd()},
 write:false,bundle:true,platform:'node',format:'esm',define:{__GRAINS__:"{}",__CATALOG__:'{}'}
})
const {entropy,ExplodedViewController:Rig}=await import('data:text/javascript;base64,'+Buffer.from(test.outputFiles[0].contents).toString('base64'))
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const data=fs.readFileSync('assets/glb/entropy.glb')
const {scene}=await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const rig=new Rig(scene)
const names=Object.keys(rig.parts)
const EN=vm.runInNewContext(fs.readFileSync('src/en/science.js','utf8').replace('export const','const')+';EN')
const near=(a,b,tol=1e-8)=>assert(Math.abs(a-b)<tol,[a,b])
assert.deepEqual(names.sort(),['bridge','frame','left','right','shield'])
let tris=0,draws=0
scene.traverse(o=>{if(o.isMesh){draws++;tris+=o.geometry.index.count/3}})
const p=rig.parts, d={put(){}}
const bounds=part=>new T.Box3().setFromObject(p[part],true)
let shoe=bounds('bridge').min.y
near(shoe,.48,.0002)
for(const sign of [-1,1]){
 const hit=new T.Raycaster(new T.Vector3(.74*sign,1,0),new T.Vector3(0,-1,0)).intersectObject(p.frame,true)[0]
 near(hit.point.y,shoe,.0003)
}
const render=(t,opts={})=>{const state=entropy.render(rig,d,{mode:'film',time:t,clock:0,...opts});scene.updateMatrixWorld(true);return state}
const frames=[]
for(let i=0;i<=504;i++){
 const t=i/24,s=render(t)
 near(s.A+s.B,750)
 near(s.q,(450-s.A)*100)
 near(p.bridge.position.y,.48+s.gap,1e-6)
 near(p.left.rotation.z,(400-s.A)*Math.PI/225)
 near(p.right.rotation.z,(400-s.B)*Math.PI/225)
 assert(s.gap>=0&&(s.q===0||s.gap===0))
 assert(s.total+1e-9>=(frames.at(-1)?.total||0))
 assert(s.view.every(Number.isFinite))
 frames.push(s)
}
for(let i=504;i>=0;i--)assert.deepEqual(render(i/24),frames[i])
near(frames[276].q,3750);near(frames.at(-1).total,100*Math.log(25/24))
let samples=0
for(let h=350;h<=550;h+=10)for(let c=250;c<=350;c+=10){
 let prior=0
 for(let i=0;i<=100;i++){
  let s=render(0,{mode:'lab',S:{hot:h,sink:c,phase:i/100,contact:1}})
  near(s.A+s.B,h+c);near(s.a+s.b,s.total);near(s.total,100*Math.log(s.A*s.B/h/c))
  assert(s.slope>=-1e-10 && s.total>=prior-1e-10)
  prior=s.total;samples++
 }
}
for(let i=0;i<=70;i++){let e=EN.engine(i);near(e.out-e.release,600);near(1+e.release/300,e.sum);assert((i>50)===(e.sum>0))}
for(let r=1;r<4.01;r+=.01)near(EN.vacuum(r).heat,300*EN.R*Math.log(r))
for(let i=0;i<2;i++){let b=EN.bank(i);near(b.sum(3),-.2*i);near(b.out,360-60*i)}
for(let n of [4,8,16,40]){
 let area=0
 for(let i=0;i<n;i++){
  const t=EN.branch((i+.5)/n,true),u=EN.branch((i+.5)/n,false)
  for(let s of [i/n,(i+1)/n]){
   const [a,b]=EN.ideal(s,t),[c,d]=EN.ideal(s,u)
   near(a*b,EN.R*t);near(b*a**(5/3),d*c**(5/3))
  }
  area+=(t-u)*.78*EN.R/n
 }
 assert(Math.abs(area-340*.78*EN.R/Math.PI)<470/n**2)
}
const result={file:'entropy.glb',tris,draws,shoe,frames:frames.length,samples,seconds:entropy.duration,eq:frames.at(-1)}
fs.writeFileSync('artifacts/logs/entropy-geometry.json',JSON.stringify(result,null,2))
console.log('PASS',result)
