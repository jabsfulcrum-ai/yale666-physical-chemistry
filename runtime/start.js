// Inlined into index.html. Only the route table and startup state belong here.
(()=>{
 const {compact,runtime,style,home,bytes}=__START__
 const files=Object.keys(bytes)
 const routes=Object.fromEntries(Object.entries(compact).map(([id,[index,face,...parts]])=>{
  const resources=parts.map(i=>files[i])
  return [id,{js:files[index],face,resources,model:resources[0]}]
 }))
 const params=new URLSearchParams(location.search)
 const topic=params.get('topic'), lesson=Object.hasOwn(routes,topic)?routes[topic]:null
 const current=lesson||home, model=lesson?.model, native=params.get('render')==='png'
 const panel=document.querySelector('#boot-mask'),tiles=panel.querySelector('.boot-tiles')
 const copy=panel.querySelector('.boot-copy'),track=copy.querySelector('.boot-track'),failure=panel.querySelector('.boot-fault')
 const [retry,close]=failure.querySelectorAll('button')
 let mounted=false,failed=false,finished=false,launched=false,styleOK=false
 const memo=new Map(), received=new Map()
 const expected=new Set([current.js,...(lesson&&!native?[style,runtime,...lesson.resources]:[])])
 const total=[...expected].reduce((s,k)=>s+bytes[k],0)
 let count=0,frame=0
 function progress(){
  frame=0
  track.setAttribute('aria-valuenow',count)
  track.firstElementChild.style.transform='scaleX('+(count/total)+')'
 }
 track.setAttribute('aria-valuemax',total)
 function mark(url,size=bytes[url]){
  if(!expected.has(url)||finished||failed)return
  const prev=received.get(url)||0, next=Math.min(bytes[url],size)
  if(!(next>prev))return
  received.set(url,next)
  count+=next-prev
  // Coalesce network chunks. Painting a hidden progress bar is unnecessary.
  if(!copy.hidden&&!frame)frame=requestAnimationFrame(progress)
 }
 // No timer gates readiness. 600 ms only controls whether the explanation is shown.
 const explain=setTimeout(()=>{if(!failed&&!finished){progress();copy.hidden=false}},600)
 function complete(){
  if(failed||finished)return
  finished=true;clearTimeout(explain);cancelAnimationFrame(frame);progress();panel.remove()
 }
 retry.addEventListener('click',()=>location.reload())
 close.addEventListener('click',()=>panel.remove())
 function fail(error,critical=false){
  if(failed)return
  failed=true;clearTimeout(explain);cancelAnimationFrame(frame)
  if(!panel.isConnected)document.body.append(panel)
  panel.id=critical?'boot-mask':'boot-warning'
  tiles.hidden=copy.hidden=true
  panel.classList.add('boot-error');failure.hidden=false;close.hidden=critical
  failure.firstElementChild.textContent=critical?'课件加载失败':'实验装置加载失败，可继续使用课件'
  if(critical)retry.focus({preventScroll:true})
  if(!critical){
   if(!window.V2?.api)window.V2={fallback:'Assets unavailable'}
   else if(!window.V2.exit)window.V2.fail(error)
   window.dispatchEvent(new Event('studio-fallback'))
  }
  console.warn('Startup',error?.message||error)
 }
 // Chrome and Safari expose decompressed bytes to the stream. The build records
 // those exact lengths, including when the HTTP response is gzip or Zstandard.
 function readModel(url){
  if(memo.has(url))return memo.get(url)
  const controller=new AbortController()
  const task=(async()=>{
   const response=await fetch(url,{priority:'low',signal:controller.signal})
   if(!response.ok)throw Error('Model HTTP '+response.status)
   const n=bytes[url]
   if(!response.body?.getReader||!n){
    const buffer=await response.arrayBuffer()
    mark(url,buffer.byteLength);return buffer
   }
   const reader=response.body.getReader(),result=new Uint8Array(n)
   let offset=0
   for(;;){
    const {done,value}=await reader.read()
    if(done)break
    result.set(value,offset);offset+=value.byteLength;mark(url,offset)
   }
   if(offset!==n)throw Error('Incomplete model')
   return result.buffer
  })()
  task.controller=controller
  memo.set(url,task)
  task.catch(()=>{if(lesson&&memo.get(url)===task)memo.delete(url)})
  return task
 }
 function keepModel(url){
  if(lesson)return
  for(const [other,task] of memo)if(url!==other){
   memo.delete(other);task.controller.abort()
  }
 }
 // A bad preview cannot disable the whole directory.
 function previewWarning(on){
  if(failed)return
  if(!on){if(panel.id==='boot-warning')panel.remove();return}
  panel.id='boot-warning';panel.classList.add('boot-error')
  tiles.hidden=copy.hidden=true;failure.hidden=close.hidden=false
  failure.firstElementChild.textContent='三维预览加载失败，仍可进入课件'
  document.body.append(panel)
 }
 window.__startup={mark,complete,fail,readModel,keepModel,previewWarning,get styled(){return styleOK},get native(){return native||failed}}
 const script=(url,priority,ok,bad)=>{
  const el=document.createElement('script')
  el.async=true;el.fetchPriority=priority
  el.onload=()=>{mark(url);ok()}
  el.onerror=()=>bad(Error('Script unavailable: '+url))
  el.src=url;document.head.append(el)
 }
 const hints=new Set()
 function preloadMaps(route){
  if(!route||!('WebGL2RenderingContext'in window))return
  for(const url of route.resources){
   if(url===route.model||hints.has(url))continue
   hints.add(url)
   const hint=document.createElement('link')
   hint.rel='preload';hint.href=url;hint.fetchPriority='low'
   if(url.endsWith('.hdr')){hint.as='fetch';hint.crossOrigin='anonymous'}
   else hint.as='image'
   document.head.append(hint)
  }
 }
 function preview(id){
  if(failed||native||lesson)return
  const route=routes[id]
  keepModel(route?.model)
  if(!route)return
  start3D()
  if('WebGL2RenderingContext'in window){
   readModel(route.model).catch(()=>{})
   preloadMaps(route)
  }
 }
 function start3D(){
  if(launched||native||failed)return
  launched=true
  const link=document.createElement('link')
  link.rel='stylesheet';link.href=style
  link.onload=()=>{styleOK=true;mark(style)}
  link.onerror=()=>fail(Error('Studio stylesheet unavailable'))
  document.head.append(link)
  script(runtime,'low',()=>{
   if(!window.V2?.api)fail(Error('3D initialization failed'))
   else if(!lesson)window.__studio.rendererReady(window.V2)
  },fail)
  if(model&&'WebGL2RenderingContext'in window){readModel(model).catch(e=>fail(e));preloadMaps(lesson)}
 }
 function mount(){
  if(!window.__studio||!document.querySelector(lesson?'#jt-room':'.pc-directory #list'))return fail(Error('No lesson'),true)
  if(mounted)return
  mounted=true
  // The original chamber shutter is retained only for intentional replays.
  document.querySelector('#jt-room .jt-shutter')?.remove()
  if(native){window.V2={fallback:'png'};complete();return}
  if(!lesson){
   complete()
   window.V2={ready:false,key:null}
   window.__studio.enablePreview(preview)
   return
  }
  panel.id='boot-slot'
  start3D()
 }
 if(lesson)document.body.classList.add('dark')
 // Give the interactive lesson the first request. No WebGL work on an idle directory.
 script(current.js,'high',mount,e=>fail(e,true))
 // Lessons keep their original font preload. For home let the directory script
 // arrive before the 150 KB typeface competes for the same connection.
 if(lesson&&current.face){
  const link=document.createElement('link')
  link.rel='preload';link.as='font';link.type='font/woff2';link.crossOrigin='anonymous';link.href=current.face
  document.head.append(link)
 }
})()
