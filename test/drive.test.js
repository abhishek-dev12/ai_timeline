import test from 'node:test'
import assert from 'node:assert/strict'
import { Drive, stopDistance } from '../src/drive.js'
import entries from '../src/milestones.json' with { type: 'json' }
import { facts, contextLinks } from '../src/facts.js'
const last = entries.length - 1

test('Each road mark has a distinct fact and its own address', () => {
  assert.equal(facts.length, entries.length)
  assert.equal(new Set(facts).size, entries.length)
  const rider = new Drive(last)
  for (const x of entries) {
    assert.ok(facts[x.id].length > 40)
    rider.jump(x.id)
    assert.equal(rider.position, x.id)
    assert.equal(rider.distance, stopDistance(x.id))
    assert.equal(rider.atGate, true)
    if (contextLinks[x.id]) assert.equal(new URL(contextLinks[x.id][1]).protocol, 'https:')
  }
})
test('Key release stops at a fractional position, even between frames', () => {
  for (const key of ['w', 's', 'ArrowUp', 'ArrowDown']) {
    const rider = new Drive(last, 20)
    rider.keys.add(key)
    for (let i = 0; i < 55; i++) rider.tick(1 / 60)
    const d = rider.distance
    assert.ok(key === 'w' || key === 'ArrowUp' ? d > stopDistance(20) : d < stopDistance(20))
    assert.equal(rider.current, 20)
    assert.equal(rider.atGate, false)
    rider.keys.delete(key)
    for (let i = 0; i < 600; i++) assert.equal(rider.tick(1 / 60), false)
    assert.equal(rider.distance, d)
    assert.equal(rider.pace, 0)
  }
})
test('The complete ride fires each milestone crossing exactly once per direction', () => {
  const rider = new Drive(last)
  for (const key of ['w', 'ArrowDown']) {
    rider.keys.add(key)
    const events = []
    for (let i = 0; i < 20000; i++) {
      if (rider.tick([1 / 60, 0.04, 0.15, 1 / 120][i % 4])) events.push(rider.current)
    }
    assert.deepEqual(
      events,
      Array.from({ length: last }, (_, i) => (key === 'w' ? i + 1 : last - 1 - i)),
    )
    assert.equal(rider.position, key === 'w' ? last : 0)
    assert.equal(rider.pace, 0)
    rider.stop()
  }
})
test('A large scroll still moves less than a stop and a skipped stripe is detected', () => {
  const rider = new Drive(last)
  const scroll = (d) => {
    let events = 0
    rider.push(d)
    for (let i = 0; i < 30; i++) if (rider.tick(0.07)) events++
    return events
  }
  assert.equal(scroll(300), 0)
  assert.equal(rider.distance, 5)
  assert.equal(rider.current, 0)
  for (let i = 0; i < 6; i++) assert.equal(scroll(5), 0)
  assert.equal(scroll(5), 1)
  assert.equal(rider.current, 1)
  assert.equal(scroll(4), 0)
  assert.equal(scroll(-5), 0)
  assert.equal(scroll(-5), 1)
  assert.equal(rider.current, 1)
  assert.equal(rider.direction, -1)
})
test('Stopping cancels all input, including outstanding wheel motion', () => {
  const rider = new Drive(last)
  rider.keys.add('w')
  rider.push(2)
  rider.tick(1 / 60)
  const d = rider.distance
  rider.stop()
  rider.tick(1)
  assert.equal(rider.distance, d)
  assert.equal(rider.input, 0)
  assert.equal(rider.pace, 0)
})
