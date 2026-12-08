/** Section 03 — our reflections and the class discussion question. */

export const reflectionsHeading = { number: '03 / WHAT REMAINS', title: 'When Does a War Really End?' }

export const lakeCaption =
  'Original illustration inspired by Norman Bowker circling the lake in his father’s car in “Speaking of Courage.”'

export interface Reflection {
  id: string
  label: string
  title: string
  text: string
}

export const reflections: Reflection[] = [
  {
    id: 'morality',
    label: 'Reflection One',
    title: 'The Morality of War',
    text: "One of the most disturbing ideas O'Brien presents is that experiencing something difficult does not automatically make someone a better person. Throughout our lives, we are often taught that overcoming challenges makes us stronger and teaches us valuable lessons. However, O'Brien challenges this belief by showing how war can leave people struggling with guilt, fear, and moral uncertainty. In “How to Tell a True War Story,” he rejects the expectation that every war story should teach its audience an important lesson. This made us question why society often attempts to find something inspirational in experiences that may have permanently damaged the people involved.",
  },
  {
    id: 'after',
    label: 'Reflection Two',
    title: 'The War After the War',
    text: "For many veterans, dealing with the aftermath of war can be just as difficult as experiencing the war itself. This is especially evident through Norman Bowker, who continuously drives around a lake while reflecting on Kiowa's death. Although Bowker has physically returned home, he remains mentally trapped in Vietnam. His inability to openly discuss his experiences demonstrates how isolated veterans can feel when surrounded by people who cannot fully understand what they have experienced. O'Brien reveals that returning home does not necessarily mean that someone has escaped the war.",
  },
  {
    id: 'limits',
    label: 'Reflection Three',
    title: 'The Limits of Understanding',
    text: "Throughout the book, O'Brien attempts to communicate experiences that most readers will never personally encounter. Someone can read about death, watch documentaries, or listen to a veteran describe their experiences, but understanding the constant fear of potentially dying every day is much more difficult. O'Brien's distinction between story-truth and happening-truth suggests that sometimes fictionalized stories can communicate the emotional reality of an experience more effectively than a straightforward explanation of events. This raises the possibility that storytelling is one of the closest ways people can come to understanding experiences they have never lived through.",
  },
]

/**
 * The question is split so "morally right" and "human lives" can be underlined.
 * Joined, the parts read as the full question.
 */
export const discussion = {
  eyebrow: 'Our Question',
  parts: [
    { text: 'Can there truly be a ' },
    { text: 'morally right', underline: true },
    { text: ' side in a war when people on both sides are responsible for taking ' },
    { text: 'human lives', underline: true },
    { text: '?' },
  ],
  context:
    "O'Brien repeatedly challenges the traditional distinction between heroes and enemies. In “The Man I Killed,” the narrator imagines the personal life, ambitions, and fears of a dead Vietnamese man. By humanizing someone who would traditionally be considered the enemy, O'Brien encourages readers to reconsider whether morality during war can be understood through simple categories of right and wrong.",
  label: 'Consider this question for our class discussion.',
}
