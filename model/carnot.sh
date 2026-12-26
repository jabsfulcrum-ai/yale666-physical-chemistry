#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONDONTWRITEBYTECODE=1
. tools/blender.sh
mkdir -p artifacts/logs artifacts/bench
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/carnot.py > artifacts/logs/carnot.log 2>&1 || { tail -25 artifacts/logs/carnot.log;exit 1; }
node tools/pack.mjs carnot
"$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 -P model/carnot_verify.py
node model/carnot_verify.mjs
