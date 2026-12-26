#!/bin/sh
# Rebuild one or more instruments from their filename stems, e.g. sh tools/models.sh jt gaslaw
set -eu
cd "$(dirname "$0")/.."
if [ "$#" -eq 0 ]; then
  echo 'Usage: sh tools/models.sh MODEL [MODEL ...]  (see model/*.blend)' >&2
  exit 2
fi
. tools/blender.sh
for name in "$@"; do
  case "$name" in
    ''|*[!a-z0-9]*|series)
      echo "Unknown model: $name" >&2
      exit 2
      ;;
    jt|engine|flow|reactor)
      log="artifacts/logs/$name.log"
      "$BLENDER" -b --factory-startup --disable-autoexec --python-exit-code 1 \
        -P model/build.py -- "$name" --samples 36 >"$log" 2>&1 || { tail -15 "$log"; exit 1; }
      clean_blender_log "$log"
      node tools/pack.mjs "$name"
      ;;
    *)
      if [ -f "model/$name.sh" ]; then
        sh "model/$name.sh"
      else
        key=$(node -p 'require("./model/series.json").find(row => row[2] === process.argv[1])?.[0] || ""' "$name")
        if [ -z "$key" ]; then
          echo "Unknown model: $name" >&2
          exit 2
        fi
        sh model/series.sh "$key"
      fi
      ;;
  esac
done
