#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/logs artifacts/bench
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/boiler.py > artifacts/logs/boiler.log 2>&1 || { tail -25 artifacts/logs/boiler.log;exit 1; }
node tools/pack.mjs boiler
