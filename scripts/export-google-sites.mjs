/**
 * Writes docs/google-sites-content.md: every piece of text on the site, laid out
 * page by page for a Google Sites–native version (the backup plan if the school
 * blocks embedded websites). Reads the same data files the site uses.
 *   npm run export:sites
 */
import { writeFileSync } from 'node:fs'
import { runnerImport } from 'vite'

const load = async (p) => (await runnerImport(p)).module
const site = await load('./src/data/site.ts')
const analysis = await load('./src/data/analysis.ts')
const refl = await load('./src/data/reflections.ts')
const song = (await load('./src/data/song.ts')).song
const history = await load('./src/data/history.ts')
const cites = await load('./src/data/citations.ts')

const quote = (p) => p.segments.map((s) => s.text).join('') + ` ${p.citation}.`
const out = []
const w = (...lines) => out.push(...lines, '')

w(
  '# Google Sites version — paste-ready content',
  '_Generated from src/data by `npm run export:sites`. Edit the data files, not this file._',
  'Text between *asterisks* should be italicized in Google Sites (book and album titles, websites in citations).',
  'Suggested theme: Google Sites → Themes → "Diplomat" or "Vision", then Custom colors: olive #454B35, parchment #E8DDC5, burgundy #793D32. Fonts: a serif heading font (e.g. "Playfair Display" if offered) and a readable body font.',
)

w('---', '## Page 1 — Home', `**Header image:** public/images/landscape.jpg (credit: ${cites.imageById('landscape')?.credit})`)
w(`### ${site.hero.titleLines.join(' ')}`, site.hero.author, site.hero.tagline, `${site.course} · ${site.hero.kicker}`, `Group: ${site.groupMembers.join(', ')}`)
w('**Text box — About the book**', site.overview.intro)
w('**Image:** public/images/book-cover.jpg', `Caption: ${cites.imageById('book-cover')?.credit}`)
w('**Book facts (use a 2-column table)**', ...site.overview.facts.map((f) => `- ${f.label}: ${f.italic ? `*${f.value}*` : f.value}`))
w('**Collapsible text groups — What was in the pack**', ...site.carriedObjects.map((o) => `- **${o.title}** (${o.objectLabel}: ${o.object}; emotional burden: ${o.burden})${o.symbolic ? ' — symbolic design element' : ''}: ${o.text}`))
w(`> ${site.overview.closingLine} — from our journal`)

w('---', `## Page 2 — Literary Analysis (${analysis.analysisHeading.title})`)
for (const p of analysis.passages) {
  w(`### ${p.eyebrow}: ${p.title}`, `From “${p.chapter}”`, `> ${quote(p)}`, '**Analysis**', p.analysis)
  w('**Literary devices**', ...p.devices.map((d) => `- ${d.label}: ${d.note}`))
  const img = cites.imageById(p.photoId)
  if (img) w(`**Image:** public/${img.file} — ${img.caption} (${img.credit})`)
}
w(`### ${analysis.connection.title}`, ...analysis.connection.paragraphs)

w('---', `## Page 3 — Our Reflections (${refl.reflectionsHeading.title})`)
for (const r of refl.reflections) w(`### ${r.label}: ${r.title}`, r.text)
w('### Discussion question', `**${refl.discussion.parts.map((p) => p.text).join('')}**`, refl.discussion.context, `_${refl.discussion.label}_`)

w('---', `## Page 4 — Music Connection: ${song.title}`, song.meta)
w(`**Insert → YouTube:** ${song.watchUrl}`, `Featured lyric: “${song.lyric}”`, `_${song.interpretationNote}_`)
for (const p of song.paragraphs) w(`### ${p.title}`, p.text)
w('**Song ↔ Book (2-column table)**', ...song.comparison.map((r) => `- ${r.song} → ${r.book}`))
w('Citations:', cites.songAudio.mla, cites.videoCitation(song.videoId))

w('---', `## Page 5 — Historical Context (${history.historyHeading.title})`)
w(`**Insert → YouTube:** ${history.interview.watchUrl}`, `Video: “${history.interview.title}”`, ...history.interview.explanation, `Citation: ${cites.videoCitation(history.interview.videoId)}`)
w('### Timeline', ...history.timeline.map((t) => `- **${t.year} — ${t.title}.** ${t.text}`))
w(`### ${history.whyHistory.title}`, ...history.whyHistory.paragraphs)
w('**Images:** public/images/protest.jpg, homecoming.jpg, map-vietnam.jpg, tim-obrien.jpg — put each credit line under the image:', ...cites.data.images.map((i) => `- ${i.file}: ${i.caption} (${i.credit})`))

w('---', '## Page 6 — Works Cited', 'Format in Google Sites: Text box, double-spaced; for a hanging indent drag the first-line indent marker back 0.5 in (or use Docs → copy).')
for (const c of cites.buildWorksCited()) w(c.mla)

writeFileSync('docs/google-sites-content.md', out.join('\n'))
console.log(`wrote docs/google-sites-content.md (${out.length} lines)`)
