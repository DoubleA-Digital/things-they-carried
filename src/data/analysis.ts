/**
 * Section 02 — the two passages and their analysis paragraphs.
 *
 * A quote is a list of segments so individual words can be inked.
 *   mark:    how the segment is drawn (burgundy/gold highlight, hand-drawn circle, ink underline)
 *   devices: which margin annotation(s) light it up when selected
 * Joining every segment's `text` must give the exact quotation.
 *
 * VERIFY BEFORE PUBLISHING: wording, ellipses, and page numbers below follow the
 * Mariner Books (2009) edition as supplied by our group. Check them against the
 * copy your class actually used.
 */

export type DeviceId =
  | 'diction'
  | 'anaphora'
  | 'syntax'
  | 'repetition'
  | 'euphemism'
  | 'juxtaposition'
  | 'dehumanization'

export type Mark = 'burgundy' | 'gold' | 'circle' | 'underline'

export interface Segment {
  text: string
  mark?: Mark
  devices?: DeviceId[]
}

export interface Device {
  id: DeviceId
  label: string
  note: string
}

export interface Passage {
  id: string
  tone: 'light' | 'dark'
  eyebrow: string
  title: string
  chapter: string
  segments: Segment[]
  citation: string
  devices: Device[]
  analysis: string
  photoId: string
}

export const analysisHeading = { number: '02 / BETWEEN THE LINES', title: 'The Language of War' }

export const passages: Passage[] = [
  {
    id: 'quote-one',
    tone: 'light',
    eyebrow: 'Passage One',
    title: 'The Morality of War',
    chapter: 'How to Tell a True War Story',
    segments: [
      { text: '“A true war story is ' },
      { text: 'never moral', mark: 'burgundy', devices: ['syntax'] },
      { text: '. It does not instruct, ', devices: ['syntax'] },
      { text: 'nor', mark: 'underline', devices: ['repetition'] },
      { text: ' encourage virtue, ', devices: ['syntax'] },
      { text: 'nor', mark: 'underline', devices: ['repetition'] },
      { text: ' suggest models of proper human behavior, ', devices: ['syntax'] },
      { text: 'nor', mark: 'underline', devices: ['repetition'] },
      { text: ' restrain men from doing the things men have always done. . . . ', devices: ['syntax'] },
      { text: 'There is no', mark: 'circle', devices: ['anaphora'] },
      { text: ' rectitude whatsoever. ' },
      { text: 'There is no', mark: 'circle', devices: ['anaphora'] },
      { text: ' virtue.', devices: ['syntax'] },
      { text: ' As a first rule of thumb, therefore, you can tell a true war story by its absolute and uncompromising allegiance to ' },
      { text: 'obscenity', mark: 'gold', devices: ['diction'] },
      { text: ' and ' },
      { text: 'evil', mark: 'gold', devices: ['diction'] },
      { text: '”' },
    ],
    citation: "(O'Brien 65–66)",
    devices: [
      { id: 'diction', label: 'Diction', note: 'The words “obscenity” and “evil” emphasize the disturbing reality of war.' },
      { id: 'anaphora', label: 'Anaphora', note: "The repetition of “There is no” reinforces O'Brien's rejection of traditional moral conclusions." },
      {
        id: 'syntax',
        label: 'Syntax',
        note: 'The contrast between the long opening sentence listing conventional expectations and the short declarations that follow creates a blunt, uncompromising tone.',
      },
      {
        id: 'repetition',
        label: 'Repetition',
        note: "The repeated use of “nor” emphasizes the number of expectations that O'Brien believes a true war story refuses to fulfill.",
      },
    ],
    analysis:
      "In this quote, Tim O'Brien explains that war doesn't always teach people valuable lessons or make them better people. Instead, war exposes people to unnecessary violence and situations where normal ideas of right and wrong become blurry and difficult to follow. O'Brien uses strong diction within this passage, choosing words like “obscenity” and “evil” to emphasize the disturbing reality of war. He also uses anaphora through the repetition of the phrase “There is no,” which reinforces his rejection of the idea that war stories must have a positive or meaningful outcome. Additionally, O'Brien contrasts his longer sentences with short, declarative statements such as “There is no virtue,” creating a blunt and uncompromising tone. By stating that “a true war story is never moral,” O'Brien challenges the common belief that every difficult experience teaches a valuable lesson. Through these choices, O'Brien reveals how easily war can change a person's perspective and expose the darker side of human nature.",
    photoId: 'patrol',
  },
  {
    id: 'quote-two',
    tone: 'dark',
    eyebrow: 'Passage Two',
    title: 'The Language of Death',
    chapter: 'The Lives of the Dead',
    segments: [
      { text: '“In Vietnam too, we had ways of ' },
      { text: 'making the dead seem not quite so dead', mark: 'underline', devices: ['euphemism'] },
      { text: '. Shaking hands, that was one way. ' },
      { text: 'By', mark: 'circle', devices: ['anaphora'] },
      { text: ' slighting death, ' },
      { text: 'by', mark: 'circle', devices: ['anaphora'] },
      { text: ' acting, we pretended it was not the terrible thing it was. ' },
      { text: 'By', mark: 'circle', devices: ['anaphora'] },
      { text: ' our language, which was both ' },
      { text: 'hard and wistful', mark: 'underline', devices: ['diction'] },
      { text: ', we ' },
      { text: 'transformed the bodies into piles of waste', mark: 'gold', devices: ['dehumanization'] },
      { text: '. . . . I learned that ' },
      { text: 'words make a difference', mark: 'burgundy', devices: ['diction'] },
      { text: ". It's easier to cope with " },
      { text: 'a kicked bucket', mark: 'gold', devices: ['euphemism', 'juxtaposition'] },
      { text: ' than ' },
      { text: 'a corpse', mark: 'burgundy', devices: ['juxtaposition'] },
      { text: '; ' },
      { text: "if it isn't human, it doesn't matter much if it's dead", mark: 'underline', devices: ['dehumanization'] },
      { text: '”' },
    ],
    citation: "(O'Brien 225–26)",
    devices: [
      {
        id: 'diction',
        label: 'Diction',
        note: '“Hard and wistful” describes the soldiers’ language itself, and “words make a difference” is the lesson O’Brien takes from it: word choice shapes how death is felt.',
      },
      {
        id: 'euphemism',
        label: 'Euphemism',
        note: '“A kicked bucket” draws on the euphemistic idiom “kick the bucket.” It turns a death into a casual saying and distances the soldiers from the reality of human death.',
      },
      {
        id: 'anaphora',
        label: 'Anaphora',
        note: '“By slighting death, by acting… By our language” — each “By” adds another way the soldiers soften death, showing how far they go to escape it.',
      },
      {
        id: 'juxtaposition',
        label: 'Juxtaposition',
        note: '“A kicked bucket” is set right beside “a corpse.” The same death, named two ways, makes the gap between the joke and the reality impossible to miss.',
      },
      {
        id: 'dehumanization',
        label: 'Dehumanization',
        note: 'Bodies become “piles of waste,” and the last clause admits the logic: if it isn’t human, it doesn’t matter. Coping comes at the cost of seeing the dead as people.',
      },
    ],
    analysis:
      "In this section, O'Brien discusses the difficulty of facing death for soldiers who are repeatedly forced to witness it. Through his experiences as a soldier, O'Brien reveals that soldiers intentionally change their word choice, or diction, to make death seem less serious. Although diction cannot change reality, it can greatly influence and reveal a person's perspective on life and the events surrounding them. Soldiers attempt to minimize the severity of death in order to lighten the emotional burden for themselves and others. Specifically, O'Brien juxtaposes the phrases “a kicked bucket” and “a corpse” to demonstrate how soldiers attempt to process human mortality as a mundane, trivial event. His use of euphemism allows the soldiers to temporarily distance themselves from the emotional significance of death. He also uses anaphora through the repetition of “By” to reveal the multitude of ways that soldiers soften the reality of death and the lengths to which they go to escape it. Through these literary devices, O'Brien provides insight into what it feels like to repeatedly witness death and how soldiers cope with it, ultimately revealing that their attempts to survive emotionally can dehumanize friends and enemies alike.",
    photoId: 'mail-call',
  },
]

/** The interactive “kicked bucket” vs. “corpse” comparison in passage two. */
export const wordCompare = {
  prompt: 'Slide between the two phrases and notice how the same death feels different.',
  left: {
    phrase: 'A KICKED BUCKET',
    rows: [
      { label: 'Sounds like', value: 'An everyday idiom — “kick the bucket”' },
      { label: 'Tone', value: 'Casual, almost joking' },
      { label: 'Distance from death', value: 'Far — the person disappears behind the saying' },
      { label: 'What it protects', value: 'The soldier who has to keep going tomorrow' },
    ],
  },
  right: {
    phrase: 'A CORPSE',
    rows: [
      { label: 'Sounds like', value: 'A plain, clinical noun' },
      { label: 'Tone', value: 'Heavy and final' },
      { label: 'Distance from death', value: 'None — a human body is in front of you' },
      { label: 'What it reveals', value: 'That someone is gone and it matters' },
    ],
  },
}

export const connection = {
  title: 'What Connects These Passages?',
  paragraphs: [
    "Both passages show O'Brien refusing to describe war the way people expect it to be described. In the first passage, he rejects the idea that a war story has to end with a moral. His blunt diction and short, repeated declarations strip away the comforting lessons readers usually look for.",
    "The second passage shows the opposite pressure. Instead of language that refuses comfort, the soldiers create comfort with euphemisms like “a kicked bucket,” because the truth is too heavy to carry every day. Put together, the passages show that language in war is never neutral: it can be used to tell the truth, or it can be used to survive the truth, and O'Brien wants readers to notice the difference.",
  ],
  left: { label: 'Passage one', line: 'Language that refuses comfort' },
  right: { label: 'Passage two', line: 'Language that creates comfort' },
}
