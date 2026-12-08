# Before publishing — things to verify

What was checked during development, and what only the group can confirm.

## Your group must confirm

1. **Group member names.** Still the placeholder `[Group Member Names]`. Edit `groupMembers` in `src/data/site.ts`.
2. **Quotations and page numbers.** Both passages, the `. . .` omissions, and the page numbers
   (65–66 and 225–26) are exactly as our group supplied them. They were **not** checked against a physical
   copy during development, so check them word for word against the copy your class used. If your class used a different edition,
   change the page numbers in `src/data/analysis.ts` and the book entry in `src/data/citations.ts`.
3. **Access dates.** Web sources say "Accessed 7 Dec. 2026" (when they were checked). The O'Brien interview
   keeps your date, 4 Dec. 2026. If your teacher wants the date you viewed each source, update `research.json`.
4. **The interview explanation.** Checked against PBS's official transcript of the 2010 NewsHour interview.
   All three claims in it are supported:
   - physical then emotional burdens ("the physical stuff" → "the emotional and the spiritual burdens")
   - stories invented but "launched out of a world I once knew"
   - "a bullet can kill the enemy, but a bullet can also produce an enemy"

   The YouTube upload itself could not be transcribed, so confirm it is the same segment.

## Checked during development (and how)

- **Interview video (`FaeOVfR2PKk`).** Uploaded by the channel "Ryan Magee" on 22 Apr. 2019. It is a re-upload of a
  *PBS NewsHour* interview from 28 Apr. 2010. Your original citation said "PBS NewsHour, director … 2019", which
  mixes the two. The Works Cited now cites the YouTube upload and notes the original PBS broadcast.
- **Song video (`fJ9rUzIMcZQ`).** "Queen – Bohemian Rhapsody (Official Video Remastered)", uploaded by Queen Official,
  1 Aug. 2008.
- **Timeline facts.** Each one has a working source page: Office of the Historian (State Dept.), VA News,
  Marine Corps University via govinfo, the NEA Big Read guide, PBS *American Experience*, and the American Presidency Project.
  The URLs were loaded and read.
- **Images.** Nine images. Seven are public-domain U.S. Army / DoD / National Archives / LBJ Library photos.
  The O'Brien photo is CC BY 4.0, with attribution shown. The book cover is used as educational commentary.
  Each one carries a caption and credit and has a Works Cited entry.

## Known compromises

- **`map-vietnam.jpg`.** A 1990 U.S. Marine Corps History Division map of the Ho Chi Minh Trail network, not a
  wartime map. It is captioned that way, and it does not show Hanoi.
- **`rucksacks.jpg`.** A radioman's PRC-25 pack, not a standard rucksack. Its caption says so.
- **`mail-call.jpg`.** One soldier reading a letter, not a group mail call. Its caption says so.
- **`protest.jpg`.** It may show the Lincoln Memorial rally that began the March on the Pentagon, so the caption
  says "March on the Pentagon protest".
- **1955 start date.** November 1, 1955 is the *commonly recognized* / official-commemoration date. Historians
  also use other start dates, and the site words it that way.
- **The record player and album label.** These are original drawings. The real album cover is not used.

## Not possible to test here

- The site was tested headless in Chromium at 1440×900, 1366×768 (Chromebook), 820×1180 (tablet), 390×844 (phone),
  and with reduced motion. It was also tested inside an `<iframe>` to simulate a Google Sites embed.
- It was **not** tested inside a real Google Site, on a school-managed Chromebook, or behind a school web filter.
  Do the signed-out test in README step 7 on a school device before submitting.
