#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/logs artifacts/bench
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/partitioner.py > artifacts/logs/partitioner.log 2>&1 || { tail -25 artifacts/logs/partitioner.log;exit 1; }
node tools/pack.mjs partitioner
node -e "require('sharp')('artifacts/bench/partitioner.png').trim({threshold:3}).resize({width:1050,height:750,fit:'inside'}).webp({quality:92}).toFile('assets/covers/partitioner.webp')"
