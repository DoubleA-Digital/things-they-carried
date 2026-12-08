/** Section 05 — historical context. Each timeline entry points at a source id in research.json → history. */

export const historyHeading = { number: '05 / BEHIND THE STORIES', title: 'Vietnam: The Reality Behind the Fiction' }

export interface TimelineEntry {
  year: string
  title: string
  text: string
  /** ids of the matching entries in research.json → history (each is cited in Works Cited). */
  sourceIds: string[]
  highlight?: boolean
}

export const timeline: TimelineEntry[] = [
  {
    year: '1955',
    title: 'The war begins',
    text: 'November 1, 1955 is the date commonly recognized as the beginning of the Vietnam War. That day the U.S. Military Assistance Advisory Group in Vietnam was formed, and it is the start date used by the official U.S. commemoration of the war.',
    sourceIds: ['start-1955', 'start-1955-context'],
  },
  {
    year: '1965',
    title: 'Ground troops arrive',
    text: 'In March 1965, U.S. Marines land at Da Nang. American involvement shifts from advisers to large numbers of combat troops, and the war escalates quickly.',
    sourceIds: ['escalation-1965'],
  },
  {
    year: '1968',
    title: 'The Tet Offensive',
    text: 'Beginning January 30–31, 1968, North Vietnamese and Viet Cong forces attack cities across South Vietnam. The offensive shakes American confidence that the war is close to being won.',
    sourceIds: ['tet-1968'],
  },
  {
    year: '1969–1970',
    title: "O'Brien's tour of duty",
    text: "Drafted in 1968, Tim O'Brien serves in Vietnam from 1969 to 1970 as an infantryman with the Americal (23rd Infantry) Division. These years become the raw material for the book.",
    sourceIds: ['obrien-service', 'obrien-americal'],
    highlight: true,
  },
  {
    year: '1973',
    title: 'Combat troops withdraw',
    text: 'The Paris Peace Accords are signed on January 27, 1973, and the last U.S. combat troops leave South Vietnam on March 29, 1973.',
    sourceIds: ['paris-1973', 'withdrawal-1973'],
  },
  {
    year: '1975',
    title: 'The fall of Saigon',
    text: 'On April 30, 1975, Saigon falls to North Vietnamese forces, ending the war.',
    sourceIds: ['saigon-1975'],
  },
  {
    year: '1990',
    title: 'The book is published',
    text: "Twenty years after O'Brien comes home, The Things They Carried is published.",
    sourceIds: ['obrien-service'],
    highlight: true,
  },
]

export const interview = {
  videoId: 'FaeOVfR2PKk',
  start: 73,
  title: "Tim O'Brien Interview The Things They Carried Vietnam",
  watchUrl: 'https://www.youtube.com/watch?v=FaeOVfR2PKk&t=73s',
  explanation: [
    "The video connects to The Things They Carried because Tim O'Brien describes his experiences during the Vietnam War and how they influenced the book he later wrote. He explains the physical and emotional burdens that soldiers carried throughout the war. Although the stories in the book are fictionalized, they are influenced by the real experiences and emotions O'Brien encountered as a soldier. This connects directly to the book because the soldiers carry different objects and burdens based on what has the most meaning to them. They carry physical items such as photographs, letters, and supplies, along with emotional burdens such as fear, guilt, and memories of the war.",
    "O'Brien also discusses the complexity of war and how violence can create more enemies instead of resolving existing conflicts. This connects to his portrayal of Vietnamese individuals throughout the book, especially in “The Man I Killed,” where the narrator imagines the life of a young Vietnamese man. By exploring the humanity of someone considered an enemy, O'Brien challenges readers to reconsider the consequences of violence. Overall, the interview provides readers with a better understanding of how O'Brien's experiences influenced his storytelling and how the emotional and psychological battles soldiers face can continue long after the physical fighting has ended.",
  ],
}

export const whyHistory = {
  title: 'Why Historical Context Matters',
  sourceIds: ['draft-1969', 'opposition'],
  paragraphs: [
    'Knowing the history behind the Vietnam War changes the way we read the book. Many of the soldiers in The Things They Carried did not choose to be there; they were drafted, often as young men just out of high school or college. Back home, opposition to the war grew louder through the late 1960s, so many soldiers returned to a country that was divided about the war they had just fought. Some veterans felt that the people around them did not want to hear about what had happened. This helps explain why Norman Bowker has no one to talk to when he comes home.',
    "The draft is especially important in “On the Rainy River.” After O'Brien receives his draft notice in the summer of 1968, he drives north to the Rainy River on the Minnesota–Canada border and seriously considers escaping into Canada. He believes the war is wrong, but he is afraid of what his family, his hometown, and his community would think of him if he ran. In the end, he goes to war because he is too embarrassed not to, and he calls himself a coward for going. Without understanding how the draft worked and how strongly people felt about the war, it would be hard to understand why that decision was so painful for him.",
  ],
}

/** Every history source the page actually uses — only these appear in Works Cited. */
export const citedHistoryIds = [...new Set([...timeline.flatMap((t) => t.sourceIds), ...whyHistory.sourceIds])]
