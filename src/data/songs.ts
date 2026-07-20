import { SongDefinition } from "../types";

export const SONGS: SongDefinition[] = [
  {
    id: "amazing-grace",
    title: "Amazing Grace (Traditional)",
    difficulty: "Beginner",
    artist: "John Newton",
    key: "C Major",
    tempo: 80,
    timeSignature: "3/4",
    chordsUsed: ["C Major Triad", "F Major Triad", "G Major Triad", "C Minor Triad"],
    lyricsAndChords: [
      {
        section: "Verse 1",
        lines: [
          {
            lyrics: "A - mazing grace, how sweet the sound",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F Major Triad", charIndex: 16 },
              { chord: "C Major Triad", charIndex: 26 }
            ]
          },
          {
            lyrics: "That saved a wretch like me,",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 13 }
            ]
          },
          {
            lyrics: "I once was lost, but now am found,",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F Major Triad", charIndex: 14 },
              { chord: "C Major Triad", charIndex: 24 }
            ]
          },
          {
            lyrics: "Was blind, but now I see.",
            chords: [
              { chord: "G Major Triad", charIndex: 0 },
              { chord: "C Major Triad", charIndex: 17 }
            ]
          }
        ]
      },
      {
        section: "Verse 2",
        lines: [
          {
            lyrics: "'Twas grace that taught my heart to fear,",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F Major Triad", charIndex: 18 },
              { chord: "C Major Triad", charIndex: 28 }
            ]
          },
          {
            lyrics: "And grace my fears relieved,",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 14 }
            ]
          }
        ]
      }
    ],
    melodyMidi: [
      // Melody representation: { note: midiValue, duration: beats, delay: beatsFromStart }
      { note: 60, duration: 1, delay: 0 }, // G
      { note: 65, duration: 2, delay: 1 }, // C
      { note: 69, duration: 0.5, delay: 3 }, // E
      { note: 65, duration: 0.5, delay: 3.5 }, // C
      { note: 69, duration: 2, delay: 4 }, // E
      { note: 67, duration: 1, delay: 6 }, // D
      { note: 65, duration: 2, delay: 7 }, // C
      { note: 62, duration: 1, delay: 9 }, // A
      { note: 60, duration: 2, delay: 10 }, // G
      { note: 60, duration: 1, delay: 12 }, // G
      { note: 65, duration: 2, delay: 13 }, // C
      { note: 69, duration: 0.5, delay: 15 }, // E
      { note: 65, duration: 0.5, delay: 15.5 }, // C
      { note: 69, duration: 2, delay: 16 }, // E
      { note: 67, duration: 1, delay: 18 }, // D
      { note: 72, duration: 3, delay: 19 } // G
    ],
    description: "The classic hymn. Perfect for learning 3/4 waltz rhythm and switching smoothly between C, F, and G Major triads.",
    worshipTip: "Keep your left hand extremely simple. Play a single low bass octave on beat 1, and play gentle two-note chords in the right hand on beats 2 and 3."
  },
  {
    id: "goodness-of-god",
    title: "Goodness Of God",
    difficulty: "Intermediate",
    artist: "Bethel Music",
    key: "G Major",
    tempo: 63,
    timeSignature: "4/4",
    chordsUsed: ["C Major Triad", "G Major Triad", "C Added 9 (Cadd9)", "C Major 7"],
    lyricsAndChords: [
      {
        section: "Chorus",
        lines: [
          {
            lyrics: "All my life You have been faithful",
            chords: [
              { chord: "C Added 9 (Cadd9)", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 16 }
            ]
          },
          {
            lyrics: "All my life You have been so, so good",
            chords: [
              { chord: "C Added 9 (Cadd9)", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 16 },
              { chord: "G Major Triad", charIndex: 28 }
            ]
          },
          {
            lyrics: "With every breath that I am able",
            chords: [
              { chord: "C Added 9 (Cadd9)", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 16 }
            ]
          },
          {
            lyrics: "I will sing of the goodness of God",
            chords: [
              { chord: "C Added 9 (Cadd9)", charIndex: 0 },
              { chord: "G Major Triad", charIndex: 18 }
            ]
          }
        ]
      }
    ],
    melodyMidi: [
      { note: 67, duration: 1, delay: 0 },
      { note: 67, duration: 1, delay: 1 },
      { note: 67, duration: 1, delay: 2 },
      { note: 69, duration: 1, delay: 3 },
      { note: 71, duration: 2, delay: 4 },
      { note: 69, duration: 2, delay: 6 },
      { note: 67, duration: 4, delay: 8 }
    ],
    description: "An incredibly powerful modern worship anthem in G Major. Highlights the emotional contrast between Cadd9 and G Major.",
    worshipTip: "For Cadd9, keep your Right Hand thumb on G, and fingers on C, D, E. This gives that classic sparkling worship chime!"
  },
  {
    id: "revelation-song",
    title: "Revelation Song",
    difficulty: "Advanced",
    artist: "Jennie Lee Riddle",
    key: "D Mixolydian (G Major scale)",
    tempo: 60,
    timeSignature: "4/4",
    chordsUsed: ["C Major Triad", "G Major Triad", "F/G (F over G)"],
    lyricsAndChords: [
      {
        section: "Verse 1",
        lines: [
          {
            lyrics: "Worthy is the Lamb who was slain",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F/G (F over G)", charIndex: 10 },
              { chord: "C Major Triad", charIndex: 22 }
            ]
          },
          {
            lyrics: "Holy, holy is He",
            chords: [
              { chord: "G Major Triad", charIndex: 0 },
              { chord: "C Major Triad", charIndex: 11 }
            ]
          },
          {
            lyrics: "Sing a new song to Him who sits on",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F/G (F over G)", charIndex: 14 }
            ]
          },
          {
            lyrics: "Heaven's mercy seat",
            chords: [
              { chord: "G Major Triad", charIndex: 0 }
            ]
          }
        ]
      },
      {
        section: "Chorus",
        lines: [
          {
            lyrics: "Holy, Holy, Holy is the Lord God Almighty",
            chords: [
              { chord: "C Major Triad", charIndex: 0 },
              { chord: "F/G (F over G)", charIndex: 12 },
              { chord: "G Major Triad", charIndex: 26 }
            ]
          }
        ]
      }
    ],
    melodyMidi: [
      { note: 62, duration: 1, delay: 0 },
      { note: 66, duration: 1, delay: 1 },
      { note: 69, duration: 2, delay: 2 },
      { note: 71, duration: 2, delay: 4 },
      { note: 69, duration: 2, delay: 6 },
      { note: 67, duration: 4, delay: 8 }
    ],
    description: "Features a beautiful repeating 4-chord progression. Utilizes rich slash-chords and suspended sounds for continuous harmonic rise.",
    worshipTip: "Let your right hand sustain F/G (F major triad) with a long sustain pedal while the left hand pulses the G bass to build high emotional release."
  }
];
