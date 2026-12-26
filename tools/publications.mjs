import fs from 'node:fs'
import assert from 'node:assert/strict'
import plans from './scene-plan.cjs'
const read=file=>fs.readFileSync(file,'utf8')
const json=file=>JSON.parse(read(file))

// Older lessons use one-based arrays of quoted titles. Never run a lesson to count it.
function legacyCount(kind){
 const literal=read('src/'+kind+'/lesson.js').match(/^const titles\s*=\s*\[(.*)\]\s*;?$/m)?.[1]
 const quoted=/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g
 assert(literal && /^(""|'')\s*,/.test(literal) && !literal.replace(quoted,'').replace(/[,\s]/g,''),'Provide plan.json for '+kind)
 return literal.match(quoted).length-1
}

export function publications(urls){
 const entries=json('src/publications.json'),book=json('src/directory/textbook.json')
 const keywords=json('src/directory/keywords.json')
 const sections=book.flatMap(c=>c.sections),ids=sections.map(s=>s.id)
 for(const [i,c] of book.entries())assert.equal(c.chapter,i)
 assert.equal(new Set(ids).size,117)
 assert.deepEqual(['upper','lower'].map(v=>book.filter(c=>c.volume===v).flatMap(c=>c.sections).length),[56,61])
 assert(sections.every(s=>typeof s.id==='string'&&Number.isSafeInteger(s.page)&&typeof s.star==='boolean'))
 const topics=Object.create(null),metadata=Object.create(null)
 for(const {kind,topic,model,gpuPages=[],label,sub,machine,device,alias,cover=model} of entries){
  assert(typeof topic==='string'&&/^\d+(\.\d+)+$/.test(topic)&&!metadata[topic],'Invalid/duplicate topic '+topic)
  assert(/^[a-z][\w-]+$/.test(kind)&&!topics[kind]&&kind!=='directory'&&label,'Invalid publication '+kind)
  const file='src/'+kind+'/plan.json'
  const plan=fs.existsSync(file)?plans.makePlan(json(file)):null
  if(plan)assert.equal(plan.topic,topic)
  const slides=plan?.total??legacyCount(kind)
  assert(slides>0 && urls[model+'.glb'],'Missing model or scenes for '+topic)
  topics[kind]=[topic,model,gpuPages]
  metadata[topic]={label,sub,machine,device,alias,keywords:keywords[topic],slides,pic:cover?urls[cover+'.webp']:undefined,href:'?topic='+encodeURIComponent(topic)}
 }
 return {topics,metadata,book}
}
