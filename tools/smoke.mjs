// Local WebGL and touch smoke tests against the compiled site.
import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {preview} from './start.mjs'

const pub=JSON.parse(fs.readFileSync('src/publications.json','utf8'))
const check={errors:[],models:[]}
const record=(label,value)=>console.log(label,value)
const {server,url:base}=await preview()
let b
try {
 if (process.env.CAPTURE) fs.mkdirSync('artifacts',{recursive:true})
 b=await chromium.launch(process.env.PW_CHROMIUM ? {} : {channel:'chrome'})
 console.log('Browser',b.version())
 const outside=[]
 const ctx=await b.newContext({viewport:{width:1600,height:900},reducedMotion:'reduce'})
 await ctx.route('**/*', route=>{
  const url=new URL(route.request().url())
  if (!/^https?:$/.test(url.protocol) || url.origin===new URL(base).origin) return route.continue()
  outside.push(url.origin)
  return route.abort()
 })
 const p=await ctx.newPage(),wait=(f,arg)=>p.waitForFunction(f,arg,{timeout:180000})
 p.setDefaultTimeout(120000)
 p.on('pageerror',err=>check.errors.push(err.message))
 p.on('response',r=>{if(r.status()>=400)check.errors.push([r.url(),r.status()])})
 const snap=label=>process.env.CAPTURE && p.screenshot({path:'artifacts/'+label+'.png'})
 const start=async topic=>{
  const r=await p.goto(base+(topic?'?topic='+topic:''),{waitUntil:'domcontentloaded'})
  assert.equal(r.status(),200)
  assert.equal(new URL(p.url()).origin, new URL(base).origin)
  const mod=pub.find(x=>x.topic===topic)?.model
  if(!mod)return
  await wait(k=>window.V2?.painted&&V2.key===k&&V2.ready,mod)
  await p.keyboard.press('Escape');await p.waitForSelector('#page.p1')
  const models=await p.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith('.glb')).map(e=>new URL(e.name).pathname.slice(1)))
  assert.equal(models.length,1);assert(models[0].startsWith('assets/'+mod+'.'))
  check.models.push(models[0])
 }
 await start();await p.waitForSelector('#list a')
 assert.deepEqual(await p.locator('#list a').evaluateAll(links=>links.map(a=>a.dataset.key)),pub.map(x=>x.topic))
 const sub=await p.innerText('#sub');assert.match(sub,/117 节.*2307 幕/)
 await p.evaluate(async()=>{await document.fonts.ready;await document.querySelector('#art img').decode()})
 assert.equal(await p.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith('.glb')).length),0)
 record('directory',sub)
 const row=p.locator('#list [data-key="12.11"]')
 await row.scrollIntoViewIfNeeded()
 await row.evaluate(a=>a.addEventListener('pointermove',()=>window.entered=performance.now(),{once:true}))
 await row.hover()
 await wait(()=>window.V2?.painted&&V2.key==='swelling'&&document.querySelector('#art canvas')?.width>0)
 const elapsed=await p.evaluate(()=>Math.round(performance.now()-window.entered))
 assert(Number.isFinite(elapsed));record('12.11 cold hover ms',elapsed);await snap('cover')
 await p.locator('#searchButton').click();await p.locator('#query').fill('一级反应')
 assert.equal(await p.locator('#list a').first().getAttribute('href'),'?topic=11.2');record('search','11.2')
 await start('2.11')
 await p.keyboard.press('ArrowRight')
 await p.waitForSelector('#page.p2')
 await p.keyboard.press('ArrowLeft')
 await p.waitForSelector('#page.p1')
 await start('12.11')
 await start('9.3')
 await p.evaluate(()=>__studio.act('go:3'));await p.locator('#page [data-a="set:amount:2"]').click()
 const rows=[]
 for(const m of [49,50,51,100,51]){
  await p.locator('[data-slider=phase]').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))},m/100)
  await wait(m=>V2.mode==='lab'&&V2.result.read.startsWith('M '+m+' / 100'),m)
  const row=await p.evaluate(()=>{const d=V2.gpu.particles,s=[];for(let i=0;i<d.n;i++)if(d.data.getY(i)===0)s.push([d.position.getX(i),d.position.getY(i),d.position.getZ(i)]);return {read:V2.result.read,points:s,cursor:V2.rig.parts.moveXread.position.toArray()}})
  assert.equal(row.points.length,1)
  assert(Math.abs(row.points[0][0]-row.cursor[0])<1e-5&&row.points[0][2]>row.cursor[2]+.018)
  rows.push(row);if(m===49)await snap('marker')
 }
 assert.deepEqual(rows[2],rows[4]);record('9.3 correct marker + reverse',rows.map(x=>x.read))
 const client=await ctx.newCDPSession(p)
 await client.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true})
 await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
 await start('4.3');await p.evaluate(()=>__studio.act('go:5'));await p.waitForSelector('.digit[data-digit=delta]')
 const digits=p.locator('.digit[data-digit=delta]')
 assert.deepEqual(await digits.evaluateAll(btns=>btns.map(b=>+b.dataset.inc)),[100,10,1])
 await digits.first().click();await p.locator('#num').fill('225');await p.keyboard.press('Enter')
 assert.equal(await p.evaluate(()=>__studio.state.delta),225)
 await p.locator('[data-a="jump:3"]').first().click()
 await snap('pressure')
 const point=await p.evaluate(()=>{for(let y=340;y<=600;y+=15)for(let x=180;x<240;x+=10){const e=document.elementFromPoint(x,y);if(e?.closest('#stage')&&!e.closest('button,input,a,[data-a],[data-drag],[data-digit],[data-slider],[data-tip],#hud,[role=button]'))return {x,y}}})
 assert(point)
 await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]})
 await p.locator('#jt-wheel').waitFor({timeout:4500})
 await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 assert.equal(await p.locator('[data-wheel]').count(),4);await snap('wheel')
 await p.locator('.jt-wheel-center').click()
 await p.waitForFunction(()=>!document.querySelector('#jt-wheel')&&__studio.state.delta===225&&__studio.step===3,null,{timeout:3000})
 record('390x844 wheel and 4.3 dial','225 kPa, step preserved')
 assert.deepEqual(check.errors,[])
 assert.deepEqual(outside,[])
 console.log('PASS · local assets, deep links, 3D, keyboard, reverse, touch')
} finally {
 await b?.close()
 server.close()
}
