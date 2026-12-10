/**
 * Writes docs/google-sites-content.md: every piece of text on the site, in page
 * order, ready to paste into a Google Sites–native version (the backup plan if
 * the school blocks embedded websites). Reads src/content.ts.
 *   npm run export:sites
 */
import { writeFileSync } from 'node:fs'
import { runnerImport } from 'vite'

const c = (await runnerImport('./src/content.ts')).module
const { sortKey } = (await runnerImport('./src/render.ts')).module

const strip = (s) => s.replace(/\[\[|\]\]/g, '')
const out = []
const w = (...lines) => out.push(...lines, '')

w(
  '# Google Sites version: paste-ready content',
  '_Generated from src/content.ts by `npm run export:sites`. Edit that file, not this one._',
  'Text between *asterisks* should be italicized in Google Sites.',
)

w('---', '## 1. Book Title and Group Members', `# *${c.book.title}*`, `by ${c.book.author}`, `**Group Members:** ${c.groupMembers.join(', ')}`)
w(...c.book.facts.map((f) => `- ${f.label}: ${f.value}`))
w(`**Image:** public/${c.cover.file} (${c.cover.credit})`)

for (const [i, q] of c.quotes.entries()) {
  w('---', `## ${i + 2}. ${q.heading}`, `_${q.subtitle}_`, `> ${strip(q.text)} ${q.citation}`, q.chapter, '**Analysis**', q.analysis)
  w(`**Image:** public/${q.photo.file}: ${q.photo.caption} (${q.photo.credit})`)
}

w('---', '## 4. Our Reflections', ...c.reflections.flatMap((r, i) => [`**Reflection ${i + 1}**`, r]))
w(`**Image:** public/${c.reflectionsPhoto.file}: ${c.reflectionsPhoto.caption} (${c.reflectionsPhoto.credit})`)
w('---', '## 5. Discussion Question', `**${c.discussionQuestion}**`)
w('---', '## 6. Song Connection', `“${c.song.title}” by ${c.song.artist}`, `Embed: ${c.song.watchUrl}`, `_${c.song.note}_`, '**Explanation**', ...c.song.paragraphs)
w('---', '## 7. Historical Context Video', `“${c.video.title}”`, c.video.source, `Embed: ${c.video.watchUrl}`, '**Explanation**', ...c.video.paragraphs)
w(`**Image:** public/${c.video.photo.file}: ${c.video.photo.caption} (${c.video.photo.credit})`)
w('---', '## 8. Works Cited', '_Hanging indent, double-spaced, alphabetized._', ...[...c.worksCited].sort((a, b) => sortKey(a).localeCompare(sortKey(b))))

writeFileSync('docs/google-sites-content.md', out.join('\n'))
console.log('Wrote docs/google-sites-content.md')
