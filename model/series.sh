#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/bench assets/glb
key="$1"
name=$(node -p 'require("./model/series.json").find(x => x[0] === process.argv[1])[2]' "$key")
node tools/bake.mjs "$key"
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/series.py -- "$key" > artifacts/bench/${name}.log 2>&1 || { tail -25 artifacts/bench/${name}.log;exit 1; }
clean_blender_log "artifacts/bench/${name}.log"
node --input-type=module <<JS
import {NodeIO} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'
import {meshopt} from '@gltf-transform/functions'
import fs from 'node:fs'
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready])
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
const src='artifacts/bench/${name}.glb',out='assets/glb/${name}.glb'
const doc=await io.read(src)
await doc.transform(meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:16,quantizeNormal:11,quantizeTexcoord:16}))
await io.write(out,doc)
const check=await io.read(out)
console.log(out,fs.statSync(out).size,check.getRoot().listMeshes().map(m=>m.getName()).join(' '))
fs.unlinkSync(src)
JS
node -e "require('sharp')('artifacts/bench/${name}.png').trim({threshold:3}).resize({width:1050,height:750,fit:'inside'}).webp({quality:92}).toFile('assets/covers/${name}.webp')"
