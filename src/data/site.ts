/**
 * EDIT ME FIRST.
 * Group member names, the hero copy, navigation labels, and the overview
 * section all live here. Every other section has its own file in this folder.
 */

/** Replace with your real names, e.g. ['Ava Patel', 'Marcus Lee', 'Jordan Kim']. */
export const groupMembers: string[] = ['[Group Member Names]']

export const course = 'AP English Language and Composition'

export const hero = {
  kicker: 'SEMESTER 1 • BOOK CLUB FINAL PROJECT',
  titleLines: ['THE THINGS', 'THEY CARRIED'],
  author: "By Tim O'Brien",
  tagline: 'A study of war, memory, guilt, and the weight of being human.',
  course,
  openButton: 'Open the Journal',
  skipButton: 'Skip Intro',
}

export interface NavItem {
  id: string
  number: string
  label: string
  /** Sub-entries shown in the fold-out table of contents. */
  children?: { id: string; label: string }[]
}

export const navItems: NavItem[] = [
  { id: 'overview', number: '01', label: 'Overview', children: [{ id: 'backpack', label: 'What was in the pack' }] },
  {
    id: 'analysis',
    number: '02',
    label: 'Literary Analysis',
    children: [
      { id: 'quote-one', label: 'Passage one: the morality of war' },
      { id: 'quote-two', label: 'Passage two: the language of death' },
      { id: 'connection', label: 'What connects these passages?' },
    ],
  },
  { id: 'reflections', number: '03', label: 'Our Reflections', children: [{ id: 'question', label: 'Discussion question' }] },
  { id: 'music', number: '04', label: 'Music Connection' },
  {
    id: 'history',
    number: '05',
    label: 'Historical Context',
    children: [
      { id: 'timeline', label: 'Timeline' },
      { id: 'interview', label: "O'Brien interview" },
      { id: 'why-history', label: 'Why historical context matters' },
    ],
  },
  { id: 'sources', number: '06', label: 'Works Cited' },
]

export const overview = {
  number: '01 / THE STORY',
  title: 'The Weight of War',
  facts: [
    { label: 'Title', value: 'The Things They Carried', italic: true },
    { label: 'Author', value: "Tim O'Brien" },
    { label: 'First Published', value: '1990' },
    { label: 'Setting', value: 'Vietnam War and postwar America' },
    { label: 'Genre', value: 'Linked short stories and historical fiction' },
  ],
  /** Handwritten notes scribbled around the taped book cover. */
  coverNotes: [
    'Alpha Company',
    'fiction — but built from his real tour',
    'story-truth vs. happening-truth',
  ],
  intro:
    "The Things They Carried by Tim O'Brien is a collection of interconnected stories that explores the experiences of American soldiers during the Vietnam War. Throughout the book, O'Brien describes the physical objects that soldiers carry as well as the emotional burdens that continue to affect them long after the war ends. Through his use of storytelling, O'Brien explores the relationships between truth, memory, guilt, love, fear, and death. As the stories progress, readers begin to understand that some of the heaviest things the soldiers carry are the things that cannot be physically seen.",
  /** Original website copy — never attribute this to O'Brien. */
  closingLine: 'Some things weigh more than they should.',
}

export type CarriedIcon = 'letters' | 'photo' | 'bible' | 'pebble' | 'journal'

export interface CarriedObject {
  id: string
  icon: CarriedIcon
  title: string
  objectLabel: string
  object: string
  burden: string
  text: string
  /** Our interpretation, drawn as two bars: how heavy it is in the hand vs. in the mind (1–10). */
  physical: number
  emotional: number
  symbolic?: boolean
}

export const carriedObjects: CarriedObject[] = [
  {
    id: 'letters',
    icon: 'letters',
    title: "Martha's Letters",
    objectLabel: 'Physical object',
    object: 'Letters',
    burden: 'Love and longing',
    text: "Lieutenant Jimmy Cross carries letters from Martha that allow him to temporarily escape the reality of war. However, his attachment to Martha eventually becomes connected to his feelings of guilt and responsibility following Ted Lavender's death.",
    physical: 1,
    emotional: 9,
  },
  {
    id: 'photographs',
    icon: 'photo',
    title: 'Photographs',
    objectLabel: 'Physical object',
    object: 'Photographs',
    burden: 'Memory and attachment',
    text: 'Photographs connect the soldiers to the lives and relationships they left behind. They also reveal how difficult it is for soldiers to separate their responsibilities in Vietnam from their personal lives back home.',
    physical: 1,
    emotional: 8,
  },
  {
    id: 'bible',
    icon: 'bible',
    title: "Kiowa's Bible",
    objectLabel: 'Physical object',
    object: 'Bible',
    burden: 'Faith and identity',
    text: "Kiowa's Bible represents his connection to his family, religious beliefs, and personal identity. It demonstrates how soldiers attempt to maintain a sense of who they are while surrounded by violence and uncertainty.",
    physical: 3,
    emotional: 8,
  },
  {
    id: 'pebble',
    icon: 'pebble',
    title: 'The Pebble',
    objectLabel: 'Physical object',
    object: 'A small pebble',
    burden: 'Hope and imagination',
    text: 'The pebble Martha sends Jimmy Cross becomes a symbol of his emotional attachment to her and his desire to imagine a life outside the war.',
    physical: 1,
    emotional: 7,
  },
  {
    id: 'journal',
    icon: 'journal',
    title: 'The Journal',
    objectLabel: 'Symbolic object',
    object: 'Journal',
    burden: 'Memory and trauma',
    text: "O'Brien's storytelling demonstrates how remembering and writing about the past can help people process experiences that continue to affect them years later.",
    physical: 2,
    emotional: 10,
    symbolic: true,
  },
]

/** Original closing copy for the finale. Not quotations from the book. */
export const finaleLines = [
  'They carried letters.',
  'They carried photographs.',
  'They carried fear.',
  'They carried guilt.',
  'They carried memories.',
  'And when the war ended...',
  'They kept carrying them.',
]
