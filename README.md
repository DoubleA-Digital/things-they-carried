# The Things They Carried — Book Club Journal

An interactive, animated literary website for the AP English Language and Composition
Semester 1 Book Club Final Project on Tim O'Brien's *The Things They Carried*.
It is a static site: no backend, no accounts, no logins.

**Stack:** React 19 + TypeScript + Vite, Tailwind CSS 4 (design tokens), GSAP + ScrollTrigger
(scroll scenes), Motion (Framer Motion) for UI transitions, Lenis smooth scrolling, Lucide icons,
self-hosted fonts. Three.js was not used; the desk, journal, record player, and lake are CSS/SVG,
which keeps it fast on Chromebooks.

---

## 1. Edit names and content first

Everything the site says lives in `src/data/`:

| File | What's in it |
|---|---|
| `site.ts` | **Group member names** (`groupMembers`), hero text, nav labels, overview, backpack objects, finale lines |
| `analysis.ts` | The two quotations (split into inkable segments), device annotations, analysis paragraphs |
| `reflections.ts` | The three reflections and the discussion question |
| `song.ts` | Bohemian Rhapsody section and comparison table |
| `history.ts` | Timeline, interview explanation, "Why Historical Context Matters" |
| `citations.ts` + `research.json` | Works Cited entries; image credits and verified source metadata |

Change `groupMembers` in `src/data/site.ts`, e.g. `['Ava Patel', 'Marcus Lee', 'Jordan Kim']`.
It appears on the hero, inside the journal cover, and in the finale.

## 2. Run it locally

Needs Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev          # http://localhost:5173
```

## 3. Build the production version

```bash
npm run build        # type-checks, then writes dist/
npm run preview      # serves dist/ at http://localhost:4173
npm test             # content + citation checks (13 tests)
npm run qa           # headless browser checks: 5 screen sizes + every button (needs Playwright's Chromium)
```

`npm run qa` saves screenshots to `screenshots/` when run as `node scripts/qa.mjs --shots`.

## 4. Host it (GitHub Pages recommended)

School networks often block `*.vercel.app`; `*.github.io` is usually allowed.

1. Create a new **public** GitHub repository (e.g. `things-they-carried`).
2. Copy this folder's contents into it (not `node_modules` or `dist`) and push to `main`.
3. In the repo: **Settings → Pages → Source: GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.
   Your URL will be `https://<username>.github.io/things-they-carried/`.

Netlify works too: drag the `dist/` folder onto app.netlify.com/drop.
All asset paths are relative (`base: './'`), so the site works from any sub-folder.

## 5. Put it in a Google Site

1. Go to sites.google.com → **Blank site**. Title it *The Things They Carried — Book Club*.
2. Right panel → **Insert → Embed → By URL** → paste your GitHub Pages URL →
   choose **Whole page** → **Insert**.
3. Drag the embed's handles to make it full width and as tall as the page allows.
4. Above it, add **Insert → Button** labeled "Open the full-screen version" linking to the same URL
   (the standalone fallback; the animations look best full-screen).
5. Add a small text box with the two YouTube links as a backup in case YouTube embeds are
   blocked on a school network: the song and the O'Brien interview (both links are also in the site).

If the school blocks embedded sites entirely, use the **Google Sites–native layout**:
`docs/google-sites-content.md` has every paragraph, quote, caption, and citation laid out
page by page (regenerate it after edits with `npm run export:sites`).

## 6. Publish the Google Site

**Publish** (top right) → choose a web address → under *Who can view*, set
**Anyone** (or your school domain if the teacher is in it) → **Publish**.

## 7. Test it signed out

Open the published link in an **incognito/private window** (signed out). Check that the embed
loads, both videos play, and the Works Cited links open. If you see "You need access",
change the viewer setting in step 6.

## 8. Copy the link and submit

**Publish ▾ → Copy published site link.** In Google Classroom, open the Book Club topic post,
add the link, and submit. (Nothing here submits anything automatically.)

---

## Presenting in class

- **Presentation mode** (top bar) hides decorative extras, enlarges text, and enables
  **← / →** (or PageUp / PageDown) to jump section by section.
- **Contents** opens a fold-out table of contents. **Skip Intro** appears for the first few seconds.
- Music never autoplays; the record only spins while the song plays.
- Reduced-motion settings on the computer turn off the scroll animations automatically.

## Before you publish

Read `docs/VERIFY.md` — a short list of things only your group can confirm
(page numbers against your class copy, names, access dates).
