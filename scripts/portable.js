import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'

const dest = 'dist'
const notices = [
  'LICENSE',
  'MUSIC.md',
  'node_modules/three/LICENSE',
  'node_modules/lucide/LICENSE',
  'node_modules/@fontsource-variable/dm-sans/LICENSE',
  'node_modules/@fontsource-variable/outfit/LICENSE',
]
  .map((name) => name + '\n\n' + readFileSync(name, 'utf8'))
  .join('\n\n')
writeFileSync(join(dest, 'NOTICE.txt'), notices)

// Keep a portable edition alongside the normal static site for offline reading.
const read = (path) => readFileSync(join(dest, path), 'utf8')
const data = (path, type) =>
  'data:' + type + ';base64,' + readFileSync(join(dest, path)).toString('base64')
const tracks = JSON.parse(readFileSync('src/tracks.json', 'utf8'))
const audio = tracks
  .map(
    ({ start }) =>
      '<script type="application/octet-stream" id="clip-' +
      start +
      '">' +
      readFileSync(join(dest, 'music', start + '.mp3')).toString('base64') +
      '</script>',
  )
  .join('\n')
let html = read('index.html')
const jsTag = html.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const cssTag = html.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/)
const js = read(jsTag[1])
const css = read(cssTag[1]).replace(
  /url\(["']?([^"')]+\.woff2)["']?\)/g,
  (_, file) => 'url(' + data(join('assets', file), 'font/woff2') + ')',
)
html = html
  .replace(cssTag[0], () => '<style>' + css + '</style>')
  .replace(
    jsTag[0],
    () => '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script>',
  )
  .replace(
    /(href|src)="([^"]+\.svg)"/g,
    (_, attr, path) => attr + '="' + data(path, 'image/svg+xml') + '"',
  )
  .replace('</body>', () => audio + '\n<!--\n' + notices.replaceAll('--', '- -') + '\n-->\n</body>')
assert(!html.includes('src="./assets/') && !html.includes('href="./assets/'))
assert(css.includes('data:font/woff2'))
assert(!js.includes('import.meta.url'), 'Check bundled asset references before shipping')
writeFileSync(join(dest, 'AI-Timeline.html'), html)
