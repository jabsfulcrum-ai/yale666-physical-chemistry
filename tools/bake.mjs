import {build} from 'esbuild'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const key=process.argv[2]
const {outputFiles}=await build({stdin:{contents:"export {sample,particle} from './runtime/series';export {"+key.toUpperCase()+" as law} from './src/"+key+"/science'",resolveDir:process.cwd()},bundle:true,write:false,format:'esm',platform:'node',define:{__CATALOG__:'{}'}})
const {sample,particle,law}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
for(let m=0;m<3;m++)for(let i=0;i<=1000;i++){
 const f=sample(key,law,0,{amount:m,phase:i/1000})
 for(const n of [f.z.a,f.z.b,f.z.v])assert(n>=-1e-6&&n<=1.000001,key+' '+m+' '+i+' '+JSON.stringify(f.z))
 assert(f.top<=.8001&&f.top> -1.1)
}
const data=Array.from({length:577},(_,i)=>{
 const f=sample(key,law,i/24)
 return [f.motion,Array.from({length:80},(_,j)=>particle(key,j,i/24,f))]
})
fs.writeFileSync('artifacts/bench/'+key+'.json',JSON.stringify(data))
console.log('Verified',key,'3003 control states and 577 poses')
