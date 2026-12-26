#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/bench assets/glb
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/fugacitycell.py > artifacts/bench/fugacitycell.log 2>&1 || { tail -25 artifacts/bench/fugacitycell.log;exit 1; }
clean_blender_log "artifacts/bench/fugacitycell.log"
node --input-type=module <<'JS'
import {NodeIO} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'
import {meshopt} from '@gltf-transform/functions'
import fs from 'node:fs'
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready])
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
const src='artifacts/bench/fugacitycell.glb',out='assets/glb/fugacitycell.glb'
const doc=await io.read(src)
await doc.transform(meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:16,quantizeNormal:11,quantizeTexcoord:16}))
await io.write(out,doc)
const check=await io.read(out)
console.log(out,fs.statSync(out).size,check.getRoot().listMeshes().map(m=>m.getName()).join(' '))
fs.unlinkSync(src)
JS
