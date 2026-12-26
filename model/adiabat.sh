#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
mkdir -p artifacts/bench
. tools/blender.sh
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/adiabat.py >artifacts/bench/adiabat.log 2>&1 || { tail -20 artifacts/bench/adiabat.log;exit 1; }
clean_blender_log "artifacts/bench/adiabat.log"
node tools/pack.mjs adiabat
node -e "require('sharp')('artifacts/bench/adiabat.png').trim({threshold:3}).resize({width:1050,height:750,fit:'inside'}).webp({quality:92}).toFile('assets/covers/adiabat.webp')"
