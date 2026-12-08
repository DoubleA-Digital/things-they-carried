/**
 * Clicks through every interactive control on the production build and
 * checks the site still works inside an <iframe> (how Google Sites embeds it).
 *   npm run build && node scripts/interact.mjs
 */
import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const PORT = 4180
const URL = `http://localhost:${PORT}/`
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
process.on('exit', () => server.kill('SIGKILL'))
for (let i = 0; ; i++) {
  try {
    if ((await fetch(URL)).ok) break
  } catch {}
  if (i > 80) throw new Error('preview server did not start')
  await new Promise((r) => setTimeout(r, 250))
}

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

const results = []
const check = (name, ok, detail = '') => results.push({ name, ok: !!ok, detail })

const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(URL, { waitUntil: 'networkidle' })

// Skip intro → nav becomes available immediately.
await page.getByRole('button', { name: 'Skip Intro' }).click()
await page.waitForTimeout(400)
check('Skip Intro reveals the top bar', await page.locator('.topbar.is-ready').count())

// Every nav tab scrolls to its section.
for (const label of ['Overview', 'Literary Analysis', 'Our Reflections', 'Music Connection', 'Historical Context', 'Works Cited']) {
  await page.locator('.tabs a', { hasText: label }).click()
  await page.waitForTimeout(1500)
  const id = await page.locator('.tabs a', { hasText: label }).getAttribute('href')
  const top = await page.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().top, id)
  check(`Tab "${label}" scrolls to ${id}`, Math.abs(top) < 80, `top=${Math.round(top)}`)
}

// Fold-out contents: opens, Esc closes and returns focus.
await page.getByRole('button', { name: 'Contents' }).click()
await page.waitForTimeout(500)
check('Contents panel opens', await page.locator('#toc').isVisible())
await page.keyboard.press('Escape')
await page.waitForTimeout(500)
check('Esc closes contents', !(await page.locator('#toc').count()))
check('Focus returns to Contents button', await page.evaluate(() => document.activeElement?.textContent?.includes('Contents')))

// Contents sub-link.
await page.getByRole('button', { name: 'Contents' }).click()
await page.locator('#toc a', { hasText: 'Passage two' }).click()
await page.waitForTimeout(1500)
const q2 = await page.evaluate(() => document.getElementById('quote-two').getBoundingClientRect().top)
check('Contents sub-link scrolls to passage two', Math.abs(q2) < 80, `top=${Math.round(q2)}`)

// Literary device annotation highlights its words.
await page.locator('#quote-two .device', { hasText: 'Juxtaposition' }).click()
const focused = await page.locator('#quote-two .seg.is-focus').allTextContents()
check('Juxtaposition highlights "a kicked bucket" and "a corpse"', focused.join('|').includes('a kicked bucket') && focused.join('|').includes('a corpse'), focused.join(' | '))

// Kicked bucket ↔ corpse slider (keyboard).
const slider = page.getByRole('slider')
await slider.focus()
await page.keyboard.press('End')
await page.waitForTimeout(200)
check('Slider at "a corpse" shows its reading', (await page.locator('.compare__rows').textContent()).includes('Heavy and final'))

// Backpack: arrow keys move between objects.
await page.locator('.tabs a', { hasText: 'Overview' }).click()
await page.waitForTimeout(1400)
await page.getByRole('tab', { name: /Martha's Letters/ }).focus()
await page.keyboard.press('ArrowRight')
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(600)
check('Backpack arrow keys select Kiowa’s Bible', (await page.locator('.field-tag__title').textContent()).includes('Kiowa'))
await page.getByRole('tab', { name: /The Journal/ }).click()
await page.waitForTimeout(600)
check('Journal object is labeled symbolic', await page.locator('.field-tag__symbolic').isVisible())

// Presentation mode: hides tabs, arrow keys step sections.
await page.getByRole('button', { name: 'Presentation mode' }).click()
await page.waitForTimeout(300)
check('Presentation mode hides index tabs', !(await page.locator('.tabs').isVisible()))
await page.evaluate(() => (document.activeElement)?.blur?.())
await page.waitForTimeout(600)
const before = await page.evaluate(() => document.querySelector('.tab.is-active')?.getAttribute('href'))
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(1600)
const ana = await page.evaluate(() => document.getElementById('analysis').getBoundingClientRect().top)
check('→ in presentation mode goes to the next section', Math.abs(ana) < 80, `active before=${before} top=${Math.round(ana)}`)
await page.getByRole('button', { name: 'Exit presentation' }).click()

// Song player: API loads and the play button enables (no autoplay).
await page.locator('.tabs a', { hasText: 'Music Connection' }).click()
await page.waitForTimeout(6000)
const playBtn = page.locator('.music__controls .btn--stamp')
check('YouTube API ready, Play button enabled', await playBtn.isEnabled(), await playBtn.textContent())
check('Record is not spinning before play', !(await page.locator('.turntable.is-playing').count()))
await playBtn.click()
await page.waitForTimeout(5000)
const spinning = await page.locator('.turntable.is-playing').count()
check('Record spins after Play (needs YouTube playback in headless)', spinning, spinning ? '' : 'headless shell may block media playback')
if (spinning) {
  await playBtn.click()
  await page.waitForTimeout(1500)
  check('Record stops after Pause', !(await page.locator('.turntable.is-playing').count()))
}

// Print button toggles the print-only class (print dialog stubbed).
await page.evaluate(() => (window.print = () => window.dispatchEvent(new Event('afterprint'))))
await page.getByRole('button', { name: 'Print Works Cited' }).click()
check('Print Works Cited runs and cleans up', !(await page.evaluate(() => document.documentElement.classList.contains('print-cites'))))

check('No page errors during interaction', errors.length === 0, errors.join(' / '))

// Embedded in an iframe, like a Google Sites full-page embed.
const host = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await host.setContent(`<body style="margin:0"><iframe src="${URL}" style="width:100%;height:780px;border:0"></iframe></body>`)
await host.waitForTimeout(6000)
const frame = host.frames().find((f) => f.url().startsWith(URL))
const title = frame ? await frame.locator('#hero-title').textContent() : null
check('Site renders inside an iframe', title?.includes('THE THINGS'), title ?? 'frame not found')
if (frame) {
  await frame.locator('.tabs a', { hasText: 'Works Cited' }).click().catch(() => {})
  await host.waitForTimeout(1800)
  const t = await frame.evaluate(() => document.getElementById('sources').getBoundingClientRect().top)
  check('Navigation works inside the iframe', Math.abs(t) < 80, `top=${Math.round(t)}`)
}

await browser.close()
server.kill('SIGKILL')
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  (${r.detail})` : ''}`)
const failed = results.filter((r) => !r.ok).length
console.log(failed ? `${failed} check(s) failed.` : 'All interaction checks passed.')
process.exit(failed ? 1 : 0)
