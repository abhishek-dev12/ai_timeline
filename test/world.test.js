import test from 'node:test'
import assert from 'node:assert/strict'
import { daylight } from '../src/skytime.js'
import { periodFor } from '../src/history.js'
import entries from '../src/milestones.json' with { type: 'json' }

test('Scenery respects BCE, ranges and the first year of each period', () => {
  const periods = entries.map((x) => periodFor(x.d))
  assert.equal(new Set(periods).size, 8)
  for (const [i, period] of periods.entries()) {
    assert.ok(period)
    if (i) assert.ok(periods[i - 1][0] <= period[0])
  }
  assert.deepEqual(
    [
      'c. 750 BCE',
      'c. 5th–4th century BCE',
      '1206',
      '1666',
      '1837',
      '1920',
      entries[0].d,
      entries[1].d,
      entries.at(-1).d,
    ].map((date) => periodFor(date)[0]),
    [-750, -500, 1200, 1600, 1830, 1910, 1930, 1945, 2020],
  )
  assert.equal(periodFor('1988–1993')[0], 1980)
  assert.equal(periodFor('1900')[0], 1830)
  assert.equal(periodFor('2019')[0], 2012)
})
test('Sunset and sunrise repeat on the road with continuous light levels in both directions', () => {
  assert.ok(daylight(0).day > 0.9)
  assert.ok(daylight(1).night < 0.05 && daylight(1).day < 0.05)
  assert.equal(daylight(3).night, 1)
  assert.equal(daylight(7).day, 1)
  for (let i = 17400; i > 0; i--) {
    for (const key of ['day', 'night', 'elevation']) {
      const value = daylight(i / 100)[key]
      assert.ok(Math.abs(value - daylight(i / 100 - 8)[key]) < 1e-12)
      assert.ok(Math.abs(value - daylight((i - 1) / 100)[key]) < 0.02)
    }
  }
})
