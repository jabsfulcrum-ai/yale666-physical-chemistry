#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/bench assets/glb
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/liquidcell.py > artifacts/bench/liquidcell.log 2>&1 || { tail -25 artifacts/bench/liquidcell.log;exit 1; }
clean_blender_log "artifacts/bench/liquidcell.log"
node --input-type=module <<'JS'
import {NodeIO} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'
import {meshopt} from '@gltf-transform/functions'
import fs from 'node:fs'
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready])
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
const src='artifacts/bench/liquidcell.glb',out='assets/glb/liquidcell.glb'
const doc=await io.read(src)
await doc.transform(meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:16,quantizeNormal:11,quantizeTexcoord:16}))
await io.write(out,doc)
const check=await io.read(out)
console.log(out,fs.statSync(out).size,check.getRoot().listMeshes().map(m=>m.getName()).join(' '))
fs.unlinkSync(src)
JS
node -e "require('sharp')('artifacts/bench/liquidcell.png').trim({threshold:3}).resize({width:1440}).webp({quality:92,alphaQuality:100}).toFile('assets/covers/liquidcell.webp')"
