// Injected inside a lesson closure. SVG <use> keeps the original geometry and
// animations. Bind the large fallback image sources only when they are needed.
function assetBank(){
 const svgNS='http://www.w3.org/2000/svg',defs=document.createElementNS(svgNS,'defs')
 $('svg').appendChild(defs)
 const layers=Object.keys(ASSETS).filter(k=>!k.startsWith('scan')&&k!=='inspect')
 const main=layers.filter(k=>!k.startsWith('reactor-')&&k!=='macro')
 const requested=new Map()
 function ensure(k){
  if(requested.has(k))return requested.get(k)
  const loaded=new Promise((resolve,reject)=>{
   const el=document.createElementNS(svgNS,'image')
   el.id='img-'+k
   const w=k==='macro'?600:k.startsWith('reactor')?640:1200
   const h=k==='macro'?600:k.startsWith('reactor')?820:__FIG_HEIGHT__
   el.setAttribute('width',w);el.setAttribute('height',h)
   el.onload=()=>resolve()
   el.onerror=()=>reject(Error('Figure unavailable: '+k))
   defs.appendChild(el);el.setAttribute('href',ASSETS[k])
  })
  requested.set(k,loaded)
  loaded.catch(e=>window.__startup.fail(e))
  return loaded
 }
 let loading=false
 function inspect(){
  const api=window.__studio
  if(!api)return
  const native=window.__startup.native||window.V2?.fallback
  const pages=__GPU_PAGES__
  const source='use[href="#img-'+main[0]+'"]'
  if(!loading&&(native||(!api.room&&!pages.includes(api.state.p))||api.overlay&&layer.querySelector(source))&&document.querySelector(source)){
   loading=true
   // Keep the existing line drawing until all pieces of that single figure can
   // replace it together. This never gates navigation, the room or WebGL.
   Promise.all(main.map(ensure)).then(()=>{
    waitingForRig=false
    document.body.classList.remove('waitingRig')
   },()=>{})
  }
  if(ASSETS.macro&&document.querySelector('use[href="#img-macro"]'))ensure('macro')
  for(const k of ['reactor-base','reactor-cover']){
   if(ASSETS[k]&&document.querySelector('use[href="#img-'+k+'"]'))ensure(k)
  }
 }
 const observer=new MutationObserver(inspect)
 for(const el of [page,layer])observer.observe(el,{childList:true})
 window.addEventListener('studio-fallback',inspect)
 window.addEventListener('studio-ready',inspect,{once:true})
}
