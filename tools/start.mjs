// Local preview. Only regular files inside the compiled course are served.
import {createServer} from 'node:http'
import {createReadStream,realpathSync,statSync} from 'node:fs'
import {resolve,sep,extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'

const types={
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.woff2':'font/woff2', '.svg':'image/svg+xml',
  '.glb':'model/gltf-binary', '.hdr':'image/vnd.radiance', '.webp':'image/webp',
  '.png':'image/png', '.md':'text/markdown; charset=utf-8', '.txt':'text/plain; charset=utf-8'
}

export async function preview(port=0) {
  const root=realpathSync('dist')
  const server=createServer((req,res)=>{
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405,{Allow:'GET, HEAD'}).end()
    try {
      const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      if (path==='/favicon.ico') return res.writeHead(204).end()
      const file=realpathSync(resolve(root,path==='/'?'index.html':'.'+path))
      if (!file.startsWith(root+sep)) return res.writeHead(404).end()
      const stat=statSync(file)
      if (!stat.isFile()) return res.writeHead(404).end()
      const hashed=/\.[0-9a-f]{16}\.[a-z0-9]+$/.test(file)
      res.writeHead(200,{
        'Content-Type':types[extname(file)]||'application/octet-stream',
        'Content-Length':stat.size,
        'Cache-Control':hashed?'public, max-age=31536000, immutable':'no-cache'
      })
      if (req.method==='HEAD') return res.end()
      createReadStream(file).on('error',()=>res.destroy()).pipe(res)
    } catch {
      res.writeHead(404).end()
    }
  })
  server.listen(port,'127.0.0.1')
  await once(server,'listening')
  return {server,url:'http://127.0.0.1:'+server.address().port+'/'}
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.PORT||5173)
  if (!Number.isInteger(port)||port<0||port>65535) throw Error('Invalid PORT')
  const {url}=await preview(port)
  console.log('YALE666 · '+url+'  (Ctrl+C to stop)')
}
