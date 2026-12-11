/**
 * Headless QA pass over the production build.
 *   npm run build && node scripts/qa.mjs [--shots]
 * Serves dist/ with `vite preview`, then checks, at several screen sizes and
 * with JavaScript off, reduced motion, and YouTube blocked:
 *  - sections in assignment order, removed sections gone
 *  - every nav link lands on its section
 *  - required paragraphs visible (no opacity/visibility tricks)
 *  - console errors, horizontal overflow, broken images, dead local links
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const PORT = 4179
const URL = `http://localhost:${PORT}/`
const shots = process.argv.includes('--shots')
if (shots) mkdirSync('screenshots', { recursive: true })

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
process.on('exit', () => server.kill('SIGKILL'))
for (let i = 0; ; i++) {
  try {
    if ((await fetch(URL)).ok) break
  } catch {}
  if (i > 80) throw new Error('preview server did not start')
  await new Promise((r) => setTimeout(r, 250))
}

const ORDER = ['home', 'quote-1', 'quote-2', 'reflections', 'discussion', 'song', 'video', 'works-cited']
const HEADINGS = ['Quote 1', 'Quote 2', 'Our Reflections', 'Discussion Question', 'Song Connection', 'Historical Context Video', 'Works Cited']
const REMOVED = [ 'Uploaded to YouTube', 'interpretation. Queen', 'use this link','What Was in the Pack', 'What Connects These Passages', 'Field Report', 'Timeline', 'Why Historical Context Matters', 'They kept carrying them', 'backpack']

const runs = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'chromebook-1366', width: 1366, height: 768 },
  { name: 'small-laptop-1280', width: 1280, height: 720 },
  { name: 'small-chromebook-1024', width: 1024, height: 600 },
  { name: 'tablet-820', width: 820, height: 1180, touch: true },
  { name: 'phone-390', width: 390, height: 844, touch: true },
  { name: 'reduced-motion', width: 1280, height: 800, reduced: true },
  { name: 'no-javascript', width: 1366, height: 768, noJs: true },
  { name: 'youtube-blocked', width: 1366, height: 768, blockYouTube: true },
  { name: 'zoom-150', width: 911, height: 512, scale: 1.5 },
]

function cachedShell() {
  const root = join(homedir(), 'AppData', 'Local', 'ms-playwright')
  if (!existsSync(root)) return undefined
  for (const dir of readdirSync(root).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse()) {
    const exe = join(root, dir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')
    if (existsSync(exe)) return exe
  }
}
let browser
try {
  browser = await chromium.launch({ headless: true })
} catch {
  browser = await chromium.launch({ headless: true, executablePath: cachedShell() })
}
console.log(`Browser: Chromium ${browser.version()}`)

let failures = 0
const fail = (run, msg) => {
  failures++
  console.log(`  [${run}] FAIL ${msg}`)
}

for (const r of runs) {
  const ctx = await browser.newContext({
    viewport: { width: r.width, height: r.height },
    deviceScaleFactor: r.scale ?? 1,
    reducedMotion: r.reduced ? 'reduce' : 'no-preference',
    javaScriptEnabled: !r.noJs,
    hasTouch: !!r.touch,
    isMobile: !!r.touch,
  })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    const t = m.text()
    // Third-party noise from inside the YouTube iframe, or from blocking it on purpose.
    if (/Permissions policy|youtube|ytimg|googlevideo|doubleclick|ERR_FAILED|ERR_BLOCKED|net::/i.test(t)) return
    errors.push(t)
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  if (r.blockYouTube) await page.route(/youtube|ytimg|googlevideo/, (route) => route.abort('blockedbyclient'))
  const badRequests = []
  page.on('response', (res) => {
    if (res.url().startsWith(URL) && res.status() >= 400) badRequests.push(`${res.status()} ${res.url()}`)
  })

  await page.goto(URL, { waitUntil: 'load' })
  await page.waitForTimeout(3600) // opening scene (about 2.6 s)
  const book = await page.evaluate(() => {
    const cover = document.querySelector('.journal--opening .journal__cover')
    const m = new DOMMatrix(getComputedStyle(cover).transform)
    const timeBased = document.getAnimations().filter((a) => a.timeline === document.timeline)
    const running = timeBased.filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations !== Infinity).length
    return { open: m.m11 < -0.9, running, total: timeBased.length }
  })
  if (!book.open) fail(r.name, 'journal did not end open')
  if (book.running) fail(r.name, `${book.running} one-time animation(s) still running after 3 s`)
  if (r.reduced && book.total) fail(r.name, `${book.total} animation(s) active with reduced motion`)
  if (shots) await page.screenshot({ path: `screenshots/${r.name}-00-opening.png` })

  // Lazy images below the fold: scroll through once so they load, then check them.
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < height; y += r.height) {
    await page.evaluate((y) => window.scrollTo(0, y), y)
    await page.waitForTimeout(120)
  }
  await page.waitForLoadState('load')
  await page.waitForTimeout(400)

  // Scroll every text block to the middle of the screen and confirm it is fully visible there
  // (scroll-linked fades must be finished by then; with no animation support they never hide anything).
  const count = await page.evaluate(() => {
    const els = [...document.querySelectorAll('main p, main blockquote, main li, main h1, main h2, main h3, main img, main iframe')].filter((el) => !el.closest('[aria-hidden="true"]'))
    els.forEach((el, i) => el.setAttribute('data-qa', String(i)))
    return els.length
  })
  const notVisible = []
  for (let i = 0; i < count; i++) {
    await page.evaluate((i) => document.querySelector(`[data-qa="${i}"]`).scrollIntoView({ block: 'center', behavior: 'instant' }), i)
    await page.waitForTimeout(30)
    const res = await page.evaluate((i) => {
      const el = document.querySelector(`[data-qa="${i}"]`)
      let node = el
      let opacity = 1
      while (node && node !== document.body) {
        opacity *= Number(getComputedStyle(node).opacity)
        node = node.parentElement
      }
      return { opacity, label: `${el.tagName.toLowerCase()}: ${(el.textContent || el.getAttribute('src') || '').trim().slice(0, 40)}` }
    }, i)
    if (res.opacity < 0.98) notVisible.push(`${res.label} (${res.opacity.toFixed(2)})`)
  }
  if (notVisible.length) fail(r.name, `not fully visible when scrolled to: ${notVisible.slice(0, 5).join(' | ')}`)

  const report = await page.evaluate(
    ({ ORDER, HEADINGS, REMOVED }) => {
      const doc = document.documentElement
      const ids = [...document.querySelectorAll('main > section')].map((s) => s.id)
      const h2 = [...document.querySelectorAll('main h2')].map((h) => h.textContent.trim())
      const text = document.body.innerText
      const removed = REMOVED.filter((t) => text.toLowerCase().includes(t.toLowerCase()) || document.getElementById(t))
      const missingHeadings = HEADINGS.filter((h) => !h2.includes(h))
      // Every paragraph, quote and citation must actually be visible.
      const hidden = [...document.querySelectorAll('main p, main blockquote, main li, main h1, main h2, main h3, nav a')].filter((el) => {
        const cs = getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        return cs.visibility !== 'visible' || cs.display === 'none' || rect.width === 0 || rect.height === 0
      })
      const overflowX = doc.scrollWidth - doc.clientWidth
      const wide = [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > doc.clientWidth + 1 && !el.closest('.nav ul'))
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className}`)
      const broken = [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src'))
      const noDims = [...document.images].filter((img) => !img.getAttribute('width') || !img.getAttribute('height')).length
      const watch = [...document.querySelectorAll('a')].filter((a) => /youtube\.com\/watch/.test(a.href) && a.offsetWidth > 0).length
      const iframes = document.querySelectorAll('iframe').length
      const scripts = document.querySelectorAll('script').length
      const bodyFont = getComputedStyle(document.body).fontSize
      return { ids, ok: JSON.stringify(ids) === JSON.stringify(ORDER), removed, missingHeadings, hidden: hidden.length, overflowX, wide, broken, noDims, watch, iframes, scripts, bodyFont, images: document.images.length }
    },
    { ORDER, HEADINGS, REMOVED },
  )

  if (!report.ok) fail(r.name, `section order ${report.ids.join(',')}`)
  if (report.removed.length) fail(r.name, `removed content still present: ${report.removed.join(', ')}`)
  if (report.missingHeadings.length) fail(r.name, `missing headings: ${report.missingHeadings.join(', ')}`)
  if (report.hidden) fail(r.name, `${report.hidden} text element(s) not visible`)
  if (report.overflowX > 0) fail(r.name, `horizontal overflow ${report.overflowX}px (${report.wide.join(', ')})`)
  if (report.broken.length) fail(r.name, `broken images ${report.broken.join(', ')}`)
  if (report.noDims) fail(r.name, `${report.noDims} image(s) without width/height`)
  if (report.watch < 2) fail(r.name, `only ${report.watch} visible YouTube watch links`)
  if (badRequests.length) fail(r.name, `bad requests: ${badRequests.join(', ')}`)
  if (errors.length) fail(r.name, `console errors: ${errors.join(' | ').slice(0, 400)}`)

  // Nav: click each link; the section heading must end up just under the sticky nav.
  const navIds = await page.$$eval('.nav a', (as) => as.map((a) => a.getAttribute('href').slice(1)))
  const navProblems = []
  for (const id of navIds) {
    await page.click(`.nav a[href="#${id}"]`)
    // Wait until (smooth) scrolling has stopped.
    let last = -1
    for (let i = 0; i < 40; i++) {
      await page.waitForTimeout(100)
      const y = await page.evaluate(() => window.scrollY)
      if (y === last) break
      last = y
    }
    const pos = await page.evaluate((id) => {
      const el = document.getElementById(id)
      const nav = document.querySelector('.nav')
      const navH = getComputedStyle(nav).position === 'sticky' ? nav.getBoundingClientRect().height : 0
      const top = el.getBoundingClientRect().top
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
      return { top, navH, atBottom }
    }, id)
    const landed = (pos.top >= pos.navH - 2 && pos.top <= pos.navH + 40) || (pos.atBottom && pos.top >= 0 && pos.top < r.height)
    if (!landed) navProblems.push(`#${id} top=${Math.round(pos.top)}`)
    if (shots) await page.screenshot({ path: `screenshots/${r.name}-${id}.png` })
  }
  if (navProblems.length) fail(r.name, `nav targets off: ${navProblems.join(', ')}`)

  // Keyboard: Tab from the top reaches the skip link, then the nav.
  await page.goto(URL, { waitUntil: 'load' })
  await page.keyboard.press('Tab')
  const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim())
  if (firstFocus !== 'Skip to Quote 1') fail(r.name, `first Tab focused "${firstFocus}"`)

  console.log(
    `[${r.name}] order=${report.ok ? 'ok' : 'BAD'} images=${report.images} iframes=${report.iframes} scripts=${report.scripts} watchLinks=${report.watch} overflowX=${report.overflowX} hidden=${report.hidden} errors=${errors.length} nav=${navIds.length - navProblems.length}/${navIds.length} bodyFont=${report.bodyFont}`,
  )
  await ctx.close()
}

// Every external link in the page (citations, image sources, videos) should resolve.
const page = await browser.newPage()
await page.goto(URL)
const external = await page.$$eval('a[href^="http"]', (as) => [...new Set(as.map((a) => a.href))])
await page.close()
for (const href of external) {
  let status = 0
  try {
    const res = await fetch(href, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (link check)' } })
    status = res.status
  } catch (e) {
    status = String(e.cause?.code ?? e.message)
  }
  const ok = typeof status === 'number' && status < 400
  console.log(`  link ${ok ? 'ok ' : 'BAD'} ${status} ${href}`)
  if (!ok) failures++
}

await browser.close()
server.kill('SIGKILL')
console.log(failures ? `QA finished with ${failures} problem(s).` : 'QA passed.')
process.exit(failures ? 1 : 0)
