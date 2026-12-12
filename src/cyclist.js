import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const navy = 0x152338,
  black = 0x101925,
  metal = 0x95b6bc,
  red = 0xff4922,
  orange = 0xff6525
const cream = 0xfff7da,
  skin = 0xbd633e,
  teal = 0x18485b
const axis = new T.Vector3(0, 1, 0)
const unitBall = new T.SphereGeometry(1, 14, 10)
const unitRod = new T.CylinderGeometry(1, 1, 1, 10)
const materials = new Map()
function part(parent, geometry, color, x = 0, y = 0, z = 0) {
  if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.78 }))
  const m = new T.Mesh(geometry, materials.get(color))
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
function ball(parent, c, x, y, z, w, h, d) {
  const m = part(parent, unitBall, c, x, y, z)
  m.scale.set(w, h, d)
  return m
}
function box(parent, c, x, y, z, w, h, d, r = 0.01) {
  return part(parent, new RoundedBoxGeometry(w, h, d, 2, r), c, x, y, z)
}
const diff = new T.Vector3()
function align(m, a, b, r) {
  diff.set(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  m.scale.set(r, diff.length(), r)
  m.position.fromArray(a).addScaledVector(diff, 0.5)
  m.quaternion.setFromUnitVectors(axis, diff.normalize())
}
function rod(parent, c, a, b, r) {
  const m = part(parent, unitRod, c)
  align(m, a, b, r)
  return m
}
function curve(parent, c, points, r) {
  const spline = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  return part(parent, new T.TubeGeometry(spline, 20, r, 8), c)
}
function ring(parent, c, x, y, z, r, t) {
  let m = part(parent, new T.TorusGeometry(r, t, 10, 64), c, x, y, z)
  m.rotation.y = Math.PI / 2
  return m
}
function group(parent, x, y, z) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}

// Elliptical cross sections give clothing and the shell of the helmet their silhouettes.
function loft(parent, color, rows) {
  let points = [],
    faces = []
  const n = 20
  rows.forEach(([y, width, depth, z], i) => {
    for (let j = 0; j < n; j++) {
      const a = (j * Math.PI * 2) / n
      points.push(width * Math.sin(a), y, z + depth * Math.cos(a))
      const u = i * n + j,
        v = i * n + ((j + 1) % n)
      if (i) faces.push(u - n, v - n, u, v - n, v, u)
    }
  })
  let geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return part(parent, geometry, color)
}
export function cyclist(scene) {
  const root = group(scene, 0, 0, 0)
  const wheels = []
  for (const z of [-0.55, 0.55]) {
    const wheel = group(root, 0, 0.36, z)
    wheels.push(wheel)
    ring(wheel, black, 0, 0, 0, 0.325, 0.035)
    ring(wheel, 0xb18757, 0, 0, 0, 0.311, 0.024)
    ring(wheel, navy, 0, 0, 0, 0.29, 0.016)
    rod(wheel, metal, [-0.074, 0, 0], [0.074, 0, 0], 0.036)
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12
      rod(
        wheel,
        0x486173,
        [i % 2 ? 0.04 : -0.04, 0, 0],
        [0, 0.287 * Math.cos(a), 0.287 * Math.sin(a)],
        0.003,
      )
    }
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI) / 18
      box(
        wheel,
        navy,
        0,
        0.355 * Math.cos(a),
        0.355 * Math.sin(a),
        0.048,
        0.009,
        0.018,
        0.003,
      ).rotation.x = a
    }
  }
  const crank = [0, 0.347, 0.04],
    seat = [0, 0.868, 0.195],
    head = [0, 0.874, -0.411]
  rod(root, red, crank, seat, 0.035)
  rod(root, red, seat, head, 0.032)
  rod(root, red, crank, [0, 0.724, -0.46], 0.045)
  rod(root, navy, [0, 0.7, -0.464], [0, 0.996, -0.39], 0.038)
  rod(root, navy, seat, [0, 1.01, 0.223], 0.025)
  rod(root, black, [0, 0.955, -0.404], [0, 0.996, -0.54], 0.028)
  rod(root, black, [-0.337, 0.996, -0.54], [0.337, 0.996, -0.54], 0.02)
  ball(root, black, 0, 1.011, 0.212, 0.117, 0.04, 0.19)
  ring(root, black, 0.067, 0.347, 0.04, 0.094, 0.016)
  for (const offset of [-0.085, 0.085])
    rod(root, black, [0.065, 0.35 + offset, 0.04], [0.065, 0.36 + offset * 0.5, 0.55], 0.008)
  box(root, navy, 0, 0.84, 0.275, 0.097, 0.14, 0.09, 0.02)
  box(root, 0xff2814, 0, 0.878, 0.324, 0.082, 0.048, 0.022)
  box(root, 0xffb56a, 0, 0.887, 0.336, 0.048, 0.009, 0.006)
  const body = group(root, 0, 1.09, 0.196)
  body.rotation.x = -0.57
  ball(body, navy, 0, 0.015, 0, 0.181, 0.142, 0.172)
  loft(body, orange, [
    [0.057, 0.18, 0.164, 0],
    [0.118, 0.198, 0.172, 0],
    [0.32, 0.174, 0.14, 0],
    [0.515, 0.246, 0.15, 0],
    [0.587, 0.185, 0.12, 0],
    [0.62, 0.1, 0.09, 0],
  ])
  loft(body, red, [
    [0.04, 0.172, 0.16, 0],
    [0.095, 0.192, 0.17, 0],
    [0.108, 0.19, 0.167, 0],
  ])
  ball(body, skin, 0, 0.645, 0, 0.086, 0.119, 0.09)
  ball(body, red, 0, 0.569, 0.064, 0.196, 0.063, 0.132)
  const pack = group(body, 0, 0.342, 0.171)
  box(pack, navy, 0, 0, 0, 0.337, 0.446, 0.188, 0.082)
  box(pack, teal, 0, 0.037, 0.041, 0.311, 0.354, 0.151, 0.069)
  box(pack, 0x22566a, 0, -0.087, 0.099, 0.29, 0.171, 0.075, 0.034)
  box(pack, navy, 0, -0.047, 0.138, 0.263, 0.014, 0.01)
  box(pack, 0xffaf50, 0.094, -0.07, 0.145, 0.012, 0.052, 0.01)
  box(pack, 0xe99445, 0, 0.084, 0.12, 0.07, 0.07, 0.014).rotation.z = Math.PI / 4
  for (const x of [-0.012, 0.012]) box(pack, teal, x, 0.084, 0.13, 0.007, 0.033, 0.006)
  curve(
    pack,
    black,
    [
      [-0.045, 0.204, 0],
      [0, 0.251, 0],
      [0.045, 0.204, 0],
    ],
    0.01,
  )
  const skull = group(body, 0, 0.81, -0.014)
  skull.rotation.x = 0.36
  ball(skull, skin, 0, -0.035, -0.036, 0.129, 0.154, 0.126)
  ball(skull, 0x322535, 0, -0.026, 0.034, 0.143, 0.131, 0.127)
  for (let i = -2; i <= 2; i++)
    ball(skull, 0x352535, i * 0.047, -0.096, 0.099 - Math.abs(i) * 0.014, 0.04, 0.046, 0.04)
  loft(skull, navy, [
    [-0.032, 0.149, 0.174, 0.004],
    [0.048, 0.17, 0.192, -0.008],
    [0.098, 0.125, 0.15, 0],
  ])
  loft(skull, cream, [
    [0.003, 0.173, 0.196, -0.012],
    [0.07, 0.178, 0.2, -0.012],
    [0.13, 0.148, 0.17, -0.012],
    [0.177, 0.081, 0.098, -0.012],
    [0.19, 0, 0, 0],
  ])
  box(skull, red, 0, -0.003, 0.194, 0.076, 0.03, 0.016)
  const legs = []
  for (const s of [-1, 1]) {
    ball(skull, skin, s * 0.137, -0.073, 0, 0.024, 0.045, 0.027)
    rod(skull, black, [s * 0.154, 0, 0.043], [s * 0.114, -0.154, -0.056], 0.009)
    ball(skull, navy, s * 0.141, -0.036, -0.094, 0.021, 0.036, 0.073)
    for (const n of [1, 2]) {
      curve(
        skull,
        navy,
        [
          [s * 0.046 * n, 0.052, 0.198 - 0.019 * n],
          [s * 0.052 * n, 0.111, 0.179 - 0.029 * n],
          [s * 0.053 * n, 0.17 - (n - 1) * 0.034, 0.035],
          [s * 0.049 * n, 0.15 - (n - 1) * 0.033, -0.094],
        ],
        0.016,
      )
    }
    curve(
      body,
      navy,
      [
        [s * 0.11, 0.496, 0.18],
        [s * 0.14, 0.594, 0.077],
        [s * 0.136, 0.573, -0.095],
        [s * 0.159, 0.342, -0.06],
        [s * 0.15, 0.21, 0.14],
      ],
      0.032,
    )
    rod(root, red, [s * 0.061, 0.36, 0.55], [s * 0.022, 0.82, 0.178], 0.014)
    rod(root, red, [s * 0.061, 0.36, 0.55], crank, 0.023)
    rod(root, red, [s * 0.06, 0.36, -0.55], [s * 0.035, 0.737, -0.454], 0.023)
    curve(
      root,
      black,
      [
        [s * 0.3, 1, -0.54],
        [s * 0.25, 0.91, -0.524],
        [s * 0.064, 0.785, -0.635],
        [0, 0.69, -0.47],
      ],
      0.006,
    )
    const shoulder = [s * 0.211, 1.52, -0.081],
      elbow = [s * 0.332, 1.21, -0.211],
      hand = [s * 0.309, 1.016, -0.53]
    ball(root, orange, ...shoulder, 0.092, 0.094, 0.096)
    rod(root, orange, shoulder, elbow, 0.085)
    ball(root, orange, ...elbow, 0.083, 0.086, 0.08)
    rod(root, red, elbow, hand, 0.064)
    rod(root, cream, [s * 0.317, 1.074, -0.434], [s * 0.315, 1.06, -0.46], 0.067)
    ball(root, navy, ...hand, 0.065, 0.058, 0.074)
    const thigh = rod(root, navy, crank, seat, 1),
      calf = rod(root, skin, crank, seat, 1)
    const sock = rod(root, cream, crank, seat, 1),
      cuff = rod(root, teal, crank, seat, 1)
    const knee = ball(root, skin, 0, 0, 0, 0.063, 0.066, 0.061)
    const foot = group(root, 0, 0, 0)
    box(foot, black, 0, -0.065, -0.058, 0.115, 0.024, 0.25)
    box(foot, cream, 0, -0.038, -0.058, 0.125, 0.04, 0.266, 0.017)
    box(foot, 0x243348, 0, 0.004, -0.051, 0.124, 0.083, 0.237, 0.036)
    box(foot, orange, 0, 0.011, 0.066, 0.083, 0.034, 0.016)
    const arm = rod(root, black, crank, seat, 1)
    legs.push((a) => {
      const x = s * 0.135,
        y = 0.347 + s * 0.175 * Math.sin(a),
        z = 0.04 + s * 0.175 * Math.cos(a)
      foot.position.set(x, y + 0.064, z + 0.052)
      foot.rotation.x = 0.13 + s * 0.22 * Math.cos(a)
      align(arm, [s * 0.085, 0.347, 0.04], [s * 0.085, y, z], 0.018)
      const hip = [x, 1.084, 0.195],
        ankle = [x, y + 0.07, z + 0.052]
      const dy = hip[1] - ankle[1],
        dz = hip[2] - ankle[2]
      const bend = Math.sqrt(Math.max(0, 0.445 ** 2 / (dy * dy + dz * dz) - 0.25))
      const joint = [x * 1.14, ankle[1] + dy * 0.5 + dz * bend, ankle[2] + dz * 0.5 - dy * bend]
      knee.position.fromArray(joint)
      const lerp = (a, b, t) => a.map((k, i) => k + (b[i] - k) * t)
      align(thigh, hip, lerp(hip, joint, 0.9), 0.09)
      align(calf, joint, ankle, 0.055)
      align(sock, ankle, lerp(ankle, joint, 0.45), 0.058)
      align(cuff, lerp(ankle, joint, 0.32), lerp(ankle, joint, 0.38), 0.059)
    })
  }
  return (distance, x, angle, roll = 0) => {
    root.position.x = x
    root.rotation.order = 'YXZ'
    root.rotation.y = -angle
    root.rotation.z = roll
    const phase = distance * 0.56 + 2.62
    for (const wheel of wheels) wheel.rotation.x = -distance / 0.36
    for (const update of legs) update(phase)
    body.rotation.z = 0.038 * Math.sin(phase)
  }
}
