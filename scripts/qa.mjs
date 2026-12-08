/**
 * Headless QA pass over the production build.
 *   npm run build && node scripts/qa.mjs [--shots]
 * Serves dist/ with `vite preview`, then for several viewports checks:
 * console errors, horizontal overflow, broken images, nav targets, and
 * (with --shots) saves screenshots of each section to screenshots/.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const PORT = 4179
const URL = `http://localhost:${PORT}/`
const shots = process.argv.includes('--shots')
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7)
const settle = Number(process.argv.find((a) => a.startsWith('--wait='))?.slice(7) ?? 1100)
mkdirSync('screenshots', { recursive: true })

// Run vite's CLI with node directly (no shell) so server.kill('SIGKILL') really stops it.
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
process.on('exit', () => server.kill('SIGKILL'))
for (let i = 0; ; i++) {
  try {
    if ((await fetch(URL)).ok) break
  } catch {}
  if (i > 80) throw new Error('preview server did not start')
  await new Promise((r) => setTimeout(r, 250))
}

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'chromebook', width: 1366, height: 768 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'reduced', width: 1280, height: 800, reduced: true },
].filter((v) => !only || v.name === only)

const sections = ['top', 'overview', 'backpack', 'quote-one', 'quote-two', 'connection', 'reflections', 'question', 'music', 'history', 'timeline', 'interview', 'why-history', 'sources']
// Use Playwright's matching browser if installed, else any cached headless shell.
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
let failures = 0

for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: vp.reduced ? 'reduce' : 'no-preference' })
  const page = await ctx.newPage()
  const errors = []
  const thirdParty = []
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    // Chrome logs this for the YouTube iframe's feature requests; it is not from our code.
    if (m.text().includes('Permissions policy violation')) thirdParty.push(m.text())
    else errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(5200) // intro (≤ 5 s)

  if (shots) await page.screenshot({ path: `screenshots/${vp.name}-00-hero.png` })

  // Scroll through the hero to watch the journal open.
  if (shots && !vp.reduced) {
    for (const f of [0.25, 0.55, 0.85]) {
      await page.evaluate((f) => window.scrollTo(0, document.querySelector('.hero').offsetHeight * f), f)
      await page.waitForTimeout(900)
      await page.screenshot({ path: `screenshots/${vp.name}-01-hero-${Math.round(f * 100)}.png` })
    }
  }

  for (const [i, id] of sections.entries()) {
    const exists = await page.evaluate((id) => !!document.getElementById(id), id)
    if (!exists) {
      console.log(`  [${vp.name}] MISSING target #${id}`)
      failures++
      continue
    }
    await page.evaluate((id) => {
      const el = document.getElementById(id)
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 52)
    }, id)
    await page.waitForTimeout(settle)
    if (shots) await page.screenshot({ path: `screenshots/${vp.name}-${String(i + 2).padStart(2, '0')}-${id}.png` })
  }

  // Finale: three points through the scroll.
  if (shots && !vp.reduced) {
    for (const f of [0.2, 0.62, 0.97]) {
      await page.evaluate((f) => {
        const el = document.querySelector('.finale')
        window.scrollTo(0, el.offsetTop + (el.offsetHeight - window.innerHeight) * f)
      }, f)
      await page.waitForTimeout(1000)
      await page.screenshot({ path: `screenshots/${vp.name}-90-finale-${Math.round(f * 100)}.png` })
    }
  }

  const report = await page.evaluate(() => {
    const doc = document.documentElement
    const overflowX = doc.scrollWidth - doc.clientWidth
    const wide = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.right > doc.clientWidth + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('.tabs, .hero, .finale, .lake, .reflections__backdrop, .desk')
      })
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`)
    const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src)
    const hiddenReveal = [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).visibility === 'hidden').length
    return { overflowX, wide, broken, hiddenReveal, images: document.images.length }
  })

  const bad = report.overflowX > 0 || report.broken.length || errors.length
  if (bad) failures++
  console.log(`[${vp.name}] overflowX=${report.overflowX} images=${report.images} broken=${report.broken.length} errors=${errors.length} thirdPartyNotices=${thirdParty.length} stillHiddenReveals=${report.hiddenReveal}`)
  if (report.wide.length) console.log('  wide elements:', report.wide.join(', '))
  report.broken.forEach((b) => console.log('  broken image:', b))
  errors.forEach((e) => console.log('  console:', e.slice(0, 300)))
  await ctx.close()
}

await browser.close()
server.kill('SIGKILL')
console.log(failures ? `QA finished with ${failures} problem group(s).` : 'QA passed.')
process.exit(failures ? 1 : 0)
