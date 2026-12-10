/**
 * Every word on the site lives in this file.
 *
 * Text in student paragraphs is our group's own writing, with only small
 * grammar and clarity fixes. In MLA entries and captions, *asterisks* mark
 * italics. Book and album titles in prose are italicized automatically.
 *
 * VERIFY BEFORE SUBMITTING (see docs/VERIFY.md):
 *  - quotation wording, ellipses, and page numbers against our classroom copy
 *  - the book's publisher and year in `worksCited`
 */

export const groupMembers = ['Adi Chadda', 'Siddarth Karthikeyan', 'Ajay Jillellamudi', 'Jacob Lee', 'Thatcher Cookson']

export const course = 'AP English Language and Composition'
export const project = 'Semester 1 Book Club Final Project'

export const book = {
  title: 'The Things They Carried',
  author: 'Tim O’Brien',
  facts: [
    { label: 'Title', value: '*The Things They Carried*' },
    { label: 'Author', value: 'Tim O’Brien' },
    { label: 'First published', value: '1990' },
    { label: 'Setting', value: 'The Vietnam War and postwar America' },
    { label: 'Form', value: 'Linked short stories (fiction)' },
    { label: 'Narrator', value: 'A fictionalized Tim O’Brien' },
  ],
}

/** Navigation, in assignment order. `id` must match a section id below. */
export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'quote-1', label: 'Quote 1' },
  { id: 'quote-2', label: 'Quote 2' },
  { id: 'reflections', label: 'Reflections' },
  { id: 'discussion', label: 'Discussion Question' },
  { id: 'song', label: 'Song' },
  { id: 'video', label: 'Video' },
  { id: 'works-cited', label: 'Works Cited' },
]

export interface Photo {
  file: string
  width: number
  height: number
  alt: string
  caption: string
  credit: string
}

export interface Quote {
  id: string
  heading: string
  subtitle: string
  chapter: string
  /** The quotation. `[[...]]` marks a phrase with a subtle static highlight. */
  text: string
  citation: string
  analysis: string
  photo: Photo
}

export const quotes: Quote[] = [
  {
    id: 'quote-1',
    heading: 'Quote 1',
    subtitle: 'The Morality of War',
    chapter: 'From “How to Tell a True War Story”',
    text: '“A true war story is [[never moral]]. It does not instruct, nor encourage virtue, nor suggest models of proper human behavior, nor restrain men from doing the things men have always done. . . . [[There is no]] rectitude whatsoever. [[There is no]] virtue. As a first rule of thumb, therefore, you can tell a true war story by its absolute and uncompromising allegiance to [[obscenity]] and [[evil]]”',
    citation: '(O’Brien 65–66).',
    analysis:
      'In this quote, Tim O’Brien explains that war doesn’t always teach people valuable lessons or make them better people. Instead, war exposes people to unnecessary violence and to situations where normal ideas of right and wrong become blurry and hard to follow. O’Brien uses very strong diction in this passage, choosing words like “obscenity” and “evil” to emphasize the disturbing reality of what war brings. He repeats the phrase “There is no,” which reinforces the idea that war doesn’t always have a positive outcome. He also contrasts his long opening sentence with short, declarative statements such as “There is no virtue,” creating a blunt and uncompromising tone. By saying that “a true war story is never moral,” O’Brien questions the common belief that every difficult experience teaches a valuable lesson. This shows how war can easily change a person’s perspective and bring out the darker side of human nature.',
    photo: {
      file: 'images/patrol.jpg',
      width: 900,
      height: 694,
      alt: 'A line of American soldiers in helmets, carrying rifles, walks single file across a dry rice paddy under a gray sky.',
      caption: 'Soldiers on patrol cross a rice paddy in Quang Ngai Province, South Vietnam, June 10, 1967.',
      credit: 'SSG Howard C. Breedlove, U.S. Army / National Archives',
    },
  },
  {
    id: 'quote-2',
    heading: 'Quote 2',
    subtitle: 'The Language of Death',
    chapter: 'From “The Lives of the Dead”',
    text: '“In Vietnam too, we had ways of making the dead seem not quite so dead. Shaking hands, that was one way. [[By]] slighting death, [[by]] acting, we pretended it was not the terrible thing it was. [[By]] our language, which was both hard and wistful, we transformed the bodies into piles of waste. . . . I learned that words make a difference. It’s easier to cope with [[a kicked bucket]] than [[a corpse]]; if it isn’t human, it doesn’t matter much if it’s dead”',
    citation: '(O’Brien 225–26).',
    analysis:
      'In this section, O’Brien discusses the difficulty of facing death for soldiers who are often forced to witness it repeatedly. As a soldier who experienced this firsthand, O’Brien shares that soldiers intentionally changed their word choice, or diction, to make death seem less serious. Diction cannot change reality, but it can greatly affect and reveal people’s perspectives on life and events. Soldiers attempted to minimize the actual severity of death in order to lighten the burden for themselves and others. Specifically, O’Brien contrasts the phrases “a kicked bucket” and “a corpse” to show that soldiers attempted to process human mortality as a mundane, trivial event. He also repeats the word “By” to reveal the multitude of ways that soldiers soften death and the lengths to which they go to escape reality. Through multiple literary devices, O’Brien gives insight into what it feels like to see death and how soldiers cope with it, revealing that this attempt to process war can dehumanize friends and foes alike.',
    photo: {
      file: 'images/mail-call.jpg',
      width: 800,
      height: 845,
      alt: 'A young soldier in green fatigues sits on the ground beside his gear and reads a handwritten letter.',
      caption: 'A squad leader of the 199th Light Infantry Brigade reads a letter near Saigon, August 2, 1968.',
      credit: 'Spec. 4 Burt W. Peterson, U.S. Army / National Archives',
    },
  },
]

export const reflections = [
  'O’Brien challenges the idea that every difficult experience teaches a valuable lesson. His statement that a true war story is never moral shows how war can leave people with confusion and guilt instead of a clear understanding of right and wrong. This made us question why people expect stories about war to have an inspiring message.',
  'Returning home does not mean the war is over for the soldiers. Norman Bowker’s repeated trips around the lake show how his memories of Kiowa’s death continue to affect his everyday life. O’Brien reveals that the emotional weight of war can remain even after the fighting ends.',
]

export const reflectionsPhoto: Photo = {
  file: 'images/homecoming.jpg',
  width: 900,
  height: 593,
  alt: 'A cheering crowd of families behind a rope line waves small American flags and holds up welcome-home signs inside an airport hangar.',
  caption: 'Families at Travis Air Force Base, California, wait to welcome home released prisoners of war, 1973.',
  credit: 'U.S. Department of Defense / National Archives',
}

export const discussionQuestion = 'Can there be a right side in war when both sides are responsible for taking human lives?'

export const song = {
  title: 'Bohemian Rhapsody',
  artist: 'Queen',
  album: '*A Night at the Opera*, 1975',
  videoId: 'fJ9rUzIMcZQ',
  watchUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
  note: 'This is our group’s interpretation. Queen did not write the song about the Vietnam War.',
  paragraphs: [
    'The song “Bohemian Rhapsody” by Queen has several thematic and stylistic connections to O’Brien’s book, The Things They Carried. One of the main themes in both is death and the trauma and regret that come from killing someone or witnessing death. This theme is spread throughout the book and appears in the lives of several characters, including Norman Bowker, who drives in circles while reflecting on his friend’s death; Tim O’Brien, who blurs the line of whether he killed someone or not and must deal with the truth around his family; and Lieutenant Jimmy Cross, who blames himself for the deaths of the men he leads. In both the book and the song, characters who deal with death become permanently traumatized and have difficulty facing the rest of their lives.',
    'This mental toll is also conveyed in the style of both works. “Bohemian Rhapsody” continually changes tempos and keys, feeling in some ways distraught and rushed. The Things They Carried is very similar, as its sentence, paragraph, and chapter lengths vary along with other forms of syntax. Both works use this style to show the conflict and chaos that come from violence and trauma.',
    'Lastly, both works explain the importance and difficulty of moving on from difficult experiences. In the song, the speaker tells his mother to “carry on, carry on,” a phrase that echoes the title of the book. In the same way, O’Brien shows other characters, including himself, carrying on with life while still carrying the memories of the war.',
  ],
}

export const video = {
  videoId: 'FaeOVfR2PKk',
  start: 73,
  title: 'Tim O’Brien Interview The Things They Carried Vietnam',
  watchUrl: 'https://www.youtube.com/watch?v=FaeOVfR2PKk&t=73s',
  source: 'Uploaded to YouTube by Ryan Magee; originally a 2010 PBS NewsHour interview.',
  paragraphs: [
    'The video connects to The Things They Carried because Tim O’Brien describes his experiences in the Vietnam War and how they influenced the book he later wrote. He explains the physical and emotional burdens that the soldiers carried. He mentions that even though the stories in the book are fictional, they are based on the real world as he saw it as a soldier. This connects directly to the book because the soldiers carry different items or burdens based on what has the most meaning to them. They carry physical things like photos and supplies, as well as emotional things like fear, guilt, and memories of the war.',
    'O’Brien also explains that war is a very complicated topic and that violence can create more enemies rather than solve problems. This relates to the book because it shows the lasting effects of war on the soldiers and the people around them. All in all, the video helps readers understand that the book is not just about the physical fighting in Vietnam but also about the emotional and psychological battles the soldiers face during and even after the war.',
  ],
  photo: {
    file: 'images/tim-obrien.jpg',
    width: 600,
    height: 800,
    alt: 'Portrait of author Tim O’Brien in a gray ball cap, dark jacket, white shirt and striped tie.',
    caption: 'Tim O’Brien at the Texas Book Festival, 2012.',
    credit: 'Photo: Larry D. Moore, CC BY 4.0, via Wikimedia Commons',
  } satisfies Photo,
}

export const cover: Photo = {
  file: 'images/book-cover.jpg',
  width: 318,
  height: 500,
  alt: 'Cover of The Things They Carried: silhouettes of soldiers against a misty blue-gray sky above the title and author’s name.',
  caption: 'Mariner Books paperback edition.',
  credit: 'Cover image via Open Library',
}

/**
 * MLA 9 Works Cited. Only sources used on the finished page.
 * Keep alphabetized (render.ts sorts them anyway).
 */
export const worksCited = [
  // VERIFY: publisher and year must match our classroom copy.
  'O’Brien, Tim. *The Things They Carried*. Mariner Books, 2009.',
  'Queen. “Bohemian Rhapsody.” *A Night at the Opera*, EMI, 1975.',
  'Queen. “Queen – Bohemian Rhapsody (Official Video Remastered).” *YouTube*, uploaded by Queen Official, 1 Aug. 2008, www.youtube.com/watch?v=fJ9rUzIMcZQ. Accessed 7 Dec. 2026.',
  '“Tim O’Brien Interview The Things They Carried Vietnam.” *YouTube*, uploaded by Ryan Magee, 22 Apr. 2019, www.youtube.com/watch?v=FaeOVfR2PKk. Originally broadcast on *PBS NewsHour*, PBS, 28 Apr. 2010. Accessed 4 Dec. 2026.',
  'Breedlove, Howard C. *Members of the 3rd Platoon, Company A, 2nd Battalion, 35th Regiment Cross a Rice Paddy during Operation Baker*. 10 June 1967. National Archives, 111-CCV-338-CC40406. *Wikimedia Commons*, commons.wikimedia.org/wiki/File:Members_of_the_3rd_Platoon,_Company_A,_2nd_Battalion,_35th_Regiment_cross_a_rice_paddy_during_Operation_Baker.jpg. Accessed 7 Dec. 2026.',
  'Peterson, Burt W. *Company A, 3rd Battalion, 7th Infantry Soldier Reads a Letter*. 2 Aug. 1968. National Archives, 111-CCV-454-CC50417. *Wikimedia Commons*, commons.wikimedia.org/wiki/File:Company_A,_3rd_Battalion,_7th_Infantry_soldier_reads_a_letter.jpg. Accessed 7 Dec. 2026.',
  'United States, Department of Defense. *A View of the Crowd Waiting to Welcome Recently Released Prisoners of War Due to Arrive aboard a C-141 Starlifter Aircraft en Route from Clark Air Base, Republic of the Philippines*. 1973. National Archives, identifier 6365667. *Wikimedia Commons*, commons.wikimedia.org/wiki/File:A_view_of_the_crowd_waiting_to_welcome_recently_released_prisoners_of_war_due_to_arrive_aboard_a_C-141_Starlifter_aircraft_en_route_from_Clark_Air_Base,_Republic_of_the_Philippines_-_DPLA_-_3f1a2d28123e909f9681aded2a79a075.jpeg. Accessed 7 Dec. 2026.',
  'Moore, Larry D. *Tim O’Brien at the 2012 Texas Book Festival*. 27 Oct. 2012. *Wikimedia Commons*, CC BY 4.0, commons.wikimedia.org/wiki/File:Tim_obrien_2012.jpg. Accessed 7 Dec. 2026.',
  'Cover of *The Things They Carried*, by Tim O’Brien. Mariner Books, 2009. *Open Library*, Internet Archive, openlibrary.org/books/OL26343141M. Accessed 7 Dec. 2026.',
]

/** Titles italicized automatically wherever they appear in student prose. */
export const italicTitles = ['The Things They Carried', 'A Night at the Opera', 'PBS NewsHour']
