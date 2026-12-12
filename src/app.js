import { comparison, attachComparison } from './comparison.js'
import { facts, contextLinks } from './facts.js'
import { Drive, stopDistance } from './drive.js'
import '@fontsource-variable/outfit'
import '@fontsource-variable/dm-sans'
import './style.css'
import './journey.css'
import {
  createElement,
  createIcons,
  CircleHelp,
  Music2,
  List,
  Mouse,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  X,
  Search,
  Users,
  Building2,
  BookOpen,
  ArrowRight,
  FileText,
  Flag,
  Link2,
  Check,
  Bike,
  Keyboard,
  Star,
  MapPin,
} from 'lucide'
import entries from './milestones.json'
import { makeRide } from './ride'
import { daylight } from './skytime.js'
import { yearFor } from './history.js'
import { soundtrack } from './music.js'
import { panorama } from './panorama'

const $ = (id) => document.getElementById(id)
const icon = (name) => createElement(name, { 'aria-hidden': true }).outerHTML
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const pad = (n) => String(n).padStart(3, '0')
const eras = [
  'Early AI',
  'Birth of AI',
  'Symbolic AI',
  'Machine learning',
  'Deep learning',
  'Transformers',
  'Generative AI',
  'Frontiers',
]
const topics = {
  F: 'Logic & foundations',
  M: 'Machine learning',
  N: 'Neural networks',
  G: 'Games & reinforcement',
  R: 'Robotics & agents',
  V: 'Vision & generation',
  L: 'Language & speech',
  S: 'AI for science',
  D: 'Data, systems & society',
}
const last = entries.length - 1
$('length').textContent = entries.length
const bound = (n) => Math.min(last, Math.max(0, Math.round(n)))
// Keep the original public links after editorial cuts and reordering.
const fromHash = () =>
  Math.max(
    0,
    entries.findIndex((x) => x.ref === Number(location.hash.slice(1))),
  )
const breakthroughs = entries.filter((x) => x.h)

const panel = $('panel'),
  scrub = $('scrubber')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const drive = new Drive(last, fromHash())
let current = drive.current,
  frame = 0,
  previous = 0,
  scene
// Give the browser a paint before the synchronous WebGL setup, even from cache.
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(resolve))
await nextPaint()
await nextPaint()
createIcons({
  icons: { List, Star, Music2, CircleHelp, Mouse, X, Sparkles, ArrowUpRight, BookOpen, Bike },
})
try {
  scene = makeRide($('world'), $('sky'), $('checkpoint'), entries)
} catch (error) {
  console.warn('3D view unavailable', error)
}
if (!scene) document.body.classList.add('static')
let arrivalAt = -Infinity
const years = entries.map((entry) => yearFor(entry.d))
const music = soundtrack($('audio'), years)
function draw() {
  const light = daylight(drive.position)
  panorama($('sky'), light, drive.position)
  $('ride').classList.toggle('night', light.night > 0.5)

  if (scene)
    scene.render(
      drive.distance,
      drive.position,
      entries[current].e,
      light,
      motion.matches ? 0 : drive.pace,
      motion.matches ? 1 : Math.min(1, (performance.now() - arrivalAt) / 870),
    )
  $('pace').textContent = Math.round(drive.pace * 3.6)
  $('ride').classList.toggle('between', !drive.atGate)
  $('track').style.setProperty('--cursor', (drive.position / last) * 100 + '%')
  const remaining = Math.round(Math.abs(stopDistance(drive.target) - drive.distance))
  $('distance').textContent = drive.atGate
    ? 'Milestone ' + pad(current + 1)
    : remaining + ' m ' + (drive.direction > 0 ? 'ahead' : 'back')
  $('to').textContent = drive.atGate ? topics[entries[current].k] : entries[drive.target].d
  $('mobileDistance').textContent = drive.atGate
    ? ''
    : remaining + ' m ' + (drive.direction > 0 ? '↑' : '↓')
}
window.addEventListener('resize', () => {
  scene?.resize()
  draw()
})
scrub.max = last
$('ticks').innerHTML = entries
  .map((x, i) => '<i class="' + (x.h ? 'high' : i % 5 === 0 ? 'major' : '') + '"></i>')
  .join('')
const marks = Array.from({ length: 9 }, (_, n) => {
  const i = Math.round((last * n) / 8)
  return [i, years[i]]
})
$('years').innerHTML = marks
  .map(([i, t]) => '<span style="left:' + (i / last) * 100 + '%">' + t + '</span>')
  .join('')
function renderEntry() {
  music.select(current)
  const x = entries[current]
  $('ride').classList.toggle('landmark', x.h)
  // Keep the Explore button mounted and stationary as wheel input crosses a gate.
  $('milestoneEra').innerHTML = x.h
    ? icon(Star) + ' Major breakthrough'
    : icon(Flag) + ' Era 0' + (x.e + 1) + ' <em></em> ' + eras[x.e]
  $('milestoneDate').textContent = x.d
  $('milestoneDate').classList.toggle('long', x.d.length > 10)
  $('milestoneTitle').textContent = x.t
  $('milestoneTitle').classList.toggle('wide', x.t.length > 39)
  if (!motion.matches) {
    for (const id of ['milestoneEra', 'milestoneDate', 'milestoneTitle']) {
      $(id).animate(
        [
          { opacity: 0.15, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 330, easing: 'ease-out' },
      )
    }
  }
  $('fact').textContent = facts[current]
  showFact(true)
  $('number').textContent = pad(current + 1)
  scrub.value = current
  scrub.setAttribute('aria-valuetext', x.d + ', ' + x.t + (x.h ? ', major breakthrough' : ''))
  $('track').style.setProperty('--cursor', (current / last) * 100 + '%')
  Array.from($('ticks').children).forEach((tick, i) => tick.classList.toggle('past', i <= current))
}
let manualFact = false
function showFact(visible, manual = false) {
  manualFact = manual
  $('speech').hidden = !visible
  $('companion').setAttribute('aria-expanded', String(visible))
  if (visible && !motion.matches) {
    $('speech').animate(
      [
        { opacity: 0, transform: 'translateY(22px) scale(.76)' },
        { opacity: 1, transform: 'translateY(-6px) scale(1.03)', offset: 0.67 },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 490, easing: 'ease-out' },
    )
  }
}
$('dismiss').onclick = () => showFact(false)
$('companion').onclick = () => showFact($('speech').hidden, true)
$('factLink').onclick = details
$('checkpoint').onclick = () => {
  const index = Number($('checkpoint').dataset.stop)
  if (index !== current) jump(index)
  details()
}
const explore = $('explore')
explore.onpointerdown = (event) => {
  // Don't let a queued wheel delta change the selected stop during a click.
  if (event.isPrimary && event.button === 0) drive.pending = 0
}
explore.onclick = details
$('story').onclick = (event) => {
  if (!explore.contains(event.target)) details()
}
$('roadmark').onclick = details
document.querySelector('.brand').onclick = (e) => {
  e.preventDefault()
  jump(0)
}
function refresh() {
  current = drive.current
  history.replaceState(null, '', '#' + entries[current].ref)
  renderEntry()
}
function halt() {
  drive.stop()
  arrivalAt = -Infinity
  cancelAnimationFrame(frame)
  frame = 0
  draw()
  $('pace').textContent = '0'
  document.querySelectorAll('kbd').forEach((k) => k.classList.remove('lit'))
}
function jump(index) {
  halt()
  drive.jump(bound(index))
  refresh()
  draw()
}
function move(now) {
  frame = 0
  const arrived = drive.tick((now - previous) / 1000)
  previous = now
  if (arrived) {
    arrivalAt = performance.now()
    refresh()
  }
  if (!manualFact && !$('speech').hidden && Math.abs(drive.position - current) > 0.62) showFact(false)
  draw()
  if (drive.input || drive.pending || (!motion.matches && scene && now - arrivalAt < 890))
    frame = requestAnimationFrame(move)
  else if (drive.pace) {
    drive.pace = 0
    frame = requestAnimationFrame(move)
  }
}
function start() {
  if (frame) return
  previous = performance.now()
  frame = requestAnimationFrame(move)
}
let dragStart
scrub.onpointerdown = (e) => {
  dragStart = e.clientX
}
scrub.onclick = (e) => {
  if (e.detail && Math.abs(e.clientX - dragStart) < 4) {
    $('preview').hidden = true
    details()
  }
}
window.addEventListener('hashchange', () => {
  panel.close()
  jump(fromHash())
})
scrub.oninput = () => jump(Number(scrub.value))
scrub.onpointermove = (e) => {
  const box = scrub.getBoundingClientRect()
  const i = bound(((e.clientX - box.left) * last) / box.width)
  const preview = $('preview')
  preview.hidden = false
  preview.innerHTML =
    (entries[i].h ? '★ Breakthrough · ' : '') + '<b>' + esc(entries[i].d) + '</b> · ' + esc(entries[i].t)
  preview.style.left = Math.min(box.width - 66, Math.max(66, (box.width * i) / last)) + 'px'
}
scrub.onpointerleave = scrub.onblur = () => {
  $('preview').hidden = true
}
window.addEventListener(
  'wheel',
  (e) => {
    if (
      panel.open ||
      e.ctrlKey ||
      e.metaKey ||
      (e.target === $('fact') && $('fact').scrollHeight > $('fact').clientHeight)
    )
      return
    e.preventDefault()
    if (explore.matches(':active')) return
    drive.push(e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 240 : 1) * 0.032)
    start()
  },
  { passive: false },
)
let touch
$('ride').addEventListener(
  'touchstart',
  (e) => {
    touch = e.target.closest('nav,header,aside,#explore') ? null : e.touches[0]
  },
  { passive: true },
)
$('ride').addEventListener(
  'touchmove',
  (e) => {
    if (!touch || e.touches.length !== 1) return
    const next = e.touches[0],
      dx = touch.clientX - next.clientX,
      dy = touch.clientY - next.clientY
    touch = next
    drive.push((Math.abs(dx) > Math.abs(dy) ? dx : dy) * 0.068)
    start()
  },
  { passive: true },
)
const driveKeys = ['w', 's', 'ArrowUp', 'ArrowDown']
const keyName = (e) => (e.key.length === 1 ? e.key.toLowerCase() : e.key)
const keycaps = document.querySelectorAll('kbd')
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  const key = keyName(e)
  if (key === 'm' && !e.target.matches?.('input, textarea, select, [contenteditable]')) {
    if (!e.repeat) music.toggle()
    return
  }
  if (panel.open) {
    if (e.target.tagName === 'SELECT') return
    if (panel.dataset.type === 'detail' && ['ArrowLeft', 'ArrowRight'].includes(e.key))
      readNext(e.key === 'ArrowRight' ? 1 : -1)
    return
  }
  if (driveKeys.includes(key)) {
    e.preventDefault()
    if (e.repeat) return
    drive.keys.add(key)
    if (drive.input && !drive.speed) {
      drive.speed = drive.input * 2.5
      // Record a short tap even when both events arrive before the next frame.
      if (drive.tick(0.021)) {
        arrivalAt = performance.now()
        refresh()
      }
    }
    keycaps[driveKeys.indexOf(key)].classList.add('lit')
    start()
  } else if (e.key === 'Enter' && (e.target === document.body || e.target === scrub)) details()
  else if (e.key === '/' || e.key === 'i') {
    e.preventDefault()
    openIndex()
  } else if (e.key === '?') guide()
  else if (e.key === 'Escape') showFact(false)
})
window.addEventListener('keyup', (e) => {
  const key = keyName(e)
  if (!drive.keys.has(key)) return
  drive.keys.delete(key)
  keycaps[driveKeys.indexOf(key)].classList.remove('lit')
  if (!drive.input) drive.speed = 0
})
window.addEventListener('blur', halt)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) halt()
})
function display(type, content) {
  halt()
  panel.dataset.type = type
  panel.innerHTML = '<button class="close circle" aria-label="Close">' + icon(X) + '</button>' + content
  panel.querySelector('.close').onclick = () => panel.close()
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
}
panel.onclick = (e) => {
  const box = panel.getBoundingClientRect()
  if (
    e.target === panel &&
    (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
  )
    panel.close()
}
function readNext(dir) {
  jump(current + dir)
  details()
}
function presentSource(link) {
  const pdf = link.pdf || (/\.pdf$/i.test(link.url) ? link.url : '')
  const external = 'target="_blank" rel="noopener noreferrer"'
  return `<article><div class="paper">${icon(FileText)}</div><div>
    <small>${link.related ? 'Related work · ' : ''}${esc(link.type)}${link.date ? ' · ' + esc(link.date) : ''}</small>
    <a href="${esc(link.url)}" ${external}>${esc(link.title)} ${icon(ArrowUpRight)}</a>
    ${link.author ? '<p>' + esc(link.author) + '</p>' : ''}
    <div class="sourceMeta">${link.issuer ? esc(link.issuer) + ' · ' : ''}${link.bibliographic ? 'Bibliographic check only · ' : ''}${esc(new URL(link.url).hostname.replace(/^www\./, ''))}${link.record === 'arXiv' ? ' · This is the preprint version. Check the publication record for peer review.' : link.record === 'Organization' ? ' · First-party account' : ''}${link.author?.includes('et al.') ? ' · Selected authors. See the original byline.' : ''}</div></div>
    ${pdf ? '<a class="pdf" href="' + esc(pdf) + '" ' + external + '>PDF</a>' : ''}</article>`
}
function impactCard(impact) {
  if (!impact) return ''
  const next = entries.find((x) => x.ref === impact.next)
  return `<section class="impact"><small>${icon(Star)} Major breakthrough</small><h3>${esc(impact.field)}</h3>
 <p>${esc(impact.text)}</p>
 <button id="follow">${esc(next.d)} · ${esc(next.t)} ${icon(ArrowRight)}</button></section>`
}
function contribution(entry) {
  if (!entry.connection) return '<p>' + esc(entry.w) + '</p>'
  const next = entries.find((x) => x.ref === entry.connection)
  return `<aside class="contribution"><small>How it shaped AI</small><p>${esc(entry.w)}</p>
 <button id="follow">${esc(next.d)} · ${esc(next.t)} ${icon(ArrowRight)}</button></aside>`
}
function details() {
  const x = entries[current]
  const extra = contextLinks[current]
  const links = extra ? [...x.links, { type: 'Story source', title: extra[0], url: extra[1] }] : x.links
  display(
    'detail',
    `<div class="scroll">
      <div class="eyebrow">${icon(Flag)} ${esc(x.d)} <em></em> ${eras[x.e]}</div>
      <h2 id="panel-title">${esc(x.t)}</h2>
      <span class="category">${topics[x.k]}</span>
      <p>${esc(x.s)}</p>${impactCard(x.impact)}${contribution(x)}
      ${extra ? '<blockquote>' + esc(facts[current]) + '</blockquote>' : ''}
      ${x.comparison ? comparison() : ''}
      <section class="credits">
        <div>${icon(Users)}<div><small>Selected contributors</small>${esc(x.p)}</div></div>
        <div>${icon(Building2)}<div><small>Organizations & context</small>${esc(x.o)}</div></div>
      </section>
      ${x.note ? `<aside class="creditNote"><small>${x.caution ? 'Uncertainty to keep in mind' : 'Attribution & context'}</small>${esc(x.note)}</aside>` : ''}
      ${x.reported ? '<p class="disclosure">The developer reported these results. Independent confirmation is outside this review.</p>' : ''}
      <h3>${icon(BookOpen)} Papers & sources <b>${links.length}</b></h3>
      <p class="disclosure">Names above describe the project. Source bylines may be abbreviated. Authors and affiliations do not establish legal ownership or exclusive credit.</p>
      ${links.map(presentSource).join('')}
    </div>
    <footer><button id="back" ${current === 0 ? 'disabled' : ''}>${icon(ChevronLeft)} Previous</button>
      <button id="share" title="Copy link to milestone" aria-label="Copy link to milestone">${icon(Link2)} Copy link</button>
      <button id="forward" ${current === last ? 'disabled' : ''}>Next ${icon(ChevronRight)}</button></footer>`,
  )
  const followRef = x.connection ?? x.impact?.next
  if (followRef)
    $('follow').onclick = () => {
      jump(entries.findIndex((entry) => entry.ref === followRef))
      details()
    }
  if (x.comparison) attachComparison()
  $('back').onclick = () => readNext(-1)
  $('forward').onclick = () => readNext(1)
  $('share').onclick = async () => {
    const link = new URL(location.href)
    link.hash = x.ref
    try {
      await navigator.clipboard.writeText(link.href)
      $('share').innerHTML = icon(Check) + ' Copied'
    } catch {
      window.prompt('Copy this milestone link', link.href)
    }
  }
}
function normalize(s) {
  return s
    .normalize('NFD')
    .toLowerCase()
    .replaceAll('ł', 'l')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
}
const lookup = entries.map((x) =>
  normalize(
    [
      x.d,
      x.t,
      x.s,
      x.p,
      x.o,
      x.w,
      facts[x.id],
      x.note,
      x.impact?.field,
      x.h ? 'major breakthrough' : '',
      x.comparison ? 'Claude Fable Opus Gemini Neon benchmarks Terminal-Bench' : '',
      topics[x.k],
      eras[x.e],
      ...x.links.flatMap((l) => [l.title, l.author]),
    ].join(' '),
  ),
)
// Match credited organizations rather than every model named in a comparison.
const labs = {
  Ai2: /Allen Institute for AI|Ai2/i,
  'Alibaba · Qwen': /Alibaba/i,
  Anthropic: /Anthropic/i,
  'Black Forest Labs': /Black Forest Labs/i,
  ByteDance: /ByteDance/i,
  DeepSeek: /DeepSeek/i,
  'Google & DeepMind': /Google|DeepMind/i,
  Meta: /Meta AI|Meta FAIR|Facebook AI/i,
  MiniMax: /MiniMax/i,
  Mistral: /Mistral AI/i,
  'Moonshot · Kimi': /Moonshot/i,
  NVIDIA: /NVIDIA/i,
  OpenAI: /OpenAI/i,
  'Zhipu · GLM': /Zhipu/i,
}
function openIndex(onlyMajor = false) {
  display(
    'index',
    `<div class="indexTop">
    <div class="eyebrow">${icon(MapPin)} All eras</div><h2 id="panel-title">Milestone index</h2>
    <label class="search">${icon(Search)}<input id="query" placeholder="Search people, papers, events…" type="search" aria-label="Search milestones" autofocus></label>
    <div class="filters"><select aria-label="Filter by era" id="era"><option value="">All eras</option>${eras.map((e, i) => '<option value="' + i + '">' + e + '</option>').join('')}</select>
    <select aria-label="Filter by lab" id="lab"><option value="">All labs</option>${Object.keys(labs)
      .map((name) => '<option>' + esc(name) + '</option>')
      .join('')}</select>
    <button id="stars" aria-pressed="${onlyMajor}">${icon(Star)} Breakthroughs</button>
    <span id="total"></span></div><p class="keyInfo">${icon(Star)} ${breakthroughs.length} editorial picks for lasting impact on AI methods, evaluation or adoption.</p></div><div class="scroll" id="results"></div>`,
  )
  const search = () => {
    let terms = $('query').value.trim().split(/\s+/).map(normalize)
    const lab = labs[$('lab').value]
    const results = entries.filter(
      (x, i) =>
        ($('era').value === '' || x.e === Number($('era').value)) &&
        (!lab || lab.test(x.o)) &&
        ($('stars').ariaPressed !== 'true' || x.h) &&
        terms.every((t) => lookup[i].includes(t)),
    )
    $('total').textContent = results.length + ' result' + (results.length === 1 ? '' : 's')
    $('results').innerHTML =
      results
        .map(
          (
            x,
          ) => `<button class="result ${x.h ? 'featured' : ''} ${x.id === current ? 'selected' : ''}" data-id="${x.id}">
      <b>${esc(x.d)}</b><span>${x.h ? `<strong>${icon(Star)} Breakthrough</strong>` : ''}${esc(x.t)}<small>${esc(x.p)}</small></span>${icon(ArrowRight)}</button>`,
        )
        .join('') || '<p>No matches. Try another name or era.</p>'
    $('results').scrollTop = 0
  }
  $('query').oninput = $('era').onchange = $('lab').onchange = search
  $('stars').onclick = () => {
    $('stars').ariaPressed = String($('stars').ariaPressed !== 'true')
    search()
  }
  $('results').onclick = (e) => {
    const row = e.target.closest('[data-id]')
    if (row) {
      jump(Number(row.dataset.id))
      details()
    }
  }
  search()
  $('query').focus()
}
function guide() {
  display(
    'guide',
    `<div class="scroll"><div class="eyebrow">${icon(Bike)} AI Timeline</div>
    <h2 id="panel-title">Ride through AI history</h2>
    <p>Explore ${entries.length} milestones across eight eras. Each stop is one step along the route, regardless of how many years have passed.</p>
    <h3>${icon(Mouse)} Move along the road</h3>
    <p>Hold W or ↑ to pedal forward. Hold S or ↓ to ride back. Release to stop anywhere. Scroll or swipe the road for finer control. Drag the timeline to jump across the years.</p>
    <h3>${icon(Flag)} Stop and explore</h3>
    <p>Cross a glowing ring to meet your guide. Tap the guide to replay a fact. Select the dated arch or Explore milestone for the people, organizations and original sources. Filter the index by era, lab or major breakthroughs. Gold stars mark editorial selections for lasting influence. Follow the link inside a breakthrough to see a later development.</p>
    <h3>${icon(Music2)} Music</h3>
    <p>Tap the music note or press M to listen. Press it again to mute.</p>
    <details class="localMusic" id="credits"></details>
    <details class="localMusic"><summary>Use your own recordings</summary>
      <p>Choose audio files with a milestone year in each filename, like <b>1977 - Saturday.mp3</b>. Each file replaces the built-in music for that year in this tab. Nothing is uploaded. If two files share a year, the last one wins.</p>
      <label for="recordings">Choose local music</label>
      <input type="file" accept="audio/*" id="recordings" multiple>
      <p id="localStatus" role="status"></p>
      <button id="clearTracks" hidden>Restore built-in music</button>
    </details>
    <h3>${icon(Keyboard)} Shortcuts</h3>
    <p>Use / to search and Esc to dismiss a fact or close a window. Inside a reading window, use ← and → to browse adjacent milestones.</p>
    <p class="note">Expanded on 13 December 2026 from the original collection. This edition includes foundational ideas and tools with documented uses in AI. Open “How it shaped AI” links to follow an idea to a later example. Dates describe the event or first public paper. Source dates can differ. Author lists may be abbreviated. Preprints and developer claims deserve extra scrutiny.</p></div>`,
  )
  music.connectGuide()
}
$('index').onclick = () => openIndex()
$('majorIndex').onclick = () => openIndex(true)
$('help').onclick = guide
renderEntry()
draw()

// Both the 3D ride and its static fallback paint through draw().
await nextPaint()
const loading = $('loading')
$('ride').inert = false
loading.style.pointerEvents = 'none'
if (!motion.matches) {
  await loading.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 280,
    easing: 'ease-out',
    fill: 'forwards',
  }).finished
}
loading.remove()
