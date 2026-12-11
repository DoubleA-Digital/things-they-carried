# The Things They Carried — Book Club Project

AP English Language and Composition, Semester 1 Book Club Final Project on Tim O'Brien's
*The Things They Carried*. Group: Adi Chadda, Siddarth Karthikeyan, Ajay Jillellamudi, Jacob Lee, Thatcher Cookson.

It is a static site. The page is rendered to plain HTML at build time and ships **no JavaScript**,
so every paragraph, image, link, and citation shows up even on old or locked-down school computers.
Stack: TypeScript + Vite, plain CSS, self-hosted fonts with system fallbacks.

The look comes from CSS only: a desk scene where the field journal opens on load, desk props, polaroid photos,
a highlighter that sweeps across the quotes, a spinning record player, a lake with a car circling it, a film-strip
video frame, a reading progress bar, and a journal that closes at the end of the page. Each one is an enhancement:
its normal state is the finished look, so with reduced motion, an older browser, or animations off, the page
simply shows the final scene. Scroll-linked effects need Chrome/Edge 115 or newer; older browsers skip them.

---

## 1. Edit content

Everything the site says is in **`src/content.ts`**: names, book facts, both quotes and analyses,
reflections, the discussion question, the song and video explanations, image captions, and the Works Cited.
`src/render.ts` turns it into HTML; `src/styles/site.css` is the only stylesheet.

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
npm test             # content, order, and citation checks
npm run qa           # headless Chromium: 10 screen/setting combinations, nav links, overflow, images, external links
```

`node scripts/qa.mjs --shots` also saves screenshots to `screenshots/`.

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
4. Above it, add **Insert → Button** labeled "Open the full-screen version" linking to the same URL.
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

- The top bar jumps to each section in assignment order: Home, Quote 1, Quote 2, Reflections,
  Discussion Question, Song, Video, Works Cited. It works with the mouse, keyboard (Tab / Enter), and touch.
- Nothing autoplays. Each video has a visible "Watch on YouTube" link above it in case the school blocks embeds.

## Before you publish

Read `docs/VERIFY.md` — a short list of things only your group can confirm
(page numbers against your class copy, names, access dates).
