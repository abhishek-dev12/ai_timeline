import test from 'node:test'
import assert from 'node:assert/strict'
import { Scene } from 'three'
import { cyclist } from '../src/cyclist.js'
import entries from '../src/milestones.json' with { type: 'json' }

test('Every milestone has credits, a unique address, a narrative and a source', () => {
  assert.equal(entries.length, 154)
  assert.deepEqual([...new Set(entries.map((x) => x.e))], [0, 1, 2, 3, 4, 5, 6, 7])
  entries.forEach((x, i) => {
    assert.equal(x.id, i)
    assert.ok(i === 0 || entries[i - 1].e <= x.e)
    assert.ok('FMNGRVLSD'.includes(x.k))
    for (const key of ['d', 't', 'p', 'o', 's', 'w']) assert.ok(x[key].trim(), x.t + ' missing ' + key)
    assert.ok(x.links.length > 0)
  })
})
test('Source and PDF links use HTTPS and have descriptive titles', () => {
  const links = entries.flatMap((x) => x.links)
  assert.equal(links.length, 197)
  for (const source of links) {
    assert.ok(source.type.trim() && source.title.trim())
    for (const url of [source.url, source.pdf].filter(Boolean))
      assert.equal(new URL(url).protocol, 'https:')
    assert.ok(source.url)
  }
})
test('The rider rig stays finite through pedal rotations in both directions', () => {
  const scene = new Scene()
  const move = cyclist(scene)
  for (let i = -20; i <= 20; i++) {
    move(i * 0.7, 0.44, Math.sin(i) * 0.6)
    scene.updateMatrixWorld(true)
    let meshes = 0
    scene.traverse((object) => {
      if (object.isMesh) meshes++
      assert.ok(object.matrixWorld.elements.every(Number.isFinite))
    })
    assert.ok(meshes > 0)
  }
})
