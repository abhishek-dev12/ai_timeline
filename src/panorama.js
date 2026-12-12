export function randomSequence(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}

// The distant peaks and lake form a hand-shaped panorama behind the 3D valley.
function landscape(canvas, daylight) {
  const w = innerWidth,
    h = innerHeight
  const ratio = Math.min(2, devicePixelRatio)
  canvas.width = w * ratio
  canvas.height = h * ratio
  const ctx = canvas.getContext('2d')
  ctx.scale(ratio, ratio)
  if (w / h < 1.19) {
    ctx.translate(0, h * 0.15)
    ctx.scale(1, 0.85)
  }
  const tint = (warm, cool) => (daylight ? cool : warm)
  const rand = randomSequence(103)
  const gradient = (a, b, ...colors) => {
    const g = ctx.createLinearGradient(0, a, 0, b)
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
    return g
  }
  function polygon(points, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    for (const p of points) ctx.lineTo(...p)
    ctx.closePath()
    ctx.fill()
  }
  function ridge(path, roughness) {
    const pts = []
    function divide(x, y, X, Y, amp) {
      if (X - x < 3) {
        pts.push([x, y])
        return
      }
      const m = (x + X) / 2,
        n = (y + Y) / 2 + (rand() - 0.5) * amp
      divide(x, y, m, n, amp * 0.6)
      divide(m, n, X, Y, amp * 0.6)
    }
    path
      .slice(1)
      .forEach(([x, y], i) => divide(path[i][0] * w, path[i][1] * h, x * w, y * h, h * roughness))
    return pts
  }
  function mountain(profile, base, light, rough, snow) {
    const points = ridge(profile, rough)
    polygon([...points, [w, h], [0, h]], base)
    if (light) {
      for (let i = 0; i < points.length - 1; i++) {
        const [x, y] = points[i],
          [X, Y] = points[i + 1]
        const side = profile.findIndex((p) => p[0] * w > x)
        const lit = side > 0 && profile[side][1] > profile[side - 1][1]
        let len = h * (0.019 + rand() * 0.02)
        let offset = len * (lit ? -0.66 : -0.35)
        if (lit || rand() < 0.15)
          polygon(
            [
              [x, y],
              [X, Y],
              [X + offset + 5, Y + len * 0.7],
              [x + offset, y + len],
            ],
            light,
          )
        if (snow && y < h * 0.341) {
          const d = (h * 0.341 - y) * (0.25 + rand() * 0.72)
          polygon(
            [
              [x, y],
              [X + 1, Y],
              [X - d * 0.64, Y + d * 0.75],
              [x - d * 0.77, y + d],
            ],
            lit ? tint('#ffa98791', '#ffe9cd99') : tint('#e18b922e', '#c4d8e647'),
          )
        }
      }
    }
  }
  mountain(
    [
      [0, 0.27],
      [0.08, 0.34],
      [0.22, 0.27],
      [0.33, 0.39],
      [0.43, 0.315],
      [0.49, 0.345],
      [0.56, 0.245],
      [0.6, 0.315],
      [0.63, 0.3],
      [0.7, 0.375],
      [0.8, 0.285],
      [0.9, 0.32],
      [1, 0.29],
    ],
    gradient(0.27 * h, 0.45 * h, tint('#724574', '#5a779f'), tint('#efa276', '#ffdaac')),
    '#fff0cc45',
    0.038,
    true,
  )
  mountain(
    [
      [0, 0.32],
      [0.09, 0.382],
      [0.16, 0.336],
      [0.28, 0.425],
      [0.36, 0.372],
      [0.425, 0.41],
      [0.5, 0.349],
      [0.6, 0.43],
      [0.68, 0.404],
      [0.745, 0.347],
      [0.82, 0.248],
      [0.891, 0.34],
      [1, 0.2],
    ],
    gradient(0.29 * h, 0.48 * h, tint('#4e375f', '#365579'), tint('#af6274', '#91b9cc')),
    '#ffe1c136',
    0.035,
    true,
  )
  mountain(
    [
      [0, 0.38],
      [0.1, 0.42],
      [0.18, 0.399],
      [0.27, 0.438],
      [0.34, 0.414],
      [0.48, 0.468],
      [0.55, 0.415],
      [0.61, 0.438],
      [0.73, 0.398],
      [0.79, 0.363],
      [0.88, 0.327],
      [1, 0.345],
    ],
    gradient(0.34 * h, 0.51 * h, tint('#242d56', '#17365d'), tint('#65517a', '#577e9c')),
    null,
    0.023,
  )
  const water = h * 0.475
  ctx.fillStyle = gradient(
    water,
    h * 0.78,
    tint('#a96986', '#96caca'),
    tint('#453e6b', '#327da3'),
    tint('#202644', '#14345f'),
  )
  ctx.fillRect(0, water, w, h)
  for (let i = 0; i < 1750; i++) {
    const x = w * rand(),
      y = water + rand() ** 2 * h * 0.53
    ctx.fillStyle = rand() < 0.6 ? '#ffc59c44' : '#429ca532'
    ctx.fillRect(x, y, rand() * w * 0.036, 0.4 + rand() * 1.5)
  }
  // Headlands on each side of the water
  for (const [start, end, peak, base, color] of [
    [0, 0.41, 0.405, 0.499, tint('#383359', '#315377')],
    [0.56, 1, 0.38, 0.516, tint('#41385a', '#2b4b6b')],
    [0, 0.21, 0.445, 0.55, tint('#172544', '#153356')],
  ]) {
    let edge = ridge(
      [
        [start, start ? base : peak],
        [(start + end) / 2, (peak + base) * 0.5],
        [end, start ? peak : base],
      ],
      0.019,
    )
    polygon([...edge, [end * w, base * h], [start * w, base * h]], color)
    for (const [x, y] of edge) {
      let s = rand() * h * 0.015
      polygon(
        [
          [x - 3, y + 4],
          [x, y - s],
          [x + 3, y + 4],
        ],
        color,
      )
    }
  }
}

let layers, previous
export function panorama(canvas, light, position) {
  const w = innerWidth,
    h = innerHeight,
    ratio = Math.min(2, devicePixelRatio)
  const size = [w, h, ratio].join('/')
  if (layers?.size !== size) {
    const warm = document.createElement('canvas'),
      cool = document.createElement('canvas')
    landscape(warm, false)
    landscape(cool, true)
    // Tint only the mountains and lake so the moon keeps its full brightness.
    const dark = document.createElement('canvas')
    dark.width = warm.width
    dark.height = warm.height
    const tint = dark.getContext('2d')
    tint.drawImage(warm, 0, 0)
    tint.globalCompositeOperation = 'source-atop'
    const shade = tint.createLinearGradient(0, dark.height * 0.22, 0, dark.height * 0.66)
    shade.addColorStop(0, '#071c50ab')
    shade.addColorStop(0.57, '#081b47da')
    shade.addColorStop(1, '#021332bc')
    tint.fillStyle = shade
    tint.fillRect(0, 0, dark.width, dark.height)
    layers = { size, warm, cool, dark }
    canvas.width = w * ratio
    canvas.height = h * ratio
  } else if (previous === position) return
  previous = position
  const ctx = canvas.getContext('2d')
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  const rand = randomSequence(720)
  const gradient = (a, b, ...colors) => {
    const g = ctx.createLinearGradient(0, a, 0, b)
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
    return g
  }
  function polygon(points, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    for (const p of points) ctx.lineTo(...p)
    ctx.closePath()
    ctx.fill()
  }
  function circle(x, y, r, c) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fillStyle = c
    ctx.fill()
  }

  const { day, night, angle, elevation } = light
  const colors = [
    [
      [22, 23, 60],
      [100, 64, 122],
      [245, 120, 85],
      [255, 214, 126],
    ],
    [
      [17, 56, 106],
      [64, 138, 195],
      [173, 220, 227],
      [255, 232, 187],
    ],
    [
      [2, 6, 26],
      [13, 24, 69],
      [38, 66, 128],
      [104, 159, 193],
    ],
  ]
  const mix = (base, i) =>
    'rgb(' +
    base
      .map((v, j) => Math.round(v * (1 - day - night) + colors[1][i][j] * day + colors[2][i][j] * night))
      .join(',') +
    ')'
  ctx.fillStyle = gradient(0, h * (w / h < 1.19 ? 0.54 : 0.43), ...colors[0].map(mix))
  ctx.fillRect(0, 0, w, h)
  const stars = randomSequence(303)
  for (let i = 0; i < w * (1 - day) * 0.52; i++) {
    const x = stars() * w,
      y = stars() * h * 0.35,
      r = 0.2 + stars() ** 4 * 1.25
    ctx.globalAlpha = (0.44 + 0.56 * night) * (1 - day) * (1 - y / (h * 0.46)) * (0.38 + stars() * 0.62)
    circle(x, y, r, '#fff2c7')
    if (r > 1.34) {
      polygon(
        [
          [x - 6, y],
          [x, y - 0.6],
          [x, y - 7],
          [x + 0.8, y],
          [x + 6, y],
          [x, y + 0.8],
          [x, y + 7],
          [x - 0.8, y],
        ],
        '#fff9de',
      )
    }
  }
  ctx.globalAlpha = 1

  const portrait = w / h < 1.19
  for (const moon of [false, true]) {
    const height = moon ? -elevation : elevation
    if (height < -0.39) continue
    const arc = Math.sin(angle) * (moon ? -1 : 1)
    const sunX = w * (portrait ? 0.275 + arc * 0.035 : 0.52 + arc * 0.061)
    const sunY = h * (portrait ? 0.49 - height * 0.097 : 0.313 - height * 0.092)
    const radius = Math.min(w * 0.053, h * (moon ? 0.037 : 0.05))
    ctx.globalAlpha = moon ? night : 1 - night
    const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, h * 0.35)
    glow.addColorStop(0, moon ? '#bfeeffdd' : '#fff5bddd')
    glow.addColorStop(0.4, moon ? '#61a8ff46' : '#ffb05262')
    glow.addColorStop(1, '#fffeec00')
    circle(sunX, sunY, h * 0.35, glow)
    circle(sunX, sunY, radius, moon ? '#e2f9ff' : '#fff9d5')
    if (moon) {
      for (const [x, y, r] of [
        [-0.42, 0.28, 0.28],
        [0.27, -0.45, 0.16],
        [0.19, 0.58, 0.1],
        [-0.38, -0.23, 0.13],
      ])
        circle(sunX + x * radius, sunY + y * radius, r * radius, '#97bedd55')
    }
    for (const k of [1.24, 1.34, 2.4, 3.1, 3.2]) {
      ctx.beginPath()
      ctx.strokeStyle = moon ? '#b2deff4a' : '#ffe49c66'
      ctx.arc(sunX, sunY, radius * k, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }
  // Soft banks of cumulus with high strips of sunlit cloud.
  function cloud(x, y, size, opacity) {
    ctx.globalAlpha = opacity * (0.26 - 0.21 * night)
    ctx.save()
    ctx.translate(x * w + Math.sin(angle) * w * 0.038, y * h)
    ctx.scale(size * h, size * h)
    const fill = gradient(-0.34, 0.04, '#fffef4', '#fff6e4', '#fff6ed66')
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.moveTo(-1.4, 0)
    ctx.bezierCurveTo(-1.3, -0.015, -0.91, -0.02, -0.74, -0.046)
    ctx.quadraticCurveTo(-0.67, -0.1, -0.55, -0.08)
    ctx.quadraticCurveTo(-0.46, -0.22, -0.28, -0.16)
    ctx.bezierCurveTo(-0.13, -0.44, 0.14, -0.36, 0.2, -0.2)
    ctx.quadraticCurveTo(0.3, -0.22, 0.37, -0.13)
    ctx.quadraticCurveTo(0.54, -0.17, 0.64, -0.05)
    ctx.lineTo(1.3, 0)
    ctx.fill()
    ctx.restore()
    ctx.globalAlpha = 1
  }
  for (const args of [
    [0.92, 0.23, 0.29, 0.85],
    [0.39, 0.2, 0.17, 0.52],
    [0.12, 0.12, 0.13, 0.42],
    [0.52, 0.32, 0.18, 0.65],
    [0.75, 0.31, 0.11, 0.5],
    [0.04, 0.34, 0.4, 0.85],
  ])
    cloud(...args)
  for (let i = 0; i < 48; i++) {
    const x = rand() * w,
      y = (0.11 + rand() * 0.27) * h,
      s = rand() * w * 0.08
    polygon(
      [
        [x, y],
        [x + s * 0.36, y - rand() * 2],
        [x + s, y],
      ],
      '#fff9e71a',
    )
  }

  if (day < 1 && night < 1) ctx.drawImage(layers.warm, 0, 0, w, h)
  if (day > 0) {
    ctx.globalAlpha = day
    ctx.drawImage(layers.cool, 0, 0, w, h)
    ctx.globalAlpha = 1
  }
  if (night > 0) {
    ctx.globalAlpha = night
    ctx.drawImage(layers.dark, 0, 0, w, h)
    ctx.globalAlpha = 1
  }
}
