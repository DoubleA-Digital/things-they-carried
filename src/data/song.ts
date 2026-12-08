/** Section 04 — the song connection. This is our group's interpretation of the song. */

export const song = {
  number: '04 / THE SOUND OF MEMORY',
  title: 'Bohemian Rhapsody',
  meta: 'Queen • A Night at the Opera • 1975',
  videoId: 'fJ9rUzIMcZQ',
  watchUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
  /** Short excerpt only — never reproduce the full lyrics. */
  lyric: 'Carry on, carry on',
  interpretationNote:
    "This is our group's interpretation. Queen did not write “Bohemian Rhapsody” about the Vietnam War; we connect the two because they share themes and structure.",
  paragraphs: [
    {
      title: 'Death, Guilt, and Regret',
      text: "The song “Bohemian Rhapsody” by Queen has several thematic and stylistic connections to Tim O'Brien's The Things They Carried. One of the main themes present in both works is death and the trauma and regret that can result from killing someone or witnessing death. In “Bohemian Rhapsody,” the speaker struggles with the consequences of taking another person's life and the realization that his own life has been permanently changed. Similarly, O'Brien explores these emotions through several characters throughout the book. Norman Bowker continuously drives around a lake while reflecting on Kiowa's death, Lieutenant Jimmy Cross blames himself for Ted Lavender's death, and the narrator struggles with how to communicate his experiences surrounding the death of a Vietnamese man to his daughter. Both works demonstrate how a single experience involving death can continue to affect someone's identity and ability to move forward.",
    },
    {
      title: 'Structure and Emotional Chaos',
      text: "The psychological effects of these experiences are also conveyed through the structure of both works. “Bohemian Rhapsody” continuously changes its tempo, musical style, and emotional intensity, transitioning from a quiet ballad into a dramatic operatic section and eventually into hard rock. These sudden changes can create a sense of confusion, panic, and emotional instability that reflects the speaker's internal conflict. Similarly, O'Brien frequently changes his sentence structure, chapter lengths, narrative perspective, and chronological order. Throughout The Things They Carried, O'Brien revisits certain events multiple times, sometimes presenting different versions of the same experience. These structural choices reflect the unpredictable nature of traumatic memories and the difficulty of processing them in a straightforward manner.",
    },
    {
      title: 'The Difficulty of Moving Forward',
      text: "Lastly, both works explore the importance and difficulty of continuing with life after experiencing something traumatic. Queen's repetition of the phrase “Carry on, carry on” creates an especially meaningful connection to the title The Things They Carried. Throughout the book, O'Brien demonstrates that even when soldiers return home, they continue to carry memories, guilt, fear, and emotional burdens from Vietnam. While some characters struggle to move forward, O'Brien uses storytelling as a way to confront his experiences and preserve the memories of those he has lost. Ultimately, both works suggest that moving forward does not necessarily mean forgetting the past. Sometimes, it means learning how to continue living while carrying the weight of those experiences.",
    },
  ],
  comparison: [
    { song: 'Musical transitions', book: 'Nonlinear storytelling' },
    { song: 'Confession', book: 'Personal narration' },
    { song: 'Sudden emotional changes', book: 'Shifts in tone and syntax' },
    { song: 'Guilt over death', book: "Survivor's guilt" },
    { song: '“Carry on”', book: 'Emotional burdens' },
  ],
}

/** Titles of the book that should be italicized wherever they appear in running text. */
export const italicTitles = ['The Things They Carried', 'A Night at the Opera']
