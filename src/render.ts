/**
 * Renders the whole page to static HTML at build time (see vite.config.ts).
 * The shipped site has no JavaScript: every word, image, and link is in the HTML.
 */
import {
  book,
  course,
  cover,
  discussionQuestion,
  groupMembers,
  italicTitles,
  nav,
  project,
  quotes,
  reflections,
  reflectionsPhoto,
  song,
  video,
  worksCited,
  type Photo,
} from './content.ts'

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const TITLE_RE = new RegExp(`(${italicTitles.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')

/** Student prose: escape, then italicize book/album titles. */
export function prose(text: string): string {
  return esc(text).replace(TITLE_RE, '<cite>$1</cite>')
}

const URL_RE = /((?:https?:\/\/|www\.|commons\.|openlibrary\.)[^\s]+)/g

/** MLA entries and captions: `*italic*` spans and linked URLs. */
export function rich(text: string): string {
  return text
    .split(/(\*[^*]+\*)/g)
    .map((part) => {
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return `<i>${esc(part.slice(1, -1))}</i>`
      let out = ''
      let last = 0
      for (const m of part.matchAll(URL_RE)) {
        const start = m.index ?? 0
        let url = m[0]
        // A sentence-ending period is MLA punctuation, not part of the URL.
        const trail = url.match(/[.,;)]+$/)?.[0] ?? ''
        url = url.slice(0, url.length - trail.length)
        const href = /^https?:\/\//.test(url) ? url : `https://${url}`
        out += esc(part.slice(last, start)) + `<a href="${esc(href)}">${esc(url)}</a>` + esc(trail)
        last = start + m[0].length
      }
      return out + esc(part.slice(last))
    })
    .join('')
}

/** Quotation text: `[[phrase]]` becomes a static highlight. */
function quoteText(text: string): string {
  return esc(text).replace(/\[\[([^\]]+)\]\]/g, '<mark>$1</mark>')
}

/** MLA sort: ignore leading quotation marks and italics markers. */
export function sortKey(mla: string): string {
  return mla
    .replace(/^[\s*“”"'‘’]+/, '')
    .replace(/^(a|an|the)\s+/i, '')
    .replace(/[*“”"‘’]/g, '')
    .toLowerCase()
}

function figure(p: Photo, opts: { eager?: boolean; className?: string } = {}): string {
  return `<figure class="photo${opts.className ? ` ${opts.className}` : ''}">
  <img src="${p.file}" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}" ${opts.eager ? '' : 'loading="lazy" '}decoding="async">
  <figcaption>${rich(p.caption)} <span class="credit">${rich(p.credit)}</span></figcaption>
</figure>`
}

function heading(num: number, title: string, subtitle?: string): string {
  return `<header class="section-head">
  <p class="section-num">${String(num).padStart(2, '0')}</p>
  <h2>${esc(title)}</h2>${subtitle ? `\n  <p class="section-sub">${esc(subtitle)}</p>` : ''}
</header>`
}

function embed(id: string, title: string, start?: number): string {
  const src = `https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ''}`
  return `<div class="video-frame">
  <iframe src="${src}" title="${esc(title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
</div>`
}

function homeSection(): string {
  return `<section id="home" class="section home" aria-labelledby="home-title">
  <div class="home__grid">
    <div class="home__text">
      <p class="kicker">${esc(course)} · ${esc(project)}</p>
      <h1 id="home-title"><cite>${esc(book.title)}</cite></h1>
      <p class="byline">by ${esc(book.author)}</p>
      <h2 class="members-title">Group Members</h2>
      <ul class="members">
        ${groupMembers.map((m) => `<li>${esc(m)}</li>`).join('\n        ')}
      </ul>
      <dl class="facts">
        ${book.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${rich(f.value)}</dd></div>`).join('\n        ')}
      </dl>
      <p class="home__start"><a href="#quote-1">Start with Quote 1 &darr;</a></p>
    </div>
    ${figure(cover, { eager: true, className: 'photo--cover' })}
  </div>
</section>`
}

function quoteSection(num: number, q: (typeof quotes)[number]): string {
  return `<section id="${q.id}" class="section" aria-labelledby="${q.id}-title">
  ${heading(num, q.heading, q.subtitle).replace('<h2>', `<h2 id="${q.id}-title">`)}
  <div class="quote-layout">
    <div class="quote-main">
      <figure class="quote">
        <blockquote><p>${quoteText(q.text)} ${esc(q.citation)}</p></blockquote>
        <figcaption>${esc(q.chapter)}</figcaption>
      </figure>
      <h3 class="label">Analysis</h3>
      <p class="analysis">${prose(q.analysis)}</p>
    </div>
    ${figure(q.photo, { className: 'photo--side' })}
  </div>
</section>`
}

function reflectionsSection(num: number): string {
  return `<section id="reflections" class="section" aria-labelledby="reflections-title">
  ${heading(num, 'Our Reflections').replace('<h2>', '<h2 id="reflections-title">')}
  <div class="reflections">
    ${reflections
      .map(
        (r, i) => `<article class="note">
      <h3 class="label">Reflection ${i + 1}</h3>
      <p>${prose(r)}</p>
    </article>`,
      )
      .join('\n    ')}
  </div>
  ${figure(reflectionsPhoto, { className: 'photo--wide' })}
</section>`
}

function discussionSection(num: number): string {
  return `<section id="discussion" class="section" aria-labelledby="discussion-title">
  ${heading(num, 'Discussion Question').replace('<h2>', '<h2 id="discussion-title">')}
  <p class="question">${esc(discussionQuestion)}</p>
</section>`
}

function songSection(num: number): string {
  return `<section id="song" class="section" aria-labelledby="song-title">
  ${heading(num, 'Song Connection').replace('<h2>', '<h2 id="song-title">')}
  <p class="song-id">“${esc(song.title)}” by ${esc(song.artist)} <span class="song-album">${rich(song.album)}</span></p>
  <p class="watch"><a href="${song.watchUrl}">Watch “${esc(song.title)}” on YouTube</a> <span class="watch-hint">(use this link if the video below does not load)</span></p>
  ${embed(song.videoId, `${song.artist} – ${song.title} (official video)`)}
  <p class="note-line">${esc(song.note)}</p>
  <h3 class="label">Explanation</h3>
  ${song.paragraphs.map((p) => `<p class="analysis">${prose(p)}</p>`).join('\n  ')}
</section>`
}

function videoSection(num: number): string {
  return `<section id="video" class="section" aria-labelledby="video-title">
  ${heading(num, 'Historical Context Video').replace('<h2>', '<h2 id="video-title">')}
  <p class="song-id">“${esc(video.title)}”</p>
  <p class="note-line">${rich(video.source.replace('PBS NewsHour', '*PBS NewsHour*'))}</p>
  <p class="watch"><a href="${video.watchUrl}">Watch on YouTube (starts at 1:13)</a> <span class="watch-hint">(use this link if the video below does not load)</span></p>
  ${embed(video.videoId, video.title, video.start)}
  <div class="quote-layout">
    <div class="quote-main">
      <h3 class="label">Explanation</h3>
      ${video.paragraphs.map((p) => `<p class="analysis">${prose(p)}</p>`).join('\n      ')}
    </div>
    ${figure(video.photo, { className: 'photo--side photo--portrait' })}
  </div>
</section>`
}

function worksCitedSection(num: number): string {
  const sorted = [...worksCited].sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
  return `<section id="works-cited" class="section" aria-labelledby="works-cited-title">
  ${heading(num, 'Works Cited').replace('<h2>', '<h2 id="works-cited-title">')}
  <ul class="works-cited">
    ${sorted.map((c) => `<li>${rich(c)}</li>`).join('\n    ')}
  </ul>
</section>`
}

export function renderPage(): string {
  const [q1, q2] = quotes
  return `<a class="skip-link" href="#quote-1">Skip to Quote 1</a>
<nav class="nav" aria-label="Sections">
  <ul>
    ${nav.map((n) => `<li><a href="#${n.id}">${esc(n.label)}</a></li>`).join('\n    ')}
  </ul>
</nav>
<main>
${homeSection()}
${quoteSection(2, q1)}
${quoteSection(3, q2)}
${reflectionsSection(4)}
${discussionSection(5)}
${songSection(6)}
${videoSection(7)}
${worksCitedSection(8)}
</main>
<footer class="footer">
  <p><cite>${esc(book.title)}</cite> by ${esc(book.author)} · ${esc(course)} · ${esc(project)}</p>
  <p>${groupMembers.map(esc).join(' · ')}</p>
  <p><a href="#home">Back to top</a></p>
</footer>`
}
