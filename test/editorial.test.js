import records from './arxiv-records.json' with { type: 'json' }
import { test } from 'node:test'
import assert from 'node:assert/strict'
import entries from '../src/milestones.json' with { type: 'json' }
const sources = entries.flatMap((x) => x.links)
const refs = new Map(entries.map((x) => [x.ref, x]))
test('Only directly relevant stops remain, with stable reference numbers', () => {
  assert.equal(refs.size, entries.length)
  assert.equal(entries[0].d, 'Dec 1943')
  assert.equal(entries.at(-1).d, 'Dec 2026')
  assert.ok(entries.every((x) => x.ref >= 16 && ![17, 18, 20, 39, 47, 74].includes(x.ref)))
  let prior = 0
  for (const x of entries) {
    const year = Number(x.d.match(/\d{4}/)[0])
    assert.ok(year >= prior, x.t)
    prior = year
    assert.ok(x.links.some((l) => !l.related))
    if (x.caution) assert.ok(x.note?.length > 35)
  }
})
test('Every gold marker explains its impact and points forward to a real stop', () => {
  assert.equal(entries.filter((x) => x.h).length, 24)
  for (const x of entries) {
    assert.equal(x.h, !!x.impact, x.t)
    if (x.h) {
      assert.ok(x.impact.text.length > 70 && x.impact.field)
      assert.ok(refs.get(x.impact.next)?.id > x.id, x.t)
    }
  }
  assert.equal(refs.get(99).t, 'Attention Is All You Need')
  assert.equal(refs.get(99).impact.next, 106)
  assert.ok(refs.get(99).note.includes('equally'))
  for (const l of refs.get(99).links) assert.equal(l.author.split(', ').length, 8)
})
test('Scholarly records include bylines, provenance and edition-specific links', () => {
  assert.equal(sources.filter((l) => l.record === 'arXiv').length, 83)
  for (const l of sources) {
    assert.ok(['Publication', 'Organization', 'Context', 'Catalog', 'arXiv'].includes(l.record), l.title)
    if (['Publication', 'arXiv'].includes(l.record)) assert.ok(l.author?.trim(), l.title)
    if (l.type === 'Paper' || l.type === 'Preprint') assert.ok(l.date && l.author, l.title)
    if (l.record === 'arXiv') {
      assert.equal(l.type, 'Preprint')
      const id = l.url.match(/^https:\/\/arxiv.org\/abs\/(\d{4}\.\d{4,5})$/)?.[1]
      assert.ok(id, l.title)
      assert.equal(l.pdf, 'https://arxiv.org/pdf/' + id)
      // Submission can precede announcement. Use the reviewed metadata, not the identifier month.
      const record = records[id]
      assert.ok(record, l.title)
      const canonical = (t) =>
        t
          .toLowerCase()
          .normalize('NFD')
          .replace(/[^a-z0-9]/g, '')
      assert.equal(canonical(l.title), canonical(record.title))
      assert.equal(l.date, record.submitted, l.title)
      assert.equal(l.author, record.credited, l.title)
    }
  }
  assert.match(refs.get(45).links[0].author, /Cohen/)
  assert.equal(refs.get(45).caution, true)
  assert.equal(refs.get(54).caution, true)
  assert.ok(refs.get(175).reported && refs.get(175).comparison)
})
