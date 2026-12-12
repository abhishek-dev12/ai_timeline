import * as T from 'three'
import { cyclist } from './cyclist.js'
import { randomSequence } from './panorama.js'

import { span, stopDistance } from './drive'
import { makeGates } from './gates'
const omega = (2 * Math.PI) / span
const roadX = (d) => 0.15 * d + 3.1 * Math.sin(omega * d)
const slope = (d) => 0.15 + 3.1 * omega * Math.cos(omega * d)
const seasonColors = [
  [0xffcf91, 0x988093],
  [0xffddaa, 0xb9968d],
  [0xffc980, 0xc28283],
  [0xffeedd, 0x8ba7bb],
  [0xc7efff, 0x507889],
  [0xd6cbff, 0x7169a6],
  [0xffb999, 0x975685],
  [0x9aeaff, 0x4164a1],
]
function elevation(lateral, d) {
  const r = Math.max(0, Math.abs(lateral) - 2.12)
  const wave = Math.sin(d * 0.63 + lateral) + 0.6 * Math.sin(d * omega * 7 + lateral * 2.5)
  if (lateral < 0) return -(r ** 1.8) * 0.34 + wave * Math.min(0.14, r * 0.08)
  return r * (0.38 + 0.22 * Math.sin(d * omega * 2 + 4)) + Math.min(1, r * 0.6) * wave * 0.24
}

function terrain(group, seed) {
  const random = randomSequence(seed)
  const coords = [],
    colors = []
  const rgb = new T.Color()
  function tri(a, b, c, color, shade = 1) {
    coords.push(...a, ...b, ...c)
    rgb.set(color).multiplyScalar(shade)
    for (let i = 0; i < 3; i++) colors.push(rgb.r, rgb.g, rgb.b)
  }
  function point(x, d, height = 0) {
    return [roadX(d) + x, elevation(x, d) + height, -d]
  }
  function strip(l, r, color, height = 0, jitter = 0, variance = 0) {
    let a = point(l, 0, height),
      b = point(r, 0, height)
    for (let i = 1; i <= 144; i++) {
      let d = (i * span) / 144
      let c = point(l + (random() - 0.5) * jitter, d, height)
      let e = point(r + (random() - 0.5) * jitter, d, height)
      tri(a, b, c, color, 1 + variance * random())
      tri(c, b, e, color, 1 + variance * random())
      a = c
      b = e
    }
  }
  strip(-2.11, 2.11, 0xe5bb83, -0.018, 0, 0.08)
  strip(-1.91, 1.91, 0x30354c, 0, 0, 0.022)
  for (let s of [-1, 1]) {
    strip(1.79 * s, 1.855 * s, 0xc49d70, 0.006)
    strip(1.885 * s, 1.923 * s, 0x404b60, 0.004)
  }
  strip(-0.108, 0.108, 0xad6846, 0.005)
  strip(-0.082, 0.082, 0xff9b27, 0.009)
  strip(-0.039, 0.039, 0xffe693, 0.012)
  for (const side of [-1, 1]) {
    strip(1.53 * side, 1.542 * side, 0xeec782, 0.005)
    for (let i = 0; i < 72; i++) {
      const d = i * 0.5,
        a = side * 1.67,
        b = side * (i % 4 ? 1.74 : 1.8)
      const p = point(a, d, 0.008),
        q = point(b, d, 0.008),
        r = point(a, d + 0.034, 0.008),
        t = point(b, d + 0.034, 0.008)
      tri(p, q, r, 0xffdb92)
      tri(q, r, t, 0xffdb92)
      if (i % 4 === 0)
        tri(
          point(0.22 * side, d, 0.013),
          point(0.28 * side, d, 0.013),
          point(0.22 * side, d + 0.23, 0.013),
          0xffe49b,
        )
    }
  }
  // Fine flecks in the tarmac
  for (let i = 0; i < 1800; i++) {
    let x = (random() - 0.5) * 3.54,
      d = random() * span,
      r = 0.002 + random() ** 3 * 0.024
    if (Math.abs(x) < 0.11) continue
    tri(
      point(x - r, d, 0.004),
      point(x + r, d, 0.004),
      point(x, d + r * 2, 0.004),
      random() < 0.5 ? 0x45435b : 0x212b44,
    )
  }
  const roadVertices = coords.length / 3
  const grass = [
    0xc2c65a, 0xd1c956, 0xd2c65d, 0xb6be52, 0xa0b94d, 0x829f49, 0x769445, 0x5c874e, 0x487455, 0x285854,
  ]
  for (let s of [-1, 1]) {
    const steps = [2.02, 2.23, 2.55, 3, 3.6, 4.4, 5.6, 7.4, 10, 15, 24]
    let prev
    for (let j = 0; j <= 72; j++) {
      const row = steps.map((x, i) =>
        point(
          s * (x + random() * (i ? 0.14 : 0.065)),
          j * 0.5 + (j === 0 || j === 72 ? 0 : (random() - 0.5) * 0.38),
          -0.012,
        ),
      )
      if (j)
        for (let i = 0; i < steps.length - 1; i++) {
          const c = grass[i]
          const shade = 0.86 + random() * 0.22 + 0.13 * Math.sin(j * 0.4 + i)
          tri(prev[i], prev[i + 1], row[i], c, shade)
          tri(row[i], prev[i + 1], row[i + 1], c, shade + 0.09 * random())
        }
      prev = row
    }
  }
  // Batch rocks, flowers and conifers into a handful of instanced draw calls.
  const batches = new Map(),
    dummy = new T.Object3D()
  const rock = new T.DodecahedronGeometry(1, 0)
  const cone = new T.ConeGeometry(1, 1, 8)
  const stem = new T.CylinderGeometry(0.72, 1, 1, 6)
  const bud = new T.IcosahedronGeometry(1, 0)
  function add(shape, color, x, y, z, sx, sy, sz, tilt = 0) {
    if (!batches.has(shape)) batches.set(shape, [])
    dummy.position.set(x, y, z)
    dummy.scale.set(sx, sy, sz)
    dummy.rotation.set(0, random() * 6.28, tilt)
    dummy.updateMatrix()
    batches.get(shape).push([dummy.matrix.clone(), new T.Color(color)])
  }
  function tree(offset, d, h) {
    if (offset > 0 && d > 28 && offset < 7) offset += 3
    if (offset > 0 && d > 0 && d < 5 && offset < 5) offset += 1.8
    if (offset > 0 && d > 13) h *= 0.77
    const [x, y, z] = point(offset, d, -0.14)
    const r = h * (0.13 + random() * 0.08)
    add(stem, 0x61403b, x, y + h * 0.28, z, h * 0.022, h * 0.72, h * 0.022)
    const palette =
      random() < 0.53
        ? [0x113e42, 0x124c4b, 0x186055, 0x23715b]
        : [0x1d4946, 0x275b50, 0x316e51, 0x52854f]
    for (let i = 0; i < 4; i++) {
      let w = r * (1 - i * 0.166)
      add(cone, palette[i], x, y + h * (0.36 + 0.158 * i), z, w, h * (0.46 - 0.033 * i), w)
    }
  }
  for (let i = 0; i < 178; i++) tree(4.4 + random() * 14, random() * span, 1.7 + random() ** 2 * 6)
  for (let d of [1, 2, 11, 12, 14, 17, 19, 20, 26, 29, 32, 34]) {
    tree(3.5 + random() * 1.5, d, 2 + random() * 3.4)
    if (d > 10 && d < 31) tree(-3.8 - random() * 2, d, 1.6 + random() * 2.7)
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 165; i++) {
      const x = s * (2.1 + random() ** 1.4 * 3.6),
        d = span * random()
      const r = (0.03 + random() ** 3 * 0.53) * Math.min(1, (Math.abs(x) - 1.94) * 0.81)
      add(
        rock,
        [0x829187, 0xb3a287, 0xcac4ac, 0x688451, 0x426b4a][i % 5],
        ...point(x, d),
        r,
        r * 0.87,
        r * 0.95,
        random() * 0.36,
      )
    }
    for (let i = 0; i < 4000; i++) {
      let d = span * random(),
        x = s * (2.04 + random() ** 1.68 * 3.42),
        h = 0.03 + random() ** 2 * 0.22
      let [X, y, z] = point(x, d, -0.012)
      let c = [0x71903c, 0x88a038, 0xd4ce4a, 0xffda59, 0xa4ad33][i % 5]
      tri([X - 0.022, y, z], [X + 0.022, y, z], [X + 0.13 * (random() - 0.5), y + h, z + 0.055], c)
      if (i % 9 === 0) {
        let col = [0xffb307, 0xfff9cd, 0xff6326, 0xffce19, 0xfffdf0][i % 5]
        for (let j = 0; j < 4; j++) {
          const a = x + (random() - 0.5) * 0.32,
            b = d + (random() - 0.5) * 0.39,
            r = 0.018 + random() * 0.03
          let [u, v, w] = point(a, b)
          tri([u - 0.009, v, w], [u + 0.009, v, w], [u, v + h, w], 0x597832)
          add(bud, col, u, v + h, w, r, r * 0.7, r)
        }
      }
    }
  }
  // Roadside posts
  for (let d = 1; d < span; d += 4) {
    const [x, y, z] = point(-2.12, d)
    add(stem, 0xf8e6b7, x, y + 0.235, z, 0.05, 0.5, 0.05)
    add(stem, 0x273e47, x, y + 0.374, z, 0.053, 0.098, 0.053)
    add(stem, 0xff6b22, x, y + 0.38, z, 0.055, 0.049, 0.055)
  }
  for (const [shape, list] of batches) {
    const inst = new T.InstancedMesh(
      shape,
      new T.MeshLambertMaterial({ flatShading: true }),
      list.length,
    )
    if (shape === cone) group.userData.foliage = inst.material
    list.forEach(([m, c], i) => {
      inst.setMatrixAt(i, m)
      inst.setColorAt(i, c)
    })
    group.add(inst)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const ground = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  const hillside = ground.clone()
  geo.addGroup(0, roadVertices, 0)
  geo.addGroup(roadVertices, coords.length / 3 - roadVertices, 1)
  group.add(new T.Mesh(geo, [ground, hillside]))
  group.userData.hillside = hillside
  group.userData.ground = ground
}

function shadow(scene) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  g.addColorStop(0, '#0c1b37de')
  g.addColorStop(0.55, '#17203f82')
  g.addColorStop(1, '#17203f00')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const map = new T.CanvasTexture(c)
  const m = new T.Mesh(
    new T.PlaneGeometry(1.29, 2.85),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  )
  m.rotation.x = -Math.PI / 2
  scene.add(m)
  return m
}
export function makeRide(canvas, sky, button, entries) {
  const scene = new T.Scene()
  scene.fog = new T.FogExp2(0xd1ebe4, 0.031)
  const camera = new T.PerspectiveCamera(48, 1, 0.05, 85)
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (!context) return null
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  // Recycle three different stretches of road. Only the section behind
  // the camera moves to the far end of the visible route.
  const tiles = [107, 354, 561].map((seed) => {
    const tile = new T.Group()
    terrain(tile, seed)
    return tile
  })
  scene.add(...tiles)
  const updateBike = cyclist(scene)
  const shade = shadow(scene)
  const gates = makeGates(scene, entries)
  const rng = randomSequence(761)
  const sparks = new T.BufferGeometry()
  const points = []
  for (let i = 0; i < 460; i++) {
    const d = span * rng()
    points.push(roadX(d) + (rng() - 0.5) * 14, rng() ** 2 * 4 + 0.1, -d)
  }
  sparks.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  const motes = new T.PointsMaterial({
    color: 0xffdf92,
    size: 0.032,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  tiles.forEach((tile) => tile.add(new T.Points(sparks, motes)))

  const sun = new T.DirectionalLight(0xffedd1, 2.27)
  sun.position.set(5, 8, -3)
  const ambient = new T.HemisphereLight(0xdedaff, 0xadb9f5, 1.49)
  const nightGrass = new T.Color(0x384481)
  const moon = new T.Color(0x87bcff),
    nightFog = new T.Color(0x112852),
    dayFog = new T.Color(0xb8d8ea)
  const rim = new T.PointLight(0xffd49b, 0, 4.7)
  scene.add(sun, ambient, rim)
  const projected = new T.Vector3()
  let lastEra = -1,
    mobile = false
  // The gold wake at an arrival uses its own clock. It never drives the wheels.
  const wake = new T.BufferGeometry()
  const dust = new T.BufferAttribute(new Float32Array(88 * 3), 3)
  wake.setAttribute('position', dust)
  const dustMat = new T.PointsMaterial({
    size: 0.035,
    color: 0xffdc75,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  const burst = new T.Points(wake, dustMat)
  burst.frustumCulled = false
  scene.add(burst)
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65))
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    mobile = camera.aspect < 1.19
    camera.fov = mobile ? 55 : 48
    camera.position.set(0, 2.02, mobile ? 5.98 : 6.32)
    camera.rotation.x = mobile ? -0.043 : -0.106
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    lastEra = -1
  }
  resize()
  function render(d, progress, era, { night, day, elevation, angle: solarAngle }, pace, arrival = 1) {
    sun.color.set(seasonColors[era][0]).lerp(moon, night)
    sun.position.set(5 * Math.sin(solarAngle), 3 + Math.abs(elevation) * 6, -3)
    sun.intensity = 2.32 + 0.4 * day - 1.18 * night
    ambient.intensity = 1.5 + 0.28 * day - 0.68 * night
    ambient.color.set(0xdedaff).lerp(moon, night)
    motes.opacity = 0.38 + 0.54 * night
    scene.fog.color.set(seasonColors[era][1]).lerp(dayFog, day).lerp(nightFog, night)
    if (lastEra !== era) {
      const dusk = [0.52, 0.64, 0.53, 0.65, 0.48, 0.44, 0.53, 0.38][era]
      sky.style.transform = 'scale(1.055)'
      const autumn = [0, 0.15, 0.6, 0.08, 0, 0.36, 0.58, 0.9][era]
      for (const tile of tiles) {
        tile.userData.foliage.color.setRGB(dusk * 0.69 + autumn * 0.64, dusk * 0.68, dusk * 1.12)
        tile.userData.ground.color.setRGB(dusk * 1.14, dusk * (0.88 - autumn * 0.29), dusk * 1.22)
      }
      lastEra = era
    }
    for (const tile of tiles) {
      const { hillside, ground } = tile.userData
      hillside.color.copy(ground.color).lerp(nightGrass, night)
    }
    rim.intensity = night * 6
    const scale = Math.min(1, camera.aspect * (mobile ? 1.05 : 0.55))
    const x = mobile ? 0 : Math.min(0.39, 0.15 + (camera.aspect - 1.19) * 0.41),
      offset = x - roadX(d) * scale
    const angle = Math.atan(slope(d) * scale)
    const lean = Math.sin(omega * d) * Math.min(1, pace / 10)
    burst.visible = arrival < 1
    if (burst.visible) {
      dustMat.opacity = 1 - arrival ** 2
      for (let i = 0; i < dust.count; i++) {
        const a = i * 2.39996
        const radius = 0.48 + arrival * 0.79 + (i % 11) * 0.08
        dust.setXYZ(
          i,
          x + Math.cos(a) * radius * scale,
          0.055 + arrival * (2 + (i % 19) * 0.18) - arrival ** 2 * 2,
          Math.sin(a) * radius,
        )
      }
      dust.needsUpdate = true
    }
    rim.position.set(x + 1.2, 2.8, 1.6)
    updateBike(d, x, angle, -0.11 * lean)
    camera.rotation.z = lean * 0.018
    camera.updateMatrixWorld()
    sky.style.translate = -angle * 2 + '% 0'
    shade.position.set(x - 0.16, 0.032, 0.14)
    shade.rotation.order = 'YXZ'
    shade.rotation.y = -angle
    const start = Math.floor((d - 8) / span)
    tiles.forEach((_, i) => {
      const tile = tiles[(start + i + 3) % 3]
      const t = (start + i) * span
      tile.scale.x = scale
      tile.position.set(offset + t * 0.15 * scale, 0, d - t)
    })
    const active = Math.round(progress)
    button.hidden = true
    for (let idx = active - 1; idx <= active + 1; idx++) {
      const at = stopDistance(idx),
        z = d - at
      const gateX = offset + roadX(at) * scale
      gates(idx, gateX, z, scale, mobile)
      if (z > 1.6 || z < -37 || idx < 0 || idx >= entries.length || !button.hidden) continue
      projected.set(gateX, mobile ? 2.27 : 3.45, z + 0.115).project(camera)
      const unit = innerHeight / (2 * Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - z))
      button.style.left = (projected.x + 1) * 50 + '%'
      button.style.top = (1 - projected.y) * 50 + '%'
      button.style.width = Math.max(55, unit * 2.6 * scale) + 'px'
      button.style.height = Math.max(32, unit * 0.83) + 'px'
      button.dataset.stop = idx
      button.ariaLabel = 'Explore ' + entries[idx].d + ' · ' + entries[idx].t
      button.hidden = false
    }
    renderer.render(scene, camera)
  }
  return { render, resize }
}
