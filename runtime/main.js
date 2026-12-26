import {RendererManager,assets,clamp,mix,ease,blend,rad} from './system'
import {scenes,primary,pick} from './registry'
import {Inspection} from './lab'
const $=s=>document.querySelector(s)
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const route={'7.1':'coulometer','7.2':'hittorf','7.3':'acbridge','7.4':'ioncloud','7.5':'potentiometer','7.6':'thermocell','7.7':'junction','7.8':'glassprobe','7.9':'rockingcell','7.10':'onsetcell','7.11':'polarimetercell','7.12':'dischargeorder','8.1':'eigenmeter','8.2':'boxwave','8.3':'springmass','8.4':'massrotor','8.5':'orbitalview','8.6':'orbitalpair','8.7':'linebench','9.1':'levelsieve','9.2':'triplerack','9.3':'binomwheel','9.4':'twostorey','9.5':'partitionruler','9.6':'popladder','9.7':'splitcount','9.8':'latticeheat','9.9':'reactionratio','9.10':'ensemble','10.1':'filmframe','10.2':'bubblepeak','10.3':'sorption','10.4':'contactangle','10.5':'monolayer','11.1':'rategear','11.2':'decayrack','11.3':'fitreader','11.4':'arrhenius','11.5':'cascade','11.6':'steadybench','11.7':'chaingate','11.8':'crosssection','11.9':'saddleprobe','11.10':'solventcage','11.11':'filmchannel','11.12':'photolysis','11.13':'dualgate','11.14':'enzymedisk','11.15':'binarybed','11.16':'molecularbeam','12.1':'dialyzer','12.2':'rayleigh','12.3':'brownian','12.4':'electrophoresis','12.5':'coagulation','12.6':'emulsion','12.7':'flotation','12.8':'settling','12.9':'precipitator','12.10':'donnan','12.11':'swelling','0.1':'scopebench','0.2':'methodlab','0.3':'unitmeter','6.7':'eutectic','6.8':'compound','6.9':'solidmix','6.10':'ternary','6.11':'transition','6.4':'azeocell','6.5':'rectifier','6.6':'decanter','1.1':'gaslaw','1.2':'gasmix','1.3':'liquefier','1.4':'realgas','1.5':'reduced','2.1':'boundary','2.2':'energycell','2.3':'enthalpy','2.4':'heatmeter','2.5':'latentcell','2.6':'dissolver','2.7':'reactionheat','2.8':'bombcell','2.9':'ioncell','2.10':'reversible','6.3':'vaporcell','6.2':'phasecell','6.1':'phaserule','5.8':'liquidcell','5.7':'fugacitycell','5.6':'coupler','5.5':'shiftbench','5.4':'kiln','5.3':'dissociator','5.2':'quotient','5.1':'tangent','4.9':'osmometer','4.8':'actimeter','4.7':'partitioner','4.6':'blendmeter','4.5':'tensimeter','4.4':'plotter','4.3':'gasbench','4.2':'affinity','4.1':'mixer','3.8':'boiler','3.7':'isochor','3.6':'winch','3.5':'crystal','3.4':'adiabat','3.3':'entropy','2.11':'jt','2.12':'flow','3.1':'engine','3.2':'carnot'}
const off=new URLSearchParams(location.search).get('render')==='png'
class SimulationAdapter{
 constructor(api){
  this.api=api;this.previous=performance.now();this.clock=0;this.epoch=0;this.idle=0
  this.invalid=true;this.ready=false
  if(off){this.fallback='png';return}
  this.wrap=document.createElement('div');this.wrap.className='v-bench'
  this.link=document.createElement('button');this.link.className='v-trigger';this.link.type='button'
  this.link.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();this.open()})
  this.lab=new Inspection(reduce,()=>{this.detach();this.invalid=true;this.selection=null})
  if(api.kind==='directory'){
   this.hover=$('.volume nav a:hover')||$('.volume nav a:focus')
   for(const a of document.querySelectorAll('.volume nav a')){
    const select=()=>{this.hover=a;this.invalid=true}
    a.addEventListener('pointerenter',select);a.addEventListener('focus',select)
    const blur=()=>{if(this.hover===a){this.hover=null;this.invalid=true}}
    a.addEventListener('pointerleave',blur);a.addEventListener('blur',blur)
    a.addEventListener('click',()=>{try{sessionStorage.setItem('v2-handoff',JSON.stringify({topic:this.key,elapsed:this.clock,stamp:Date.now()}))}catch{}})
   }
  }else try{
   const hand=JSON.parse(sessionStorage.getItem('v2-handoff'));sessionStorage.removeItem('v2-handoff')
   if(hand?.topic===primary[api.kind]&&Date.now()-hand.stamp<5500)this.clock=hand.elapsed
  }catch{}
  window.addEventListener('resize',()=>this.invalid=true)
  document.addEventListener('visibilitychange',()=>{this.previous=performance.now();this.invalid=true})
  window.addEventListener('pagehide',e=>{if(!e.persisted){this.exit=true;this.gpu?.dispose()}})
  this.request()
 }
 request(){
  if(!this.exit)requestAnimationFrame(now=>{
   try{this.update(now);this.request()}catch(e){this.fail(e)}
  })
 }
 fail(error){
  if(this.exit)return
  this.exit=true;this.fallback=error?.message||'WebGL unavailable'
  console.warn('V2 → native figures',this.fallback)
  this.lab?.close();this.link.remove();this.detach();this.gpu?.dispose()
  window.__startup?.fail(error)
 }
 get metrics(){return this.gpu?.metrics}
 open(){
  if(!this.selection||!this.ready||this.lab.root.open)return
  const [k,mode,el,mute,at]=this.selection
  this.api.stop()
  this.detach();this.invalid=true
  this.lab.open(scenes[k],at||0)
 }
 selectPreview(link){
  if(this.exit||this.hover===link)return
  this.hover=link;this.invalid=true
  this.previewError=null;window.__startup?.previewWarning(false)
  const key=this.previewKey=route[link?.dataset.topic]
  if(!this.ready&&this.key&&key!==this.key){
   ++this.epoch;this.key=null;this.gpu?.prune()
  }
  window.__startup?.keepModel(key?assets[scenes[key].model+'.glb']:null)
 }
 choose(){
  if(this.lab.root.open)return [this.selection[0],'film',this.lab.area]
  if(this.api.kind==='directory')return this.hover?[this.previewKey,'catalog',this.hover.querySelector('img'),true]:null
  const result=pick(this.api)
  if(result)result[2]=$(result[2])
  return result
 }
 detach(){
  this.target?.classList.remove('v-art','v-muted')
  this.host?.classList.remove('v-host','v-parent')
  this.wrap.remove();this.link.remove();this.host=null;this.target=null
 }
 layout(el,mode,mute,scene,at){
  const film=mode==='film',parent=film?el:el.parentElement
  if(el!==this.target||!this.host||this.invalid||mode!==this.mode){
   this.detach();this.host=parent;this.target=el;this.mode=mode
   parent.classList.add('v-parent')
   if(!film&&!['room','catalog'].includes(mode)){
    this.link.textContent=mode==='section'?'截面跟踪 ↗':mode==='pore'?'穿越孔喉 ↗':mode==='link'?({entropy:'三维换热 ↗',carnot:'三维循环 ↗',engine:'三维循环 ↗',heat:'微观热运动 ↗',devices:'设备剖视 ↗'})[this.key]:'三维观察 ↗'
    const anchor=parent.closest('.posterArt')||parent
    anchor.append(this.link)
   }
   if(mode!=='link'){
    if(mode==='room'||mode==='catalog'||film){
     this.wrap.style.cssText='inset:0'
    }else{
     const box=parent.getBoundingClientRect(),r=el.getBoundingClientRect(),kx=parent.offsetWidth/box.width,ky=parent.offsetHeight/box.height
     this.wrap.style.cssText=`left:${(r.x-box.x)*kx-parent.clientLeft}px;top:${(r.y-box.y)*ky-parent.clientTop}px;width:${r.width*kx}px;height:${r.height*ky}px`
    }
    parent.prepend(this.wrap)
    this.wrap.append(this.gpu.canvas)
    if(!film){el.classList.add(mute?'v-muted':'v-art');parent.classList.add('v-host')}
    const rect=this.wrap.getBoundingClientRect()
    this.size=[rect.width,rect.height]
   }
   this.invalid=false
   if(this.recheck!==el||this.lastMode!==mode){
    this.recheck=el;this.lastMode=mode
    if(mode==='poster'||mode==='catalog')this.introStart=performance.now()
    if(['pore','room','section','poster','catalog'].includes(mode)){
     clearTimeout(this.timer);this.timer=setTimeout(()=>this.invalid=true,mode==='room'?1950:720)
    }
   }
   return true
  }
 }
 async load(scene){
  this.gpu??=new RendererManager(()=>this.fail(new Error('WebGL context lost')))
  const epoch=++this.epoch;this.ready=false;this.detach()
  let model
  try{model=await this.gpu.request(scene.model,scene.factory)}
  catch(e){
   if(this.exit||epoch!==this.epoch)return
   if(this.api.kind!=='directory')throw e
   this.previewError=e;this.gpu.prune();this.ready=false
   window.__startup?.previewWarning(true);return
  }
  if(this.exit||epoch!==this.epoch||!model)return
  this.rig=model;this.ready=this.invalid=true
  this.gpu.prune(scene.model)
 }
 update(now){
  if(document.hidden||window.__startup?.styled===false)return
  const ms=now-this.previous,dt=clamp(ms/1000,0,.068);this.previous=now
  const isOpen=this.lab.root.open
  const selection=this.choose()
  if(!selection||!selection[2]||!scenes[selection[0]]){
   if(this.target)this.detach()
   if(this.gpu&&this.key&&(this.idle+=dt)>5){this.gpu.prune();this.gpu.current=null;this.rig=null;this.key=null;this.epoch++;this.ready=false}
   return
  }
  this.idle=0
  const [k,mode,element,mute,at]=selection,scene=scenes[k]
  if(this.key!==k){this.key=k;this.arrival=now;this.load(scene).catch(e=>this.fail(e))}
  if(!this.ready)return
  if(!isOpen)this.selection=selection
  if(this.mode===mode&&mode==='lab'&&element!==this.target&&this.host===element.parentElement&&this.size){
   this.target=element;element.classList.add('v-art')
  }
  const newLayout=this.layout(element,mode,mute,scene,at)
  if(mode==='link')return
  if(!this.size[0]||!this.size[1]){this.invalid=true;return}
  const a=this.api,S=a.state||{}
  const live=isOpen?(this.lab.running||!!this.lab.tween):!reduce.matches&&(mode!=='lab'||(k==='reactor'||k==='flow'&&S.p===5)||a.playing)
  if(isOpen)this.lab.advance(dt)
  else if(live)this.clock+=dt
  const changed=[mode,S.p,S.phase,S.amount,S.contact,S.hot,S.sink,S.angle,S.s,S.shell,S.forces,S.chem,S.x17,a.step,this.lab.time,...this.lab.orbit,this.lab.running,reduce.matches].join('/')
  if(!newLayout&&!live&&changed===this.last)return
  this.last=changed
  const time=isOpen?this.lab.time:this.clock
  const artTime=k==='engine'&&mode==='poster'&&element.getCurrentTime?element.getCurrentTime():this.clock
  const c={mode,S,time,intro:reduce.matches?5:(now-this.introStart)/1000,activation:reduce.matches?2:(now-this.arrival)/1000,clock:isOpen?time:this.clock,step:a.step,stream:a.streamPath,playing:a.playing,posterAngle:reduce.matches?Math.PI/2:artTime*Math.PI*2/5.6}
  const gpu=this.gpu,d=gpu.particles
  d.start();this.rig.reset()
  const result=scene.render(this.rig,d,c)
  if(mode==='catalog'||mode==='room'){
   const view=result.view.slice()
   const factor=mode==='catalog'?({adiabat:.96,entropy:.974,carnot:.978,engine:.9,flow:.914,jt:.948}[k]??.976):mix(.97,1,ease(c.activation,0,1.35))
   view[3]*=factor;view[4]*=factor;result.view=view
  }
  this.result=result
  if(isOpen)this.lab.update(result)
  gpu.render(this.rig,...this.size,result.view,isOpen?this.lab.orbit:undefined,ms,live)
  if(!this.painted){
   this.painted=true
   window.__startup?.complete()
  }
 }
}
function boot(){if(!window.V2?.api&&!window.__startup?.native)window.V2=new SimulationAdapter(window.__studio)}
if(window.__studio)boot()
else window.addEventListener('studio-ready',boot,{once:true})
