import * as T from 'three'

// Astrolabe details are drawn once in local coordinates and travel with each arch.
const tau = Math.PI * 2
const gold = '#ffd687',
  white = '#fff7dc',
  ink = '#132039',
  copper = '#b37337'
function dial(size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  ctx.translate(size / 2, size / 2)
  ctx.scale(size / 1024, size / 1024)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return { ctx, map }
}
function line(c, color, width, ...path) {
  c.strokeStyle = color
  c.lineWidth = width
  c.beginPath()
  for (const [x, y] of path) c.lineTo(x, y)
  c.stroke()
}
function arc(c, r, color, width, start = 0, end = tau) {
  c.lineWidth = width
  c.strokeStyle = color
  c.beginPath()
  c.arc(0, 0, r, start, end)
  c.stroke()
}
function diamond(c, x, y, r, color) {
  c.fillStyle = color
  c.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      size = i % 2 ? r * 0.34 : r
    c.lineTo(x + Math.cos(a) * size, y + Math.sin(a) * size)
  }
  c.fill()
}
function bloom(c, color, blur = 20) {
  c.shadowBlur = blur
  c.shadowColor = color
}
function face(c, date, num, major) {
  c.clearRect(-512, -512, 1024, 1024)
  // The open ends are level with the shoulders of the arch.
  c.save()
  c.translate(0, 125)
  for (const [r, color, width] of [
    [426, copper, 6],
    [401, ink, 48],
    [425, gold, 3],
    [377, gold, 6],
    [368, white, 3],
    [351, gold, 2],
  ]) {
    if (r === 377) bloom(c, '#ff9d1c', 25)
    arc(c, r, color, width, Math.PI, tau)
    for (const s of [-1, 1]) line(c, color, width, [s * r, -1], [s * r, 379])
    c.shadowBlur = 0
  }
  for (let i = 0; i <= 96; i++) {
    c.save()
    c.rotate((Math.PI * i) / 96 - Math.PI / 2)
    line(c, i % 4 ? '#dfb575' : white, i % 4 ? 2 : 4, [0, -418], [0, i % 4 ? -408 : -393])
    if (i % 12 === 0) {
      c.translate(0, -401)
      arc(c, 24, ink, 38)
      arc(c, 33, gold, 3)
      arc(c, 24, copper, 2)
      bloom(c, '#ffbc56')
      diamond(c, 0, 0, 21, white)
    }
    c.restore()
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 17; i++) {
      let y = i * 20 + 34
      line(c, i % 4 ? copper : gold, 3, [s * 417, y], [s * (i % 4 ? 408 : 391), y])
    }
    for (const y of [56, 276, 322]) line(c, gold, 5, [s * 378, y], [s * 425, y])
    c.fillStyle = ink
    c.fillRect(s * 401 - 40, 310, 80, 74)
    arcAt(c, s * 401, 341, 15, gold)
    diamond(c, s * 401, 341, 10, white)
  }
  c.restore()
  if (major) {
    c.save()
    c.translate(0, 125)
    bloom(c, '#ffb324', 20)
    arc(c, 442, gold, 5, Math.PI, tau)
    for (let i = 0; i <= 52; i++) {
      c.save()
      c.rotate((i * Math.PI) / 52 - Math.PI / 2)
      line(c, i % 4 ? gold : white, i % 4 ? 2 : 4, [0, -447], [0, i % 4 ? -457 : -478])
      c.restore()
    }
    c.restore()
  }
  // Date tablet and the milestone number are legible even for the BCE dates.
  const width = date.length > 12 ? 572 : 426
  c.save()
  c.translate(0, -260)
  c.beginPath()
  c.roundRect(-width / 2, -68, width, 136, 64)
  c.fillStyle = major ? '#ffda87' : ink
  c.fill()
  c.strokeStyle = major ? white : gold
  c.lineWidth = 5
  c.stroke()
  c.fillStyle = major ? ink : white
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 57px Georgia, serif'
  c.fillText(date, 0, 21, width - 55)
  c.fillStyle = major ? ink : gold
  c.font = 'bold 24px sans-serif'
  c.fillText(major ? '★   BREAKTHROUGH   ★' : 'Nº  ' + String(num).padStart(3, '0'), 0, -34)
  if (!major)
    for (const s of [-1, 1]) {
      line(c, copper, 2, [s * 61, -34], [s * 94, -34])
      diamond(c, s * 108, -34, 9, gold)
    }
  c.restore()
}
function arcAt(c, x, y, r, color) {
  c.save()
  c.translate(x, y)
  arc(c, r, color, 3)
  c.restore()
}
function roadSeal() {
  const { ctx: c, map } = dial(1024)
  const light = c.createRadialGradient(0, 0, 0, 0, 0, 508)
  light.addColorStop(0, '#0e223add')
  light.addColorStop(0.68, '#112540df')
  light.addColorStop(0.8, '#ffe498a8')
  light.addColorStop(1, '#ffbd5600')
  c.fillStyle = light
  c.fillRect(-512, -512, 1024, 1024)
  bloom(c, '#ff9a22', 21)
  for (const [r, width] of [
    [437, 3],
    [413, 10],
    [355, 3],
    [325, 2],
    [210, 4],
    [115, 3],
  ])
    arc(c, r, gold, width)
  arc(c, 414, white, 4)
  c.shadowBlur = 0
  for (let i = 0; i < 96; i++) {
    c.rotate(tau / 96)
    line(c, i % 4 ? gold : white, i % 4 ? 3 : 6, [0, 401], [0, i % 4 ? 384 : 365])
    if (i % 12 === 0) {
      line(c, gold, 3, [-64, 120], [0, 308], [64, 120])
      diamond(c, 0, 299, 22, white)
      arc(c, 240, gold, 10, 0.09, 0.68)
    }
  }
  return map
}
function lit(color) {
  return new T.MeshBasicMaterial({ color, transparent: true })
}
export function makeGates(scene, entries) {
  const seal = roadSeal()
  const stations = Array.from({ length: 3 }, () => {
    const group = new T.Group()
    const { ctx, map } = dial(1024)
    const plate = new T.Mesh(
      new T.PlaneGeometry(4.57, 4.57),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    )
    plate.position.set(0, 2.285, 0.115)
    const pad = new T.Mesh(
      new T.PlaneGeometry(4.04, 4.04),
      new T.MeshBasicMaterial({ map: seal, transparent: true, depthWrite: false }),
    )
    pad.rotation.x = -Math.PI / 2
    pad.position.y = 0.023
    pad.renderOrder = 1
    group.add(pad)
    const frame = new T.Group()
    group.add(frame)
    frame.add(plate)
    const finish = lit(0x172638),
      brass = lit(0xe6ae63)
    const arch = new T.Mesh(new T.TorusGeometry(1.79, 0.108, 12, 72, Math.PI), finish)
    arch.position.y = 1.727
    frame.add(arch)
    for (const x of [-1.79, 1.79]) {
      const post = new T.Mesh(new T.CylinderGeometry(0.108, 0.11, 1.74, 14), finish)
      post.position.set(x, 0.87, 0)
      frame.add(post)
      for (const [y, r, h, mat] of [
        [0.2, 0.22, 0.4, finish],
        [0.025, 0.26, 0.05, brass],
        [0.435, 0.185, 0.065, brass],
        [0.51, 0.15, 0.075, finish],
      ]) {
        const socket = new T.Mesh(new T.CylinderGeometry(r * 0.94, r, h, 8), mat)
        socket.position.set(x, y, 0)
        frame.add(socket)
      }
    }
    const materials = [finish, brass, plate.material]
    scene.add(group)
    return { group, ctx, map, frame, pad, materials, index: -1 }
  })
  return function place(index, x, z, scale, portrait) {
    const station = stations[(index + 3) % 3]
    const { group, ctx, map, frame, pad, materials } = station
    group.visible = index >= 0 && index < entries.length && z < 2.9 && z > -58
    if (!group.visible) return
    if (index !== station.index) {
      face(ctx, entries[index].d, index + 1, entries[index].h)
      pad.material.color.set(entries[index].h ? 0xffdf8e : 0xffffff)
      map.needsUpdate = true
      station.index = index
    }
    group.position.set(x, 0, z)
    const fade = T.MathUtils.clamp((2.4 - z) / 1.8, 0, 1)
    materials.forEach((m) => (m.opacity = fade))
    group.scale.set(scale, 1, 1)
    frame.scale.set(1, portrait ? 0.66 : 1, 1)
    pad.scale.y = portrait ? 0.72 : 1
    pad.material.opacity = fade
  }
}
