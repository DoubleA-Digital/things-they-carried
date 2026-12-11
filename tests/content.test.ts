import { describe, expect, it } from 'vitest'
import { book, discussionQuestion, groupMembers, nav, quotes, reflections, song, video, worksCited } from '../src/content.ts'
import { deskProps, journal, lake, turntable } from '../src/decor.ts'
import { renderPage, sortKey } from '../src/render.ts'

const html = renderPage()
const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

describe('page structure', () => {
  it('sections appear in assignment order', () => {
    const ids = [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1])
    expect(ids).toEqual(['home', 'quote-1', 'quote-2', 'reflections', 'discussion', 'song', 'video', 'works-cited'])
  })

  it('uses the exact section headings', () => {
    for (const h of ['Quote 1', 'Quote 2', 'Our Reflections', 'Discussion Question', 'Song Connection', 'Historical Context Video', 'Works Cited']) {
      expect(html).toMatch(new RegExp(`<h2[^>]*>${h}</h2>`))
    }
  })

  it('nav labels match and every link has a target', () => {
    expect(nav.map((n) => n.label)).toEqual(['Home', 'Quote 1', 'Quote 2', 'Reflections', 'Discussion Question', 'Song', 'Video', 'Works Cited'])
    for (const href of [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])) expect(html).toContain(`id="${href}"`)
  })

  it('ships no scripts and nothing hidden', () => {
    expect(html).not.toMatch(/<script|data-reveal|style="[^"]*(opacity|visibility|display)/i)
  })

  it('deleted sections are gone', () => {
    for (const gone of ['What Was in the Pack', 'What Connects These Passages', 'Field Report', 'Timeline', 'Why Historical Context Matters', 'They kept carrying them', 'backpack']) {
      expect(text.toLowerCase()).not.toContain(gone.toLowerCase())
    }
  })
})

describe('content', () => {
  it('opening shows title, author, and all five members', () => {
    expect(groupMembers).toEqual(['Adi Chadda', 'Siddarth Karthikeyan', 'Ajay Jillellamudi', 'Jacob Lee', 'Thatcher Cookson'])
    for (const m of groupMembers) expect(text).toContain(m)
    expect(book.author).toBe('Tim O’Brien')
  })

  it('each quote is followed by its Analysis paragraph', () => {
    for (const q of quotes) {
      const section = html.slice(html.indexOf(`<section id="${q.id}"`), html.indexOf('</section>', html.indexOf(`<section id="${q.id}"`)))
      expect(section.indexOf('<blockquote>')).toBeLessThan(section.indexOf('>Analysis</h3>'))
      expect(q.analysis.split(' ').length).toBeGreaterThan(100)
    }
    expect(quotes[0].text.startsWith('“A true war story is')).toBe(true)
    expect(quotes[1].text.startsWith('“In Vietnam too, we had ways of making the dead seem not quite so dead')).toBe(true)
    expect(quotes[0].citation).toContain('65–66')
    expect(quotes[1].citation).toContain('225–26')
  })

  it('keeps the required analysis points', () => {
    expect(quotes[0].analysis).toContain('“There is no,”')
    expect(quotes[0].analysis).toMatch(/diction/)
    expect(quotes[1].analysis).toContain('“a kicked bucket” and “a corpse”')
    expect(quotes[1].analysis).toContain('“By”')
  })

  it('two reflections of about three sentences, and the question', () => {
    expect(reflections).toHaveLength(2)
    for (const r of reflections) expect(r.split(/(?<=\.)\s/).length).toBe(3)
    expect(discussionQuestion).toBe('Can there be a right side in war when both sides are responsible for taking human lives?')
    expect(text).toContain(discussionQuestion)
  })

  it('song and video have embeds plus visible links', () => {
    expect(html).toContain(`embed/${song.videoId}`)
    expect(html).toContain(`embed/${video.videoId}?start=73`)
    expect(html).toContain(`href="${song.watchUrl}"`)
    expect(html).toContain(`href="${video.watchUrl}"`)
    expect(html).not.toMatch(/autoplay=1/)
    expect(song.paragraphs.join(' ')).toContain('carry on, carry on')
  })
})

describe('works cited', () => {
  it('is alphabetized with no duplicates', () => {
    const rendered = [...html.matchAll(/<ul class="works-cited">([^]*?)<\/ul>/g)][0][1]
    const items = [...rendered.matchAll(/<li>([^]*?)<\/li>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''))
    const keys = items.map(sortKey)
    expect([...keys].sort((a, b) => a.localeCompare(b))).toEqual(keys)
    expect(new Set(worksCited).size).toBe(worksCited.length)
  })

  it('cites the book, song, both videos, and every image shown', () => {
    const all = worksCited.join('\n')
    expect(all).toContain('O’Brien, Tim. *The Things They Carried*')
    expect(all).toContain('“Bohemian Rhapsody.”')
    expect(all).toContain('watch?v=fJ9rUzIMcZQ')
    expect(all).toContain('watch?v=FaeOVfR2PKk')
    for (const file of ['Operation_Baker', 'soldier_reads_a_letter', 'prisoners_of_war', 'Tim_obrien_2012', 'OL26343141M']) expect(all).toContain(file)
    const imgs = new Set([...html.matchAll(/<img[^>]* src="([^"]+)"/g)].map((m) => m[1]))
    expect(imgs.size).toBe(5)
  })

  it('every image has dimensions and alt text; below-fold images are lazy', () => {
    const imgs = [...html.matchAll(/<img [^>]+>/g)].map((m) => m[0])
    for (const img of imgs) expect(img).toMatch(/width="\d+" height="\d+" alt="/)
    // Only the decorative desk polaroid has empty alt; the opening scene's two images load eagerly.
    expect(imgs.filter((i) => i.includes('alt=""'))).toHaveLength(1)
    expect(imgs.filter((i) => !i.includes('loading="lazy"'))).toHaveLength(2)
  })
})

describe('animations are enhancements only', () => {
  it('decorations add no words beyond the provided content', () => {
    const words = [journal('opening'), journal('closing'), deskProps(), turntable(), lake()]
      .join(' ')
      .replace(/<[^>]+>/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
    const allowed = [book.title, book.author, ...groupMembers].join(' ')
    for (const w of words) expect(allowed).toContain(w)
  })
})
