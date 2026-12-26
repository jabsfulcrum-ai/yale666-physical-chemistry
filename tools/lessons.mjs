import assert from 'node:assert/strict'
import fs from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { publications } from './publications.mjs'

// English captions are keyed by section ID. The textbook order, Chinese names,
// stars, source folders, models and scene counts all come from the course.
const captions = new Map(`
0.1 Physical chemistry in everyday life
0.2 How to study physical chemistry
0.3 Expressing and calculating physical quantities
1.1 The ideal gas equation
1.2 Ideal gas mixtures
1.3 Liquefaction and critical properties of real gases
1.4 Equations of state for real gases
1.5 Corresponding states and the generalized compressibility chart
2.1 Systems, surroundings and basic terminology
2.2 The first law of thermodynamics
2.3 Heat at constant volume and pressure, and enthalpy
2.4 Molar heat capacities
2.5 Enthalpies of phase transitions
2.6 Enthalpies of solution, dilution and mixing
2.7 Enthalpy of reaction
2.8 Calculating standard molar reaction enthalpies
2.9 Standard molar enthalpies of formation of ions
2.10 Reversible processes and reversible expansion work
2.11 Throttling and the Joule–Thomson experiment
2.12 The first law for steady flow and its applications
3.1 The second law of thermodynamics
3.2 The Carnot cycle and Carnot’s theorem
3.3 Entropy and the Clausius inequality
3.4 Calculating entropy changes
3.5 The third law and entropy changes in chemical reactions
3.6 Helmholtz and Gibbs energies
3.7 Fundamental thermodynamic equations and Maxwell relations
3.8 The Clapeyron equation
4.1 Partial molar quantities
4.2 Chemical potential
4.3 Chemical potentials of gases in mixtures
4.4 Fugacity and fugacity coefficients
4.5 Raoult’s and Henry’s laws
4.6 Ideal liquid mixtures
4.7 Ideal dilute solutions
4.8 Activity and activity coefficients
4.9 Colligative properties of dilute solutions
5.1 Reaction direction and equilibrium conditions
5.2 The reaction isotherm and standard equilibrium constants for ideal gases
5.3 Calculating equilibrium constants and compositions
5.4 Temperature dependence of standard equilibrium constants
5.5 Other factors shifting ideal gas equilibria
5.6 Equilibrium compositions for simultaneous reactions
5.7 Chemical equilibrium in real gases
5.8 Chemical equilibrium in mixtures and solutions
6.1 The phase rule
6.2 One-component phase diagrams
6.3 Vapor–liquid equilibrium diagrams for ideal binary mixtures
6.4 Vapor–liquid equilibrium diagrams for nonideal binary mixtures
6.5 Principles of fractional distillation
6.6 Vapor–liquid equilibria of partially miscible and immiscible liquids
6.7 Binary liquid–solid equilibria with immiscible solids
6.8 Binary condensed systems that form compounds
6.9 Binary liquid–solid equilibria with solid solutions
6.10 Liquid–liquid equilibrium diagrams for ternary mixtures
6.11 An introduction to second-order phase transitions
7.1 Electrode processes, electrolyte solutions and Faraday’s laws
7.2 Ionic transport numbers
7.3 Conductance, conductivity and molar conductivity
7.4 Electrolyte activities, activity coefficients and the Debye–Hückel limiting law
7.5 Reversible cells and electromotive force measurements
7.6 Thermodynamics of galvanic cells
7.7 Electrode and liquid junction potentials
7.8 Types of electrodes
7.9 Designing galvanic cells
7.10 Decomposition voltage
7.11 Electrode polarization
7.12 Electrode reactions during electrolysis
8.1 Postulates of quantum mechanics
8.2 Solving the Schrödinger equation for a particle in a box
8.3 The one-dimensional harmonic oscillator
8.4 The two-body rigid rotor
8.5 The hydrogen atom and many-electron atoms
8.6 An introduction to molecular orbital theory
8.7 An introduction to molecular spectroscopy
9.1 Energy levels for different modes of motion and their degeneracies
9.2 Counting microstates for a distribution and for the whole system
9.3 The most probable distribution and the equilibrium distribution
9.4 The Boltzmann distribution and the partition function
9.5 Calculating molecular partition functions
9.6 Internal energy from the partition function
9.7 Entropy from the partition function
9.8 Other thermodynamic properties from the partition function
9.9 Standard equilibrium constants for ideal gas reactions from statistical thermodynamics
9.10 An introduction to ensembles
10.1 Interfacial tension
10.2 Excess pressure across curved liquid surfaces and its consequences
10.3 Solid surfaces
10.4 Solid–liquid interfaces
10.5 Surfaces of solutions
11.1 Reaction rates and rate laws
11.2 Integrated rate laws
11.3 Determining rate laws
11.4 Temperature dependence of reaction rates and activation energy
11.5 Common complex reaction mechanisms
11.6 Approximations for rates of complex reactions
11.7 Chain reactions
11.8 Collision theory of gas reactions
11.9 Potential energy surfaces and transition state theory
11.10 Reactions in solution
11.11 Heterogeneous reactions
11.12 Photochemistry
11.13 General properties of catalysis
11.14 Homogeneous catalysis
11.15 Heterogeneous catalysis
11.16 Molecular reaction dynamics
12.1 Preparing sols
12.2 Optical properties of sols
12.3 Kinetic properties of sols
12.4 Electrical properties of sols
12.5 Stability and coagulation of sols
12.6 Emulsions
12.7 Foams
12.8 Suspensions
12.9 Aerosols
12.10 Osmotic pressure and viscosity of polymers
12.11 Salting out, gelation and swelling of polymer gels
`.trim().split('\n').map(line => [line.split(' ')[0], line.slice(line.indexOf(' ') + 1)]))

const chapterNames = [
  'Introduction', 'Gas behavior', 'The first law of thermodynamics',
  'The second law of thermodynamics', 'Thermodynamics of multicomponent systems',
  'Chemical equilibrium', 'Phase equilibrium', 'Electrochemistry',
  'Fundamentals of quantum mechanics', 'Statistical thermodynamics',
  'Interfacial phenomena', 'Chemical kinetics', 'Colloid chemistry'
]
const originalModels = { jt: 'Joule-Thomson', flow: 'flow', engine: 'engine', reactor: 'reactor' }
const volumeNames = { upper: '上册 / Volume I', lower: '下册 / Volume II' }
const file = 'docs/LESSONS.md'
const read = path => fs.readFileSync(path, 'utf8')
const count = sections => sections.reduce((n, section) => n + section.slides, 0)

export function courseIndex() {
  const glbs = fs.readdirSync('assets/glb').filter(f => f.endsWith('.glb'))
  const { book, metadata } = publications(Object.fromEntries(glbs.map(f => [f, f])))
  const entries = new Map(JSON.parse(read('src/publications.json')).map(e => [e.topic, e]))
  const sections = book.flatMap(c => c.sections.map(s => {
    const entry = entries.get(s.id)
    assert(entry && metadata[s.id], 'Missing publication for §' + s.id)
    assert(captions.has(s.id), 'Missing English caption for §' + s.id)
    return { ...s, chapter: c.chapter, volume: c.volume, kind: entry.kind,
      model: entry.model, slides: metadata[s.id].slides, href: metadata[s.id].href }
  }))
  assert.equal(entries.size, sections.length, 'Publications outside the catalog')
  const primary = new Set(sections.map(s => s.model))
  const extra = glbs.map(f => f.slice(0, -4)).filter(k => !primary.has(k)).sort()
  return { book, sections, extra, originalModels }
}

export function lessonIndex({ book, sections, extra, originalModels }) {
  const blend = name => `[${name}.blend](../model/${name}.blend)`
  const lines = [
    '# 物理化学课表 / Physical chemistry lessons', '',
    '点击节号打开在线课件。星号沿用教材标记。每节都列出源文件夹和可编辑的 Blender 工程。', '',
    'Open a lesson by its section number. Stars follow the textbook. Each row links to the source folder and the editable Blender scene.', '',
    '| 分册 / Volume | 主题 / Lessons | 幕 / Scenes |', '| --- | ---: | ---: |'
  ]
  for (const [key, name] of Object.entries(volumeNames)) {
    const rows = sections.filter(s => s.volume === key)
    lines.push(`| ${name} | ${rows.length} | ${count(rows)} |`)
  }
  lines.push(`| 合计 / Total | ${sections.length} | ${count(sections)} |`, '')
  let previous
  for (const c of book) {
    if (c.volume !== previous) lines.push('## ' + volumeNames[c.volume], '')
    previous = c.volume
    assert(chapterNames[c.chapter], 'Missing English chapter name')
    lines.push(`### ${c.chapter} · ${c.title} / ${chapterNames[c.chapter]}`, '',
      '| 课程 / Lesson | 主题 / Topic | 幕 / Scenes | 源码 / Source | 三维工程 / Blender |',
      '| --- | --- | ---: | --- | --- |')
    for (const s of sections.filter(s => s.chapter === c.chapter)) {
      const link = `[§${s.id}${s.star ? '∗' : ''}](https://yale666.cool/${s.href})`
      const src = `[src/${s.kind}](../src/${s.kind}/)`
      lines.push(`| ${link} | ${s.title}<br>${captions.get(s.id)} | ${s.slides} | ${src} | ${blend(s.model)} |`)
    }
    lines.push('')
  }
  lines.push('## 附加装置与建模输入 / Additional apparatus and modeling inputs', '')
  for (const name of extra) {
    const note = name === 'reactor'
      ? '§2.12 第 15、17 幕使用的管式催化反应器 / Tubular catalytic reactor used in scenes 15 and 17 of §2.12'
      : '附加装置 / Additional apparatus'
    lines.push(`- ${blend(name)} — ${note}`)
  }
  lines.push('', '以下是重建对应装置时使用的原始场景。', '',
    'The following input scenes are used to rebuild the corresponding instruments.', '')
  for (const [model, input] of Object.entries(originalModels)) {
    lines.push(`- ${model} ← [input/${input}.blend](../model/input/${input}.blend)`)
  }
  lines.push('', '在仓库根目录运行 `node tools/lessons.mjs` 更新课表。', '',
    'Run `node tools/lessons.mjs` from the repository root to update this index.', '')
  return lines.join('\n')
}

export function checkLinks(index, text) {
  const urls = new Set(index.sections.map(s => 'https://yale666.cool/' + s.href))
  const local = new Set()
  for (const [, href] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (href.startsWith('https:')) {
      assert(urls.delete(href), 'Unknown or duplicate lesson URL ' + href)
    } else {
      assert(href.startsWith('../src/') || href.startsWith('../model/'), 'Unexpected link ' + href)
      const target = resolve('docs', href)
      const stat = fs.statSync(target)
      assert(href.endsWith('/') ? stat.isDirectory() : stat.isFile(), 'Invalid link ' + href)
      local.add(target)
    }
  }
  assert.equal(urls.size, 0, 'Missing lesson links')
  for (const s of index.sections) assert(local.has(resolve('src', s.kind)), 'Missing source for §' + s.id)
  for (const name of fs.readdirSync('model', { recursive: true }).filter(f => f.endsWith('.blend'))) {
    assert(local.has(resolve('model', name)), 'Unlisted Blender scene ' + name)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const index = courseIndex()
  const text = lessonIndex(index)
  checkLinks(index, text)
  fs.mkdirSync('docs', { recursive: true })
  fs.writeFileSync(file, text)
  console.log(`${file} · ${index.sections.length} lessons · ${count(index.sections)} scenes`)
}
