import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { passages } from '../src/data/analysis'
import { buildWorksCited, data, shortCaptions, sortKey } from '../src/data/citations'
import { citedHistoryIds, timeline, whyHistory } from '../src/data/history'
import { discussion, reflections } from '../src/data/reflections'
import { carriedObjects, finaleLines, groupMembers } from '../src/data/site'
import { song } from '../src/data/song'

describe('assignment requirements', () => {
  it('has two passages, each with a full analysis paragraph', () => {
    expect(passages).toHaveLength(2)
    for (const p of passages) {
      expect(p.analysis.split(' ').length).toBeGreaterThan(120)
      expect(p.citation).toMatch(/^\(O'Brien \d+–\d+\)$/)
    }
  })

  it('analyzes diction, syntax, repetition/anaphora, and euphemism', () => {
    const devices = new Set(passages.flatMap((p) => p.devices.map((d) => d.id)))
    for (const d of ['diction', 'syntax', 'anaphora', 'repetition', 'euphemism'] as const) expect(devices.has(d)).toBe(true)
  })

  it('quotes join into one quotation with matching curly quotes', () => {
    for (const p of passages) {
      const text = p.segments.map((s) => s.text).join('')
      expect(text.startsWith('“')).toBe(true)
      expect(text.endsWith('”')).toBe(true)
      expect(text).toContain('. . .')
    }
  })

  it('every annotation device lights up at least one word', () => {
    for (const p of passages) {
      for (const d of p.devices) expect(p.segments.some((s) => s.devices?.includes(d.id))).toBe(true)
    }
  })

  it('has at least two reflections and a question', () => {
    expect(reflections.length).toBeGreaterThanOrEqual(2)
    expect(discussion.parts.map((p) => p.text).join('').trim().endsWith('?')).toBe(true)
  })

  it('song section has three paragraphs and only a short lyric excerpt', () => {
    expect(song.paragraphs).toHaveLength(3)
    expect(song.lyric.split(' ').length).toBeLessThanOrEqual(5)
  })

  it('group member names live in one editable place', () => {
    expect(groupMembers.length).toBeGreaterThan(0)
  })

  it('the backpack marks only the journal as symbolic', () => {
    expect(carriedObjects.filter((o) => o.symbolic).map((o) => o.id)).toEqual(['journal'])
    expect(finaleLines.at(-1)).toBe('They kept carrying them.')
  })
})

describe('sources', () => {
  const cited = buildWorksCited()

  it('works cited is alphabetized and has no duplicates', () => {
    const keys = cited.map((c) => sortKey(c.mla))
    expect([...keys].sort((a, b) => a.localeCompare(b))).toEqual(keys)
    expect(new Set(cited.map((c) => c.mla)).size).toBe(cited.length)
  })

  it('cites the book, the song, both videos, every image, and every history source used', () => {
    const all = cited.map((c) => c.mla).join('\n')
    expect(all).toContain("O'Brien, Tim. *The Things They Carried*")
    expect(all).toContain('“Bohemian Rhapsody.”')
    expect(all).toContain('watch?v=fJ9rUzIMcZQ')
    expect(all).toContain('watch?v=FaeOVfR2PKk')
    for (const img of data.images) expect(all).toContain(img.mla)
    for (const id of citedHistoryIds) expect(all).toContain(data.history.find((h) => h.id === id)!.mla)
    expect(all).not.toMatch(/undefined|\[verified/)
  })

  it('every timeline and context source id exists', () => {
    for (const id of [...timeline.flatMap((t) => t.sourceIds), ...whyHistory.sourceIds]) {
      expect(data.history.some((h) => h.id === id), id).toBe(true)
    }
  })

  it('every image used on the page exists in the manifest and on disk', () => {
    const used = new Set([...passages.map((p) => p.photoId), ...Object.keys(shortCaptions), 'map-vietnam', 'book-cover'])
    for (const id of used) {
      const img = data.images.find((i) => i.id === id)
      expect(img, id).toBeDefined()
      expect(existsSync(join('public', img!.file)), img!.file).toBe(true)
      expect(img!.alt.length).toBeGreaterThan(10)
    }
  })

  it('sortKey ignores leading quotation marks and articles', () => {
    expect(sortKey('“The War”')).toBe('war')
    expect(sortKey('A Night')).toBe('night')
  })
})
