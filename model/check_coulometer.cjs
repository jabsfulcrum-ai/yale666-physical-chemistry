const {chromium}=require('playwright')
const fs=require('fs'),crypto=require('crypto'),assert=require('assert/strict'),http=require('http')
const src=fs.readFileSync('assets/glb/coulometer.glb')
const stamp=crypto.createHash('sha256').update(src).digest('hex').slice(0,16)
const filename='coulometer.'+stamp+'.glb'
const types={js:'text/javascript',css:'text/css',glb:'model/gltf-binary',woff2:'font/woff2',webp:'image/webp',html:'text/html'}
const server=http.createServer((req,res)=>{
 let path=req.url.split('?')[0]
 if(path==='/')path='/index.html'
 if(!/^\/(?:index\.html|assets\/[\w.-]+)$/.test(path)||!fs.existsSync('dist'+path)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',types[path.split('.').pop()]||'application/octet-stream')
 res.end(fs.readFileSync('dist'+path))
})
async function main(){
 assert(fs.existsSync('dist/assets/'+filename),'Rebuild the local test site for '+filename)
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}})
  const loaded=[],errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(r.url().endsWith('.glb'))loaded.push(r.url().split('/').at(-1))})
  await p.goto('http://127.0.0.1:'+server.address().port+'/?topic=7.1')
  await p.waitForFunction(()=>window.V2?.ready&&V2.key==='coulometer')
  await p.evaluate(()=>window.__studio.act('go:3'))
  await p.waitForFunction(()=>window.V2?.mode==='lab'&&window.V2?.ready)
  for(const mode of [2,1,0])for(const phase of [0,1,.5,.25]){
   await p.locator('[data-a="set:amount:'+mode+'"]').first().click()
   await p.locator('[data-a="phase:'+phase+'"]').first().click()
   await p.waitForFunction(([m,u])=>window.__studio.state.amount===m&&V2.result.phase===u,[mode,phase])
   await p.waitForTimeout(140)
   const r=await p.evaluate(()=>({read:V2.result.read,ag:V2.rig.parts.coatAgN.scale.x,cu:V2.rig.parts.coatCuN.scale.x,active:V2.ready}))
   const mole=[.5,.25,1][mode]*phase
   assert(r.active&&Math.abs((r.ag-1)/2.5-mole)<.0001&&Math.abs((r.cu-1)/2.5-mole*.5)<.0001)
   if(phase===1||mode===2&&phase===0)await p.locator('.cn-machine').screenshot({path:'artifacts/bench/ea-chrome-'+mode+'-'+phase+'.png'})
  }
  assert.deepEqual(loaded,[filename])
  assert.deepEqual(errors,[])
  console.log('PASS',b.version(),loaded,'12 click combinations, active electrode scaling, no page errors')
 }finally{await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
