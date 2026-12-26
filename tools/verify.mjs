import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import { checkLinks, courseIndex, lessonIndex } from './lessons.mjs'

// Run after the production build. No remote data, browser, or Blender install required.
const read = path => fs.readFileSync(path, 'utf8')
const sha = (data, encoding = 'hex') => createHash('sha256').update(data).digest(encoding)
const index = courseIndex()
const { sections, extra, originalModels } = index
for (const [volume, lessons, scenes] of [['upper', 56, 1097], ['lower', 61, 1210]]) {
  const rows = sections.filter(s => s.volume === volume)
  assert.equal(rows.length, lessons, volume + ' lesson count')
  assert.equal(rows.reduce((n, s) => n + s.slides, 0), scenes, volume + ' scene count')
}
const docs = read('docs/LESSONS.md').replaceAll('\r\n', '\n')
assert(docs === lessonIndex(index), 'Outdated docs/LESSONS.md. Run node tools/lessons.mjs')
checkLinks(index, docs)

const html = read('dist/index.html')
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
assert(script && html.includes(`'sha256-${sha(script, 'base64')}'`), 'Invalid startup script digest')
// Read the inline route table as data. Do not execute any application scripts.
const start = script.match(/compact:(\{.*?\}),home:\{js:"([^"]+)",face:"([^"]+)"\},runtime:"([^"]+)",style:"([^"]+)",bytes:(\{[^}]+\})\}/)
assert(start, 'Startup table missing or its format changed')
const [, routes, home, font, runtime, style, sizes] = start
const compact = JSON.parse(routes)
const bytes = JSON.parse(sizes)
const files = Object.keys(bytes)
assert.deepEqual(Object.keys(compact).sort(), sections.map(s => s.id).sort(), 'Catalog vs build routes')

const assets = new Map()
const refs = new Set()
function collect(text) {
  for (const [path] of text.matchAll(/assets\/[\w-]+\.[a-f0-9]{16}\.(?:js|css|woff2|webp|glb|png|hdr|svg)/g)) {
    refs.add(path)
  }
}
collect(html)
for (const name of fs.readdirSync('dist/assets')) {
  const path = 'assets/' + name
  const data = fs.readFileSync('dist/' + path)
  assert.equal(name.split('.')[1], sha(data).slice(0, 16), 'Digest mismatch for ' + path)
  assets.set(path, data.length)
  if (/\.(css|js)$/.test(name)) collect(data.toString())
}
for (const ref of refs) assert(assets.has(ref), 'Missing referenced asset ' + ref)
for (const file of files) assert.equal(assets.get(file), bytes[file], 'Incorrect preload size for ' + file)
for (const ref of [home, font, runtime, style]) assert(assets.has(ref), 'Missing startup file ' + ref)
const catalog = read('dist/' + home)
const listed = new Map()
for (const [, n, pic, id] of catalog.matchAll(/slides:(\d+),pic:"([^"]+)",href:"\?topic=([\d.]+)"/g)) {
  assert(!listed.has(id), 'Duplicate link §' + id)
  listed.set(id, { slides: Number(n), pic })
}
assert.equal(listed.size, sections.length, 'Missing directory links')

function blend(name) {
  const path = 'model/' + name + '.blend'
  const data = Buffer.alloc(12)
  const fd = fs.openSync(path, 'r')
  try {
    assert(fs.fstatSync(fd).size > 1024, 'Empty Blender scene ' + path)
    fs.readSync(fd, data, 0, data.length, 0)
  } finally {
    fs.closeSync(fd)
  }
  const magic = data.toString('hex')
  // BLENDER, zstd, and gzip containers. A Git LFS pointer is not a scene.
  assert(data.toString('ascii', 0, 7) === 'BLENDER' || magic.startsWith('28b52ffd') ||
    magic.startsWith('1f8b'), 'Invalid Blender header ' + path)
}
const models = new Map()
const runtimeJS = read('dist/' + runtime)
for (const name of [...sections.map(s => s.model), ...extra]) {
  assert(!models.has(name), 'Duplicate primary model ' + name)
  blend(name)
  const data = fs.readFileSync('assets/glb/' + name + '.glb')
  assert(data.toString('ascii', 0, 4) === 'glTF' && data.readUInt32LE(4) === 2 &&
    data.readUInt32LE(8) === data.length, 'Invalid GLB ' + name)
  const gltf = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)))
  assert(gltf.meshes?.length && gltf.scenes?.length, 'Empty model ' + name)
  const path = `assets/${name}.${sha(data).slice(0, 16)}.glb`
  assert(assets.has(path) && runtimeJS.includes(path), 'Runtime model mismatch for ' + name)
  models.set(name, path)
}
for (const input of Object.values(originalModels)) blend('input/' + input)
assert.equal(models.size, 118)
for (const s of sections) {
  const [bundle, face, model, ...textures] = compact[s.id]
  const msg = '§' + s.id
  assert(files[bundle]?.startsWith('assets/' + s.kind + '.') && files[bundle].endsWith('.js'), msg + ' script')
  assert(assets.has(face), msg + ' font')
  assert.equal(files[model], models.get(s.model), msg + ' model')
  assert(textures.length && textures.every(i => assets.has(files[i])), msg + ' textures')
  const entry = listed.get(s.id)
  assert.equal(entry?.slides, s.slides, msg + ' scene count')
  const cover = fs.readFileSync('assets/covers/' + s.model + '.webp')
  assert.equal(entry.pic, `assets/${s.model}.${sha(cover).slice(0, 16)}.webp`, msg + ' cover')
}
console.log(`Verified ${sections.length} lessons, 1097 + 1210 scenes, ${models.size} GLBs, ` +
  `${models.size + Object.keys(originalModels).length} Blender headers and ${assets.size} hashed assets.`)
