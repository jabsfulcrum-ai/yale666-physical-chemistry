import {publications} from './publications.mjs'
import fs from 'node:fs'
import crypto from 'node:crypto'
import {build,transform} from 'esbuild'
import sharp from 'sharp'
import plans from './scene-plan.cjs'
const pr=JSON.parse(fs.readFileSync('src/pr/plan.json','utf8')),prplan=plans.makePlan(pr)
const sp=JSON.parse(fs.readFileSync('src/sp/plan.json','utf8')),spplan=plans.makePlan(sp)
const ve=JSON.parse(fs.readFileSync('src/ve/plan.json','utf8')),veplan=plans.makePlan(ve)
const lq=JSON.parse(fs.readFileSync('src/lq/plan.json','utf8')),lqplan=plans.makePlan(lq)
const rg=JSON.parse(fs.readFileSync('src/rg/plan.json','utf8')),rgplan=plans.makePlan(rg)
const sm=JSON.parse(fs.readFileSync('src/sm/plan.json','utf8')),smplan=plans.makePlan(sm)
const sh=JSON.parse(fs.readFileSync('src/sh/plan.json','utf8')),shplan=plans.makePlan(sh)
const vh=JSON.parse(fs.readFileSync('src/vh/plan.json','utf8')),vhplan=plans.makePlan(vh)
const bc=JSON.parse(fs.readFileSync('src/bc/plan.json','utf8')),bcplan=plans.makePlan(bc)
const eq=JSON.parse(fs.readFileSync('src/eq/plan.json','utf8')),eqplan=plans.makePlan(eq)
const re=JSON.parse(fs.readFileSync('src/re/plan.json','utf8')),replan=plans.makePlan(re)
const co=JSON.parse(fs.readFileSync('src/co/plan.json','utf8')),coplan=plans.makePlan(co)
const ac=JSON.parse(fs.readFileSync('src/ac/plan.json','utf8')),acplan=plans.makePlan(ac)
const ds=JSON.parse(fs.readFileSync('src/ds/plan.json','utf8')),dsplan=plans.makePlan(ds)
const im=JSON.parse(fs.readFileSync('src/im/plan.json','utf8')),implan=plans.makePlan(im)
const rh=JSON.parse(fs.readFileSync('src/rh/plan.json','utf8')),rhplan=plans.makePlan(rh)
const fg=JSON.parse(fs.readFileSync('src/fg/plan.json','utf8')),fgplan=plans.makePlan(fg)
const gp=JSON.parse(fs.readFileSync('src/gp/plan.json','utf8')),gpplan=plans.makePlan(gp)
const mu=JSON.parse(fs.readFileSync('src/mu/plan.json','utf8')),muplan=plans.makePlan(mu)
const pm=JSON.parse(fs.readFileSync('src/pm/plan.json','utf8')),pmplan=plans.makePlan(pm)
const cp=JSON.parse(fs.readFileSync('src/cp/plan.json','utf8')),cpplan=plans.makePlan(cp)
const mx=JSON.parse(fs.readFileSync('src/mx/plan.json','utf8')),mxplan=plans.makePlan(mx)
const ag=JSON.parse(fs.readFileSync('src/ag/plan.json','utf8')),agplan=plans.makePlan(ag)
const td=JSON.parse(fs.readFileSync('src/td/plan.json','utf8')),tdplan=plans.makePlan(td)
const ec=JSON.parse(fs.readFileSync('src/ec/plan.json','utf8')),ecplan=plans.makePlan(ec)
const en=JSON.parse(fs.readFileSync('src/en/plan.json','utf8')),eplan=plans.makePlan(en)
const cn=JSON.parse(fs.readFileSync('src/cn/plan.json','utf8')), plan=plans.makePlan(cn)
const dir='dist/', read=p=>fs.readFileSync(p,'utf8'), q=JSON.stringify
const digest=(b,c='hex')=>crypto.createHash('sha256').update(b).digest(c)
const generated=new Set()
const copy=(a,b)=>{fs.copyFileSync(a,dir+b); generated.add(b)}
const asset=(key,data,ext='js')=>{
 const file='assets/'+key+'.'+digest(data).slice(0,16)+'.'+ext
 fs.writeFileSync(dir+file,data)
 generated.add(file)
 return file
}
const targets=['safari16','chrome110']
fs.mkdirSync(dir+'assets',{recursive:true})
for(const f of fs.readdirSync('original/assets')){
 if(/^[\w-]+\.[a-f0-9]{16}\.(?:woff2|png|svg)$/.test(f))copy('original/assets/'+f,'assets/'+f)
}
for(const k of ['coulometer','hittorf','acbridge','ioncloud','potentiometer','thermocell','junction','glassprobe','rockingcell','onsetcell','polarimetercell','dischargeorder','eigenmeter','boxwave','springmass','massrotor','orbitalview','orbitalpair','linebench','levelsieve','triplerack','binomwheel','twostorey','partitionruler','popladder','splitcount','latticeheat','reactionratio','ensemble','filmframe','bubblepeak','sorption','contactangle','monolayer','rategear','decayrack','fitreader','arrhenius','cascade','steadybench','chaingate','crosssection','saddleprobe','solventcage','filmchannel','photolysis','dualgate','enzymedisk','binarybed','molecularbeam','dialyzer','rayleigh','brownian','electrophoresis','coagulation','emulsion','flotation','settling','precipitator','donnan','swelling','scopebench','methodlab','unitmeter','eutectic','compound','solidmix','ternary','transition','azeocell','rectifier','decanter','gaslaw','gasmix','liquefier','realgas','reduced','boundary','energycell','enthalpy','heatmeter','latentcell','dissolver','reactionheat','bombcell','ioncell','reversible','engine','flow','reactor','jt','carnot','entropy','adiabat','crystal','winch','isochor','boiler','mixer','affinity','gasbench','plotter','tensimeter','blendmeter','partitioner','actimeter','osmometer','tangent','quotient','dissociator','kiln','shiftbench','coupler','fugacitycell','liquidcell','phaserule','phasecell','vaporcell']){
 const ref='artifacts/bench/'+k+'.png'
 if(fs.existsSync(ref))await sharp(ref).trim({threshold:3}).resize({width:1050,height:750,fit:'inside'}).webp({quality:92}).toFile('assets/covers/'+k+'.webp')
}
const urls={},grains={},alloys=JSON.parse(read('assets/maps/alloys.json'))
for(const cls of ['maps','glb','covers'])for(const f of fs.readdirSync('assets/'+cls)){
 if(f.startsWith('.')||f.endsWith('.json'))continue
 const content=fs.readFileSync('assets/'+cls+'/'+f),key=f.split('.')[0]
 urls[f]=asset(key,content,f.split('.').at(-1))
 if(cls==='glb'){
  // Select only textures used by this GLB. Original files and GPU settings are untouched.
  const gltf=JSON.parse(content.subarray(20,20+content.readUInt32LE(12)).toString())
  grains[key]=[...new Set(gltf.materials.map(m=>(alloys[m.name]||alloys.Steel)[3]).filter(Boolean))]
  if(grains[key].some(n=>!urls[n+'.png']))throw Error('Map missing for '+key)
 }
}
const bundle=await build({entryPoints:['runtime/main.js'],write:false,bundle:true,minify:true,target:targets,legalComments:'inline',define:{__CATALOG__:q(urls),__GRAINS__:q(grains)}})
const runtime=asset('studio',bundle.outputFiles[0].contents)
const style=asset('studio',read('runtime/studio.css'),'css')
const {topics,metadata,book}=publications(urls)
const supplemental=JSON.parse(read('src/font-supplement.json'))
const routes={}
let home
for(const kind of [...Object.keys(topics),'directory']){
 const raw=file=>read('src/'+kind+'/'+file)
 let lesson=raw('lesson.js'), html=raw('template.html'),styles=raw('styles.css')
 if(supplemental[kind]){
  const range=[...supplemental[kind]].map(c=>'U+'+c.codePointAt(0).toString(16)).join(',')
  styles+='\n@font-face{font-family:'+(kind==='directory'?'JT':'JTText')+';font-weight:100 900;font-display:swap;src:url('+urls['supplement.woff2']+') format("woff2");unicode-range:'+range+'}'
 }
 if(kind==='en'){
  if(!urls['entropy.webp']||!urls['entropy.glb'])throw Error('Missing calorimeter')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(en.scenes)},PLAN=${q(eplan)},COVER=${q(urls['entropy.webp'])};\n${raw('science.js').replace('export const EN','const EN')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='ec'){
  if(!urls['adiabat.webp']||!urls['adiabat.glb'])throw Error('Missing cylinder')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(ec.scenes)},PLAN=${q(ecplan)},COVER=${q(urls['adiabat.webp'])};\n${raw('science.js').replace('export const EC','const EC')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='td'){
  if(!urls['crystal.webp']||!urls['crystal.glb'])throw Error('Missing crystal')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(td.scenes)},PLAN=${q(tdplan)},COVER=${q(urls['crystal.webp'])};\n${raw('science.js').replace('export const TD','const TD')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em','qa','qb','qc','qd','qe','qf','qg','za','zb','zc','zd','ze','zf','zg','zh','zi','zj','ya','yb','yc','yd','ye','ka','kb','kc','kd','ke','kf','kg','kh','ki','kj','kk','kl','km','kn','ko','kp','ua','ub','uc','ud','ue','uf','ug','uh','ui','uj','uk',"oa","ob","oc","vd","xe","vf","vg","xh","va","vb","vc","ia","ib","ic","id","ie","ha","hb","hc","hd","he","hf","hg","hh","hi","hj"].includes(kind)){
  const plan=JSON.parse(raw('plan.json')),key=topics[kind][1]
  if(!urls[key+'.webp']||!urls[key+'.glb'])throw Error('Missing '+key)
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(plan.scenes)},PLAN=${q(plans.makePlan(plan))},COVER=${q(urls[key+'.webp'])};
${raw('science.js').replace('export const '+kind.toUpperCase(),'const '+kind.toUpperCase())}
`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='pr'){
  if(!urls['phaserule.webp']||!urls['phaserule.glb'])throw Error('Missing phaserule')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(pr.scenes)},PLAN=${q(prplan)},COVER=${q(urls['phaserule.webp'])};\n${raw('science.js').replace('export const PR','const PR')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='sp'){
  if(!urls['phasecell.webp']||!urls['phasecell.glb'])throw Error('Missing phasecell')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(sp.scenes)},PLAN=${q(spplan)},COVER=${q(urls['phasecell.webp'])};\n${raw('science.js').replace('export const SP','const SP')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='ve'){
  if(!urls['vaporcell.webp']||!urls['vaporcell.glb'])throw Error('Missing vaporcell')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(ve.scenes)},PLAN=${q(veplan)},COVER=${q(urls['vaporcell.webp'])};\n${raw('science.js').replace('export const VE','const VE')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='lq'){
  if(!urls['liquidcell.webp']||!urls['liquidcell.glb'])throw Error('Missing liquidcell')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(lq.scenes)},PLAN=${q(lqplan)},COVER=${q(urls['liquidcell.webp'])};\n${raw('science.js').replace('export const LQ','const LQ')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='rg'){
  if(!urls['fugacitycell.webp']||!urls['fugacitycell.glb'])throw Error('Missing fugacitycell')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(rg.scenes)},PLAN=${q(rgplan)},COVER=${q(urls['fugacitycell.webp'])};\n${raw('science.js').replace('export const RG','const RG')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='sm'){
  if(!urls['coupler.webp']||!urls['coupler.glb'])throw Error('Missing coupler')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(sm.scenes)},PLAN=${q(smplan)},COVER=${q(urls['coupler.webp'])};\n${raw('science.js').replace('export const SM','const SM')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='sh'){
  if(!urls['shiftbench.webp']||!urls['shiftbench.glb'])throw Error('Missing shiftbench')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(sh.scenes)},PLAN=${q(shplan)},COVER=${q(urls['shiftbench.webp'])};\n${raw('science.js').replace('export const SH','const SH')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='vh'){
  if(!urls['kiln.webp']||!urls['kiln.glb'])throw Error('Missing kiln')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(vh.scenes)},PLAN=${q(vhplan)},COVER=${q(urls['kiln.webp'])};\n${raw('science.js').replace('export const VH','const VH')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='bc'){
  if(!urls['dissociator.webp']||!urls['dissociator.glb'])throw Error('Missing dissociator')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(bc.scenes)},PLAN=${q(bcplan)},COVER=${q(urls['dissociator.webp'])};\n${raw('science.js').replace('export const BC','const BC')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='eq'){
  if(!urls['quotient.webp']||!urls['quotient.glb'])throw Error('Missing quotient')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(eq.scenes)},PLAN=${q(eqplan)},COVER=${q(urls['quotient.webp'])};\n${raw('science.js').replace('export const EQ','const EQ')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='re'){
  if(!urls['tangent.webp']||!urls['tangent.glb'])throw Error('Missing tangent')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(re.scenes)},PLAN=${q(replan)},COVER=${q(urls['tangent.webp'])};\n${raw('science.js').replace('export const RE','const RE')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='co'){
  if(!urls['osmometer.webp']||!urls['osmometer.glb'])throw Error('Missing osmometer')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(co.scenes)},PLAN=${q(coplan)},COVER=${q(urls['osmometer.webp'])};\n${raw('science.js').replace('export const CO','const CO')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='ac'){
  if(!urls['actimeter.webp']||!urls['actimeter.glb'])throw Error('Missing actimeter')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(ac.scenes)},PLAN=${q(acplan)},COVER=${q(urls['actimeter.webp'])};\n${raw('science.js').replace('export const AC','const AC')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='ds'){
  if(!urls['partitioner.webp']||!urls['partitioner.glb'])throw Error('Missing partitioner')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(ds.scenes)},PLAN=${q(dsplan)},COVER=${q(urls['partitioner.webp'])};\n${raw('science.js').replace('export const DS','const DS')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='im'){
  if(!urls['blendmeter.webp']||!urls['blendmeter.glb'])throw Error('Missing blendmeter')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(im.scenes)},PLAN=${q(implan)},COVER=${q(urls['blendmeter.webp'])};\n${raw('science.js').replace('export const IM','const IM')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='rh'){
  if(!urls['tensimeter.webp']||!urls['tensimeter.glb'])throw Error('Missing tensimeter')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(rh.scenes)},PLAN=${q(rhplan)},COVER=${q(urls['tensimeter.webp'])};\n${raw('science.js').replace('export const RH','const RH')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='fg'){
  if(!urls['plotter.webp']||!urls['plotter.glb'])throw Error('Missing plotter')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(fg.scenes)},PLAN=${q(fgplan)},COVER=${q(urls['plotter.webp'])};\n${raw('science.js').replace('export const FG','const FG')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='gp'){
  if(!urls['gasbench.webp']||!urls['gasbench.glb'])throw Error('Missing gasbench')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(gp.scenes)},PLAN=${q(gpplan)},COVER=${q(urls['gasbench.webp'])};\n${raw('science.js').replace('export const GP','const GP')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='mu'){
  if(!urls['affinity.webp']||!urls['affinity.glb'])throw Error('Missing affinity')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(mu.scenes)},PLAN=${q(muplan)},COVER=${q(urls['affinity.webp'])};\n${raw('science.js').replace('export const MU','const MU')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='pm'){
  if(!urls['mixer.webp']||!urls['mixer.glb'])throw Error('Missing mixer')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(pm.scenes)},PLAN=${q(pmplan)},COVER=${q(urls['mixer.webp'])};\n${raw('science.js').replace('export const PM','const PM')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='cp'){
  if(!urls['boiler.webp']||!urls['boiler.glb'])throw Error('Missing boiler')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(cp.scenes)},PLAN=${q(cpplan)},COVER=${q(urls['boiler.webp'])};\n${raw('science.js').replace('export const CP','const CP')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='mx'){
  if(!urls['isochor.webp']||!urls['isochor.glb'])throw Error('Missing isochor')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(mx.scenes)},PLAN=${q(mxplan)},COVER=${q(urls['isochor.webp'])};\n${raw('science.js').replace('export const MX','const MX')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='ag'){
  if(!urls['winch.webp']||!urls['winch.glb'])throw Error('Missing winch')
  lesson=lesson.replace('/* ENTROPY_DATA */',()=>`const COPY=${q(ag.scenes)},PLAN=${q(agplan)},COVER=${q(urls['winch.webp'])};\n${raw('science.js').replace('export const AG','const AG')}\n`)
   .replace('/* EXPERIMENTS */',()=>raw('illustrations.js')+'\n'+raw('pages.js')+'\n')
 }
 if(kind==='cn'){
  if(!urls['carnot.webp']||!urls['carnot.glb'])throw Error('Missing Carnot model')
  lesson=lesson.replace('/* CARNOT_DATA */',()=>`const COPY=${q(cn.scenes)},PLAN=${q(plan)},COVER=${q(urls['carnot.webp'])};\n${raw('science.js')}\n`)
 }
 if(kind!=='directory'){
  if(!['ea','eb','ed','ee','ef','eg','eh','ei','ej','ek','el','em','qa','qb','qc','qd','qe','qf','qg','za','zb','zc','zd','ze','zf','zg','zh','zi','zj','ya','yb','yc','yd','ye','ka','kb','kc','kd','ke','kf','kg','kh','ki','kj','kk','kl','km','kn','ko','kp','ua','ub','uc','ud','ue','uf','ug','uh','ui','uj','uk','oa','ob','oc','vd','xe','vf','vg','xh','va','vb','vc','ia','ib','ic','id','ie','ha','hb','hc','hd','he','hf','hg','hh','hi','hj','pr','sp','ve','lq','rg','sm','sh','vh','bc','eq','re','co','ac','ds','im','rh','fg','gp','mu','pm','cp','mx','ag','td','ec','en','cn'].includes(kind)){
   if(!lesson.includes('/* NATIVE_FIGURES */'))throw Error('Missing fallback hook '+kind)
   lesson=lesson.replace('/* NATIVE_FIGURES */',()=>read('runtime/figures.js').replace('__FIG_HEIGHT__',kind==='jt'?'400':'600').replace('__GPU_PAGES__',q(topics[kind][2])))
  }
  const idx=lesson.lastIndexOf('})();\n;(()=>{')
  if(idx<0)throw Error(kind+' closure not found')
  lesson=lesson.slice(0,idx)+`
  window.__studio={kind:${q(kind)},get state(){return S},get step(){return st()},get overlay(){return overlay},get playing(){return playing},get room(){return !!roomController},act:action,stop(){if(playing){stopPlay();draw()}}${kind==='sf'?',streamPath':''}};
  `+lesson.slice(idx)
  lesson=lesson.replace("const controls='button,", "const controls='.v-lab,button,")
  if(kind==='jt')lesson=lesson.replace('let scene=symbol+particles(s)',"let scene='<g class=\"jt-material\">'+symbol+particles(s)+'</g>'")
 }else{
  // Only the index, optional current cover and fonts are needed on the directory.
  styles=(await transform(styles,{loader:'css',target:targets,minify:true,charset:'utf8',legalComments:'inline'})).code
  lesson='const book='+q(book)+',topics='+q(metadata)+';\n'+raw('upper.js')+'\n'+raw('lower.js')+'\n'+lesson
 }
 const code=`(()=>{document.title=${q(raw('title.txt'))};const style=document.createElement("style");style.textContent=${q(styles)};document.head.append(style);document.body.insertAdjacentHTML("beforeend",${q(html)});
${lesson}
window.dispatchEvent(new Event('studio-ready'))})();`
 const js=asset(kind,(await transform(code,{minify:true,charset:'utf8',target:targets,legalComments:'inline'})).code)
 const face=styles.match(/url\((assets\/JTText-[\w.-]+\.woff2)\)/)?.[1]
 if(kind==='directory')home={js,face}
 else{
  const [topic,key]=topics[kind],model=urls[key+'.glb']
  const resources=[model,urls['workshop.hdr'],...grains[key].map(g=>urls[g+'.png'])]
  routes[topic]={js,face,model,resources}
 }
}
const files=[...Object.values(routes).flatMap(r=>[r.js,...r.resources]),home.js,style,runtime]
const bytes=Object.fromEntries([...new Set(files)].map(f=>[f,fs.statSync(dir+f).size]))
// Store hashed URLs once. Keep literal URLs for offline validation and compatibility.
const indexOf=new Map(Object.keys(bytes).map((url,i)=>[url,i]))
const compact=Object.fromEntries(Object.entries(routes).map(([topic,r])=>[topic,[indexOf.get(r.js),r.face,...r.resources.map(f=>indexOf.get(f))]]))
const script=(await transform(read('runtime/start.js'),{define:{__START__:q({compact,home,runtime,style,bytes})},target:targets,minify:true,charset:'utf8'})).code.trim()
const bootstrapCSS=(await transform(read('runtime/loading.css'),{loader:'css',target:targets,minify:true})).code.trim()
if(/<\/script/i.test(script))throw Error('Unexpected script boundary')
const hash=digest(script,'base64')
// The public snapshot has a sparse cache of previous hashed assets. Its
// old tabs share most models and fonts with today's build. Keep those tabs
// working when all dependencies are available, without shipping two full
// copies of the course or consulting a previous build on this computer.
const {catalog,resources}=JSON.parse(read('baseline/compat.json'))
const assetPattern=/assets\/[\w-]+\.[a-f0-9]{16}\.(?:js|css|woff2|webp|glb|png|hdr|svg)/g
const compatibility=new Set([...catalog,...resources])
let compatible=true
for(const ref of compatibility){
 if(ref.match(assetPattern)?.[0]!==ref)throw Error('Invalid compatibility path '+ref)
 const path=(generated.has(ref)?dir:'baseline/')+ref
 // An edited lesson or model may supersede a shared file in a fork.
 // Do not publish old entry points with broken dependencies in that case.
 if(!fs.existsSync(path)){
  console.warn('Skipping previous-version bundles. Shared asset changed or missing:',ref)
  compatible=false
  break
 }
 if(/\.(js|css)$/.test(ref))for(const r of read(path).match(assetPattern)||[])compatibility.add(r)
}
const retained=compatible?catalog:[],legacy=compatible?resources:[]
if(compatible)for(const ref of compatibility)if(!generated.has(ref))copy('baseline/'+ref,ref)
const header=read('original/index.html').split('<style>')[0]
 .replace(/<meta name="description".*?>/,'<meta name="description" content="物理化学第七版 · 上下册章节索引、三维实验与交互课件。"><meta name="previous-catalog" content="'+retained.join(' ')+'"><meta name="previous-resources" content="'+[...legacy].sort().join(' ')+'">')
 .replace(/<title>.*?<\/title>/,'<title>物理化学 · 第七版 · 课件目录</title>')
 .replace("style-src 'unsafe-inline'","style-src 'self' 'unsafe-inline'")
 .replace("script-src 'self'",`connect-src 'self'; script-src 'self' 'wasm-unsafe-eval' 'sha256-${hash}'`)
const html=header+'<style>'+bootstrapCSS+'</style></head>\n<body><noscript>交互课件需要浏览器启用 JavaScript。<style>.boot-panel{display:none}</style></noscript>'+read('runtime/loading.html')+'<script>'+script+'</script></body></html>'
fs.writeFileSync(dir+'index.html',html)
// Resolve dependencies of retained lazy entry points as well as the live page.
const refs=new Set()
for(const name of ['index.html',style,runtime,home.js,...Object.values(routes).map(r=>r.js)])
 for(const r of read(dir+name).matchAll(/assets\/[\w-]+\.[\da-f]{16}\.(?:js|woff2|png|svg|webp|css|hdr|glb)/g))refs.add(r[0])
for(const ref of refs){
 if(!generated.has(ref))throw Error('Missing build input '+ref)
 if(/\.(js|css)$/.test(ref))for(const m of read(dir+ref).matchAll(/assets\/[\w-]+\.[a-f0-9]{16}\.(?:js|woff2|png|svg|webp|css|hdr|glb)/g))refs.add(m[0])
}
for(const f of fs.readdirSync(dir+'assets'))if(!refs.has('assets/'+f))fs.unlinkSync(dir+'assets/'+f)
for(const ref of refs)if(!fs.existsSync(dir+ref))throw Error('Missing asset '+ref)
for(const n of ['three','meshoptimizer'])fs.copyFileSync('node_modules/'+n+'/LICENSE'+(n==='meshoptimizer'?'.md':''),dir+n+'-LICENSE.txt')
fs.cpSync('licenses',dir+'licenses',{recursive:true})
fs.copyFileSync('THIRD_PARTY_NOTICES.md',dir+'THIRD_PARTY_NOTICES.md')
console.log(runtime,'built',refs.size,'assets;',Buffer.byteLength(html),'bytes in initial HTML')
