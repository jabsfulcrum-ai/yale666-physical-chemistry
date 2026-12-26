import { NodeIO } from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'
import {meshopt} from '@gltf-transform/functions'
import fs from 'node:fs'
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready])
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
for (const k of process.argv.slice(2)) {
 const src='artifacts/'+k+'.glb',out='assets/glb/'+k+'.glb'
 const d=await io.read(src)
 await d.transform(meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:16,quantizeNormal:11,quantizeTexcoord:16}))
 await io.write(out,d)
 const check=await io.read(out)
 console.log(k,fs.statSync(src).size,fs.statSync(out).size,check.getRoot().listMeshes().map(m=>m.getName()).join(' '))
}
