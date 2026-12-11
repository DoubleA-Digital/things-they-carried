/**
 * Decorative pieces drawn with HTML + CSS only (no JavaScript, no WebGL).
 * Every piece is aria-hidden, adds no words of its own, and looks finished
 * even if its animation never runs. Animations live in styles/site.css.
 */
import { book, cover, groupMembers, quotes } from './content.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * The canvas field journal.
 *   opening: final state is open (the cover swings open once on load)
 *   closing: final state is closed (the cover swings shut as it scrolls into view)
 */
export function journal(mode: 'opening' | 'closing'): string {
  const page =
    mode === 'opening'
      ? `<img class="journal__coverimg" src="${cover.file}" width="${cover.width}" height="${cover.height}" alt="${esc(cover.alt)}" decoding="async">`
      : `<span class="journal__lines"></span>`
  return `<div class="journal journal--${mode}">
  <div class="journal__block">
    <span class="journal__edges" aria-hidden="true"></span>
    <div class="journal__page">${page}</div>
  </div>
  <div class="journal__cover" aria-hidden="true">
    <div class="journal__face journal__face--front">
      <span class="journal__strap"></span>
      <span class="journal__stitch"></span>
      <span class="journal__label"><span class="journal__title">${esc(book.title)}</span><span class="journal__author">${esc(book.author)}</span></span>
    </div>
    <div class="journal__face journal__face--back">
      <span class="journal__names">${groupMembers.map(esc).join('<br>')}</span>
    </div>
  </div>
</div>`
}

/** Objects scattered on the desk around the journal. */
export function deskProps(): string {
  const p = quotes[0].photo
  return `<div class="props" aria-hidden="true">
  <span class="prop prop--polaroid"><img src="${p.file}" width="${p.width}" height="${p.height}" alt="" decoding="async"></span>
  <span class="prop prop--letter"></span>
  <span class="prop prop--tags"><span class="tag"></span><span class="tag tag--2"></span><span class="chain"></span></span>
  <span class="prop prop--pencil"></span>
</div>`
}

/** Record player for the song section. The vinyl spins slowly (paused for reduced motion). */
export function turntable(): string {
  return `<div class="turntable reveal" aria-hidden="true">
  <span class="turntable__platter"><span class="vinyl"><span class="vinyl__label"></span></span></span>
  <span class="tonearm"><span class="tonearm__head"></span></span>
  <span class="turntable__knob"></span>
</div>`
}

/** Norman Bowker's lake: ripples and a car circling the water. */
export function lake(): string {
  return `<div class="lake reveal" aria-hidden="true">
  <span class="lake__shore">
    <span class="lake__water">
      <span class="ripple"></span><span class="ripple ripple--2"></span><span class="ripple ripple--3"></span>
    </span>
    <span class="car"></span>
  </span>
  <span class="tree tree--1"></span><span class="tree tree--2"></span><span class="tree tree--3"></span><span class="tree tree--4"></span>
</div>`
}
