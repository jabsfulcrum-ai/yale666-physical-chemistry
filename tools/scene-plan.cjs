'use strict'
// Build navigation from the authored scenes. Only public navigation data is returned.
const assert = require('node:assert/strict')

function makePlan({topic, scenes}) {
  assert(typeof topic === 'string' && /^\d+(?:\.\d+)+$/.test(topic), 'Use a section number as a string')
  assert(Array.isArray(scenes) && scenes.length > 0, 'Empty scene list for ' + topic)
  const names = new Map(), routes = new Map()
  for (const [i, scene] of scenes.entries()) {
    const {id, title, route} = scene
    assert(typeof id === 'string' && id.trim() === id && id, 'Missing or padded scene ID at ' + (i+1))
    assert(!names.has(id), 'Duplicate scene ID ' + id)
    assert(typeof title === 'string' && title.trim(), 'Missing title at ' + id)
    names.set(id, i+1)
    if (route != null) {
      assert(typeof route === 'string' && route.trim(), 'Invalid route at ' + id)
      if (!routes.has(route)) routes.set(route, [])
      routes.get(route).push(i+1)
    }
  }
  const pages = scenes.map(({id, title, review}) => {
    if (review != null) assert(names.has(review), 'Unknown review scene ' + review + ' at ' + id)
    return {id, title, page:names.get(id), review:review == null ? null : names.get(review)}
  })
  return {topic, total:pages.length, pages, routes:Array.from(routes, ([id, pages]) => ({id, pages}))}
}

// Place {{count:3.2}} in a new card. Published cards can be migrated individually.
function fillCounts(template, plans) {
  const totals = new Map()
  for (const {topic, total} of plans) {
    assert(!totals.has(topic), 'Duplicate plan ' + topic)
    assert(Number.isSafeInteger(total) && total > 0, 'Invalid total for ' + topic)
    totals.set(topic, total)
  }
  const result = template.replace(/\{\{count:([^{}]+)\}\}/g, (_, topic) => {
    assert(totals.has(topic), 'Missing plan or repeated count marker for ' + topic)
    const count = totals.get(topic)
    totals.delete(topic)
    return String(count)
  })
  assert(!totals.size, 'Missing directory count marker for ' + [...totals.keys()].join(', '))
  return result
}

module.exports = {makePlan, fillCounts}
if (require.main === module) {
  const input = JSON.parse(require('node:fs').readFileSync(process.argv[2], 'utf8'))
  console.log(JSON.stringify(makePlan(input), null, 2))
}
