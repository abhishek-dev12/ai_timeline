import tracks from './tracks.json'

const selection = (year) => tracks.findLast((track) => track.start <= year)
const license = 'https://creativecommons.org/licenses/by/4.0/'

// Keep the soundtrack out of the initial web download. The standalone
// edition embeds the same MP3s in inert script tags, one per recording.
function audioUrl(track) {
  const embedded = document.getElementById('clip-' + track.start)
  return embedded ? 'data:audio/mpeg;base64,' + embedded.textContent : './music/' + track.start + '.mp3'
}

export function soundtrack(button, years) {
  let ctx,
    master,
    active,
    pending,
    loading,
    fileIssue = ''
  let year = years[0],
    enabled = false
  const library = new Map()
  const available = new Set(years)
  const status = () => document.getElementById('localStatus')
  function label() {
    const description = enabled ? 'Mute music' : 'Turn music on'
    button.setAttribute('aria-pressed', String(enabled))
    button.setAttribute('aria-label', description)
    button.title = description + ' (M)'
  }
  function output() {
    if (ctx) return
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0.4
    master.connect(ctx.destination)
  }
  function fadeOut(seconds) {
    if (!active) return
    const prev = active
    active = null
    const now = ctx.currentTime
    const volume = prev.bus.gain
    const level = volume.value
    volume.cancelScheduledValues(now)
    volume.setValueAtTime(level, now)
    volume.linearRampToValueAtTime(0, now + seconds)
    prev.source.stop(now + seconds + 0.01)
  }
  function cancelLoad() {
    loading?.abort()
    loading = null
  }
  async function change() {
    clearTimeout(pending)
    if (!enabled || document.hidden) return
    const file = library.get(year)
    const track = file || selection(year)
    if (loading?.track === track) return
    cancelLoad()
    if (active?.track === track) return
    const request = new AbortController()
    request.track = track
    loading = request
    try {
      let bytes
      if (file) bytes = await file.arrayBuffer()
      else {
        const response = await fetch(audioUrl(track), { signal: request.signal })
        if (!response.ok) throw new Error('Music unavailable')
        bytes = await response.arrayBuffer()
      }
      if (request.signal.aborted) return
      const buffer = await ctx.decodeAudioData(bytes)
      if (request.signal.aborted) return
      loading = null
      // Keep the outgoing track audible until the new recording is ready.
      const fade = active ? 0.75 : 0.16
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      const bus = ctx.createGain()
      source.connect(bus).connect(master)
      source.onended = () => {
        source.disconnect()
        bus.disconnect()
      }
      fadeOut(fade)
      const now = ctx.currentTime
      bus.gain.setValueAtTime(0, now)
      bus.gain.linearRampToValueAtTime(1, now + fade)
      source.start(now)
      active = { source, bus, track }
    } catch {
      if (request.signal.aborted) return
      loading = null
      if (!file) return unavailable()
      library.delete(year)
      fileIssue = 'One recording could not play. Using the built-in music instead.'
      refreshGuide()
      change()
    }
  }
  function start() {
    try {
      output()
      master.gain.setTargetAtTime(0.4, ctx.currentTime, 0.025)
      enabled = true
      label()
      ctx.resume().catch(unavailable)
      change()
    } catch {
      unavailable()
    }
  }
  function unavailable() {
    enabled = false
    silence()
    label()
    button.title = button.ariaLabel = 'Music unavailable. Try again.'
  }
  function toggle() {
    if (!enabled) return start()
    enabled = false
    label()
    silence()
  }
  button.onclick = toggle
  label()
  function select(index) {
    if (year === years[index]) return
    year = years[index]
    if (!enabled) return
    if (loading && loading.track !== (library.get(year) || selection(year))) cancelLoad()
    clearTimeout(pending)
    pending = setTimeout(change, 100)
  }
  function silence() {
    cancelLoad()
    clearTimeout(pending)
    master?.gain.setTargetAtTime(0, ctx.currentTime, 0.018)
    fadeOut(0.075)
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? silence() : enabled && start()))
  window.addEventListener('pagehide', silence)
  window.addEventListener('pageshow', () => {
    if (enabled) start()
  })
  function refreshGuide() {
    if (!status()) return
    document.getElementById('clearTracks').hidden = !library.size
    status().textContent =
      fileIssue ||
      (library.size
        ? library.size + ' year' + (library.size === 1 ? '' : 's') + ' with local music.'
        : 'The built-in soundtrack is selected.')
    const cue = selection(year)
    document.querySelectorAll('#credits li').forEach((row, i) => {
      if (tracks[i] === cue && !library.has(year)) row.setAttribute('aria-current', 'true')
      else row.removeAttribute('aria-current')
    })
    document.getElementById('cue').textContent = library.has(year)
      ? 'Local recording · ' + library.get(year).name
      : cue.title + ' · ' + cue.artist
  }
  function connectGuide() {
    const input = document.getElementById('recordings')
    const clear = document.getElementById('clearTracks')
    const credits = document.getElementById('credits')
    credits.innerHTML = `<summary>Music credits</summary>
      <strong id="cue"></strong>
      <p>Music by <a href="https://incompetech.com/" target="_blank" rel="noopener">Kevin MacLeod</a> and <a href="https://www.scottbuckley.com.au/" target="_blank" rel="noopener">Scott Buckley</a> under <a href="${license}" target="_blank" rel="noopener">CC BY 4.0</a>. Excerpts are trimmed, normalized, faded and looped. Dates below are the artists’ catalog years. Earlier stops use later recordings in period styles.</p>
      <ol>${tracks
        .map(
          (track) => `<li>
      <a href="${track.link}" target="_blank" rel="noopener noreferrer">${track.title}</a>
      <small>${track.artist} · ${track.date}</small></li>`,
        )
        .join('')}</ol>`
    refreshGuide()
    input.onchange = () => {
      let accepted = 0
      for (const file of input.files) {
        const match = file.name.match(/(?:^|\D)((?:19|20)\d{2})(?!\d)/)
        const stamp = Number(match?.[1])
        if (!available.has(stamp)) continue
        library.set(stamp, file)
        accepted++
      }
      fileIssue = accepted ? '' : 'No matching year found. Include a timeline year in the filename.'
      input.value = ''
      refreshGuide()
      if (accepted) start()
    }
    clear.onclick = () => {
      library.clear()
      fileIssue = ''
      refreshGuide()
      change()
    }
  }
  return { select, toggle, connectGuide }
}
