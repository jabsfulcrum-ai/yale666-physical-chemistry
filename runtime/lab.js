import {clamp,ease,mix} from './system'
const pad=n=>String(n).padStart(2,'0')
export class Inspection{
 orbit=[0,0,1]
 constructor(reduce,onClose){
  this.reduce=reduce;this.onClose=onClose
  const root=this.root=document.createElement('dialog')
  root.className='v-lab';root.setAttribute('aria-labelledby','v-title')
  root.innerHTML=`<header><div><i></i><em></em><h1 id="v-title"></h1></div><button type="button" class="v-close" aria-label="返回课件">返回课件　×</button></header>
  <div class="v-studio">
   <section class="v-mat"><div class="v-index"></div><div class="v-view" aria-label="三维观察区，拖动改变视角，双击复位"></div><div class="v-stamp"><b>＋</b><span></span><button class="v-home">复位视角　⌖</button></div></section>
   <aside><div class="v-counter"><strong></strong><span></span></div><h2></h2><p class="v-info"></p><nav aria-label="观察节点"></nav><p class="v-guide"></p></aside>
  </div>
  <footer><button class="v-play" aria-label="播放"></button><div class="v-track"><div></div><input type="range" min="0" step=".005" aria-label="三维演示进度"></div><output></output><button class="v-last" title="上一节点" aria-label="上一节点">←</button><button class="v-next" title="下一节点" aria-label="下一节点">→</button></footer>`
  document.body.append(root)
  const $=this.$=q=>root.querySelector(q)
  const area=this.area=$('.v-view')
  this.range=$('input')
  root.addEventListener('cancel',e=>{e.preventDefault();this.close()})
  $('button.v-close').onclick=()=>this.close()
  $('.v-home').onclick=area.ondblclick=()=>{this.orbit=[0,0,1]}
  $('.v-play').onclick=()=>this.toggle()
  $('.v-last').onclick=()=>this.jump(-1)
  $('.v-next').onclick=()=>this.jump(1)
  this.range.oninput=e=>this.seek(+e.target.value)
  window.addEventListener('keydown',e=>{
   if(!root.open)return
   e.stopImmediatePropagation()
   if(e.metaKey||e.ctrlKey||e.altKey)return
   if(e.key==='Escape'){e.preventDefault();this.close();return}
   if(e.key==='Enter'||e.key==='Tab')return
   if(e.key===' '){e.preventDefault();this.toggle()}
   if(e.target===this.range)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();this.jump(e.key==='ArrowRight'?1:-1)}
   if(e.key==='Home'||e.key==='End')this.seek(e.key==='Home'?0:this.scene.duration)
  },true)
  for(const name of ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','click','dblclick','contextmenu'])
   root.addEventListener(name,e=>e.stopPropagation())
  let drag,spread
  const hands=new Map()
  const span=()=>{const [[x,y],[a,b]]=[...hands.values()];return Math.max(12,Math.hypot(x-a,y-b))}
  function reset(){
   if(hands.size===2)spread=span()*this.orbit[2]
   drag=hands.size===1?[...hands.values().next().value,...this.orbit]:null
  }
  area.onpointerdown=e=>{
   area.setPointerCapture(e.pointerId)
   hands.set(e.pointerId,[e.clientX,e.clientY]);reset.call(this);area.classList.add('held')
  }
  area.onlostpointercapture=e=>{hands.delete(e.pointerId);reset.call(this);if(!hands.size)area.classList.remove('held')}
  area.onpointermove=e=>{
   if(!hands.has(e.pointerId))return
   hands.set(e.pointerId,[e.clientX,e.clientY])
   if(hands.size===2)this.orbit[2]=clamp(spread/span(),.57,1.62)
   else if(drag)this.orbit=[clamp(drag[2]-(e.clientX-drag[0])*.23,-80,80),clamp(drag[3]+(e.clientY-drag[1])*.24,-60,60),this.orbit[2]]
  }
  root.addEventListener('wheel',e=>{
   if(e.target.closest('aside')&&$('aside').scrollHeight>$('aside').clientHeight){e.stopPropagation();return}
   e.preventDefault();e.stopPropagation()
   const dy=e.deltaY*(e.deltaMode===1?20:1)
   if(e.ctrlKey){this.orbit[2]=clamp(this.orbit[2]*Math.exp(dy*.006),.57,1.62);return}
   this.seek(this.time+clamp(dy*.008,-1,1))
  },{passive:false})
 }
 open(scene,at=0){
  this.scene=scene;this.index=-1;this.lastPlay=null;this.orbit=[0,0,1]
  const $=this.$
  $('header em').textContent='FIG. '+scene.fig
  $('h1').textContent=scene.title;$('.v-index').textContent='＋　'+scene.en
  $('.v-guide').textContent=scene.key
  $('nav').innerHTML=''
  this.buttons=scene.stops.map(([t,label],i)=>{
   const a=document.createElement('button')
   a.innerHTML=`<small>${pad(i+1)}</small>${label}`
   a.onclick=()=>this.move(t);$('nav').append(a);return a
  })
  this.range.max=scene.duration
  $('.v-track div').innerHTML=scene.stops.map(([t])=>`<i style="left:${100*t/scene.duration}%"></i>`).join('')
  this.seek(at);this.running=at===0&&!this.reduce.matches
  this.update({read:'载入模型…'})
  this.root.showModal()
  $('.v-play').focus({preventScroll:true})
 }
 close(){if(!this.root.open)return;this.root.close();this.onClose()}
 toggle(){
  this.tween=null
  if(this.time>=this.scene.duration)this.time=0
  this.running=!this.running
 }
 seek(t){this.running=false;this.tween=null;this.time=clamp(t,0,this.scene.duration)}
 move(t){
  this.orbit=[0,0,1]
  this.running=false
  if(this.reduce.matches)this.seek(t)
  else this.tween={initial:this.time,t,elapsed:0,len:clamp(Math.abs(t-this.time)*.163,.36,1.36)}
 }
 jump(sign){
  const list=this.scene.stops.map(([t])=>t)
  if(sign===-1)list.reverse()
  this.move(list.find(t=>(t-this.time)*sign>.13)??(sign===1?this.scene.duration:0))
 }
 advance(dt){
  const q=this.tween
  if(q){
   q.elapsed+=dt;this.time=mix(q.initial,q.t,ease(q.elapsed,0,q.len))
   if(q.elapsed>=q.len)this.tween=null
  }else if(this.running){
   this.time=Math.min(this.scene.duration,this.time+dt)
   if(this.time>=this.scene.duration)this.running=false
  }
 }
 update({read,title,description}){
  const $=this.$,{time,scene}=this
  const i=scene.stops.reduce((a,[t],i)=>time+.0001>=t?i:a,0)
  if(i!==this.index){
   this.index=i
   $('.v-counter strong').textContent=pad(i+1)
   $('.v-counter span').textContent='/ '+pad(scene.stops.length)
   this.buttons.forEach((b,j)=>b.setAttribute('aria-current',i===j))
   $('h2').textContent=scene.stops[i][1]
   $('.v-info').textContent=scene.stops[i][2]
  }
  if(title)$('h2').textContent=title
  if(description)$('.v-info').textContent=description
  if(this.running!==this.lastPlay||this.finished!==(time>=scene.duration)){
   this.finished=time>=scene.duration
   $('.v-play').textContent=this.running?'Ⅱ　暂停':time>=scene.duration?'↻　重播':'▶　播放'
   $('.v-play').setAttribute('aria-label',this.running?'暂停':'播放')
   this.lastPlay=this.running
  }
  $('.v-stamp span').textContent=read
  this.range.value=time;this.range.style.setProperty('--fill-pct',100*time/scene.duration+'%')
  $('output').textContent=time.toFixed(1).padStart(4,'0')+' / '+scene.duration+' s'
 }
}
