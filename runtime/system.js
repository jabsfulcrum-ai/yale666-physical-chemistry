import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import materials from '../assets/maps/alloys.json'
import {ParticleSystem} from './traces'
export const assets=__CATALOG__, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(v,b)),mix=(a,b,t)=>a+(b-a)*t,rad=Math.PI/180
export function ease(t,a=0,b=1){const x=clamp((t-a)/(b-a));return x*x*x*(10-15*x+6*x*x)}
export const blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
// Width and minimum height are both world dimensions at the focal plane.
export function pose(t,...targets){
 let cur=targets[0]
 for(const next of targets.slice(1)){
  if(t<next[0])return blend(cur[1],next[1],ease(t,cur[0],next[0]))
  cur=next
 }
 return cur[1].slice()
}
class CameraDirector{
 camera=new T.PerspectiveCamera()
 perspective=new T.Matrix4()
 aim([x,y,z,w,h,az=0,el=0,k=1],aspect,orbit=[0,0,1]){
  const c=this.camera,a=(az+orbit[0])*rad,b=clamp(el+orbit[1],-77,77)*rad
  const half=Math.max(w,h*aspect)*orbit[2]/2, radius=half*3.82
  const near=Math.min(.09,radius*.07),far=radius+55
  c.position.set(x+radius*Math.sin(a)*Math.cos(b),y+radius*Math.sin(b),z+radius*Math.cos(a)*Math.cos(b));c.lookAt(x,y,z)
  c.near=near;c.far=far;c.aspect=aspect;c.fov=2*Math.atan(half/(radius*aspect))/rad;c.updateProjectionMatrix()
  this.perspective.copy(c.projectionMatrix).multiplyScalar(1/radius)
  c.projectionMatrix.makeOrthographic(-half,half,half/aspect,-half/aspect,near,far)
  const m=c.projectionMatrix.elements
  for(let i=0;i<16;i++)m[i]=mix(m[i],this.perspective.elements[i],k)
  c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
  return {scale:1/(2*half),radius}
 }
}
class QualityManager{
 small=matchMedia('(pointer:coarse), (max-width:820px)').matches
 tier=navigator.hardwareConcurrency<=4?1:2
 window=[]
 update(ms,anim){
  if(!anim||ms<3||ms>120)return
  this.window.push(ms)
  if(this.window.length===50){
   const mean=this.window.reduce((a,b)=>a+b)/50
   if(mean>(this.small?32:21))this.tier=Math.max(0,this.tier-1)
   if(mean<16.9&&this.tier<2)this.tier++
   this.window.length=0
  }
 }
 ratio(w,h){
  const cap=(this.small?1.32:2.55)*1e6
  return Math.min([.82,1.22,2][this.tier],Math.max(1.26,devicePixelRatio),Math.sqrt(cap/(w*h)))
 }
}
class MaterialLibrary{
 slots=new Map()
 grains={}
 pending=new Map()
 prepare(renderer,keys){
  const loader=new T.TextureLoader()
  return Promise.all(keys.map(key=>{
   if(!this.pending.has(key)){
    const url=assets[key+'.png']
    this.pending.set(key,loader.loadAsync(url).then(m=>{
     m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.setScalar(96);m.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy())
     this.grains[key]=m
     window.__startup?.mark(url)
    }).catch(e=>{this.pending.delete(key);throw e}))
   }
   return this.pending.get(key)
  }))
 }
 get(name,vc=true){
  const id=name+(vc?'-ao':'')
  if(this.slots.has(id))return this.slots.get(id)
  const [color,metalness,r,grain,clearcoat]=materials[name]||materials.Steel
  const roughnessMap=this.grains[grain]||null
  const opts={name,color:'#'+color,metalness,roughness:r*(grain?1.23:1),roughnessMap,vertexColors:vc}
  if(name==='Glass')Object.assign(opts,{transparent:true,opacity:.21,depthWrite:false})
  if(grain==='pore'||grain==='cast')Object.assign(opts,{bumpMap:roughnessMap,bumpScale:grain==='pore'?.006:.0025})
  const anisotropy=grain==='brush'?.34:grain==='polish'?.18:0
  const m=clearcoat||anisotropy?new T.MeshPhysicalMaterial({...opts,anisotropy,clearcoat,clearcoatRoughness:.175}):new T.MeshStandardMaterial(opts)
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\ngl_FragColor.rgb=pow(max(gl_FragColor.rgb,vec3(0.)),vec3(1.18))*1.06;')
  }
  this.slots.set(id,m)
  return m
 }
 dispose(){this.slots.forEach(m=>m.dispose());Object.values(this.grains).forEach(m=>m.dispose())}
}
class StudioLighting{
 async setup(scene,renderer){
  const tex=await new HDRLoader().loadAsync(assets['workshop.hdr'])
  window.__startup?.mark(assets['workshop.hdr'])
  const pm=new T.PMREMGenerator(renderer)
  this.env=pm.fromEquirectangular(tex);scene.environment=this.env.texture;scene.environmentIntensity=.64
  tex.dispose();pm.dispose()
  for(const [x,y,z,p,h] of [[-4,7,5,1.94,0xfff9ef],[7,3,2,.32,0xeef3ff],[2,4,-5,1.72,0xffffff],[-1,-3,4,.28,0xfff8ee]]){
   const l=new T.DirectionalLight(h,p);l.position.set(x,y,z);scene.add(l)
   if(x===-4){
    l.position.multiplyScalar(2.4)
    l.castShadow=true;Object.assign(l.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:9,far:38})
    l.shadow.camera.updateProjectionMatrix();l.shadow.bias=-.00012;l.shadow.normalBias=.012;l.shadow.radius=2
    l.shadow.mapSize.set(2048,2048);this.key=l
   }
  }
 }
 dispose(){this.key?.shadow.dispose();this.env?.dispose()}
}
export class ExplodedViewController{
 constructor(root){
  this.root=root
  this.parts=Object.fromEntries(root.children.map(o=>{o.userData.pivot=o.position.clone();return [o.name,o]}))
 }
 at(name,x=0,y=0,z=0){
  const p=this.parts[name]
  p.position.copy(p.userData.pivot)
  p.position.x+=x;p.position.y+=y;p.position.z+=z
  return p
 }
 show(name,visible){this.parts[name].visible=!!visible}
 reset(){for(const p of Object.values(this.parts)){p.visible=true;p.position.copy(p.userData.pivot);p.quaternion.identity()}}
 dispose(){this.root.removeFromParent();this.root.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();if(o.material?.userData.own)o.material.dispose()})}
}
export class RendererManager{
 quality=new QualityManager()
 lights=new StudioLighting()
 library=new MaterialLibrary()
 camera=new CameraDirector()
 scene=new T.Scene()
 particles=new ParticleSystem()
 store=new Map()
 metrics={frames:0,tier:2,loads:{},samples:[]}
 constructor(onLoss){
  const gl=this.gpu=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
  const canvas=this.canvas=gl.domElement
  canvas.className='v-canvas';canvas.setAttribute('aria-hidden','true')
  canvas.addEventListener('webglcontextlost',onLoss,{once:true})
  gl.outputColorSpace=T.SRGBColorSpace;gl.toneMapping=T.AgXToneMapping;gl.toneMappingExposure=1.01
  gl.shadowMap.enabled=!this.quality.small;gl.shadowMap.type=T.PCFSoftShadowMap
  this.environment=this.lights.setup(this.scene,gl)
  this.scene.add(this.particles.points)
  this.loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 }
 async request(key,factory){
  if(this.store.has(key))return this.store.get(key)
  const start=performance.now()
  const task=(async()=>{
   const url=assets[key+'.glb']
   const mesh=factory?null:window.__startup?window.__startup.readModel(url).then(data=>this.loader.parseAsync(data,'')):this.loader.loadAsync(url)
   const [gltf]=await Promise.all([mesh,this.environment,this.library.prepare(this.gpu,__GRAINS__[key])])
   const root=gltf?gltf.scene:factory(this.library)
   if(gltf)root.traverse(o=>{
    if(!o.isMesh)return
    const name=o.material.name
    o.receiveShadow=o.castShadow=name!=='Glass'
    o.material.dispose();o.material=this.library.get(name,!!o.geometry.attributes.color)
   })
   const item=new ExplodedViewController(root)
   this.metrics.loads[key]=Math.round(performance.now()-start)
   if(this.dead||this.store.get(key)!==task){item.dispose();return null}
   root.visible=false;this.scene.add(root)
   return item
  })()
  this.store.set(key,task)
  return task
 }
 prune(keep){
  for(const [k,p] of this.store)if(k!==keep){this.store.delete(k);p.then(item=>item?.dispose(),()=>{})}
 }
 render(item,w,h,view,orbit,delta,anim){
  if(this.current!==item){if(this.current)this.current.root.visible=false;this.current=item;item.root.visible=true}
  const g=this.gpu,q=this.quality,m=this.metrics
  q.update(delta,anim)
  const ratio=q.ratio(w,h),W=Math.max(1,Math.round(w*ratio)),H=Math.max(1,Math.round(h*ratio))
  if(this.canvas.width!==W||this.canvas.height!==H)g.setSize(W,H,false)
  const {scale,radius}=this.camera.aim(view,W/H,orbit)
  this.particles.end(scale*W,radius,ratio)
  if(q.tier===0)g.shadowMap.enabled=false
  g.render(this.scene,this.camera.camera)
  m.frames++;m.tier=q.tier;m.draws=g.info.render.calls;m.triangles=g.info.render.triangles;m.buffer=[W,H];m.points=this.particles.n
  if(anim&&delta<200){m.samples.push(delta);if(m.samples.length>360)m.samples.shift()}
 }
 dispose(){this.dead=true;this.prune();this.lights.dispose();this.library.dispose();this.particles.dispose();this.gpu.dispose();this.canvas.remove()}
}
