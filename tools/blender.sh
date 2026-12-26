# Source from the repository root.
if [ -z "${BLENDER:-}" ]; then
  if command -v blender >/dev/null 2>&1; then
    BLENDER=blender
  elif [ -x /Applications/Blender.app/Contents/MacOS/Blender ]; then
    BLENDER=/Applications/Blender.app/Contents/MacOS/Blender
  else
    echo 'Install Blender or set BLENDER to its executable path.' >&2
    exit 1
  fi
fi
export BLENDER PYTHONDONTWRITEBYTECODE=1
mkdir -p artifacts/logs artifacts/bench assets/covers assets/glb

clean_blender_log() {
  node -e 'const fs = require("node:fs"), p = process.argv[1]
    fs.writeFileSync(p, fs.readFileSync(p, "utf8").replaceAll(process.cwd() + "/", ""))' "$1"
}
