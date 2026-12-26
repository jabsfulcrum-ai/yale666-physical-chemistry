(()=>{'use strict';
const DATA={"edition":"public"};
/* CARNOT_DATA */
const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)], page=$('#page'),stage=$('#stage'),layer=$('#layer'),hud=$('#hud'),foot=$('#foot')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),pad=n=>String(n).padStart(2,'0'),clamp=(x,l,h)=>Math.max(l,Math.min(h,x))

const webEdition=true
// Numbered page positions come only from the current plan. The digits in Pxx identify the authored scene.
const sceneAt=n=>Number(PLAN.pages[n-1].id.slice(1))
const position=code=>PLAN.pages.find(x=>x.id==='P'+pad(code)).page
const active=()=>sceneAt(S.p)
const chapters=PLAN.routes.map(r=>r.id),ends=PLAN.routes.map(r=>r.pages.at(-1))
const chapter=p=>Math.max(0,PLAN.routes.findIndex(r=>r.pages.includes(p)))
const init=()=>({p:1,get scene(){return PLAN.pages[this.p-1].id},done:Object.fromEntries(chapters.map(id=>[id,false])),guess:{},frozen:false,step:{},phase:0,poses:{},vector:false,hot:373.15,sink:300,eta:60,lock:null,quiz:{},revealed:{},back:0,most:0})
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

const limits={hot:[350,1500,2,'K',4],sink:[180,340,2,'K',3],eta:[20,80,0,'%',2]}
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
  block(0,0,1600,900,black)+micro('PHYSICAL CHEMISTRY',44,52,298,paper)+micro('THERMODYNAMICS',1314,52,242,paper)+
  plus(800,43,red)+word('CARNOT',40,286,1520,268,paper)+
  block(0,319,1600,581,red)+micro('§ 3.2',44,390,116,black)+micro('HEAT ENGINE  /  03',1270,390,288,black)+
  word('IDEAL',48,614,1504,273,black)+word('CYCLE',48,840,1504,273,black))
 const bottom=board(1600,900,
  block(0,0,1600,900,black)+block(0,0,1600,302,red)+
  word('Q',117,213,221,223,black,'font-family:var(--math);font-style:italic')+
  word('W',657,226,220,247,black,'font-family:var(--math);font-style:italic')+
  word('η',1171,227,312,238,black,'font-family:var(--math);font-style:italic')+
  [515,1062].map(x=>`<path fill="${black}" d="M${x} 70h22l-62 162h-22z"/>`).join('')+
  block(0,311,1600,260,paper)+word('Q',321,517,198,211,black,'font-family:var(--math);font-style:italic')+
  word('1',520,540,67,106,black)+block(647,433,132,19,black)+block(703,380,19,126,black)+
  word('Q',806,517,198,211,black,'font-family:var(--math);font-style:italic')+word('2',1005,540,66,106,black)+
  block(1114,401,109,17,black)+block(1114,453,109,17,black)+word('?',1288,523,111,218,black)+
  [100,1450].map(x=>repeat(5,i=>block(x+i*20,360,8,163,black))).join('')+
  word('效率上限在哪里',116,827,1248,208,paper)+word('？',1378,830,181,213,red))
 function side(right){
  const bg=right?paper:black,ink=right?black:paper
  const num=right?'02':'01',cx=415,cy=408
  let scale=repeat(81,i=>{
   const angle=(i-40)*3.375, d=i%10===0?47:i%5===0?30:16
   return `<path transform="rotate(${angle} ${cx} ${cy})" stroke="${ink}" stroke-width="${i%10===0?8:3}" d="M${cx} 133v${d}"/>`
  })
  let needle=`<g transform="rotate(${right?-31:31} ${cx} ${cy})"><path fill="${red}" d="M394 197L415 112 436 197Z"/></g>`
  return board(830,900,block(0,0,830,900,bg)+
    micro(right?'(02)  COLD':'(01)  HOT',41,58,224,ink)+word(right?'低温端':'高温端',651,60,133,36,ink,'font-weight:700')+
    block(40,87,746,3,ink)+
    '<g class="jt-meter">'+scale+needle+`<circle cx="415" cy="408" r="292" stroke="${ink}" stroke-width="2" fill="none"/>`+
    word('T',274,487,209,350,ink,'font-family:var(--math);font-style:italic;font-weight:700')+
    word(right?'2':'1',484,524,86,148,ink)+
    block(56,643,718,223,bg)+'</g><g class="jt-h-value">'+word('热源',77,821,274,119,ink,'font-weight:800')+word(num,401,830,348,212,ink)+
    '</g><g class="jt-v-value">'+word('热源',225,672,380,86,ink,'font-weight:700')+word(num,154,828,522,155,ink)+'</g>'+
    block(44,863,742,4,ink)+[56,772].map(x=>plus(x,405,ink)).join(''))
 }
 const wheel=board(720,720,repeat(120,i=>`<path transform="rotate(${i*3} 360 360)" d="M360 18v${i%10===0?24:i%5===0?15:7}" stroke="${i%30===0?red:'#777774'}" stroke-width="${i%10?1.4:2.8}"/>`)+
  `<circle cx="360" cy="360" r="290" fill="none" stroke="#585856" stroke-dasharray="8 9"/><circle cx="360" cy="360" r="348" fill="none" stroke="#555552"/><path d="M0 360H720M360 0V720" stroke="#646461" stroke-dasharray="19 9 2 9"/>`)
 return `<div class="jt-space" aria-hidden="true">
  <div class="jt-wall jt-top">${top}</div><div class="jt-wall jt-bottom">${bottom}</div>
  <div class="jt-wall jt-l">${side(false)}</div><div class="jt-wall jt-r">${side(true)}</div>
  <div class="jt-rear">
   <div class="jt-instrument"><div class="jt-ring">${wheel}</div></div>
   <div class="jt-bar"><span><b></b> § 3.2</span><span>卡诺定理与热机效率</span></div>
   <div class="jt-headline">卡诺循环</div>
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
 room.setAttribute('aria-label','卡诺循环，卡诺定理与热机效率。按空格或回车进入实验，Esc 跳过开场。')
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
const names=['等温膨胀','绝热膨胀','等温压缩','绝热压缩']
const revNames=['等温压缩','绝热压缩','等温膨胀','绝热膨胀']
const pathNames=['CARNOT','PREDICTION','ONE CYCLE','ISOTHERMS','ADIABATS','NET WORK','VOLUME RATIOS','EFFICIENCY','HEAT QUALITY','HEAT QUOTIENT','REFRIGERATOR','TWO ENGINES','COUPLING','CARNOT THEOREM','REVIEW','REVISIT']
const data=CN.gas, A=data(1).Q, B=A-data(4).Q, Y=A-B
const joule=v=>fmt(v,1,false)+' J'
const stagePhase={3:0,4:.5,5:1.5,6:4,7:1,11:4}
const styledSection=p=>'cn p'+p+(p===1?' isPoster':'')
const at=p=>p===active()?S.phase:S.poses[p]??stagePhase[p]??0
const lineInfo=(p)=>{const v=at(p),rev=p===11,i=clamp(rev?Math.ceil(v)-1:Math.floor(v),0,3)
 return {v,rev,i,g:data(v),delta:rev?-1:1,leg:(rev?revNames:names)[i]}}
const status=(t,label,right='')=>`<div class="cn-head"><span>${t}　/　${label}</span>${right}</div>`
const box=(a,b,klass='')=>`<div class="cn-split ${klass}"><div class="cn-left panel">${a}</div><div class="cn-side panel">${b}</div></div>`
const kpi=(label,text)=>`<div><small>${label}</small><strong>${text}</strong></div>`
const param=(k,label,step=1)=>`<div class="cn-param">${group(label,drum(k))}${slider(k,limits[k][0],limits[k][1],step,label)}</div>`
const seg=(name,c=0,n=1)=>`<span class="cn-key" data-term="${name}">${c||name}</span>`
const mathBlock=(eq,tag='',c='')=>`<div class="cn-eq ${c}"><div class="cn-expression">${eq}</div>${tag?`<small>（3.2.${tag}）</small>`:''}</div>`
const posterRig=()=>svg(1000,485,`<image href="${COVER}" width="1000" height="485" preserveAspectRatio="xMidYMid meet"/>`,'class="rig" role="img" aria-label="剖开的气缸和可移动的恒温热源"')
function poster(){
 return `<div class="opening poster posterMain"><div class="posterFrame" aria-hidden="true"><div class="fin"></div><div class="horizon"></div></div>
 <div class="intro"><div class="eyebrow">物理化学　/　第三章</div><div class="hero">卡诺循环</div><div class="subtitle">卡诺定理与热机效率</div><div class="en">CARNOT CYCLE<br> &amp; THEOREM</div></div>
 <div class="posterArt">${degreeRing()}<div class="plate">${posterRig()}</div><div class="plateLabel"><span>§ 3.2　 /　 CARNOT</span><b>可逆热机</b></div></div>
 <div class="posterBottom"><span>物理化学　 /　 第七版 · 上册</span><b>Q　 /　 W　 /　 η</b></div></div>`
}
const predictions=[
 ['热源温度都在零开尔文以上，热机能把吸收的热全部变成功吗？','不能','冷源必然收到一部分热。循环一周，净输出功小于吸热量。',6],
 ['把两个热源的热力学温度都翻倍，可逆机的效率能保持不变吗？','能','温度比不变，效率也不变。450 K 与 300 K，和 900 K 与 600 K，效率都是 1/3。',9],
 ['只更换工质，能超过同一对热源间可逆机的效率吗？','不能','否则用它带动倒转的可逆机，就能只取一个热源的热，全部变成功。',14]]
const quizzes=[
 ['理想气体在高温等温膨胀时吸热，所以内能一定增加。',false,'理想气体的内能只由温度决定。吸收的热恰好补上对外做的功。',4],
 ['可逆机在 600 K 和 300 K 之间运行，每吸热 100 kJ，就向冷源放热 50 kJ。',true,'效率为 1 − 300 / 600 = 0.5。输出功 50 kJ，Q₂ = −50 kJ。',8],
 ['若有一台效率为 60% 的热机在 600 K 与 300 K 之间运转，它会违反第一定律。',false,'吸热 100 kJ，放热 40 kJ，做功 60 kJ，能量守恒。矛盾出在第二定律。',13]]
function review(p){
 const intro=p===2,quiz=p===15,n=st(p)
 const rows=(quiz?quizzes:predictions).map(([q,a,reason,back],i)=>{
  const seen=quiz?S.revealed[i]:i<n, val=quiz?S.quiz[i]:S.guess[i], yes=quiz?val===+a:val===a
  const choices=(quiz?['不成立','成立']:['能','不能','存疑']).map((x,j)=>btn(x,(quiz?'quiz:':'guess:')+i+':'+j,quiz?val===j:val===x,'',intro&&S.frozen?'disabled':'')).join('')
  return `<div class="cn-question"><strong>${pad(i+1)}</strong><div><h3>${q}</h3>${seen?`<p><b>${quiz?(yes?'正确':'再想一想'):a}</b>　${reason}</p>`:''}</div><div class="cn-choices">${intro||quiz?`<div class="group">${choices}</div>`:`<small>初猜　${val??'未作答'}</small>`}
  ${quiz?(seen?btn('回到证据 ↗','review:'+back):btn('核对','reveal:'+i,false,'major',val==null?'disabled':'')):intro?'':btn(seen?'回看证据 ↗':'揭晓 →',seen?'review:'+back:'jump:'+(i+1))}</div></div>`
 }).join('')
 const tail=intro?`<div class="cn-routes">${PLAN.routes.map((r,j)=>btn(`<span>${S.done[r.id]?'✓':pad(j+1)}</span>${r.id}　→`,'go:'+r.pages[0],S.done[r.id])).join('')}</div><div class="between">${btn(S.frozen?'重做初猜':'标记存疑项','unlock')}${chapters.every(id=>S.done[id])?btn('核对初猜 →','go:'+last,false,'major'):btn('按顺序开始 →','go:'+PLAN.routes[0].pages[0],false,'major')}</div>`:
 quiz?`<div class="between"><strong>已核对　${Object.keys(S.revealed).length} / 3</strong>${btn('回看初猜 →','go:'+last,false,'major')}</div>`:
 `<div class="between"><b>${n===3?'同一对热源之间，所有可逆机的效率相等，任何热机都不能超过它。':'先说出理由，再揭晓下一项。'}</b>${controls(p)}</div>`
 return `<div class="cn-review"><div class="panel cn-questions">${rows}</div>${tail}</div>`
}
// The same phase drives the engineering drawing, WebGL rig and state point.
function outline(p){
 const {g,i,v}=lineInfo(p),x=151+g.V*10.4
 const pipe=(y,T,on)=>rect(on?68:39,y,74,54,on?'var(--accent)':'var(--fill)',1.7)+txt(on?105:76,y+33,T+' K','','middle','style="font:600 16px var(--mono);fill:'+(on?'#0d0d0d':'var(--ink)')+'"')
 return svg(620,224,pipe(55,450,i===0&&(p!==11||v>0))+pipe(116,300,i===2)+rect(142,41,9,142,'url(#hatch)',2)+rect(151,41,366,12,'url(#hatch)',2)+rect(151,171,366,12,'url(#hatch)',2)+seq(35,k=>line(151+10.4*k,42,151+10.4*k,k%5?47:52,.9))+rect(x+18,105,581-x-18,14,'var(--fill)',2)+rect(x,54,18,116,'var(--ink)',2)+rect(581,81,14,62,'url(#hatch)',2)+seq(49,k=>dot(160+(x-171)*(.5+.45*Math.sin((k+1)*76+v*(2+k%7))),61+102*(.5+.48*Math.cos(k*94+v*(2+k%4))),k%7?2:3,k%7?'currentColor':'var(--signal)',0))+txt((151+x)/2,207,'V = '+g.V.toFixed(2)+' L','','middle','style="font:16px var(--mono)"'),'class="rig" role="img" aria-label="气缸的活塞和左右运动的活塞杆"')
}
const opt=p=>({compact:[3,11].includes(p),reverse:p===11,area:(p===6&&st(p)>0)||p===11,focus:[null,null,null,null,'iso','adi',null,'adi'][p]})
const chart=p=>`<div class="cn-plot" data-drag="curve">${CN.pv(at(p),opt(p))}</div>`
function liveRead(p){
 const {g,i,v,rev,leg}=lineInfo(p), reference=rev?data(4):data(0), output=reference.W-g.W,heat=g.Q-reference.Q
 const labels=rev?['热端放热','隔热升温','冷端吸热','隔热降温']:['热端吸热','隔热降温','冷端放热','隔热升温']
 const done=rev?v===0:v===4
 const result=rev?'输入功 '+joule(Y)+'，从冷源吸热 '+joule(B)+'。制冷系数为 2。':'净吸热 '+joule(Y)+'，对外净做功 '+joule(Y)+'。'
 return `<div class="cn-state"><small>${done?'01　/　复位':(rev?[2,3,4,1][i]:i+1)+' → '+(rev?i+1:[2,3,4,1][i])+'　/　'+labels[i]}</small><b>${done?'回到初态':leg}</b></div>
 <div class="cn-metrics">${kpi('T　/　K',g.T.toFixed(1))}${kpi('V　/　L',g.V.toFixed(2))}${kpi('p　/　kPa',g.p.toFixed(1))}</div>
 <div class="cn-metrics">${kpi('累计 Q　/　J',fmt(heat))}${kpi('累计 W　/　J',fmt(-output))}${kpi('ΔU　/　J',fmt(g.U))}</div>
 ${hint(done?result:rev?['压缩气体，把热送往高温热源。','气体受压升温，直到与热源同温。','冷源的热进入气体，补上膨胀做的功。','先断开热源。气体绝热膨胀，温度下降。'][i]:['上方热源贴合，边吸热边对外做功。','断开热源，膨胀所做的功来自内能。','下方冷源贴合，气体受压并放热。','外界做功补回内能，气体升至 450 K。'][i])}`
}
function cycle(p){
 const rev=p===11
 const order=rev?[3,2,1,0]:[0,1,2,3]
 return box(`<div class="cn-machine" data-drag="cylinder">${outline(p)}</div>${chart(p)}`,
 status('FIG. 3.2.1',rev?'逆循环':'正循环',btn(S.vector?'三维模型':'线稿','vector',S.vector))+
 `<div class="cn-read">${liveRead(p)}</div><div class="cn-phase"><div>${order.map(i=>btn((rev?[2,3,4,1][i]:i+1)+' → '+(rev?i+1:[2,3,4,1][i]),'phase:'+(rev?i+1:i),i===lineInfo(p).i)).join('')}</div>
 <input aria-label="循环进度" type="range" data-slider="phase" min="0" max="4" step=".001" value="${rev?4-at(p):at(p)}"></div>
 <div class="between">${btn(playing&&active()===p?'暂停':rev?'反向运行 ▷':'运行一周 ▷','play',false,'major')}${btn('回到起点','origin')}${btn('放大曲线','scan:1')}</div>
 <small>${rev?'制冷系数 = 从冷源吸收的热 / 输入的功':'工质为 1 mol 单原子理想气体，外界做功取正。'}</small>`,'cn-lab')
}

const ratio=frac('V₂','V₁'),coldRatio=frac('V₄','V₃'),tempRatio=frac('T₂','T₁')
const Cv='C<sub>V,m</sub>',adi=(a,b)=>'('+frac(a,b)+')<sup>R/'+Cv+'</sup>'
const proof={
 4:[
 ['等温的条件','ΔU = 0','Q = −W = ∫ p dV','理想气体的温度固定，内能不变。沿可逆路径，外压与气体压强的差趋于零。'],
 ['代入状态方程','p = nRT / V','Q = nRT ln '+frac('V<sub>终</sub>','V<sub>初</sub>'),'积分时 n、R 和 T 都是常量。体积增大，积分为正，体积减小，积分为负。'],
 ['热端　1 → 2','Q₁ = −W₁','Q₁ = nRT₁ ln '+ratio,'体积从 10 L 增至 15 L，气体吸热 '+joule(A)+'，对外做等量的功。',1],
 ['冷端　3 → 4','Q₂ = −W₃','Q₂ = nRT₂ ln '+coldRatio,'压缩时对数为负。气体放热 '+joule(B)+'，Q₂ 取负号。下标 2 指冷源，W₃ 指第三步。',3]],
 5:[
 ['隔热的条件','Q = 0','ΔU = W','断开两只热源。能量只靠做功传递，必须区分气体做功和外界做功。'],
 ['定容热容','dU = n'+Cv+' dT','W = n'+Cv+' ΔT','理想气体的内能只随温度变。这里取恒定的摩尔定容热容，单原子气体取 3R / 2。'],
 ['膨胀　2 → 3','T₁ → T₂','W₂ = n'+Cv+' (T₂ − T₁)','气体对外做功，温度从 450 K 降到 300 K，内能减少 '+joule(225*CN.R)+'。',2],
 ['压缩　4 → 1','T₂ → T₁','W₄ = n'+Cv+' (T₁ − T₂)','外界压缩气体，内能升回原值。两段绝热功等大反向，W₂ + W₄ = 0。',4]],
 6:[
 ['初末态相同','ΔU = 0','0 = Q₁ + Q₂ + W','循环过程的内能没有净变化。膨胀时输出的功与压缩时输入的功却不相等。'],
 ['积分的方向','−W = ∮ p dV','−W = Q₁ + Q₂','膨胀时气体对外做功，压缩时外界对气体做功。两块曲线下面积相减，圈内面积就是一周的净输出功。'],
 ['代回两次传热','−W = nRT₁ ln '+ratio,'+ nRT₂ ln '+coldRatio,'第一项为正，第二项为负。代入后得到 '+joule(A)+' − '+joule(B)+' ≈ '+joule(Y)+'。',5]],
 7:[
 ['可逆绝热','n'+Cv+' dT = −p dV','dT / T = −(R / '+Cv+') dV / V','沿可逆绝热线，代入 p = nRT / V。积分后，T 与 V 的同一幂次的乘积不变。'],
 ['两条绝热线','T₁ / T₂ = '+adi('V₃','V₂'),'T₁ / T₂ = '+adi('V₄','V₁'),'分别从状态 2 到 3、从状态 1 到 4 比较。两段跨越相同的温度范围，指数也相同。'],
 ['约去相同指数',frac('V₃','V₂')+' = '+frac('V₄','V₁'),frac('V₃','V₄')+' = '+ratio,'对角交叉相乘，V₁V₃ = V₂V₄。两条等温线的膨胀体积比相同，示例中均为 1.5。'],
 ['反向积分','ln '+coldRatio+' = −ln '+ratio,'−W = nR(T₁ − T₂) ln '+ratio,'冷端从大体积压到小体积，体积比取倒数。将负号提出，就能合并上一幕的两项。',6]],
 8:[
 ['定义','η = '+frac('−W','Q₁'),'η = '+frac('Q₁ + Q₂','Q₁'),'分子是整圈对外做的净功，分母只取从高温热源吸收的热量。'],
 ['代入热量与功','η = '+frac(seg('a','nR')+seg('b','(T₁ − T₂)')+seg('c',' ln (V₂/V₁)'),seg('d','nR')+seg('e','T₁')+seg('f',' ln (V₂/V₁)')),'','两项都含有 nR 和同一个体积比的对数。先找出分子与分母中能一起消去的量。'],
 ['消去公共因子','η = '+frac(seg('b','T₁ − T₂'),seg('e','T₁')),'η = 1 − '+tempRatio,'温度用开尔文表示。高温固定时，降低冷源温度可以提高效率。',7],
 ['带回这台热机','η = 1 − '+frac('300 K','450 K'),'η = 33.33%','T₁ > T₂ > 0，所以效率小于 1。三个焦耳的吸热量中，最多有一个焦耳变为净输出功。']],
 10:[
 ['同一效率的两种写法','η = 1 + '+frac('Q₂','Q₁'),'η = 1 − '+tempRatio,'把能量收支算出的效率与温度给出的效率相等。注意 Q₂ 已经是负值。'],
 ['移项，再交叉相乘',frac('Q₂','Q₁')+' = −'+tempRatio,'T₁Q₂ = −T₂Q₁','去掉两边相同的 1。再乘 Q₁T₁，把热量和另一个热源的温度配对。'],
 ['同除以 T₁T₂',frac('Q₁','T₁')+' + '+frac('Q₂','T₂')+' = 0','Σ Qᵣ / T = 0','可逆卡诺循环中，各段热温商的代数和为零。两段绝热过程没有传热。',8],
 ['校验单位和符号',frac('Q₁','T₁')+' = +3.371 J/K',frac('Q₂','T₂')+' = −3.371 J/K','热量之和为 '+joule(Y)+'，热温商之和却是零。两种求和不能混用。']],
 13:[
 ['反转可逆机','Q₁,ᵢ + Q₁,ᵣ = 0','100 − 100 = 0','把可逆机倒转。它向热源送回 100 kJ，正好抵消另一台热机从热源取得的热量。'],
 ['扣除驱动功','Aᵢ = 100 ηᵢ','A<sub>净</sub> = 100 (ηᵢ − 0.5)','可逆机倒转需输入 50 kJ 功。待检机输出更多时，多出的功可直接送给外界。数值单位为 kJ。'],
 ['只看净变化','Q<sub>冷，净</sub> = A<sub>净</sub>','','']],
 14:[
 ['比较任意一台与可逆机','ηᵢ ≤ ηᵣ','ηᵣ = 1 − '+tempRatio,'如果待检机效率更高，组合装置就违反开尔文说法。所以任一热机的效率都有这个上限。'],
 ['让可逆机 B 倒转','η<sub>A</sub> ≤ η<sub>B</sub>','A → B⁻¹','把 A 当作待检机，B 当作参照。若 A 效率更高，就能带动 B 倒转并留下多余功。'],
 ['交换两机的位置','η<sub>B</sub> ≤ η<sub>A</sub>','B → A⁻¹','A 也是可逆机，也能倒转。同样的推理给出相反方向的不等式。'],
 ['卡诺定理','η<sub>A</sub> = η<sub>B</sub> = ηᵣ','ηᵣ = 1 − '+tempRatio,'只要在相同的两个恒温热源间可逆运行，效率就相等，与工质无关。热温商之和为零也随之成立。']]
}
const steps={...Object.fromEntries(Object.entries(proof).map(([p,a])=>[p,a.length-1])),[sceneAt(last)]:3}
function controls(p){
 const n=st(p)
 return `<div class="cn-steps">${btn('←','step:-1',false,'','aria-label="上一步" '+(n?'':'disabled'))}<div>${seq(steps[p]+1,i=>btn(pad(i+1),'jump:'+i,i===n,'','aria-label="第'+(i+1)+'步"'))}</div>${n===steps[p]&&p===sceneAt(last)?btn('返回主线','go:'+position(2),false,'major'):btn(n===steps[p]?'下一幕 →':'下一步 →',n===steps[p]?'next':'step:1',false,'major')}</div>`
}
function explain(p){
 const n=st(p)
 let [label,a,b,note,tag]=proof[p][n]
 if(p===13&&n===2){
  const z=S.eta-50
  b=(z<0?'−':'')+Math.abs(z)+' kJ'
  note=z>0?'两个工质都已复原。唯一结果是从冷源取热 '+z+' kJ，全部变成功。这违反开尔文说法。':z===0?'所有交换都抵消，既没有净功，也没有净传热。两机效率相等时不产生矛盾。':'净输入 '+(-z)+' kJ 功，冷源得到等量的热。这不违反开尔文说法。把效率调到 50% 以上再比较。'
 }
 return status('STEP '+pad(n+1),label)+mathBlock(a,tag&&!b?tag:'',p===8&&n===1?'cn-wide':'')+(b?mathBlock(b,tag,'cn-result'):'')+hint(note)+controls(p)
}
function formula(p){
 const n=st(p)
 let left
 if(p===8||p===10){
  const isTen=p===10,raw=isTen?[A,-B,0]:[A,-B,-Y]
  left=status('DATA',isTen?'热量与温度':'每循环能量收支')+`<div class="cn-bars">${raw.map((x,i)=>bar((isTen?['高温吸热　Q₁','低温放热　Q₂','热温商之和']:['高温吸热　Q₁','低温放热　Q₂','外界做功　W'])[i],isTen&&n>1?x/[450,300,1][i]:x,isTen&&n>1?4:A,isTen&&n>1?'J/K':'J',i===0)).slice(0,isTen&&n<2?2:3).join('')}</div>`+
   `<div class="cn-note">${isTen?(n>1?'热温商等大、异号。':'先比较热量。再看除以各自温度之后的差别。'):'ΔU = Q₁ + Q₂ + W = 0　　/　　净输出功为 −W'}</div>`
 }else{
  const {g}=lineInfo(p)
  left=chart(p)+`<div class="cn-legend between"><span>${p===6?'1 kPa · L = 1 J':'拖动曲线上的点'}</span><b class="cn-value">${g.T.toFixed(1)} K　/　${g.V.toFixed(2)} L</b>${btn('放大 ↗','scan:1')}</div>`
 }
 return box(left,explain(p),p===8||p===10?'cn-algebra':'cn-theory')
}
function bar(label,value,max,u,accent=false){
 return `<div class="cn-bar"><div class="between"><b>${label}</b><output>${fmt(value,u==='J/K'?3:1)} ${u}</output></div><div><i style="width:${50*Math.abs(value)/max}%;left:${50+50*Math.min(0,value)/max}%;background:var(--${accent?'signal':'ink'})"></i></div></div>`
}

function heat(e){
 const a=100*(1-e.sink/e.hot)
 return `<div class="cn-heat"><div class="between"><b>热源　${(e.hot-273.15).toFixed(2)} °C</b><span>冷源　${e.sink.toFixed(2)} K</span></div><div class="cn-stack"><i style="width:${a}%"></i>${seq(19,i=>`<b style="left:${(i+1)*5}%"></b>`)}</div><div class="between"><strong>${a.toFixed(2)} kJ</strong><span>${(100-a).toFixed(2)} kJ</span></div></div>`
}
function quality(){
 const e=100*(1-S.sink/S.hot)
 return box(status('Q₁ = 100 kJ','同量热能的做功能力')+`<div class="cn-heat-key"><b>最大输出功</b><span>向冷源放热</span></div>`+heat(S)+heat(S.lock||{hot:S.hot>=800?373.15:1273.15,sink:S.sink})+`<div class="between"><small>${S.lock?'下行为锁定的对照组':'下行对照保持冷源温度相同'}</small>${btn(S.lock?'解除锁定':'锁定当前值','lock',!!S.lock)}</div>`,
 status('ηᵣ','可逆机的效率上限',btn('撤销','undo',false,'',airUndo.length?'':'disabled'))+
 mathBlock('1 − '+frac(S.sink.toFixed(2),S.hot.toFixed(2))+' = '+e.toFixed(2)+'%','', 'cn-result')+
 param('hot','高温热源 T₁',.01)+`<div class="group">${btn('100 °C','set:hot:373.15',S.hot===373.15)}${btn('1 000 °C','set:hot:1273.15',S.hot===1273.15)}</div>`+param('sink','低温热源 T₂',.01)+hint('用开尔文计算温度比。上下拖动数字、滚动鼠标或直接输入，再锁定一组数值作比较。'),'cn-quality')
}
function network(p){
 const n=st(p),m=p===12?'pair':n===2?'net':'couple',d=S.eta-50
 return box(`<div class="cn-flow">${CN.network(m,S.eta/100,p===12?2:n)}</div><div class="cn-legend between">${p===12?'<span>图 3.2.2　/　两机正转</span>':`<span>ηᵢ　${S.eta}%</span>${slider('eta',20,80,1,'假设的热机效率')}`}${btn('放大 ↗','scan:2')}</div>`,
 p===13?explain(p):status('ηᵣ = 50%','假设与可逆机比较')+param('eta','待检机效率 ηᵢ')+
 `<div class="group">${[40,50,60].map(x=>btn(x+'%','set:eta:'+x,S.eta===x)).join('')}</div>
 <div class="cn-metrics">${kpi('输出功差',fmt(d,0)+' kJ')}${kpi('放热量之差',fmt(-d,0)+' kJ')}</div>`+
 hint(!d?'两机吸热相等、效率相同，输出功和放热量也相等。':`若待检机${d>0?'多':'少'}做 ${Math.abs(d)} kJ 的功，就向冷源${d>0?'少':'多'}放 ${Math.abs(d)} kJ 的热。能量收支仍然平衡。`)+
 btn('倒转可逆机 →','go:'+position(13),false,'major'),'cn-network')
}
function theorem(){
 const n=st(14)
 const rev=n===2
 const pair=['i','r'],letters=n?rev?['B','A']:['A','B']:pair
 const gear=(x,l,f)=>dot(x,198,87,'var(--paper)',2)+seq(48,j=>`<path transform="rotate(${7.5*j} ${x} 198)" d="M${x} 118v${j%4?7:16}" stroke="currentColor"/>`)+txt(x,219,l,'','middle','style="font:italic 66px var(--math)"')+txt(x,320,f,'','middle','style="font-size:21px"')
 return box(status('T₁ > T₂','同一对热源')+svg(620,375,gear(145,letters[0],n===3?'可逆机':'正向做功')+gear(475,letters[1],n===3?'可逆机':n?'反向运行':'可逆机')+txt(310,219,n===3?'=':'≤','','middle','style="font:64px var(--math);fill:var(--signal)"')+txt(310,54,n===3?'效率相等':'比较正向运行的效率','','middle','style="font-size:22px"')+path('M35 86H585',3,'var(--signal)')+path('M35 350H585',3),'class="cn-pair"')+btn('回看组合装置 ↗','review:13'),explain(14),'cn-theorem')
}
function render(num){
 const p=sceneAt(num)
 if(p===1)return poster()
 const body=[2,15,sceneAt(last)].includes(p)?review(p):[3,11].includes(p)?cycle(p):p===9?quality():p===12||p===13?network(p):p===14?theorem():formula(p)
 return `<header><div class="corner"><span>§ 3.2　/　${pad(num)} — ${pathNames[p-1]}</span><strong>${p===2?'主线总览':num===last?'课堂小结':'第'+'一二三'[chapter(num)]+'段　/　'+chapters[chapter(num)]}</strong></div><h1><span>${COPY[num-1].title}</span></h1><p>${COPY[num-1].body}</p></header><div class="content">${body}</div>`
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
 foot.innerHTML=`<span class="credit">物理化学 / 卡诺循环 / § 3.2<span class="speaker">${p<3?'引言':p===last?'小结':chapters[chapter(p)]}</span></span>${S.back?btn('↩ 返回第 '+pad(S.back)+' 幕','return',false,'major'):j<0?'':btn('继续直读 →','next')+btn('记录 '+pad(j+1)+' 并回总览','record',false,'major')}<b class="mono">${pad(p)} / ${last}</b>`
 $('#progress').style.width=(100*p/last)+'%'
 lastP=p;toolbar()
}
function stopPlay(){
 if(playing){cancelAnimationFrame(raf);playing=false}
 const b=$('[data-a="play"]',page)
 if(b)b.textContent=active()===11?'反向运行 ▷':'运行一周 ▷'
}
function setPhase(x){
 const p=active(); S.phase=clamp(x,0,4)
 const a=$('.cn-plot',page)
 if(!a)return
 a.innerHTML=CN.pv(S.phase,opt(p))
 const {g,i,rev}=lineInfo(p),b=$('.cn-read',page)
 if(b){
  b.innerHTML=liveRead(p)
  const sketch=$('.cn-machine>svg',page)
  if(sketch)sketch.innerHTML=outline(p).replace(/^<svg[^>]*>|<\/svg>$/g,'')
  $('[data-slider="phase"]',page).value=rev?4-S.phase:S.phase
  $$('.cn-phase button',page).forEach((t,j)=>t.classList.toggle('sel',(rev?3-j:j)===i))
 }else $('.cn-value',page).textContent=g.T.toFixed(1)+' K　/　'+g.V.toFixed(2)+' L'
}
function play(){
 if(playing)return stopPlay()
 const d=active()===11?-1:1
 if((d>0&&S.phase===4)||(d<0&&S.phase===0))setPhase(d>0?0:4)
 playing=true;const start=performance.now(),r=S.phase
 $('[data-a="play"]',page).textContent='暂停'
 let updated=0
 const loop=now=>{
  if(!playing)return
  if(now-updated>=32){setPhase(r+d*(now-start)/3650);updated=now}
  if(d>0?S.phase===4:S.phase===0)return stopPlay()
  raf=requestAnimationFrame(loop)
 }
 raf=requestAnimationFrame(loop)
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
  const pv=k==='scan:1',fig=pv?CN.pv(at(active()),{...opt(active()),compact:false,area:true}):CN.network(active()===13?(st(13)===2?'net':'couple'):'pair',S.eta/100)
  body=`<section class="panel origBox sfFig"><div class="between"><h2>${pv?'卡诺循环的 p–V 图':'热机与可逆机'}</h2><div class="group">${btn('放大 +','zoomFigure',false,'','aria-pressed="false"')}${btn('关闭　Esc','close')}</div></div>
   <div class="figure-window" tabindex="0"><div class="original">${fig}</div></div><small>据教材 § 3.2　/　${pv?'第 96 页　图 3.2.1':'第 97 页　图 3.2.2'} 重绘。数值为示例。放大后可拖动。</small></section>`
 }
 if(k==='g')body=`<section class="index">${head('全页索引　/　'+last+' 幕')}<div class="grid">${PLAN.pages.map(({page:n,title})=>`<div tabindex="0" role="button" data-a="go:${n}" class="thumb ${n===p?'now':''}"><div inert class="mini"><div class="surface ${styledSection(n)}">${render(n)}</div></div><span>${n>=3&&n<last&&S.done[chapters[chapter(n)]]?'● ':''}${pad(n)}　${title}</span></div>`).join('')}</div><div class="keyline">← → 翻页　　Space 推进　　Shift + Space 回退　　N 讲稿　　Q 问答　　R 依据　　D 深浅　　F 全屏</div></section>`
 if(k==='n')body=head('讲稿　/　'+pad(p))+`<h3>${c.title}</h3><p>${c.body}</p><h3>演示与讲解</h3><p>${c.note}</p><h3>追问　/　${c.q}</h3><p>${c.a}</p>${p<last?'<h3>下一幕</h3><p>'+COPY[p].title+'</p>':''}${btn('教材依据 ↗','r')}`
 if(k==='q'){
  body=head('课堂问答')+`<div class="group">${['当前内容','全部问题'].map(s=>btn(s,'filter:'+s,s===filter)).join('')}</div>`+COPY.map((z,i)=>filter==='当前内容'&&z.route!==c.route?'':`<details ${i===p-1?'open':''}><summary>${z.q}</summary><p>${z.a}</p>${btn('回到 P'+pad(i+1)+' ↗','go:'+(i+1))}</details>`).join('')
 }
 if(k==='r')body=head('教材与演示依据')+`<h3>本幕　/　第 ${c.source} 页</h3><p>天津大学物理化学教研室编《物理化学》第七版上册，第三章 § 3.2，第 95–98 页。式（3.2.1）至（3.2.8），图 3.2.1 与图 3.2.2。</p>
 <h3>符号与边界</h3><p>以工质为系统。Q 表示吸收的热，W 表示外界对系统做的功。热机吸热 Q₁ &gt; 0，放热 Q₂ &lt; 0，净输出功为 −W，温度用 K。</p>
 <h3>计算示例</h3><p>取 1 mol 单原子理想气体，Cᵥ,ₘ = 3R / 2。450 K 等温膨胀从 10 L 到 15 L，随后绝热膨胀到 300 K。两机比较另取 600 K 与 300 K。数值、线稿和三维模型为课堂示例。</p>
 <h3>图解</h3><div class="group">${btn('循环曲线 ↗','scan:1')}${btn('两机比较 ↗','scan:2')}</div>`
 layer.innerHTML=['n','q','r'].includes(k)?`<section class="drawer">${body}</section>`:body
 layer.dataset.kind=k;layer.querySelector('button')?.focus({preventScroll:true})
}
function go(n){
 stopPlay();closeLayer();roomController?.close();edit='';dragObj=null
 if(active()===2&&!S.frozen&&n!==position(2))S.step[sceneAt(last)]=0
 if(active()===2&&n!==position(2)&&Object.keys(S.guess).length)S.frozen=true
 if(active() in stagePhase)S.poses[active()]=S.phase
 if(S.back===n)S.back=0
 S.p=clamp(n,1,last)
 S.phase=S.poses[active()]??stagePhase[active()]??0;draw()
}
function jump(j){
 const p=active()
 if(!(p in steps))return
 j=S.step[p]=clamp(j,0,steps[p])
 if([4,5,6,7].includes(p))S.phase=({4:[.5,.5,.5,2.5],5:[1.5,1.5,1.5,3.5],6:[0,2,4],7:[1.5,3.5,2,4]})[p][j]
 draw(true)
}
function remember(){
 airUndo.push({hot:S.hot,sink:S.sink});if(airUndo.length>60)airUndo.shift()
}
function change(k,x,remembered=false,slide=false){
 if(!limits[k]||!Number.isFinite(x))return
 const [lo,hi,d]=limits[k]
 if(!remembered&&k!=='eta')remember()
 S[k]=+clamp(x,lo,hi).toFixed(d)
 if(k==='eta'&&st(13)===2&&active()===12)S.step[13]=0
 edit='';draw(!slide,slide?k:'')
}
function reset(){
 stopPlay();edit=''
 const p=active(),f=init()
 for(const k of ({2:['guess','frozen','most'],3:['vector'],9:['hot','sink','lock'],11:['vector'],12:['eta'],13:['eta'],15:['quiz','revealed']}[p]||[]))S[k]=f[k]
 if(p===9)airUndo=[]
 S.step[p]=0;S.phase=stagePhase[p]??0;draw()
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
 case 'vector':S.vector=!S.vector;draw();return
 case 'guess':if(!S.frozen)S.guess[k]=['能','不能','存疑'][b];return draw()
 case 'unlock':if(S.frozen){S.frozen=false;S.guess={};S.step[sceneAt(last)]=0}else predictions.forEach((_,i)=>S.guess[i]??='存疑');return draw()
 case 'quiz':S.quiz[k]=+b;delete S.revealed[k];return draw()
 case 'reveal':S.revealed[k]=true;return draw(true)
 case 'jump':return jump(+k)
 case 'step':return jump(st()+(+k))
 case 'record':S.done[chapters[chapter(p)]]=true;return go(position(2))
 case 'phase':stopPlay();return setPhase(+k)
 case 'play':return play()
 case 'origin':stopPlay();return setPhase(stagePhase[active()])
 case 'set':return change(k,+b)
 case 'lock':S.lock=S.lock?null:{hot:S.hot,sink:S.sink};return draw(true)
 case 'undo':if(airUndo.length)Object.assign(S,airUndo.pop());edit='';return draw(true)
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
 if(k==='phase'){stopPlay();setPhase(active()===11?4-Number(e.target.value):+e.target.value);return}
 change(k,+e.target.value,undoKey===k,true);undoKey=k
})
stage.addEventListener('change',()=>undoKey='')
function movePointer(e,d){
 const x=e.clientX,y=e.clientY
 if(d.type==='curve'){
  const pt=new DOMPoint(x,y).matrixTransform(d.mat)
  let v=CN.nearest(pt.x,pt.y,opt(active()))
  if(v<.01&&S.phase>3.5)v=4
  setPhase(v)
 }else if(d.type==='cylinder'){
  const wanted=clamp(d.V+(x-d.x)/d.width*11.6/.145,10,data(2).V),f=wanted<=15?Math.log(wanted/10)/Math.log(1.5):1+Math.log(wanted/15)/Math.log(data(2).V/15)
  const r=wanted>=data(3).V?2+Math.log(data(2).V/wanted)/Math.log(1.5):3+Math.log(data(3).V/wanted)/Math.log(data(3).V/10)
  if(d.turn&&((d.turn===1&&x<d.last)||(d.turn===-1&&x>d.last))){d.comp=active()===11?d.turn===-1:d.turn===1;d.V=d.turn===1?data(2).V:10;d.x=d.last}
  d.last=x;d.turn=wanted>=data(2).V-1e-6?1:wanted<=10.00001?-1:0
  setPhase(d.comp?r:f)
 }else if(d.type==='digit'){
  const v=Math.trunc((d.y-y)/(mobile?12:15))
  if(v!==d.v){d.v=v;ignoreDigit=performance.now()+420;change(d.key,d.start+v*d.inc,true)}
 }
}
stage.addEventListener('pointerdown',e=>{
 if(overlay||!e.isPrimary||e.button!==0||e.target.closest('.v-trigger,#hud'))return
 const t=e.target.closest('[data-drag],[data-digit]'),d={type:'swipe',id:e.pointerId,x:e.clientX,y:e.clientY}
 if(t?.dataset.digit){
  Object.assign(d,{type:'digit',key:t.dataset.digit,start:S[t.dataset.digit],inc:+t.dataset.inc,v:0})
  if(d.key!=='eta')remember()
 }else if(t?.dataset.drag){
  stopPlay();d.type=t.dataset.drag
  if(d.type==='curve'){d.mat=$('svg',t).getScreenCTM().inverse();movePointer(e,d)}
  else Object.assign(d,{last:d.x,V:data(S.phase).V,comp:S.phase>2&&S.phase<4||S.phase===2&&active()!==11||S.phase===4&&active()===11,width:t.getBoundingClientRect().width})
 }else if(e.target.closest('button,a,input,summary,#layer'))return
 dragObj=d
 if(d.type==='curve'||d.type==='cylinder')stage.setPointerCapture(d.id)
})
window.addEventListener('pointermove',e=>{
 if(dragObj&&dragObj.id===e.pointerId)return movePointer(e,dragObj)
 if(!overlay&&!roomController&&e.pointerType==='mouse'&&e.clientY>innerHeight-108)toastBar()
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
 if(overlay||e.metaKey||e.ctrlKey)return
 const b=e.target.closest('[data-digit]')
 if(b){e.preventDefault();change(b.dataset.digit,S[b.dataset.digit]-Math.sign(e.deltaY)*(+b.dataset.inc));return}
 if(Math.abs(e.deltaY)>12&&performance.now()-lastWheel>610){lastWheel=performance.now();action(e.deltaY>0?'next':'prev')}
},{passive:false})
function advance(back){
 const p=active(), s=st()
 if(steps[p]!=null&&(back?s>0:s<steps[p]))return jump(s+(back?-1:1))
 if([3,11].includes(p)&&!back&&(playing||S.phase!==(p===3?4:0)))return play()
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

