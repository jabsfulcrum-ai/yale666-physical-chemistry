(()=>{'use strict';
const DATA={"edition":"public"};
/* ENTROPY_DATA */
const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)], page=$('#page'),stage=$('#stage'),layer=$('#layer'),hud=$('#hud'),foot=$('#foot')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),pad=n=>String(n).padStart(2,'0'),clamp=(x,l,h)=>Math.max(l,Math.min(h,x))

const webEdition=true
// Numbered page positions come only from the current plan. The digits in Exx identify the authored scene.
const sceneAt=n=>Number(PLAN.pages[n-1].id.slice(1))
const position=code=>PLAN.pages.find(x=>x.id==='E'+pad(code)).page
const active=()=>sceneAt(S.p)
const chapters=PLAN.routes.map(r=>r.id),ends=PLAN.routes.map(r=>r.pages.at(-1))
const chapter=p=>Math.max(0,PLAN.routes.findIndex(r=>r.pages.includes(p)))
const init=()=>({p:1,get scene(){return PLAN.pages[this.p-1].id},done:Object.fromEntries(chapters.map(id=>[id,false])),guess:{},frozen:false,step:{},phase:0,contact:0,vector:false,amount:1,pairV:0,d4:0,d5:1,d6:0.4,d7:0.5,d8:0.5,d9:0.5,d10:135,d11:0.5,d12:0.5,d13:0.5,d14:0.5,d15:0.5,d16:0,d17:0.5,d18:0.4,d19:100,d20:100,d21:0.4,d22:0.4,d23:100,d24:0,lock:null,quiz:{},revealed:{},back:0,most:0})
let S=init(),scale=1,mobile=false,overlay='',filter='当前内容',timer=0,playing=false,raf=0,dragObj=null,edit='',lastP=0,airUndo=[]

const st=(p=active())=>S.step[p]||0
const fmt=(x,d=1,plus=true)=>{let a=Number(Math.abs(x).toFixed(d));return a===0?'0':(x<0?'−':plus?'+':'')+a.toFixed(d)}
const btn=(label,a,on=false,c='',attr='')=>`<button type="button" data-a="${a}" class="${on?'sel ':''}${c}" ${attr}>${label}</button>`
const choice=(list,key,current)=>`<div class="group">${list.map(([v,l])=>btn(l,`set:${key}:${v}`,v===current)).join('')}</div>`
const slider=(key,min,max,step=1,label='')=>`<input type="range" aria-label="${label||key}" data-slider="${key}" min="${min}" max="${max}" step="${step}" value="${S[key]}">`
const hint=t=>`<div class="hint">${t}</div>`,math=t=>`<span class="math">${t}</span>`
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`
const pd=(a,b,f,tip='')=>`<span class="partial" ${tip?'tabindex="0" data-tip="'+tip+'" title="'+tip+'"':''}><span>(</span>${frac('∂'+a,'∂<i>'+b+'</i>')}<span>)</span><sub>${f}</sub></span>`
const blank='<span class="obscure"> — — — </span>'

const svg=(w,h,s,a='')=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" ${a}>${s}</svg>`
const line=(x,y,X,Y,w=1,d='',col='currentColor',attr='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${d||'none'}" ${attr}/>`
const arrow=(x,y,X,Y,w=2,d='')=>line(x,y,X,Y,w,d,'currentColor','marker-end="url(#end)"')
const txt=(x,y,t,c='',a='middle',other='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" ${other}>${t}</text>`
const dot=(x,y,r=6,fill='currentColor',w=1.8,d='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="currentColor" stroke-width="${w}" stroke-dasharray="${d||'none'}" fill="${fill}"/>`
const rect=(x,y,w,h,fill='none',l=1,c='currentColor')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${c}" stroke-width="${l}"/>`
const path=(d,w=2,c='currentColor',fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-dasharray="${dash||'none'}"/>`
const tag=(x,y,t,w=74)=>rect(x-w/2,y-16,w,26,'var(--ink)',0)+txt(x,y+2,t,'tag')
const target=(x,y)=>`<g style="color:var(--signal)">${dot(x,y,14,'none',1.8,'3 3')+dot(x,y,8,'var(--signal)')+dot(x,y,3,'var(--white)',0)}</g>`
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const plot=(s,cap='')=>`<figure class="panel plot">${s}${cap?'<figcaption>'+cap+'</figcaption>':''}</figure>`
const grid=(a,b)=>`<div class="two">${a}<section class="panel padded spread">${b}</section></div>`
const group=(lab,val)=>`<div class="between"><span class="label">${lab}</span>${val}</div>`

const limits={amount:[0,2,0],d4:[0, 2, 0],d5:[0, 2, 0],d6:[0, 1, 3, "", 1],d7:[0, 1, 3, "", 1],d8:[0, 1, 3, "", 1],d9:[0, 1, 3, "", 1],d10:[80, 165, 1, "kPa", 3],d11:[0.1, 0.9, 3, "", 1],d12:[0, 1, 3, "", 1],d13:[0.1, 0.9, 3, "", 1],d14:[0, 1, 3, "", 1],d15:[0, 1, 3, "", 1],d16:[0, 2, 0],d17:[0, 1, 3, "", 1],d18:[0.1, 0.9, 3, "", 1],d19:[80.09, 110.63, 2, "℃", 3],d20:[80.09, 110.63, 2, "℃", 3],d21:[0.1, 0.9, 3, "", 1],d22:[0.1, 0.9, 3, "", 1],d23:[80.09, 110.63, 2, "℃", 3],d24:[0, 2, 0]}
function drum(k){
 let [lo,hi,d,u,width]=limits[k],s=S[k].toFixed(d).padStart(width+(d?1+d:0),'0')
 if(edit===k)return `<div class="drum"><input type="number" min="${lo}" max="${hi}" step="${10**(-d)}" aria-label="输入${u}" value="${S[k]}" id="num">${u}${btn('确定','commit',false,'edit')}</div>`
 return `<div class="drum">${[...s].map((v,i)=>v==='.'?'.':`<button class="digit" data-digit="${k}" data-inc="${10**(width-i-1+(i>width?1:0))}" aria-label="${u} 第${i+1}位" title="滚轮或上下拖动这一位，单击可输入">${v}</button>`).join('')}<small>${u}</small>${btn('输入','edit:'+k,false,'edit')}</div>`
}
function projectionGap(){
 // In the embedded viewer the comment field floats over the bottom edge.
 if(window.self===window.top||document.fullscreenElement)return 0
 return Math.min(Math.round(innerHeight*.25),innerWidth<700?166:84)
}
function buildChamber(){
 const red='#ff4f1f', black='#0d0d0d', paper='#eeede8'
 // Each piece of display type is fitted within a trim box before projection.
 const board=(w,h,body)=>`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${body}</svg>`
 const word=(s,x,y,w,h,color,style='')=>`<text x="${x}" y="${y}" textLength="${w}" lengthAdjust="spacingAndGlyphs" style="font:900 ${h}px var(--sans);fill:${color};${style}">${s}</text>`
 const micro=(s,x,y,w,c)=>word(s,x,y,w,23,c,'font-family:var(--mono);font-weight:700')
 const block=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const plus=(x,y,c)=>block(x-12,y-2,24,4,c)+block(x-2,y-12,4,24,c)
 const top=board(1600,900,
  block(0,0,1600,900,black)+micro('PHYSICAL CHEMISTRY',44,52,298,paper)+micro('VAPOUR',1314,52,242,paper)+
  plus(800,43,red)+word('LIQUID',40,286,1520,268,paper)+
  block(0,319,1600,581,red)+micro('§ 6.3',44,390,116,black)+micro('VLE  /  03',1270,390,288,black)+
  word('VAPOUR',48,614,1504,273,black)+word('EQUILIBRIUM',48,840,1504,273,black))
 const bottom=board(1600,900,
  block(0,0,1600,900,black)+block(0,0,1600,302,red)+
  word('p',117,213,221,223,black,'font-family:var(--math);font-style:italic')+
  word('x',657,226,220,247,black,'font-family:var(--math);font-style:italic')+
  word('T',1171,227,312,238,black,'font-family:var(--math);font-style:italic')+
  [515,1062].map(x=>`<path fill="${black}" d="M${x} 70h22l-62 162h-22z"/>`).join('')+
  block(0,311,1600,260,paper)+word('n',278,517,198,211,black,'font-family:var(--math);font-style:italic')+
  word('L',508,540,67,106,black)+word('/',647,504,113,188,black)+block(703,380,19,0,black)+
  word('n',793,517,198,211,black,'font-family:var(--math);font-style:italic')+word('G',984,468,107,183,black)+
  block(1114,401,109,17,black)+block(1114,453,109,17,black)+word('?',1288,523,111,218,black)+
  [100,1450].map(x=>repeat(5,i=>block(x+i*20,360,8,163,black))).join('')+
  word('第一泡更富含谁',116,827,1248,208,paper)+word('？',1378,830,181,213,red))
 function side(right){
  const bg=right?paper:black,ink=right?black:paper
  const num=right?'02':'01',cx=415,cy=408
  let scale=repeat(81,i=>{
   const angle=(i-40)*3.375, d=i%10===0?47:i%5===0?30:16
   return `<path transform="rotate(${angle} ${cx} ${cy})" stroke="${ink}" stroke-width="${i%10===0?8:3}" d="M${cx} 133v${d}"/>`
  })
  let needle=`<g transform="rotate(${right?-31:31} ${cx} ${cy})"><path fill="${red}" d="M394 197L415 112 436 197Z"/></g>`
  return board(830,900,block(0,0,830,900,bg)+
    micro(right?'(02)  FRACTION':'(01)  PRESSURE',41,58,224,ink)+word(right?'摩尔分数':'总压力',651,60,133,36,ink,'font-weight:700')+
    block(40,87,746,3,ink)+
    '<g class="jt-meter">'+scale+needle+`<circle cx="415" cy="408" r="292" stroke="${ink}" stroke-width="2" fill="none"/>`+
    word(right?'x':'p',290,487,208,220,ink,'font-family:var(--math);font-style:italic;font-weight:700')+
    word('',505,405,76,138,ink)+
    block(56,643,718,223,bg)+'</g><g class="jt-h-value">'+word(right?'组成':'压力',77,821,274,119,ink,'font-weight:800')+word(num,401,830,348,212,ink)+
    '</g><g class="jt-v-value">'+word(right?'组成':'压力',225,672,380,86,ink,'font-weight:700')+word(num,154,828,522,155,ink)+'</g>'+
    block(44,863,742,4,ink)+[56,772].map(x=>plus(x,405,ink)).join(''))
 }
 const wheel=board(720,720,repeat(120,i=>`<path transform="rotate(${i*3} 360 360)" d="M360 18v${i%10===0?24:i%5===0?15:7}" stroke="${i%30===0?red:'#777774'}" stroke-width="${i%10?1.4:2.8}"/>`)+
  `<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>`)
 return `<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${top}</div><div class="jt-wall jt-bottom">${bottom}</div>
  <div class="jt-wall jt-l">${side(false)}</div><div class="jt-wall jt-r">${side(true)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${wheel}</div></div>
   <div class="jt-bar"><span><b></b> § 6.3</span><span>二组分系统理想液态混合物的气–液平衡相图</span></div>
   <div class="jt-headline">二组分系统理想液态混合物的气–液平衡相图</div>
   <div class="jt-engine">${posterRig(1,true)}</div>
   <div class="jt-enter">进入实验 <span>→</span></div>
  </div>
 </div>
 <div class="jt-shutter" aria-hidden="true"><div class="jt-mark">${repeat(9,i=>`<b style="--k:${[0,1,2,7,8,3,6,5,4][i]}"></b>`)}</div></div>`
}
let roomController=null
function openChamber(){
 if(S.p!==1||overlay||roomController)return
 const room=document.createElement('section')
 room.id='jt-room'
 room.setAttribute('role','button')
 room.setAttribute('aria-label','二组分系统理想液态混合物的气–液平衡相图。按空格或回车进入实验，Esc 跳过开场。')
 room.tabIndex=0
 room.innerHTML=buildChamber()
 const space=$('.jt-space',room),rear=$('.jt-rear',room),engine=$('.jt-engine',room),head=$('.jt-headline',room)
 const ctrl=new AbortController()
 const watch=(el,name,fn,opts={})=>el.addEventListener(name,fn,{...opts,signal:ctrl.signal})
 const set=(k,v)=>space.style.setProperty('--'+k,v)
 let x=0,y=0,tx=0,ty=0,depth=0,z=0,frame=0,phase='wait',origin=0,at=0,drag=null,snap=0,closing=false
 let wheelTarget=0,prevTime=0
 const cap=t=>clamp(t,0,1)
 const smooth=t=>t*t*(3-2*t)
 function project(){
  set('z',(depth*z).toFixed(3)+'px')
  set('ox',(50+x*7*(1-z)).toFixed(3)+'%')
  set('oy',(50+y*7*(1-z)).toFixed(3)+'%')
 }
 function resize(){
  if(phase==='match')return close()
  const gap=projectionGap()
  room.style.bottom=gap+'px'
  room.style.boxShadow=gap?'0 '+gap+'px 0 var(--b)':'none'
  const W=room.clientWidth,H=room.clientHeight
  const ratio=W/H,phone=ratio<.84
  // Keep the projection readable on a portrait screen as well as a projector.
  const scale0=phone ? .565 : ratio<1.32 ? .49 : .43
  const f=.95*H
  depth=f*(1/scale0-1)
  set('f',f+'px');set('d',depth+'px')
  set('u',Math.min(H/720,W/1280)+'px')
  set('unit',Math.min(H/720,W/860)+'px')
  room.classList.toggle('is-portrait',phone)
  project()
 }
 function schedule(){if(!frame&&!closing)frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0
  const elapsed=clamp(now-prevTime,1,40)
  prevTime=now
  if(phase==='scrub'){
   // A single high-resolution wheel event must never cut to the back wall.
   z+=(wheelTarget-z)*(1-Math.exp(-elapsed/110))
   project()
   if(Math.abs(wheelTarget-z)>.0005)schedule()
   return
  }
  if(phase==='move'||phase==='home'){
   const t=cap((now-at)/(phase==='move'?1060*Math.max(.46,1-origin):360))
   // Ease the projected size, not the camera distance. s=f/(f+d-z).
   let q=smooth(t),s0=1/(1+(1-origin)*depth/(.95*room.clientHeight))
   let s=s0+q*((phase==='move'?1:1/(1+depth/(.95*room.clientHeight)))-s0)
   z=cap(1-(1/s-1)*(.95*room.clientHeight)/depth)
   project()
   if(t===1){if(phase==='move')return matchPage();phase='wait'}
   else return schedule()
  }
  if(phase==='wait'){
   const gain=1-Math.exp(-elapsed/164)
   x+=(tx-x)*gain;y+=(ty-y)*gain;project()
   if(Math.abs(tx-x)+Math.abs(ty-y)>.001)schedule()
  }
 }
 function matchPage(){
  if(closing)return
  z=1;project();phase='match'
  room.classList.add('docked')
  // Preserve the exact model in both views. Match the two bounding boxes.
  const dst=$('#page.p1 .plate .rig'),title=$('#page.p1 .hero')
  if(!dst||!title||reduce.matches||!head.animate)return close()
  const opts={duration:760,easing:'cubic-bezier(.65,0,.19,1)',fill:'both'}
  const track=(el,to,fade)=>{
   const a=el.getBoundingClientRect(),b=to.getBoundingClientRect()
   const X=b.x+b.width/2-a.x-a.width/2,Y=b.y+b.height/2-a.y-a.height/2
   const transform=`translate(${X}px,${Y}px) scale(${b.width/a.width},${b.height/a.height})`
   el.animate([{transform:'none'},{transform}],opts)
   if(fade)el.animate([{opacity:1},{opacity:0}],{duration:150,delay:550,fill:'both'})
  }
  track(head,title,true);track(engine,dst,false)
  rear.animate([{backgroundColor:'#0d0d0d'},{backgroundColor:'transparent'}],opts)
  head.animate([{color:'#eeede8'},{color:getComputedStyle(title).color}],opts)
  for(const el of $$('.jt-instrument,.jt-bar,.jt-enter,.jt-flow',room))el.animate([{opacity:1},{opacity:0}],{duration:255,fill:'both'})
  stage.classList.add('jt-landing')
  room.animate([{opacity:1},{opacity:0}],{duration:170,delay:665,fill:'both'}).finished.then(close,close)
 }
 function close(){
  if(closing)return
  closing=true;ctrl.abort();cancelAnimationFrame(frame);clearTimeout(snap)
  room.remove();roomController=null
  stage.inert=false;stage.classList.remove('jt-waiting','jt-landing')
  hud.classList.remove('up')
  if(S.p===1){page.setAttribute('tabindex','-1');page.focus({preventScroll:true});page.removeAttribute('tabindex')}
 }
 function enter(){
  if(closing||phase==='match'||phase==='move')return
  if(reduce.matches)return close()
  clearTimeout(snap);room.classList.add('in-flight')
  origin=z;at=performance.now();phase='move';schedule()
 }
 function scrub(delta){
  if(reduce.matches){if(delta>0)close();return}
  clearTimeout(snap)
  if(phase!=='scrub'){wheelTarget=z;prevTime=performance.now()}
  wheelTarget=cap(wheelTarget+delta)
  if(wheelTarget>=.33)return enter()
  phase='scrub';schedule()
  snap=setTimeout(()=>{
   if(delta>0&&wheelTarget>.018)return enter()
   phase='home';origin=z;at=performance.now();schedule()
  },138)
 }
 watch(window,'keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  let k=e.key.toLowerCase()
  if(['g','n','q','r','end','home'].includes(k)){close();return}
  if(['f','d'].includes(k))return
  if(![' ','enter','arrowright','arrowleft','arrowdown','arrowup','pagedown','pageup','escape'].includes(k))return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.repeat)return
  if(k==='escape')return close()
  if(['arrowleft','arrowup','pageup'].includes(k)||e.shiftKey)return
  enter()
 },{capture:true})
 watch(room,'pointermove',e=>{
  if(reduce.matches||phase!=='wait'||e.pointerType==='touch')return
  tx=clamp(2*e.clientX/room.clientWidth-1,-1,1);ty=clamp(2*e.clientY/room.clientHeight-1,-1,1);schedule()
 })
 watch(room,'pointerleave',()=>{tx=ty=0;if(phase==='wait')schedule()})
 watch(room,'pointerdown',e=>{if(e.isPrimary)drag=[e.clientX,e.clientY]})
 watch(room,'pointerup',e=>{
  if(!drag||!e.isPrimary)return
  if(Math.max(drag[0]-e.clientX,drag[1]-e.clientY)>32)enter()
  drag=null
 })
 watch(room,'click',enter)
 watch(room,'wheel',e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(phase==='match'||!e.deltaY)return
  if(phase==='move'&&(z>.82||e.deltaY>=-6))return
  const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?room.clientHeight:1)
  if(Math.abs(dy)<1.2)return
  scrub(dy/Math.max(360,room.clientHeight*.78))
 },{passive:false})
 watch(window,'resize',resize)
 watch(reduce,'change',()=>{if(reduce.matches)close()})
 roomController={close,enter}
 stage.inert=true;stage.classList.add('jt-waiting');hud.classList.remove('up')
 document.body.appendChild(room)
 resize();room.focus({preventScroll:true})
}

function degreeRing(){
 return svg(640,640,`<circle cx="320" cy="320" r="303" stroke="var(--line)" fill="none"/>`+seq(144,j=>`<path transform="rotate(${j*2.5} 320 320)" stroke="${j%12?'var(--soft)':'var(--signal)'}" opacity="${j%12?.47:1}" stroke-width="${j%12?1.1:3}" d="M320 22v${j%12?j%3?6:12:22}"/>`)+path('M0 320H640M320 0V640',.8,'var(--line)','none','10 7')+dot(320,320,240,'none',.65,'1 8'),'class="dialImprint" aria-hidden="true"')
}

// A touch/pen shortcut layer in viewport coordinates, independent of slide scale.
function installTouchWheel(){
 const holdMs=440,slop=11
 const icons={
  g:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  n:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 7h8M8 11.5h8M8 16h4"/>',
  q:'<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9.4 8.1a2.6 2.6 0 1 1 4.3 2c-1 .8-1.7.9-1.7 2"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/>',
  d:'<circle cx="12" cy="12" r="9.5"/><path d="M12 2.5a9.5 9.5 0 0 0 0 19Z" stroke="none" fill="currentColor"/>'
 }
 const controls='button,a,input,textarea,select,summary,[contenteditable],[data-a],[data-digit],[data-tip],[data-drag],[data-slider],#hud,#layer,[role="slider"]'
 let press=null,panel=null,dial=null,focusBefore=null,ignoreUntil=0
 const listen=(type,f)=>window.addEventListener(type,f,true)
 const stop=e=>{if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()}
 function clearPress(){
  if(press)clearTimeout(press.timer)
  press=null
 }
 function dismiss(cmd){
  clearPress()
  if(!panel)return
  panel.remove();panel=dial=null
  if(roomController)$('#jt-room').inert=false
  else stage.inert=false
  focusBefore?.focus?.({preventScroll:true});focusBefore=null
  if(cmd){
   roomController?.close()
   action(cmd)
  }
 }
 function reveal(){
  if(!press||overlay||edit||press.p!==S.p||press.room!==roomController||
     (dragObj&&dragObj.type!=='swipe')||$('#jt-room.in-flight'))return clearPress()
  if(dragObj?.id===press.id)dragObj=null
  clearTimeout(timer);hud.classList.remove('up')
  const choices=[['g','总览'],['q','问答'],['d',document.body.classList.contains('dark')?'浅色':'深色'],['n','备注']]
  panel=document.createElement('div')
  panel.id='jt-wheel-mask'
  panel.setAttribute('role','dialog')
  panel.setAttribute('aria-modal','true')
  panel.setAttribute('aria-label','快捷菜单')
  const item=([k,label])=>'<button type="button" data-wheel="'+k+'"><span><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>'+label+'</span></button>'
  panel.innerHTML='<div class="jt-wheel-area"><div id="jt-wheel">'+choices.map(item).join('')+
   '<button type="button" class="jt-wheel-center" aria-label="关闭快捷菜单，第 '+S.p+' 幕，共 '+PLAN.total+' 幕">'+S.p+' / '+PLAN.total+'</button></div></div>'
  focusBefore=document.activeElement
  document.body.appendChild(panel)
  dial=$('#jt-wheel',panel)
  const box=dial.parentElement.getBoundingClientRect(),r=dial.offsetWidth/2
  dial.style.left=clamp(press.x-box.left-r,0,box.width-2*r)+'px'
  dial.style.top=clamp(press.y-box.top-r,0,box.height-2*r)+'px'
  press.open=true
  ;(roomController?$('#jt-room'):stage).inert=true
  $('.jt-wheel-center',panel).focus({preventScroll:true})
  panel.addEventListener('click',e=>{
   stop(e)
   dismiss(e.target.closest('[data-wheel]')?.dataset.wheel)
  })
 }
 function sector(e){
  const b=dial.getBoundingClientRect(),r=b.width/2
  const x=e.clientX-b.left-r,y=e.clientY-b.top-r,d=Math.hypot(x,y)
  if(d<=r*.285||d>r+10)return ''
  return Math.abs(x)>Math.abs(y)?(x>0?'q':'n'):(y>0?'d':'g')
 }
 function down(e){
  ignoreUntil=0
  if(!e.isPrimary||press){
   if(press&&dragObj?.type==='swipe')dragObj=null
   dismiss();return
  }
  if(panel||e.button!==0||!['touch','pen'].includes(e.pointerType)||overlay||edit||dragObj)return
  if(e.target.closest(controls)||e.target.closest('#jt-room.in-flight,#jt-room.preparing'))return
  press={id:e.pointerId,x:e.clientX,y:e.clientY,room:roomController,p:S.p,timer:setTimeout(reveal,holdMs)}
 }
 function motion(e){
  if(!press||e.pointerId!==press.id)return
  const moved=Math.hypot(e.clientX-press.x,e.clientY-press.y)>slop
  if(!press.open){if(moved)clearPress();return}
  stop(e)
  if(moved)press.dragged=true
  if(press.dragged){
   const k=sector(e)
   if(k===press.over)return
   press.over=k
   for(const b of $$('[data-wheel]',dial))b.classList.toggle('aim',b.dataset.wheel===k)
  }
 }
 function up(e){
  if(!press||e.pointerId!==press.id)return
  if(!press.open){clearPress();return}
  stop(e)
  // Absorb the synthesized click from the opening touch, not the next tap.
  ignoreUntil=performance.now()+650
  if(e.type==='pointercancel')return dismiss()
  if(press.dragged||Math.hypot(e.clientX-press.x,e.clientY-press.y)>slop)return dismiss(sector(e))
  clearPress()
 }
 listen('pointerdown',down);listen('pointermove',motion)
 listen('pointerup',up);listen('pointercancel',up)
 listen('click',e=>{if(e.detail&&performance.now()<ignoreUntil)stop(e)})
 listen('contextmenu',e=>{if(press||panel||(e.pointerType==='touch'&&performance.now()<ignoreUntil))stop(e)})
 listen('keydown',e=>{
  if(!panel){clearPress();return}
  const k=e.key.toLowerCase()
  if(k==='tab'){
   const buttons=$$('button',dial)
   const idx=buttons.indexOf(document.activeElement)
   stop(e);buttons[(idx+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus({preventScroll:true})
   return
  }
  if(k==='enter'||k===' '){stop(e);dismiss(document.activeElement?.dataset.wheel);return}
  stop(e)
  if(k==='escape')dismiss()
  else if(icons[k])dismiss(k)
 })
 const reset=()=>{if(press?.open)ignoreUntil=performance.now()+650;dismiss()}
 for(const k of ['blur','resize','orientationchange','pagehide'])window.addEventListener(k,reset)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
}

function size(){
 const vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight
 mobile=vw/vh<.84
 let space=projectionGap()
 let W=mobile?760:1280,H=mobile?1320:720
 scale=Math.min(vw/W,(vh-space)/H)
 stage.classList.toggle('narrow',mobile)
 stage.style.cssText=`width:${W}px;height:${H}px;top:${(vh-space-scale*H)/2}px;left:${(vw-scale*W)/2}px;transform:scale(${scale})`
}
function fitMath(){
 let el=$('.expression',page)
 if(el){el.style.transform='';if(el.scrollWidth>el.clientWidth)el.style.transform='scale('+Math.min(1,(el.clientWidth-8)/(2*el.scrollWidth-el.clientWidth))+')'}
}
function toolbar(){
 let full=!!document.fullscreenElement
 hud.innerHTML=[['←','prev'],[pad(S.p)+' / '+PLAN.total,'g'],['→','next'],['G 索引','g'],['N 讲稿','n'],['Q 问答','q'],['R 依据','r'],['D '+(document.body.classList.contains('dark')?'浅色':'深色'),'d'],['F '+(full?'退出全屏':stage.classList.contains('focus')?'退出专注':document.fullscreenEnabled?'全屏':'专注'),'f'],['复原本页','reset'],['重新演示','restart']].map(([l,a])=>btn(l,a)).join('')
}
function toastBar(){
 if(overlay)return
 hud.classList.add('up');clearTimeout(timer);timer=setTimeout(()=>hud.classList.remove('up'),2100)
}
function closeLayer(){layer.innerHTML='';overlay='';page.inert=foot.inert=hud.inert=false}
layer.addEventListener('pointerdown',e=>{
 const box=e.target.closest('.figure-window.magnified')
 if(!box||e.pointerType!=='mouse'||e.button!==0)return
 const x=e.clientX,y=e.clientY,l=box.scrollLeft,t=box.scrollTop
 box.setPointerCapture(e.pointerId)
 box.onpointermove=v=>box.scrollTo(l-(v.clientX-x)/scale,t-(v.clientY-y)/scale)
 box.onlostpointercapture=()=>{box.onpointermove=null;box.onlostpointercapture=null}
})

const last=PLAN.total
const pathNames=COPY.map(x=>x.en)
const styledSection=p=>'cn entropy p'+p+(p===1?' isPoster':'')
const status=(t,label,right='')=>`<div class="cn-head"><span>${t}　/　${label}</span>${right}</div>`
const box=(a,b,klass='')=>`<div class="cn-split ${klass}"><div class="cn-left panel">${a}</div><div class="cn-side panel">${b}</div></div>`
const kpi=(label,text)=>`<div><small>${label}</small><strong>${text}</strong></div>`
const param=(k,label,step=1)=>`<div class="cn-param">${group(label,drum(k))}${slider(k,limits[k][0],limits[k][1],step,label)}</div>`
const seg=(name,c=0,n=1)=>`<span class="cn-key" data-term="${name}">${c||name}</span>`
const mathBlock=(eq,tag='',c='')=>`<div class="cn-eq ${c}"><div class="cn-expression">${eq}</div>${tag?`<small>〔${tag}〕</small>`:''}</div>`
const posterRig=()=>svg(1000,485,`<image href="${COVER}" width="1000" height="485" preserveAspectRatio="xMidYMid meet"/>`,'class="rig" role="img" aria-label="恒温气液平衡缸"')
function poster(){
 return `<div class="opening poster posterMain"><div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">物理化学　/　第六章</div><div class="hero">二组分系统<br>理想液态混合物的<br>气–液平衡相图</div><div class="subtitle">相平衡</div><div class="en">VAPOUR / LIQUID / <br>EQUILIBRIUM</div></div>
 <div class="posterArt">${degreeRing()}<div class="plate">${posterRig()}</div><div class="plateLabel"><span>§ 6.3　 /　 p　/　x</span><b>恒温气液平衡缸</b></div></div>
 <div class="posterBottom"><span>物理化学　 /　 第七版 · 上册</span><b>x　 /　 y　 /　 p</b></div></div>`
}
/* EXPERIMENTS */
function review(p){
 const intro=p===2,quiz=p===25,n=st(p)
 const rows=(quiz?quizzes:predictions).map(([q,a,reason,back],i)=>{
  const seen=quiz?S.revealed[i]:i<n, val=quiz?S.quiz[i]:S.guess[i], yes=quiz?val===+a:val===a
  const choices=(quiz?['不成立','成立']:['能','不能','存疑']).map((x,j)=>btn(x,(quiz?'quiz:':'guess:')+i+':'+j,quiz?val===j:val===x,'',intro&&S.frozen?'disabled':'')).join('')
  return `<div class="cn-question"><strong>${pad(i+1)}</strong><div><h3>${q}</h3>${seen?`<p><b>${quiz?(yes?'正确':'再想一想'):a}</b>　${reason}</p>`:''}</div><div class="cn-choices">${intro||quiz?`<div class="group">${choices}</div>`:`<small>初猜　${val??'未作答'}</small>`}
  ${quiz?(seen?btn('回到证据 ↗','review:'+back):btn('核对','reveal:'+i,false,'major',val==null?'disabled':'')):intro?'':btn(seen?'回看证据 ↗':'揭晓 →',seen?'review:'+back:'jump:'+(i+1))}</div></div>`
 }).join('')
 const tail=intro?`<div class="cn-routes">${PLAN.routes.map((r,j)=>btn(`<span>${S.done[r.id]?'✓':pad(j+1)}</span>${r.id}　→`,'go:'+r.pages[0],S.done[r.id])).join('')}</div><div class="between">${btn(S.frozen?'重做初猜':'标记存疑项','unlock')}${chapters.every(id=>S.done[id])?btn('核对初猜 →','go:'+last,false,'major'):btn('按顺序开始 →','go:'+PLAN.routes[0].pages[0],false,'major')}</div>`:
 quiz?`<div class="between"><strong>已核对　${Object.keys(S.revealed).length} / 3</strong>${btn('回看初猜 →','go:'+last,false,'major')}</div>`:
 `<div class="between"><b>${n===3?'先判相区，再读组成，最后算相量。':'先说出理由，再揭晓下一项。'}</b>${controls(p)}</div>`
 return `<div class="cn-review"><div class="panel cn-questions">${rows}</div>${tail}</div>`
}
function controls(p){
 const n=st(p)
 return `<div class="cn-steps">${btn('←','step:-1',false,'','aria-label="上一步" '+(n?'':'disabled'))}<div>${seq(steps[p]+1,i=>btn(pad(i+1),'jump:'+i,i===n,'','aria-label="第'+(i+1)+'步"'))}</div>${n===steps[p]&&p===sceneAt(last)?btn('返回主线','go:'+position(2),false,'major'):btn(n===steps[p]?'下一幕 →':'下一步 →',n===steps[p]?'next':'step:1',false,'major')}</div>`
}
function render(num){
 const p=sceneAt(num)
 if(p===1)return poster()
 const body=[2,25,sceneAt(last)].includes(p)?review(p):lessonPage(p)
 return `<header><div class="corner"><span>§ 6.3　/　${pad(num)} — ${pathNames[p-1]}</span><strong>${p===2?'主线总览':num>=position(25)?'课堂小结':'第'+'一二三四五六七八'[chapter(num)]+'段　/　'+chapters[chapter(num)]}</strong></div><h1><span>${COPY[num-1].title}</span></h1><p>${COPY[num-1].body}</p></header><div class="content">${body}</div>`
}
function draw(animate=false,except=''){
 const p=S.p,changed=p!==lastP,snap=new Map()
 if(!changed&&!reduce.matches&&animate)$$('[data-term],.cn-eq,.cn-question',page).forEach((el,i)=>snap.set(el.dataset.term||el.className+i,el.getBoundingClientRect()))
 const active=document.activeElement?.dataset?.slider, digits=$$('.digit',page).map(b=>b.textContent)
 page.className=styledSection(p)
 if(except){
  const tmp=document.createElement('div');tmp.innerHTML=render(p)
  const x=$('.cn-split',page),y=$('.cn-split',tmp)
  for(const el of $$('.cn-left,.cn-side',x)){
   const other=$('.'+el.classList[0],y)
   if(!el.querySelector('[data-slider="'+except+'"]'))el.replaceChildren(...other.childNodes)
   else [...el.children].forEach((item,j)=>{
    const fresh=other.children[j]
    if(item.matches('[data-slider="'+except+'"]')||item.querySelector('[data-slider="'+except+'"]')){
      const source=$('[data-slider="'+except+'"]',item)
      if(source)for(const sub of [...item.children])if(sub!==source&&!sub.contains(source))sub.innerHTML=fresh.children[[...item.children].indexOf(sub)].innerHTML
    }else item.innerHTML=fresh.innerHTML
   })
  }
  return
 }
 page.innerHTML=render(p)
 if(p===1)page.insertAdjacentHTML('beforeend','<div class="jt-actions">'+btn('先做判断 →','go:'+position(2))+btn('↻  重播开场','room')+'</div>')
 if(animate&&!reduce.matches){
  $$('[data-term],.cn-eq,.cn-question',page).forEach((el,i)=>{
   const a=snap.get(el.dataset.term||el.className+i),b=el.getBoundingClientRect()
   const tr=a?'translate('+((a.x-b.x)/scale)+'px,'+((a.y-b.y)/scale)+'px)':'translateY(12px)'
   el.animate([{transform:tr,opacity:el.dataset.term?.length&&a?1:.17},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.72,.28,1)'})
  })
  $$('.cn-stack i,.cn-bar i',page).forEach(e=>e.animate([{transform:'scaleX(.3)'},{transform:'none'}],{duration:360}))
  $$('.digit',page).forEach((b,i)=>{if(digits[i]!==b.textContent)b.animate([{transform:'translateY(9px)',opacity:.5},{transform:'none',opacity:1}],{duration:185})})
 }
 if(changed)page.classList.add('arrive')
 if(active&&!changed&&!edit)$('[data-slider="'+active+'"]',page)?.focus({preventScroll:true})
 const j=ends.indexOf(p)
 foot.innerHTML=`<span class="credit">物理化学 / <span class="eq-full">二组分系统理想液态混合物的气–液平衡相图</span><span class="eq-brief">气液平衡</span> / § 6.3<span class="speaker">${p<3?'引言':p>=position(25)?'小结':chapters[chapter(p)]}</span></span>${S.back?btn('↩ 返回第 '+pad(S.back)+' 幕','return',false,'major'):j<0?'':btn('继续直读 →','next')+btn('记录 '+pad(j+1)+' 并回总览','record',false,'major')}<b class="mono">${pad(p)} / ${last}</b>`
 $('#progress').style.width=(100*p/last)+'%'
 lastP=p;toolbar()
}

function stopPlay(){
 if(playing){cancelAnimationFrame(raf);playing=false}
 const b=$('[data-a=play]',page)
 if(b)b.textContent=S.phase===1?'重新演示 ▷':S.contact===0?'开始演示 ▷':'继续演示 ▷'
}
function setPhase(x){
 S.phase=clamp(x,0,1);S.contact=+!!S.phase
 const g=S.phase
 $('.cn-machine>svg.rig',page).innerHTML=rotors(g)
 $('.ec-live',page).innerHTML=live(g)
 $('[data-slider=phase]',page).value=S.phase
 if(!playing)stopPlay()
}
function play(){
 if(playing)return stopPlay()
 remember()
 if(S.phase>=1)setPhase(0)
 if(reduce.matches)return setPhase(1)
 playing=true
 const start=performance.now(),u=S.phase
 $('[data-a=play]',page).textContent='暂停'
 const run=t=>{
  if(!playing)return
  setPhase(u+(t-start)/5500)
  if(S.phase===1)return stopPlay()
  raf=requestAnimationFrame(run)
 }
 raf=requestAnimationFrame(run)
}
let scanReturn='',focusBefore=null
function dismissLayer(){
 if(overlay.startsWith('scan')&&scanReturn){const dst=scanReturn;scanReturn='';return show(dst)}
 closeLayer();focusBefore?.focus?.({preventScroll:true});focusBefore=null
}
function show(k){
 if(!overlay)focusBefore=document.activeElement
 if(k.startsWith('scan'))scanReturn=overlay
 stopPlay();overlay=k;hud.classList.remove('up');page.inert=foot.inert=hud.inert=true
 const p=S.p,c=COPY[p-1],head=l=>`<div class="between"><h2>${l}</h2>${btn('关闭　Esc','close')}</div>`
 let body=''
 if(k==='restart')body=`<section class="panel confirm"><h2>重新演示</h2><p>清空本节预测、实验和进度，回到封面。</p><div class="group">${btn('取消','close')}${btn('从头开始','fresh',false,'major')}</div></section>`
 if(k.startsWith('scan')){
  const pv=k==='scan:1',fig=pv?phasePlot(VE.point(.4,101.325)):phasePlot(VE.atT(.4,100),true)
  body=`<section class="panel origBox sfFig"><div class="between"><h2>${pv?'压力–组成图':'温度–组成图'}</h2><div class="group">${btn('放大 +','zoomFigure',false,'','aria-pressed="false"')}${btn('关闭　Esc','close')}</div></div>
   <div class="figure-window" tabindex="0"><div class="original">${fig}</div></div><small>据教材 § 6.3　/　甲苯和苯的理想模型计算图。放大后可拖动。</small></section>`
 }
 if(k==='g')body=`<section class="index">${head('全页索引　/　'+last+' 幕')}<div class="grid">${PLAN.pages.map(({page:n,title})=>`<div tabindex="0" role="button" data-a="go:${n}" class="thumb ${n===p?'now':''}"><div inert class="mini"><div class="surface ${styledSection(n)}">${render(n)}</div></div><span>${n>=3&&n<position(25)&&S.done[chapters[chapter(n)]]?'● ':''}${pad(n)}　${title}</span></div>`).join('')}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`
 if(k==='n')body=head('讲稿　/　'+pad(p))+`<h3>${c.title}</h3><p>${c.body}</p><h3>演示与讲解</h3><p>${c.note}</p><h3>追问　/　${c.q}</h3><p>${c.a}</p>${p<last?'<h3>下一幕</h3><p>'+COPY[p].title+'</p>':''}${btn('教材依据 ↗','r')}`
 if(k==='q'){
  body=head('课堂问答')+`<div class="group">${['当前内容','全部问题'].map(s=>btn(s,'filter:'+s,s===filter)).join('')}</div>`+COPY.map((z,i)=>filter==='当前内容'&&z.route!==c.route?'':`<details ${i===p-1?'open':''}><summary>${z.q}</summary><p>${z.a}</p>${btn('回到第 '+pad(i+1)+' 幕'+' ↗','go:'+(i+1))}</details>`).join('')
 }
 if(k==='r')body=head('教材与演示依据')+`<h3>本幕　/　第 ${c.source} 页</h3><p>天津大学《物理化学》第七版上册，第六章 § 6.3，第 233–238 页，式（6.3.1）至（6.3.4），图 6.3.1–4 和表 6.3.1。</p>
<h3>甲苯 A 和苯 B</h3><p>沿用图 6.3.2 起的标记，100 ℃ 的饱和蒸气压分别为 74.17 和 180.1 kPa。图 6.3.1 原来的 A、B 顺序相反。气体按理想气体处理，液态完全互溶且理想。</p>
<h3>模型与读数</h3><p>温度图用正常沸点 110.63 ℃ 和 80.09 ℃ 及上述蒸气压作两点拟合，令 ln(p*/kPa) 随热力学温度的倒数线性变化。结果为教学近似，未使用实验散点。模型气相体积缩小显示，气化率按物质的量计算。</p>
<div class="group">${btn('压力–组成图 ↗','scan:1')}${btn('温度–组成图 ↗','scan:2')}</div>`
 layer.innerHTML=['n','q','r'].includes(k)?`<section class="drawer">${body}</section>`:body
 layer.dataset.kind=k;layer.querySelector('button')?.focus({preventScroll:true})
}
function go(n){
 stopPlay();closeLayer();roomController?.close();edit='';dragObj=null
 if(active()===2&&!S.frozen&&n!==position(2))S.step[sceneAt(last)]=0
 if(active()===2&&n!==position(2)&&Object.keys(S.guess).length)S.frozen=true

 if(S.back===n)S.back=0
 undoKey=''
 S.p=clamp(n,1,last)
 draw()
}
function jump(j){
 const p=active()
 if(!(p in steps))return
 j=S.step[p]=clamp(j,0,steps[p])

 draw(true)
}

const snapshot=()=>({amount:S.amount,phase:S.phase,contact:S.contact})
function remember(){
 if(active()!==3)return
 const row=snapshot(),prior=airUndo.at(-1)
 if(prior&&Object.keys(row).every(k=>row[k]===prior[k]))return
 airUndo.push(row);if(airUndo.length>60)airUndo.shift()
 const undo=$('[data-a=undo]',page);if(undo)undo.disabled=false
}
function change(k,x,remembered=false,slide=false){
 if(!limits[k]||!Number.isFinite(x))return
 const [lo,hi,d]=limits[k]
 if(!remembered&&S[k]!==+clamp(x,lo,hi).toFixed(d))remember()
 S[k]=+clamp(x,lo,hi).toFixed(d)
 if(k==='amount'&&active()===3)stopPlay()
 edit='';draw(!slide,slide?k:'')
 const undo=$('[data-a=undo]',page)
 if(undo)undo.disabled=!airUndo.length
}
function reset(){
 stopPlay();edit=''
 const p=active(),f=init()
 const keys={2:['guess','frozen'],3:['phase','contact','vector','amount','lock'],25:['quiz','revealed']}
 for(const k of keys[p]||[keyFor(p),...([])])if(k)S[k]=f[k]
 if(p===3)airUndo=[]
 S.step[p]=0;draw()
}
function action(cmd){
 const [a,k,b]=cmd.split(':'),p=S.p
 switch(a){
 case 'close':return dismissLayer()
 case 'prev':return go(p-1)
 case 'next':return go(p+1)
 case 'go':return go(+k)
 case 'review':S.back=p;return go(position(+k))
 case 'return':return go(S.back)
 case 'room':return openChamber()
 case 'vector':stopPlay();S.vector=!S.vector;draw();return
 case 'guess':if(!S.frozen)S.guess[k]=['能','不能','存疑'][b];return draw()
 case 'unlock':if(S.frozen){S.frozen=false;S.guess={};S.step[sceneAt(last)]=0}else predictions.forEach((_,i)=>S.guess[i]??='存疑');return draw()
 case 'quiz':S.quiz[k]=+b;delete S.revealed[k];return draw()
 case 'reveal':S.revealed[k]=true;return draw(true)
 case 'jump':return jump(+k)
 case 'step':return jump(st()+(+k))
 case 'record':S.done[chapters[chapter(p)]]=true;return go(position(2))

 case 'phase':if(+k!==S.phase)remember();stopPlay();return setPhase(+k)
 case 'play':return play()
 case 'origin':stopPlay();if(S.phase)remember();return setPhase(0)
 case 'set':return change(k,+b)
 case 'lock':stopPlay();S.lock=S.lock?null:snapshot();return draw(true)
 case 'undo':stopPlay();if(airUndo.length)Object.assign(S,airUndo.pop());edit='';return draw(true)
 case 'edit':edit=k;draw();$('#num',page)?.select();return
 case 'commit':{let el=$('#num',page);if(!el||!Number.isFinite(el.valueAsNumber))return el?.focus();return change(edit,el.valueAsNumber)}
 case 'zoomFigure':{
  const f=$('.figure-window',layer),ctl=$('[data-a=zoomFigure]',layer),large=f.classList.toggle('magnified')
  ctl.textContent=large?'还原 −':'放大 +';ctl.setAttribute('aria-pressed',large);f.scrollTo((f.scrollWidth-f.clientWidth)/2,(f.scrollHeight-f.clientHeight)/2);return}
 case 'filter':filter=k;return show('q')
 case 'n':case 'q':case 'g':case 'r':case 'scan':case 'restart':return show(cmd)
 case 'reset':if(active()===2)S.step[sceneAt(last)]=0;return reset()
 case 'fresh':stopPlay();S=init();airUndo=[];go(1);return openChamber()
 case 'd':document.body.classList.toggle('dark');toolbar();return
 case 'f':if(document.fullscreenElement)return document.exitFullscreen()
  if(document.fullscreenEnabled&&!stage.classList.contains('focus'))return document.documentElement.requestFullscreen().catch(()=>{stage.classList.toggle('focus');toolbar()})
  stage.classList.toggle('focus');return toolbar()
 }
}
let ignoreDigit=0,undoKey=''
stage.addEventListener('click',e=>{
 if(e.target===layer)return action('close')
 const b=e.target.closest('[data-a],[data-digit]')
 if(!b||b.disabled||b.closest('.mini'))return
 if(b.dataset.digit){if(performance.now()>ignoreDigit)action('edit:'+b.dataset.digit);return}
 if(b.closest('#hud')){b.blur();toastBar()}
 action(b.dataset.a)
})
stage.addEventListener('input',e=>{
 const k=e.target.dataset.slider;if(!k)return
 if(k==='phase'){if(undoKey!==k)remember();undoKey=k;stopPlay();setPhase(+e.target.value);return}
 change(k,+e.target.value,undoKey===k,true);undoKey=k
})
stage.addEventListener('change',()=>undoKey='')
function movePointer(e,d){
 const x=e.clientX,y=e.clientY
 if(d.type==='curve'){
  const pt=new DOMPoint(x,y).matrixTransform(d.mat)
  setPhase((pt.x-91)/375)
 }else if(d.type==='cylinder'){
  const next=clamp(d.phase+(Math.abs(y-d.y)>Math.abs(x-d.x)?(d.y-y)*1.8:x-d.x)/d.width,0,1)
  if(!d.moved&&S.phase!==next){remember();d.moved=true}
  setPhase(next)
 }else if(d.type==='digit'){
  const v=Math.trunc((d.y-y)/(mobile?12:15))
  if(v!==d.v){if(!d.moved){remember();d.moved=true}d.v=v;ignoreDigit=performance.now()+420;change(d.key,d.start+v*d.inc,true)}
 }
}
stage.addEventListener('pointerdown',e=>{
 if(overlay||!e.isPrimary||e.button!==0||e.target.closest('.v-trigger,#hud'))return
 const t=e.target.closest('[data-drag],[data-digit]'),d={type:'swipe',id:e.pointerId,x:e.clientX,y:e.clientY}
 if(t?.dataset.digit){
  Object.assign(d,{type:'digit',key:t.dataset.digit,start:S[t.dataset.digit],inc:+t.dataset.inc,v:0})
 }else if(t?.dataset.drag){
  stopPlay();d.type=t.dataset.drag
  if(d.type==='curve'){remember();d.mat=$('svg',t).getScreenCTM().inverse();movePointer(e,d)}
  else Object.assign(d,{phase:S.phase,width:t.getBoundingClientRect().width*.68})
 }else if(e.target.closest('button,a,input,summary,#layer'))return
 dragObj=d
 if(d.type==='curve'||d.type==='cylinder')stage.setPointerCapture(d.id)
})
window.addEventListener('pointermove',e=>{
 if(dragObj&&dragObj.id===e.pointerId)return movePointer(e,dragObj)
 if(!overlay&&!roomController&&e.pointerType==='mouse'&&e.clientY>innerHeight-108&&!e.target.closest('button,input,[data-drag],.cn-steps,.cn-legend'))toastBar()
})
window.addEventListener('pointerup',e=>{
 const d=dragObj;if(!d||e.pointerId!==d.id)return
 dragObj=null
 if(d.type==='swipe'){
  const dx=d.x-e.clientX,dy=d.y-e.clientY
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2)action(dx>0?'next':'prev')
  else if(Math.abs(dy)>47&&Math.abs(dy)>Math.abs(dx)*1.2)action(dy>0?'next':'prev')
  else if(Math.hypot(dx,dy)<7){if(Math.abs(e.clientX-innerWidth/2)>innerWidth*.4)action(e.clientX>innerWidth/2?'next':'prev');else toastBar()}
 }
})
window.addEventListener('pointercancel',()=>dragObj=null)
let lastWheel=0
stage.addEventListener('wheel',e=>{
 if(overlay||e.metaKey||e.ctrlKey||e.target.closest('input'))return
 const b=e.target.closest('[data-digit]')
 if(b){e.preventDefault();change(b.dataset.digit,S[b.dataset.digit]-Math.sign(e.deltaY)*(+b.dataset.inc));return}
 if(Math.abs(e.deltaY)>12&&performance.now()-lastWheel>610){lastWheel=performance.now();action(e.deltaY>0?'next':'prev')}
},{passive:false})
function advance(back){
 const p=active(), s=st()
 if(steps[p]!=null&&(back?s>0:s<steps[p]))return jump(s+(back?-1:1))
 if(p===3&&!back&&(playing||S.phase!==1))return play()
 go(S.p+(back?-1:1))
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||$('.v-lab[open]'))return
 const k=e.key.toLowerCase(),el=e.target
 if(k==='escape'){
  if(overlay)return dismissLayer()
  if(edit){edit='';return draw()}
  stage.classList.remove('focus');toolbar();hud.classList.remove('up');el.blur?.();return
 }
 if(el.id==='num'){if(k==='enter')action('commit');return}
 if(el.matches('input[type=range]')&&['arrowleft','arrowright','arrowup','arrowdown','home','end'].includes(k))return
 if(el.dataset.digit&&['arrowup','arrowdown'].includes(k)){
  e.preventDefault()
  const {digit,inc}=el.dataset
  change(digit,S[digit]+(k==='arrowup'?1:-1)*+inc)
  $$('.digit',page).find(b=>b.dataset.digit===digit&&b.dataset.inc===inc)?.focus({preventScroll:true})
  return
 }
 if((k==='enter'||k===' ')&&el.matches('[role=button][data-a]')){e.preventDefault();return action(el.dataset.a)}
 if(overlay){if(k===overlay)dismissLayer();else if(['g','q','r','n','d','f'].includes(k))action(k);return}
 if(k===' '&&el.matches('button:focus-visible'))return
 if(k===' '){e.preventDefault();if(!e.repeat)advance(e.shiftKey);return}
 const cmd={arrowleft:'prev',arrowright:'next',pageup:'prev',pagedown:'next',home:'go:1',end:'go:'+last,g:'g',n:'n',q:'q',r:'r',d:'d',f:'f'}[k]
 if(cmd){e.preventDefault();if(!e.repeat)action(cmd)}
})
document.addEventListener('visibilitychange',()=>{stage.classList.toggle('paused',document.hidden);if(document.hidden)stopPlay()})
document.addEventListener('fullscreenchange',()=>{toolbar();size()})
window.addEventListener('resize',size)
size();installTouchWheel();draw();openChamber()
})();
;(()=>{
 const css=document.createElement("style")
 css.textContent='.backTopic{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--ink);text-decoration:none;font-weight:700;padding:4px 2px}.backTopic:hover{color:var(--signal)}.backTopic:focus-visible{outline:2px solid var(--signal)}.backRoom{position:fixed;z-index:42;left:max(14px,env(safe-area-inset-left));top:max(14px,env(safe-area-inset-top));color:#eeede8;background:#0d0d0d;border:1px solid #64645f;font-size:13px;padding:9px 13px;opacity:.9}.backRoom:hover{color:#ff6840}body:not(:has(#jt-room)) .backRoom{display:none}.credit .backTopic{color:var(--signal)}.narrow .credit .backTopic{font-size:19px;padding-block:0}.focus .backTopic{display:none}'
 document.head.append(css)
 const link=cls=>{const a=document.createElement('a');a.href='./';a.className='backTopic '+cls;a.textContent='← 目录';a.setAttribute('aria-label','返回物理化学主题目录');return a}
 document.body.append(link('backRoom'))
 const nav=()=>{
  const el=document.querySelector('#foot .credit')
  if(!el||el.querySelector('.backTopic'))return
  if(el.firstChild?.nodeType===3)el.firstChild.nodeValue=el.firstChild.nodeValue.replace(/^物理化学/,'')
  el.prepend(link(''))
 }
 nav()
 new MutationObserver(nav).observe(document.querySelector('#foot'),{childList:true})
})();
