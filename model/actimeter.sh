#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/logs artifacts/bench
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/actimeter.py > artifacts/logs/actimeter.log 2>&1 || { tail -25 artifacts/logs/actimeter.log;exit 1; }
node tools/pack.mjs actimeter
node -e "require('sharp')('artifacts/bench/actimeter.png').trim({threshold:3}).resize({width:1050,height:750,fit:'inside'}).webp({quality:92}).toFile('assets/covers/actimeter.webp')"
