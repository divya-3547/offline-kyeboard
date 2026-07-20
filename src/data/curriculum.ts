import { CourseLevel, Lesson, ScaleDefinition, ChordDefinition } from "../types";

export const LESSONS: Lesson[] = [
  // --- LEVEL 1: BEGINNER ---
  {
    id: "beg-posture",
    level: CourseLevel.BEGINNER,
    title: "1. Posture, Hand Shape & Clefs",
    category: "Technique",
    description: "Learn the proper sitting posture, rounded hand shape, and the treble and bass clefs.",
    durationMinutes: 10,
    xpReward: 100,
    contentMarkdown: `### The Foundation of Piano Technique

Welcome to the Keyboard Academy! Before pressing any key, you must master how you sit and hold your hands. This prevents tension and injury.

#### 1. Posture Checklist
- **Bench Height**: Position the bench so your elbows are slightly higher than the keys.
- **Back Alignment**: Sit tall but relaxed. Do not slouch or lean backward.
- **Feet Placement**: Keep both feet flat on the floor for balance.
- **Distance**: Sit on the front half of the bench, far enough that you can easily reach all keys without feeling cramped.

#### 2. Hand and Wrist Position
- **The "Bubble" Technique**: Imagine you are holding a delicate bubble or a small tennis ball in each palm. Your fingers should curve naturally downward.
- **Play on Fingertips**: Strike the keys with the fleshy part of your fingertip, not with flat fingers. (Exception: The thumb plays on its side).
- **Relaxed Wrists**: Keep wrists loose and level with your forearms. Let them act as natural shock absorbers.

#### 3. Introduction to Clefs
- **Treble Clef (𝄞)**: Used for higher notes, typically played with the right hand.
- **Bass Clef (𝄢)**: Used for lower notes, typically played with the left hand.
- **Grand Staff**: The combining of Treble and Bass clefs, bridged by Middle C.`,
    quiz: [
      {
        question: "How should your fingers be shaped when playing?",
        options: [
          "Completely flat and rigid",
          "Curved naturally, as if holding a small ball",
          "Tucked tightly into a fist",
          "Stretched wide apart at all times"
        ],
        correctAnswerIndex: 1,
        explanation: "Curved fingers are stronger, more responsive, and allow for maximum control and speed."
      },
      {
        question: "Which clef is typically played with the right hand for higher notes?",
        options: [
          "Bass Clef",
          "Alto Clef",
          "Treble Clef",
          "Tenor Clef"
        ],
        correctAnswerIndex: 2,
        explanation: "The Treble Clef (𝄞) is the standard clef for higher registers and right-hand melodies."
      }
    ]
  },
  {
    id: "beg-white-keys",
    level: CourseLevel.BEGINNER,
    title: "2. Finding the White Keys",
    category: "Theory",
    description: "Understand the layout of white keys using the patterns of black keys.",
    durationMinutes: 12,
    xpReward: 120,
    contentMarkdown: `### Navigating the Keyboard

A standard piano has 88 keys, but they only use 7 letters: **A, B, C, D, E, F, G**. This pattern repeats across the keyboard.

#### Finding Keys by Pattern
The key to navigating is looking at the **black keys**, which are arranged in repeating groups of **two** and **three**:

1. **Finding C**: Locate any group of **two black keys**. The white key directly to the left of these two keys is **C**.
2. **Finding F**: Locate any group of **three black keys**. The white key directly to the left of these three keys is **F**.
3. **Filling the Gaps**:
   - Between the two black keys lies **D**.
   - To the right of the two black keys lies **E**.
   - Inside the three black keys are **G** and **A**.
   - To the right of the three black keys is **B**.

#### Middle C
Middle C is the C located closest to the exact center of your keyboard layout. It serves as our starting anchor.`,
    interactiveGoal: {
      type: "scale",
      targetNotes: [60], // MIDI 60 is Middle C
      prompt: "Press Middle C (C4) on the keyboard."
    },
    quiz: [
      {
        question: "Which white key is located immediately to the left of the group of two black keys?",
        options: ["F", "G", "C", "A"],
        correctAnswerIndex: 2,
        explanation: "C is always found immediately to the left of the group of two black keys."
      }
    ]
  },
  {
    id: "beg-finger-numbers",
    level: CourseLevel.BEGINNER,
    title: "3. Professional Finger Numbers",
    category: "Technique",
    description: "Learn standard finger numberings (1 to 5) for left and right hands.",
    durationMinutes: 10,
    xpReward: 100,
    contentMarkdown: `### The Universal Fingering Language

In sheet music and keyboard manuals, numbers are written above or below notes to tell you which finger to use. This is crucial for smooth playing!

#### Standard Finger Numbers
The numbering is perfectly symmetrical for both hands, starting from the thumb (1) out to the pinky (5):

* **Left Hand (LH)**:
  * **5** = Pinky / Little finger
  * **4** = Ring finger
  * **3** = Middle finger
  * **2** = Index finger
  * **1** = Thumb
* **Right Hand (RH)**:
  * **1** = Thumb
  * **2** = Index finger
  * **3** = Middle finger
  * **4** = Ring finger
  * **5** = Pinky / Little finger

#### Thumb Crossings and Substitutions
To play continuous scales or melodies that span more than 5 notes, we use techniques like:
- **Thumb Under**: Crossing your thumb under fingers 2 or 3 to move up the keyboard.
- **Finger Over**: Crossing fingers 3 or 4 over your thumb to move down the keyboard.`,
    quiz: [
      {
        question: "In piano finger numbering, what finger does '1' represent?",
        options: ["Pinky", "Middle finger", "Thumb", "Index finger"],
        correctAnswerIndex: 2,
        explanation: "Finger 1 is always the thumb for both left and right hands."
      }
    ]
  },

  // --- LEVEL 2: ELEMENTARY ---
  {
    id: "elem-major-scale",
    level: CourseLevel.ELEMENTARY,
    title: "C Major Scale Theory",
    category: "Theory",
    description: "Learn how major scales are built using Wholes and Halves steps (W-W-H-W-W-W-H).",
    durationMinutes: 15,
    xpReward: 150,
    contentMarkdown: `### The Anatomy of a Major Scale

The major scale is the foundation of Western harmony. It has a bright, cheerful character.

#### Semitones and Tones
- **Half Step (H) / Semitone**: The distance from one key to the very next key (black or white) with no keys in between. (e.g., E to F, or C to C#).
- **Whole Step (W) / Whole Tone**: The distance equal to two half steps. (e.g., C to D, or E to F#).

#### The Major Scale Formula
Every major scale in existence is built using this exact pattern of steps:
$$\\text{Whole - Whole - Half - Whole - Whole - Whole - Half}$$
$$\\text{(W - W - H - W - W - W - H)}$$

#### C Major Scale Breakdown
Let's apply this formula starting on **C**:
- Start on **C**
- Go up W $\\rightarrow$ **D**
- Go up W $\\rightarrow$ **E**
- Go up H $\\rightarrow$ **F** (no black key between E and F)
- Go up W $\\rightarrow$ **G**
- Go up W $\\rightarrow$ **A**
- Go up W $\\rightarrow$ **B**
- Go up H $\\rightarrow$ **C** (no black key between B and C)

No sharps (#) or flats (♭) are needed!`,
    interactiveGoal: {
      type: "scale",
      targetNotes: [60, 62, 64, 65, 67, 69, 71, 72],
      prompt: "Play the ascending C Major scale: C - D - E - F - G - A - B - C"
    },
    quiz: [
      {
        question: "What is the step formula for building a major scale?",
        options: [
          "W - H - W - W - H - W - W",
          "W - W - H - W - W - W - H",
          "W - H - W - H - W - H - W",
          "W - W - W - H - W - W - H"
        ],
        correctAnswerIndex: 1,
        explanation: "The major scale formula is Whole-Whole-Half-Whole-Whole-Whole-Half (W-W-H-W-W-W-H)."
      }
    ]
  },
  {
    id: "elem-major-chords",
    level: CourseLevel.ELEMENTARY,
    title: "Building Major Chords",
    category: "Theory",
    description: "Discover major triads and learn the 1 - 3 - 5 chord formula.",
    durationMinutes: 15,
    xpReward: 150,
    contentMarkdown: `### What is a Chord?

A chord is played when three or more notes are struck simultaneously. The most basic chord is a **triad** (three notes).

#### The Major Chord Formula
A major triad is built using three specific degrees of its major scale:
$$\\text{1st (Root) - 3rd (Third) - 5th (Fifth)}$$

#### Visualizing C Major Chord
Let's use the C Major scale: **C** (1), D (2), **E** (3), F (4), **G** (5).
Taking the 1st, 3rd, and 5th notes gives:
* **C - E - G**

#### Half Step Intervals
Another way to build a major triad is by counting half steps from the root:
- **Root**
- Go up **4 half steps** (Major Third) $\\rightarrow$ **E**
- Go up **3 more half steps** (Minor Third) $\\rightarrow$ **G** (Total 7 half steps from root = Perfect Fifth)

This gives a bright, stable, and cheerful sound!`,
    interactiveGoal: {
      type: "chord",
      targetNotes: [60, 64, 67],
      prompt: "Play a C Major Chord (C - E - G) together."
    },
    quiz: [
      {
        question: "How many half steps are between the Root and the Third in a major chord?",
        options: ["3 half steps", "4 half steps", "5 half steps", "2 half steps"],
        correctAnswerIndex: 1,
        explanation: "A major third interval is exactly 4 half steps (semitones) above the root."
      }
    ]
  },

  // --- LEVEL 3: INTERMEDIATE ---
  {
    id: "int-minor-chords",
    level: CourseLevel.INTERMEDIATE,
    title: "Building Minor Chords",
    category: "Theory",
    description: "Understand minor triads, their formula (1 - ♭3 - 5), and how they differ from major.",
    durationMinutes: 15,
    xpReward: 180,
    contentMarkdown: `### The Emotional World of Minor Chords

While major chords sound bright and happy, minor chords are often described as reflective, somber, or sad.

#### The Minor Chord Formula
To create a minor chord, you take a major chord and **lower the third by one half step (semitone)**.
The formula is:
$$\\text{1 - }\\flat\\text{3 - 5}$$

#### C Minor Triad Example
- Major Chord: **C - E - G**
- Lower the middle note (E) by a half-step $\\rightarrow$ **E♭**
- Minor Chord: **C - E♭ - G**

#### Half Step Intervals for Minor Triad
- **Root**
- Go up **3 half steps** (Minor Third) $\\rightarrow$ **E♭**
- Go up **4 more half steps** (Major Third) $\\rightarrow$ **G** (Perfect Fifth from root)

#### Application
Minor chords add beautiful texture and emotional gravity to worship and modern music.`,
    interactiveGoal: {
      type: "chord",
      targetNotes: [60, 63, 67],
      prompt: "Play a C Minor Chord (C - Eb - G) together."
    },
    quiz: [
      {
        question: "How do you turn a major chord into a minor chord?",
        options: [
          "Raise the fifth by one semitone",
          "Lower the third by one semitone",
          "Lower the root by one semitone",
          "Raise the third by one semitone"
        ],
        correctAnswerIndex: 1,
        explanation: "Lowering the third degree by one semitone (♭3) transforms a major triad into a minor triad."
      }
    ]
  },
  {
    id: "int-inversions",
    level: CourseLevel.INTERMEDIATE,
    title: "Chord Inversions & Voice Leading",
    category: "Technique",
    description: "Learn how to flip chords upside down to play smooth chord transitions.",
    durationMinutes: 18,
    xpReward: 200,
    contentMarkdown: `### Playing Smoothly with Inversions

If you play every chord in its standard "Root Position," your hand will jump awkwardly across the keyboard. Inversions solve this by rearranging the notes of a chord.

#### Three Inversion Positions (Triad)
Take **C Major (C - E - G)**:
1. **Root Position**: C is at the bottom.
   - **C - E - G**
2. **First Inversion (6/3)**: Move C to the top. E is now at the bottom.
   - **E - G - C**
3. **Second Inversion (6/4)**: Move E to the top. G is now at the bottom.
   - **G - C - E**

#### Voice Leading Principle
When moving from one chord to another, use inversions to **keep common notes in the same finger** and move other fingers as little as possible.

#### Example: C Major to F Major
- *Bad (jumping)*: Play **C-E-G** then jump to **F-A-C**.
- *Good (voice leading)*: Play C Major in Root Position (**C - E - G**). To play F Major, keep the **C**, and move E up to **F**, and G up to **A**.
  - New shape: **C - F - A** (F Major in 2nd inversion!).
  - Your hand barely had to move!`,
    interactiveGoal: {
      type: "chord",
      targetNotes: [64, 67, 72],
      prompt: "Play C Major in 1st Inversion: E4 - G4 - C5"
    },
    quiz: [
      {
        question: "What is the note order for a C Major chord in Second Inversion?",
        options: [
          "C - E - G",
          "E - G - C",
          "G - C - E",
          "E - C - G"
        ],
        correctAnswerIndex: 2,
        explanation: "Second inversion places the 5th (G) on the bottom, followed by Root (C) and Third (E)."
      }
    ]
  },

  // --- LEVEL 4: UPPER INTERMEDIATE ---
  {
    id: "upint-suspended",
    level: CourseLevel.UPPER_INTERMEDIATE,
    title: "Suspended Chords (Sus2 & Sus4)",
    category: "Theory",
    description: "Create tension and release using sus2 and sus4 chords, the heart of worship ambient sounds.",
    durationMinutes: 15,
    xpReward: 220,
    contentMarkdown: `### The Ambient Sound of Suspended Chords

Suspended chords are extremely common in modern worship and pop music. They sound open, tense, and unresolved, begging to settle back to a standard major or minor chord.

#### What is Suspended?
"Suspended" means we **replace the third** of the chord with either the **second** or the **fourth** scale degree. Because there is no 3rd, the chord is neither major nor minor!

#### 1. Suspended 4 (Sus4)
- Replace the 3rd with the **4th**.
- Formula: **1 - 4 - 5**
- Example: **C sus4** contains **C - F - G**
- Sound: High tension, strongly wants to resolve down to the major third (E).

#### 2. Suspended 2 (Sus2)
- Replace the 3rd with the **2nd**.
- Formula: **1 - 2 - 5**
- Example: **C sus2** contains **C - D - G**
- Sound: Airy, spacious, modern, and beautiful.

#### Worship Application
Worship keyboardists frequently cycle between **I - Isus4 - I** (e.g., C to Csus4 to C) to add movement and shimmer to static verses.`,
    interactiveGoal: {
      type: "chord",
      targetNotes: [60, 65, 67],
      prompt: "Play a Csus4 Chord: C - F - G"
    },
    quiz: [
      {
        question: "Does a standard Suspended 4 chord contain a major or minor third?",
        options: [
          "Major third",
          "Minor third",
          "Neither (the third is replaced by the fourth)",
          "Both simultaneously"
        ],
        correctAnswerIndex: 2,
        explanation: "Suspended chords completely replace the third with another interval (the 4th or 2nd), removing major/minor quality."
      }
    ]
  },

  // --- LEVEL 5: ADVANCED ---
  {
    id: "adv-slash-chords",
    level: CourseLevel.ADVANCED,
    title: "Slash Chords & Bass Voicings",
    category: "Theory",
    description: "Master slash chords (C/E, G/B) to create descending bass lines and rich harmonic paths.",
    durationMinutes: 20,
    xpReward: 250,
    contentMarkdown: `### Elevating Harmony with Slash Chords

Slash chords are written as **[Chord] / [Bass Note]** (e.g., **C/E** or **G/B**).
- The letter **before** the slash is the chord played by your right hand.
- The letter **after** the slash is the single bass note played by your left hand.

#### Why Use Slash Chords?
1. **Stepwise Bass Lines**: Creating a smooth walking bass line.
   - Instead of C $\\rightarrow$ G $\\rightarrow$ Am (bass jumps C $\\rightarrow$ G $\\rightarrow$ A).
   - Play C $\\rightarrow$ **G/B** $\\rightarrow$ Am (bass walks down step-by-step: C $\\rightarrow$ **B** $\\rightarrow$ A). This sounds highly professional!
2. **Inversion Short-hands**: **C/E** is just a C Major chord with E in the bass (First Inversion!).
3. **Suspended Tension**: **F/G** is an F major chord with G in the bass, creating an incredibly rich, modern dominant suspension.

#### Common Worship Progression
$$\\text{C} \\rightarrow \\text{G/B} \\rightarrow \\text{Am} \\rightarrow \\text{C/G} \\rightarrow \\text{F}$$
Notice how the left hand walks down the scale completely smoothly: **C - B - A - G - F**!`,
    interactiveGoal: {
      type: "chord",
      targetNotes: [52, 60, 64, 67], // E2 in bass, C Major in RH
      prompt: "Play C/E: LH plays E2 (MIDI 52), RH plays C Major triad (60, 64, 67)"
    },
    quiz: [
      {
        question: "In the slash chord G/B, what note does your left hand play?",
        options: ["G", "B", "Both G and B", "D"],
        correctAnswerIndex: 1,
        explanation: "In slash chords, the note after the slash (B) is played as the single bass note by the left hand."
      }
    ]
  },

  // --- LEVEL 6: EXPERT ---
  {
    id: "exp-passing-chords",
    level: CourseLevel.EXPERT,
    title: "Passing Chords & Gospel Voicings",
    category: "Performance",
    description: "Learn secondary dominants and diminished passing chords to bridge key changes.",
    durationMinutes: 22,
    xpReward: 300,
    contentMarkdown: `### The Secrets of Gospel & Advanced Keyboard Chords

Expert musicians do not just play chord to chord; they use transitional steps called **passing chords** to create momentum and dramatic arrivals.

#### 1. Diminished Passing Chords
To move from the IV chord to the V chord, slide a diminished chord in between.
- Example in C Major:
  - IV Chord: **F Major** (F - A - C)
  - V Chord: **G Major** (G - B - D)
  - Passing Chord: **F# diminished 7** (F# - A - C - Eb)
  - Flow: **F** $\\rightarrow$ **F#dim7** $\\rightarrow$ **G** (Bass rises chromatic: F $\\rightarrow$ F# $\\rightarrow$ G)

#### 2. Secondary Dominants
A secondary dominant is the 'V' (dominant seventh) chord of the chord you are heading to.
- If you are heading to **Am** (the vi chord), play **E7** (the V of Am) right before it. This adds an immediate jazz/gospel spice!

#### 3. Two-Handed Gospel Voicings
Stacking open fourths or thirds across both hands creates a giant, airy, professional resonance that fills the sanctuary.`,
    quiz: [
      {
        question: "What chromatic bass note bridges the gap between F (IV) and G (V)?",
        options: ["E", "F#", "G#", "Bb"],
        correctAnswerIndex: 1,
        explanation: "F# creates a half-step bridge between F and G, typically voiced as an F# diminished 7 chord."
      }
    ]
  },

  // --- LEVEL 7: WORSHIP KEYBOARD MASTERY ---
  {
    id: "worship-pad-layer",
    level: CourseLevel.WORSHIP_MASTERY,
    title: "Ambient Pad Layering & Expression",
    category: "Performance",
    description: "Master the art of ambient worship textures, volume swell pedal control, and split synth layering.",
    durationMinutes: 25,
    xpReward: 400,
    contentMarkdown: `### The Summit of Worship Keyboard Artistry

In modern worship keyboard playing (e.g., Hillsong, Bethel, Elevation), your role is often to create a "sonic atmosphere" rather than just playing raw notes.

#### 1. Ambient Pads
An ambient pad is a warm, synthesizer sound with slow attack and long release. It acts as glue under the band.
- **The Drone Technique**: Keeping a root and fifth (e.g., C and G) gently sustained in your left hand while the right hand moves chords. This maintains a continuous, spiritual atmosphere.

#### 2. Split Keyboard Layouts
Configure your keyboard:
- **Left Hand**: Soft warm pad + sub-bass synth.
- **Right Hand**: Felt piano + delicate bell-like shimmer.

#### 3. Dynamic Swells
Use your foot expression pedal (or modulation wheel) to swell the synth pad volume during choruses and dial it back during intimate prayer moments.

#### 4. The Power of Simplicity
Sometimes, playing a single, repeating, high-register octave note with a delayed delay effect is more impactful than playing full chords. Space and silence are musical choices.`,
    quiz: [
      {
        question: "What is the primary role of an 'ambient pad' in worship music?",
        options: [
          "To play fast, energetic drum solos",
          "To provide a warm, sustained sonic glue under the band",
          "To play loud, aggressive heavy-metal leads",
          "To replicate acoustic brass instruments"
        ],
        correctAnswerIndex: 1,
        explanation: "Pads provide a lush, spiritual background texture that fills out the frequency spectrum and supports smooth transitions."
      }
    ]
  }
];

export const SCALES: ScaleDefinition[] = [
  {
    name: "C Major",
    type: "Major",
    root: "C",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["C", "D", "E", "F", "G", "A", "B", "C"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "No sharps or flats",
    circleOfFifthsPos: 0,
    description: "The primary learning scale. It contains only white keys. Bright, happy, and fully open.",
    worshipApplication: "Extremely common in worship songs like 'Goodness of God' or '10,000 Reasons' (originally G but often transposed to C for beginners).",
    exampleSongs: [
      "Goodness of God (Bethel Worship)",
      "10,000 Reasons (Matt Redman)",
      "Who You Say I Am (Hillsong)",
      "Amazing Grace (John Newton)",
      "How Great Is Our God (Chris Tomlin - Transposed)",
      "In Christ Alone (Transposed)",
      "Cornerstone (Hillsong - Transposed)",
      "Build My Life (Housefires - Transposed)",
      "Lord I Need You (Matt Maher - Transposed)",
      "Holy Spirit (Francesca Battistelli)"
    ],
    practiceSongs: [
      {
            "title": "Goodness of God (Bethel Worship)",
            "chords": "C, F, G, Am, C/E",
            "notes": "Practise playing the verse starting on C, then moving smoothly to F and G. Keep the right hand C triad close to root position.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons (Matt Redman)",
            "chords": "F, C, G, Am, C/E",
            "notes": "Chorus starts on the IV chord (F). Focus on moving to C and G/B with smooth thumb voice leading.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Who You Say I Am (Hillsong)",
            "chords": "C, Am, G, F",
            "notes": "Verse uses stable C and Am chords. Focus on the simple melody using scale degrees 1, 3, 5.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Amazing Grace (John Newton)",
            "chords": "C, F, C, G, Am",
            "notes": "Classic 3/4 time signature hymn. Excellent for practicing simple C major primary triad transitions.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "How Great Is Our God (Chris Tomlin)",
            "chords": "C, Am7, F, G",
            "notes": "Great practice for the basic I - vi - IV - V progression. Play with a simple steady quarter note rhythm.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "In Christ Alone (Transposed)",
            "chords": "C, F, G, Am, C/E",
            "notes": "Practice the syncopated rhythm. The verse uses simple scale melodies moving step-by-step.",
            "tempo": 68,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Hillsong - Transposed)",
            "chords": "C, F, G, Am, G/B",
            "notes": "Features a dramatic transition from Am to G to F in the bridge. Keep left hand octave solid on roots.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Build My Life (Housefires - Transposed)",
            "chords": "C, F, G, Am",
            "notes": "The melody is highly pentatonic, revolving around scale degrees C, D, E, G, and A.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Matt Maher - Transposed)",
            "chords": "C, F, G, Am, G/B",
            "notes": "Excellent for practicing the G/B passing chord resolving down to Am.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Holy Spirit (Francesca Battistelli)",
            "chords": "C, F, Am, G",
            "notes": "Very simple chord pattern. Focus on creating an ambient pad texture with gentle right hand arpeggios.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      }
]
  },
  {
    name: "Db Major",
    type: "Major",
    root: "Db",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C", "Db"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [2, 3, 1, 2, 3, 4, 1, 2],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "5 Flats (Bb, Eb, Ab, Db, Gb)",
    circleOfFifthsPos: -5,
    description: "A beautiful flat key, very rich and smooth. Uses mostly black keys.",
    worshipApplication: "Highly favored in gospel keyboard circles for its deep, resonant bass and warm chord spacing.",
    exampleSongs: [
      "Amazing Grace (My Chains Are Gone) (transposed)",
      "What A Beautiful Name (Hillsong - Transposed)",
      "Take Me to the King (Tamela Mann)",
      "Every Praise (Hezekiah Walker)",
      "Total Praise (Richard Smallwood)",
      "How Great Is Our God (Gospel Key)",
      "Break Every Chain (Jesus Culture - Transposed)",
      "I Need Thee Every Hour (Gospel arrangement)",
      "Gospel Medley/Congregational Walks in Db",
      "Holy Is the Lord (Chris Tomlin - Transposed)"
    ],
    practiceSongs: [
      {
            "title": "Amazing Grace (My Chains Are Gone) (transposed)",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "In Db Major (5 flats). Great practice for landing the black keys smoothly without rushing.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Hillsong - Transposed)",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "Very standard transposed key for female lead singers. Focus on smooth Db to Gb transitions.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Take Me to the King (Tamela Mann)",
            "chords": "Db, Gb, Ab, Bbm, Ebm",
            "notes": "Powerful gospel ballad. Employs thick, lush Db Major chord extensions and flat key gospel walks.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Every Praise (Hezekiah Walker)",
            "chords": "Db, Bbm, Gb, Ab",
            "notes": "Upbeat congregational song. Practice moving between Db and Bbm with a steady rhythmic pulse.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Total Praise (Richard Smallwood)",
            "chords": "Db, Gb, Ab, Bbm, Ebm, F7",
            "notes": "One of the absolute pinnacles of Gospel choral harmony. Employs the F7 to Bbm cadence.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God (Gospel Key)",
            "chords": "Db, Bbm7, Gb, Ab",
            "notes": "Practice adding the Bb bass note under Db Major right-hand triads to create a modern Db/Bb (Bbm7).",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Break Every Chain (Jesus Culture - Transposed)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "A 4-chord looping progression starting on vi (Bbm). Excellent for muscle memory of Db Major's 5 flats.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Need Thee Every Hour (Gospel arrangement)",
            "chords": "Db, Gb, Ab, Bbm, Ebm7",
            "notes": "Practice slow hymn-style rubato playing. Feel the warmth of the perfect fifth interval (Db-Ab) in your left hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gospel Medley/Congregational Walks in Db",
            "chords": "Db, Db/F, Gb, Ab, Adim",
            "notes": "Practice the classic walk-up: I - I/3 - IV - V. Perfect for learning gospel bass-line flow in Db.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Is the Lord (Chris Tomlin - Transposed)",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "Energetic worship. Work on keeping the right-hand Db chord high while the left hand punches the root Db-Ab octaves.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "D Major",
    type: "Major",
    root: "D",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["D", "E", "F#", "G", "A", "B", "C#", "D"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "2 Sharps (F#, C#)",
    circleOfFifthsPos: 2,
    description: "Bright and energetic. The two sharps sit very naturally under the fingers.",
    worshipApplication: "Extremely common key for upbeat or guitar-driven worship songs such as 'Build My Life' and 'Hosanna'.",
    exampleSongs: [
      "Build My Life (Housefires)",
      "Hosanna (Hillsong)",
      "Joy to the World (Hymn)",
      "How Great Is Our God (Original D)",
      "Great Are You Lord (All Sons & Daughters - Transposed)",
      "Goodness of God (Bethel - Transposed to D)",
      "Holy Forever (Chris Tomlin - Transposed)",
      "Shout to the Lord (Darlene Zschech - Transposed)",
      "Living Hope (Phil Wickham - Transposed)",
      "King of Kings (Hillsong)"
    ],
    practiceSongs: [
      {
            "title": "Build My Life (Housefires)",
            "chords": "D, G, A, Bm",
            "notes": "Written originally in D. Standard acoustic tempo. Use Dsus4 to add sparkle to your D Major triads.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Hosanna (Hillsong)",
            "chords": "Bm, F#m, G, A",
            "notes": "Features the melancholic minor chords (ii, iii, vi) of D Major. Beautiful arpeggio patterns on G and A.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Joy to the World (Hymn)",
            "chords": "D, G, A, Bm, A7",
            "notes": "A direct descending D major scale in the first line! Perfect for training your scale run agility.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God (Original D)",
            "chords": "D, Bm7, G, A",
            "notes": "Focus on the steady rhythmic hand-separation. Play D in left hand and a sweet Dadd9 in right hand.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Great Are You Lord (All Sons & Daughters - Transposed)",
            "chords": "G, Bm, A",
            "notes": "Written in a soaring 6/8 time signature. Practice the driving pulse: G (IV) - Bm (vi) - A (V).",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Bethel - Transposed to D)",
            "chords": "D, G, A, Bm, D/F#",
            "notes": "Focus on the D/F# passing chord in the verse. Smooth voice leading to G is essential.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Holy Forever (Chris Tomlin - Transposed)",
            "chords": "D, G, A, Bm",
            "notes": "Soaring modern chorus. Excellent practice for holding down the perfect fifth intervals in both hands.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Shout to the Lord (Darlene Zschech - Transposed)",
            "chords": "D, A, Bm, G, Asus4",
            "notes": "Iconic chorus. Focus on the Bm to G transition. Lean into the Dsus4 resolution.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Living Hope (Phil Wickham - Transposed)",
            "chords": "D, G, A, Bm",
            "notes": "Triumphant anthem. Standard D-G-A patterns. Focus on the driving acoustic-piano rhythm.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "King of Kings (Hillsong)",
            "chords": "D, G, A, Bm, D/F#",
            "notes": "Traditional-style hymn cadence. Focus on stepping up from D to D/F# to G smoothly.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Eb Major",
    type: "Major",
    root: "Eb",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["Eb", "F", "G", "Ab", "Bb", "C", "D", "Eb"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [3, 1, 2, 3, 4, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "3 Flats (Bb, Eb, Ab)",
    circleOfFifthsPos: -3,
    description: "Warm, majestic, and full of classical presence.",
    worshipApplication: "A majestic singing key. Perfect for powerful hymns and modern ballads such as 'Amazing Grace (My Chains Are Gone)'.",
    exampleSongs: [
      "Amazing Grace - My Chains Are Gone (Chris Tomlin)",
      "Praise (Elevation Worship - Eb Major)",
      "How Great Thou Art (Hymn)",
      "Great Are You Lord (All Sons & Daughters)",
      "Blessed Assurance (Hymn)",
      "No Longer Slaves (Bethel - Transposed)",
      "This Is Amazing Grace (Phil Wickham - Transposed)",
      "Way Maker (Sinach - Transposed)",
      "Holy, Holy, Holy (Hymn)",
      "Come Thou Fount of Every Blessing (Traditional)"
    ],
    practiceSongs: [
      {
            "title": "Amazing Grace - My Chains Are Gone (Chris Tomlin)",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Classic arrangement in Eb Major (3 flats). Gives a warm, massive vocal cushion.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Praise (Elevation Worship - Eb Major)",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Upbeat, energetic praise anthem. Keeps a high tempo; practice rapid Eb to Ab major transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Thou Art (Hymn)",
            "chords": "Eb, Ab, Eb, Bb7",
            "notes": "The definitive key for this majestic hymn. Keep left-hand octaves deep and resonant.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Great Are You Lord (All Sons & Daughters)",
            "chords": "Ab, Cm, Bb",
            "notes": "In Eb Major, the progression IV - vi - V uses Ab, Cm, and Bb. Sounds incredibly deep and emotional.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Blessed Assurance (Hymn)",
            "chords": "Eb, Ab, Eb, Bb, Cm",
            "notes": "Traditional 9/8 time signature. Focus on swaying triplets and clean right-hand Eb triads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "No Longer Slaves (Bethel - Transposed)",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Soaring chorus. Use Eb Major pentatonic notes in your right hand to improvise warm melodic fills.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "This Is Amazing Grace (Phil Wickham - Transposed)",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Focus on the syncopated driving rhythm. Keep right-hand chord voicings tight and close together.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Way Maker (Sinach - Transposed)",
            "chords": "Ab, Eb, Bb, Cm",
            "notes": "Simple 4-chord repetitive progression. Focus on keeping a steady ambient pad vibe under your playing.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy, Holy, Holy (Hymn)",
            "chords": "Eb, Cm, Bb, Ab",
            "notes": "Majestic hymn. Practice the slow, clean chord progression with strong leading-tone melodies.",
            "tempo": 80,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Come Thou Fount of Every Blessing (Traditional)",
            "chords": "Eb, Bb, Ab, Eb",
            "notes": "Practice rolling your left-hand Eb octaves to simulate a warm acoustic string accompaniment.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      }
]
  },
  {
    name: "E Major",
    type: "Major",
    root: "E",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["E", "F#", "G#", "A", "B", "C#", "D#", "E"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "4 Sharps (F#, C#, G#, D#)",
    circleOfFifthsPos: 4,
    description: "Very brilliant and resonant. Uses four sharps, giving a highly energetic feel.",
    worshipApplication: "Commonly paired with guitar-heavy arrangements. Songs include 'One Thing Remains' and Hillsong's 'Alive'.",
    exampleSongs: [
      "One Thing Remains (Bethel)",
      "Alive (Hillsong Young & Free)",
      "Behold Him (Paul Baloche)",
      "Oceans (Where Feet May Fail) (Hillsong - Bridge Section in E)",
      "Stronger (Hillsong)",
      "Your Grace Is Enough (Chris Tomlin)",
      "Forever (Chris Tomlin)",
      "Praise Adonai (Paul Wilbur)",
      "Resurrecting (Elevation Worship - Transposed)",
      "Fierce (Jesus Culture)"
    ],
    practiceSongs: [
      {
            "title": "One Thing Remains (Bethel)",
            "chords": "C#m, A, E, B",
            "notes": "Standard progression in E major (4 sharps). Loop C#m - A - E - B to master this popular pattern.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Alive (Hillsong Young & Free)",
            "chords": "E, B, C#m, A",
            "notes": "High-energy dance tempo. Keep right-hand triads crisp, staccato, and strictly on beat.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Behold Him (Paul Baloche)",
            "chords": "E, A, B, C#m",
            "notes": "Beautiful worship ballad. Focus on the suspended 4th on B (Bsus4) resolving back to B Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Oceans (Where Feet May Fail) (Hillsong - Bridge Section in E)",
            "chords": "A, E, B, F#m",
            "notes": "The majestic bridge of Oceans transitions to the relative E Major scale, repeating A - E - B - F#m.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Stronger (Hillsong)",
            "chords": "C#m, A, E, B",
            "notes": "Focus on the dramatic entrance of the bridge. Use E Major scale steps to fill the gaps between phrases.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Your Grace Is Enough (Chris Tomlin)",
            "chords": "E, E/G#, A, B",
            "notes": "Upbeat driving progression. Focus on the E/G# passing chord; play E in right hand, G# in left.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Forever (Chris Tomlin)",
            "chords": "E, A, B, C#m",
            "notes": "Great practice for energetic hand-separation. Let the right hand carry the bright E major triads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise Adonai (Paul Wilbur)",
            "chords": "E, C#m, A, B",
            "notes": "Minor-feeling verse resolving to triumphant major chorus. Focus on the clean transitions with 4 sharps.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Resurrecting (Elevation Worship - Transposed)",
            "chords": "E, A, B, C#m",
            "notes": "Slow, atmospheric builder. Focus on creating deep, swelling left-hand octave basslines.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Fierce (Jesus Culture)",
            "chords": "A, C#m, B, E",
            "notes": "Looping synth-pop progression. Practice the clean, sparkling right-hand E major pentatonic leads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F Major",
    type: "Major",
    root: "F",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["F", "G", "A", "Bb", "C", "D", "E", "F"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 4, 1, 2, 3, 4],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "1 Flat (Bb)",
    circleOfFifthsPos: -1,
    description: "Introduces Bb. Note that the Right Hand fingering changes here to avoid putting the thumb on a black key!",
    worshipApplication: "A warm key, excellent for strings and vocal leads. Ideal for solemn, powerful hymns.",
    exampleSongs: [
      "In Christ Alone (Kristian Stanfill)",
      "How Deep the Father's Love for Us (Selah)",
      "Holy Forever (Chris Tomlin - F Major)",
      "Gratitude (Brandon Lake - Transposed to F)",
      "Lord I Offer My Life to You (Don Moen)",
      "Shout to the Lord (Darlene Zschech - F Major)",
      "Great Is Thy Faithfulness (Traditional F)",
      "Turn Your Eyes Upon Jesus (Traditional)",
      "Because He Lives (Traditional F)",
      "O Worship the King (Hymn)"
    ],
    practiceSongs: [
      {
            "title": "In Christ Alone (Kristian Stanfill)",
            "chords": "F, Bb, C, Dm, F/A",
            "notes": "Common key for standard male-vocal leads. Practice the F/A passing chord (F triad over A bass note).",
            "tempo": 68,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "How Deep the Father's Love for Us (Selah)",
            "chords": "F, Bb, C, Dm",
            "notes": "Acoustic 3/4 time signature. Focus on smooth, step-wise melody notes of the F scale.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Forever (Chris Tomlin - F Major)",
            "chords": "F, Bb, C, Dm",
            "notes": "Triumphant modern anthem. Practice transitioning from Bb to C to Dm with smooth voice-leading.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gratitude (Brandon Lake - Transposed to F)",
            "chords": "F, Bb, C, Dm",
            "notes": "Simple, delicate verse progression. Practice playing quiet, rolling F Major arpeggios.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Offer My Life to You (Don Moen)",
            "chords": "F, Bb, C, Dm, Gm",
            "notes": "Classic 90s worship. Excellent for practicing the Gm (ii) chord in F Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Shout to the Lord (Darlene Zschech - F Major)",
            "chords": "F, C, Dm, Bb, Csus",
            "notes": "Practice the soaring chorus transposed to F Major. Keeps the highest melody note (D) highly singable.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Is Thy Faithfulness (Traditional F)",
            "chords": "F, Bb, C, Dm, G7",
            "notes": "Classic hymn. Focus on the beautiful secondary dominant G7 chord resolving to C Major.",
            "tempo": 84,
            "timeSignature": "3/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Turn Your Eyes Upon Jesus (Traditional)",
            "chords": "F, C, Bb, Dm",
            "notes": "Practice slow, expressive 3/4 phrasing. Let each chord swell with the pedal.",
            "tempo": 78,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Because He Lives (Traditional F)",
            "chords": "F, Bb, C, F7",
            "notes": "Classic gospel hymn. Focus on the transition to the Bb chord on the chorus.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "O Worship the King (Hymn)",
            "chords": "F, C, Bb, F",
            "notes": "Stately 3/4 anthem. Focus on keeping a steady marching tempo with strong left-hand roots.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      }
]
  },
  {
    name: "F# Major",
    type: "Major",
    root: "F#",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["F#", "G#", "A#", "B", "C#", "D#", "E#", "F#"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [2, 3, 4, 1, 2, 3, 1, 2],
      leftHand: [4, 3, 2, 1, 3, 2, 1, 4]
    },
    keySignature: "6 Sharps (F#, C#, G#, D#, A#, E#)",
    circleOfFifthsPos: 6,
    description: "A bright, beautiful black-key scale with a brilliant concert tone.",
    worshipApplication: "Excellent for synthesizer pads and high leads, giving a modern, premium edge.",
    exampleSongs: [
      "Holy Forever (Chris Tomlin - Original Key F#)",
      "Gratitude (Brandon Lake - Transposed)",
      "Take Me to the King (Tamela Mann - Alternate Key)",
      "What A Beautiful Name (Hillsong - High Key)",
      "No Longer Slaves (Bethel - F#)",
      "Goodness of God (Bethel - F#)",
      "Here I Am to Worship (Tim Hughes - Transposed)",
      "Break Every Chain (Gospel Key F#)",
      "Made A Way (Travis Greene)",
      "Worthy Is the Lamb (Hillsong)"
    ],
    practiceSongs: [
      {
            "title": "Holy Forever (Chris Tomlin - Original Key F#)",
            "chords": "F#, B, C#, D#m",
            "notes": "Original key! Employs F# Major (6 sharps). Focus on navigating the black keys cleanly.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gratitude (Brandon Lake - Transposed)",
            "chords": "F#, B, C#, D#m",
            "notes": "Very common key for this acoustic ballad. Focus on the delicate B to F# transition.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Take Me to the King (Tamela Mann - Alternate Key)",
            "chords": "F#, B, C#, D#m, G#m",
            "notes": "Rich black-key structures. Great practice for modern urban gospel piano.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "What A Beautiful Name (Hillsong - High Key)",
            "chords": "F#, B, C#, D#m",
            "notes": "High key for soaring vocals. Work on keeping the right hand tight around the F# root triad.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "No Longer Slaves (Bethel - F#)",
            "chords": "F#, B, C#, D#m",
            "notes": "Focus on the major pentatonic scale of F# for warm, melodic spontaneous filler notes.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Bethel - F#)",
            "chords": "F#, B, C#, D#m, F#/A#",
            "notes": "Focus on the F#/A# passing chord. Play F# major triad in right hand, A# in the left hand.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Here I Am to Worship (Tim Hughes - Transposed)",
            "chords": "F#, C#, D#m, B",
            "notes": "Simple looping progression. Work on holding down the F# root firmly in left hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Break Every Chain (Gospel Key F#)",
            "chords": "D#m, B, F#, C#",
            "notes": "Practice looping the vi - IV - I - V pattern on the flat/sharp keys with strict timing.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Made A Way (Travis Greene)",
            "chords": "F#, B, C#, D#m, G#m7",
            "notes": "Powerful gospel ballad. Focus on the lush G#m7 (ii) and D#m (vi) passing chords.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Worthy Is the Lamb (Hillsong)",
            "chords": "F#, B, C#, D#m, G#m",
            "notes": "Practice the slow, majestic entry of the chorus with clean, resonant F# octave drones.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G Major",
    type: "Major",
    root: "G",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["G", "A", "B", "C", "D", "E", "F#", "G"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "1 Sharp (F#)",
    circleOfFifthsPos: 1,
    description: "Introduces your first black key: F sharp. Symmetrical fingering makes it highly approachable.",
    worshipApplication: "G Major is a very comfortable singing key for congregations. Songs include 'How Great Is Our God' and 'Great Are You Lord'.",
    exampleSongs: [
      "How Great Is Our God (Chris Tomlin)",
      "Great Are You Lord (All Sons & Daughters - G Major)",
      "Graves Into Gardens (Elevation Worship - G Major)",
      "Goodness of God (Bethel - Transposed)",
      "10,000 Reasons (Matt Redman - G Major)",
      "Cornerstone (Hillsong - G Major)",
      "Reckless Love (Cory Asbury - Relative Major)",
      "Amazing Grace (My Chains Are Gone - G Major)",
      "Come Now Is the Time to Worship (Brian Doerksen)",
      "Everlasting God (Lincoln Brewster)"
    ],
    practiceSongs: [
      {
            "title": "How Great Is Our God (Chris Tomlin)",
            "chords": "G, Em7, C, D",
            "notes": "Classic original key. Practice the basic G - Em7 - C - D pattern with steady rhythm.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Great Are You Lord (All Sons & Daughters - G Major)",
            "chords": "C, Em, D",
            "notes": "Original key! 6/8 meter. Focus on the heavy pulse of C (IV) and Em (vi) chords.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Graves Into Gardens (Elevation Worship - G Major)",
            "chords": "G, C, Em, D, G/B",
            "notes": "Written originally in B but widely played in G. Focus on the bouncy 6/8 groove.",
            "tempo": 70,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Bethel - Transposed)",
            "chords": "G, C, D, Em, G/B",
            "notes": "Excellent practice for the G/B passing chord resolving down to C Major.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons (Matt Redman - G Major)",
            "chords": "C, G, D, Em",
            "notes": "Original key! Focus on starting the chorus on the C (IV) chord with bright voicings.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Hillsong - G Major)",
            "chords": "G, C, D, Em",
            "notes": "Perfect key for congregations. Practice the dramatic bridge progression: Em - C - D.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Reckless Love (Cory Asbury - Relative Major)",
            "chords": "Em, C, G, D",
            "notes": "Looping 6/8 progression starting on the relative minor (Em). Focus on the dynamic builds.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace (My Chains Are Gone - G Major)",
            "chords": "G, C, D, Em",
            "notes": "Great practice for simple acoustic-style piano accompaniment in G Major.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Come Now Is the Time to Worship (Brian Doerksen)",
            "chords": "G, C, D, Am",
            "notes": "Focus on the transition to the Am chord on the bridge. Keep the groove steady.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Everlasting God (Lincoln Brewster)",
            "chords": "G, C, G, D, Am",
            "notes": "Upbeat driving tempo. Focus on solid left-hand octave coordination with right-hand chords.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Ab Major",
    type: "Major",
    root: "Ab",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["Ab", "Bb", "C", "Db", "Eb", "F", "G", "Ab"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [3, 4, 1, 2, 3, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "4 Flats (Bb, Eb, Ab, Db)",
    circleOfFifthsPos: -4,
    description: "Rich, warm, and highly expressive. Smooth transitions on the black keys.",
    worshipApplication: "Commonly used for deep worship songs and piano-led emotional moments.",
    exampleSongs: [
      "Amazing Grace (Traditional Ab)",
      "How Great Thou Art (Traditional Ab)",
      "Perfect Peace (Laura Story)",
      "Worthy (Elevation Worship)",
      "Blessed Assurance (Classical Key)",
      "I Surrender All (Hymn in Ab)",
      "Praise Him! Praise Him! (Hymn)",
      "Tis So Sweet to Trust in Jesus (Traditional Ab)",
      "Great Is Thy Faithfulness (Transposed to Ab)",
      "Cornerstone (Transposed)"
    ],
    practiceSongs: [
      {
            "title": "Amazing Grace (Traditional Ab)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "The classic hymnal key for Amazing Grace (4 flats). Practice soft, beautiful block-chord structures.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "How Great Thou Art (Traditional Ab)",
            "chords": "Ab, Db, Ab, Eb7",
            "notes": "Traditional key. Focus on the majestic chorus build, keeping the Ab-Eb perfect fifths solid.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Perfect Peace (Laura Story)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Gentle worship ballad. Focus on slow, reflective voice-leading among the flat key triads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Worthy (Elevation Worship)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Atmospheric build. Practice improvising right-hand melodies using the Ab Major scale notes.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Blessed Assurance (Classical Key)",
            "chords": "Ab, Db, Ab, Eb, Fm",
            "notes": "A massive, sweeping hymn key. Use simple rolling triplets in the left hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Surrender All (Hymn in Ab)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Focus on clean, reverent phrasing. The melody lies beautifully within the Ab Major scale steps.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise Him! Praise Him! (Hymn)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Upbeat, classic hymnal pattern. Keep right-hand Ab triads high and light.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tis So Sweet to Trust in Jesus (Traditional Ab)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Practice the gentle, swaying melody. Lean into the Eb to Ab resolution.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Is Thy Faithfulness (Transposed to Ab)",
            "chords": "Ab, Db, Eb, Fm, Bb7",
            "notes": "Focus on the secondary dominant Bb7 (V/V) chord leading into the Eb (V) chord.",
            "tempo": 84,
            "timeSignature": "3/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone (Transposed)",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Very comfortable key for female vocalists. Focus on the Bdim/Fm gospel-style transitions.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "A Major",
    type: "Major",
    root: "A",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["A", "B", "C#", "D", "E", "F#", "G#", "A"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "3 Sharps (F#, C#, G#)",
    circleOfFifthsPos: 3,
    description: "Luminous, resonant, and happy. Perfect for fast-paced melodies.",
    worshipApplication: "Very popular with acoustic bands. Standard key for 'What A Beautiful Name'.",
    exampleSongs: [
      "What A Beautiful Name (Hillsong - Original Key A)",
      "Lord I Need You (Matt Maher)",
      "Grace to Grace (Hillsong)",
      "Raise a Hallelujah (Bethel - Original Key A)",
      "This Is Amazing Grace (Phil Wickham - Transposed)",
      "Whom Shall I Fear (Chris Tomlin)",
      "Build My Life (Transposed to A)",
      "Jesus Messiah (Chris Tomlin)",
      "O Praise the Name (Anástasis) (Hillsong)",
      "Hosanna (Praise Is Rising) (Paul Baloche)"
    ],
    practiceSongs: [
      {
            "title": "What A Beautiful Name (Hillsong - Original Key A)",
            "chords": "A, D, E, F#m",
            "notes": "Original key! Employs A Major (3 sharps). Focus on clean F#m (vi) to D (IV) chord changes.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Matt Maher)",
            "chords": "A, D, E, F#m, A/C#",
            "notes": "Focus on the beautiful A/C# passing chord in the verse. Play A in right hand, C# in left.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Grace to Grace (Hillsong)",
            "chords": "A, D, E, F#m",
            "notes": "Atmospheric, slow ballad. Focus on swelling the left-hand octaves on the chorus.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Raise a Hallelujah (Bethel - Original Key A)",
            "chords": "A, D, E, F#m",
            "notes": "Upbeat, high-energy declaration song. Practice driving, rhythmic right-hand quarter notes.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "This Is Amazing Grace (Phil Wickham - Transposed)",
            "chords": "A, D, E, F#m",
            "notes": "Upbeat key. Keep right-hand A triads tight and rhythmic.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Whom Shall I Fear (Chris Tomlin)",
            "chords": "A, D, E, F#m",
            "notes": "Focus on the bridge section, shifting dynamically from F#m to D to E.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Build My Life (Transposed to A)",
            "chords": "A, D, E, F#m",
            "notes": "Highly singable key. Use Asus2 to add a modern, floating worship character.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Jesus Messiah (Chris Tomlin)",
            "chords": "A, D, E, F#m",
            "notes": "Focus on the solid I - ii - IV - V progression. Play with a comfortable, steady beat.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Praise the Name (Anástasis) (Hillsong)",
            "chords": "A, D, E, F#m, A/C#",
            "notes": "Majestic modern hymn. Practice stepping up the bass line from A to A/C# to D.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Hosanna (Praise Is Rising) (Paul Baloche)",
            "chords": "A, D, E, F#m",
            "notes": "Upbeat praise driver. Focus on crisp, clean rhythmic hits on the right-hand chords.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Bb Major",
    type: "Major",
    root: "Bb",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["Bb", "C", "D", "Eb", "F", "G", "A", "Bb"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [2, 1, 2, 3, 1, 2, 3, 4],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "2 Flats (Bb, Eb)",
    circleOfFifthsPos: -2,
    description: "Warm, open, and robust. Extremely common in pop and classical arrangements.",
    worshipApplication: "Great for deep vocal ballads. Notable worship song 'Way Maker' is written in Bb Major.",
    exampleSongs: [
      "Way Maker (Sinach - Original Key Bb)",
      "How Great Thou Art (Traditional Bb)",
      "Ever Be (Bethel)",
      "Praise (Elevation Worship - Original Key Bb)",
      "No Longer Slaves (Bethel - Bb)",
      "Goodness of God (Bb version)",
      "Worthy Is the Lamb (Hillsong - Bb)",
      "To God Be the Glory (Hymn)",
      "Crown Him with Many Crowns (Hymn)",
      "Softly and Tenderly (Hymn)"
    ],
    practiceSongs: [
      {
            "title": "Way Maker (Sinach - Original Key Bb)",
            "chords": "Eb, Bb, F, Gm",
            "notes": "Original key! A continuous loop of IV - I - V - vi. Work on keeping the pulse absolutely steady.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Thou Art (Traditional Bb)",
            "chords": "Bb, Eb, Bb, F7",
            "notes": "Stately congregational key (2 flats). Focus on deep, majestic bass octaves in your left hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Ever Be (Bethel)",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Flowing worship ballad. Practice the smooth voice-leading from Eb to Bb to F.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise (Elevation Worship - Original Key Bb)",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Original key! Upbeat praise driver. Work on rapid hand-to-hand chord transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "No Longer Slaves (Bethel - Bb)",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Focus on the bridge. Improvise beautiful, fluid pentatonic melodies in Bb.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Bb version)",
            "chords": "Bb, Eb, F, Gm, Bb/D",
            "notes": "Great key for mid-range vocals. Practice the Bb/D passing chord resolving to Eb.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Worthy Is the Lamb (Hillsong - Bb)",
            "chords": "Bb, Eb, F, Gm, Cm",
            "notes": "Practice the slow, reverent verse build, leading into the majestic Cm (ii) to F (V) chorus setup.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "To God Be the Glory (Hymn)",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Stately 3/4 traditional anthem. Practice clean, classical block chords.",
            "tempo": 92,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Crown Him with Many Crowns (Hymn)",
            "chords": "Bb, Eb, F, C7",
            "notes": "Focus on the bright secondary dominant C7 chord leading to the F major chord.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Softly and Tenderly (Hymn)",
            "chords": "Bb, Eb, F, Bb",
            "notes": "Practice slow, expressive, rubato style playing. Let the melody sing out in your right hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      }
]
  },
  {
    name: "B Major",
    type: "Major",
    root: "B",
    intervals: [0, 2, 4, 5, 7, 9, 11, 12],
    notes: ["B", "C#", "D#", "E", "F#", "G#", "A#", "B"],
    formula: "W - W - H - W - W - W - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [4, 3, 2, 1, 3, 2, 1, 4]
    },
    keySignature: "5 Sharps (F#, C#, G#, D#, A#)",
    circleOfFifthsPos: 5,
    description: "Crisp and brilliant, uses all five black keys. Great practice for finger dexterity.",
    worshipApplication: "Common in upbeat, modern assemblies such as 'This Is Amazing Grace'.",
    exampleSongs: [
      "This Is Amazing Grace (Phil Wickham - Original Key B)",
      "Glorious Day (Passion - Original Key B)",
      "Miracles (Jesus Culture)",
      "Lion and the Lamb (Bethel - Original B)",
      "Tremble (Bethel - B Major Chorus)",
      "Here As In Heaven (Elevation Worship - Transposed)",
      "Living Hope (Phil Wickham - Original B)",
      "Do It Again (Elevation Worship - B Major Version)",
      "Fierce (Jesus Culture - Original B)",
      "Our God (Chris Tomlin - Original B)"
    ],
    practiceSongs: [
      {
            "title": "This Is Amazing Grace (Phil Wickham - Original Key B)",
            "chords": "B, E, F#, G#m",
            "notes": "Original key! Written with 5 sharps. Work on keeping your fingers curved on the black keys.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Glorious Day (Passion - Original Key B)",
            "chords": "B, E, F#, G#m",
            "notes": "Upbeat driving rock. Practice punching the B and E chords with solid energy.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Miracles (Jesus Culture)",
            "chords": "B, E, F#, G#m",
            "notes": "Slow, atmospheric, and powerful. Focus on smooth, ambient pad chord transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lion and the Lamb (Bethel - Original B)",
            "chords": "B, E, F#, G#m",
            "notes": "Original key! High energy driving rock. Practice keeping a solid rhythmic pulse.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble (Bethel - B Major Chorus)",
            "chords": "G#m, E, B, F#",
            "notes": "Focus on the huge chorus build on the B Major triad. Swell with the pedal.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Here As In Heaven (Elevation Worship - Transposed)",
            "chords": "B, E, F#, G#m",
            "notes": "Deeply atmospheric. Practice sliding your right hand fingers smoothly across the black keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Living Hope (Phil Wickham - Original B)",
            "chords": "B, E, F#, G#m",
            "notes": "Original key. Focus on the triumphant builds and driving acoustic-style rhythm.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Do It Again (Elevation Worship - B Major Version)",
            "chords": "E, B, F#, G#m",
            "notes": "Continuous loop starting on the IV chord (E). Focus on creating an ambient, floating cushion.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Fierce (Jesus Culture - Original B)",
            "chords": "E, G#m, F#, B",
            "notes": "Upbeat electronic-style worship. Practice clean, staccato octave bass hits.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Our God (Chris Tomlin - Original B)",
            "chords": "G#m, E, B, F#",
            "notes": "Original key. Focus on the massive chorus chord structure and relative minor relative movements.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Minor",
    type: "Natural Minor",
    root: "C",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["C", "D", "Eb", "F", "G", "Ab", "Bb", "C"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "3 Flats (Bb, Eb, Ab)",
    circleOfFifthsPos: -3,
    description: "Expressive and deep. A somber, powerful minor key.",
    worshipApplication: "Excellent for intense minor movements, solemn interludes, or prayer backdrops.",
    exampleSongs: [
      "You Say (Lauren Daigle - C Minor)",
      "Tremble (Bethel Worship - Key of C Minor)",
      "Deliverer (Matt Maher)",
      "I Am Not Alone (Kari Jobe - Transposed)",
      "Oceans (Where Feet May Fail) (transposed to C minor)",
      "In The Hall of the Mountain King (Classical Christian variations)",
      "Lord Have Mercy (Michael W. Smith)",
      "O Come, O Come, Emmanuel (Transposed to Cm)",
      "Even Unto Death (Audrey Assad)",
      "Worn (Tenth Avenue North)"
    ],
    practiceSongs: [
      {
            "title": "You Say (Lauren Daigle - C Minor)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Deep, emotional ballad. Practice transitioning smoothly from the Cm root to Ab Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble (Bethel Worship - Key of C Minor)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Looping minor progression. Focus on creating deep, swelling electronic-feeling pads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Deliverer (Matt Maher)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Driving minor tempo. Use standard C natural minor scale runs to lead into the chorus.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Am Not Alone (Kari Jobe - Transposed)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Slow atmospheric builder. Keep your right hand block chords close to avoid disjointed jumps.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Oceans (Where Feet May Fail) (transposed to C minor)",
            "chords": "Cm, Bb, Eb, F",
            "notes": "Verse uses a beautiful floating Cm - Bb - Eb - F minor progression. Focus on the syncopated bass line.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "In The Hall of the Mountain King (Classical Christian variations)",
            "chords": "Cm, G, Fm, Cm",
            "notes": "Excellent classical piece for scale practice. Focus on the rapid minor scale runs in your right hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord Have Mercy (Michael W. Smith)",
            "chords": "Cm, Fm, Ab, Bb",
            "notes": "Solemn prayer of repentance. Play with deep expression, leaning into the Fm minor-four chord.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Come, O Come, Emmanuel (Transposed to Cm)",
            "chords": "Cm, Fm, G, Ab",
            "notes": "Hauntingly beautiful minor key. Focus on the perfect authentic resolution Fm to Cm.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Even Unto Death (Audrey Assad)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Reflective and deep. Keep left-hand octaves warm and sustained.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Worn (Tenth Avenue North)",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Somber verse leading to an explosive major-feeling chorus. Focus on the dynamic builds.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C# Minor",
    type: "Natural Minor",
    root: "C#",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["C#", "D#", "E", "F#", "G#", "A", "B", "C#"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [2, 3, 1, 2, 3, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "4 Sharps (F#, C#, G#, D#)",
    circleOfFifthsPos: 4,
    description: "Dramatic and full of tension. Approaches classical grandeur.",
    worshipApplication: "Gives intense dramatic contrast. Used to construct bridges with high emotional release.",
    exampleSongs: [
      "Crucified with Christ (Phillips, Craig & Dean)",
      "Gratitude (Brandon Lake - Original Verse/relative key C#m)",
      "Scars (I Am They - Original C#m)",
      "Control (Somehow You Want Me) (Tenth Avenue North)",
      "Oceans (Where Feet May Fail) (transposed to C#m)",
      "Even If (MercyMe)",
      "Lord, I Need You (Bridge in C#m)",
      "Reckless Love (Chorus relative key C#m)",
      "King of My Heart (John Mark McMillan - original key)",
      "Tremble (Bethel - C#m Version)"
    ],
    practiceSongs: [
      {
            "title": "Crucified with Christ (Phillips, Craig & Dean)",
            "chords": "C#m, A, E, B",
            "notes": "Classic relative minor power ballad. Focus on the emotional shift between C#m and E Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gratitude (Brandon Lake - Original Verse/relative key C#m)",
            "chords": "C#m, A, E, B",
            "notes": "Original acoustic key. Verse starts on the relative minor C#m, creating a delicate, introspective feel.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Scars (I Am They - Original C#m)",
            "chords": "C#m, A, E, B",
            "notes": "Focus on the rhythmic right-hand acoustic-style strumming on the piano keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Control (Somehow You Want Me) (Tenth Avenue North)",
            "chords": "C#m, A, E, B",
            "notes": "Looping progression. Practice playing tight, closed-position triads in your right hand.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Oceans (Where Feet May Fail) (transposed to C#m)",
            "chords": "C#m, B, E, F#",
            "notes": "Soaring bridge/verse. Focus on the transition from C#m to B Major smoothly.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Even If (MercyMe)",
            "chords": "C#m, A, E, B",
            "notes": "Reflective verses. Practice the smooth hand-separation and deep left-hand root-fifth pads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord, I Need You (Bridge in C#m)",
            "chords": "C#m, A, E",
            "notes": "The bridge peaks in C#m, adding instant harmonic drama and resolution back to E.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Reckless Love (Chorus relative key C#m)",
            "chords": "C#m, B, A, E",
            "notes": "The relative minor vi (C#m) starts the chorus with high-energy emotional release.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "King of My Heart (John Mark McMillan - original key)",
            "chords": "C#m, A, E, B",
            "notes": "Atmospheric loop. Practice building the volume gradually as the phrase repeats.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble (Bethel - C#m Version)",
            "chords": "C#m, A, E, B",
            "notes": "Soaring modern chorus. Focus on high octaves in the right hand for the synthesizer lead.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "D Minor",
    type: "Natural Minor",
    root: "D",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["D", "E", "F", "G", "A", "Bb", "C", "D"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "1 Flat (Bb)",
    circleOfFifthsPos: -1,
    description: "Deeply melancholic. Often cited as the ultimate emotional key.",
    worshipApplication: "Frequently used in traditional hymns and intense acoustic ballad movements.",
    exampleSongs: [
      "Our God (Chris Tomlin - original bridge section in Dm)",
      "I Need Thee Every Hour (D Minor / F Major modern relative arrangements)",
      "A Mighty Fortress Is Our God (D Minor variation)",
      "Be Unto Your Name (Lynn DeShazo - D Minor)",
      "God of This City (Bridge section in Dm)",
      "Rescue (Lauren Daigle)",
      "Defender (Francesca Battistelli)",
      "Sutton Grange (Traditional arrangements)",
      "How Deep the Father's Love (Intro D minor drone)",
      "O Come, O Come, Emmanuel (D Minor arrangements)"
    ],
    practiceSongs: [
      {
            "title": "Our God (Chris Tomlin - original bridge section in Dm)",
            "chords": "Dm, Bb, C, G",
            "notes": "The massive bridge section transitions to D Minor, starting 'And if our God is for us...'",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Need Thee Every Hour (D Minor / F Major modern relative arrangements)",
            "chords": "Dm, Gm, A7, Bb",
            "notes": "Classic hymns adapted with modern relative minor movements. Focus on the A7 leading-tone tension.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "A Mighty Fortress Is Our God (D Minor variation)",
            "chords": "Dm, F, G, A",
            "notes": "Stately minor-modal version. Focus on the powerful step-wise bass lines.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Be Unto Your Name (Lynn DeShazo - D Minor)",
            "chords": "Dm, C, Bb, F",
            "notes": "Beautiful 90s worship ballad in D Minor. Practice the classic i - VII - VI - III progression.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "God of This City (Bridge section in Dm)",
            "chords": "Dm, Bb, C, G",
            "notes": "The bridge peaks in D Minor, creating deep urgency before resolving back to major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Rescue (Lauren Daigle)",
            "chords": "Dm, Bb, F, C",
            "notes": "Intimate and atmospheric. Focus on slow, clean block-chord transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Defender (Francesca Battistelli)",
            "chords": "Dm, Bb, F, C",
            "notes": "Looping progression. Practice matching the left-hand bass notes to the right-hand triads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Sutton Grange (Traditional arrangements)",
            "chords": "Dm, Gm, A, Bb",
            "notes": "Practice clean classical fingerings on the descending D natural minor scale.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Deep the Father's Love (Intro D minor drone)",
            "chords": "Dm, Bb, C",
            "notes": "Beautiful introductory drone. Use the D minor pentatonic scale for peaceful filler runs.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Come, O Come, Emmanuel (D Minor arrangements)",
            "chords": "Dm, Gm, C, F",
            "notes": "Classic modal hymn. Practice the Dorian-feeling G major major-four substitution if preferred.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Eb Minor",
    type: "Natural Minor",
    root: "Eb",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["Eb", "F", "Gb", "Ab", "Bb", "B", "Db", "Eb"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [2, 1, 2, 3, 4, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "6 Flats (Bb, Eb, Ab, Db, Gb, Cb)",
    circleOfFifthsPos: -6,
    description: "Deep, mysterious, and warm tone. Almost completely on the black keys.",
    worshipApplication: "Creates an intimate, floating mood ideal for solo prayer reflections.",
    exampleSongs: [
      "Take Five (Christian contemporary jazz gospel variation)",
      "Gospel Slow Ballads in Ebm (Traditional)",
      "Way Maker (Sinach - minor relative bridging chord sections)",
      "Oceans (Where Feet May Fail) (transposed to Ebm)",
      "Beautiful Things (Gungor - minor verses)",
      "Break Every Chain (verses flat minor transposition)",
      "There Is A Redeemer (Eb minor passing arrangements)",
      "Praise Him (Eb minor transitional movements)",
      "I Need You More (Gospel passing chords in Ebm)",
      "Draw Me Close (Gospel transition in Ebm)"
    ],
    practiceSongs: [
      {
            "title": "Take Five (Christian contemporary jazz gospel variation)",
            "chords": "Ebm, Bbm, Abm, Db",
            "notes": "Unique 5/4 time signature practice. Perfect for learning syncopation on black keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gospel Slow Ballads in Ebm (Traditional)",
            "chords": "Ebm, Abm7, Bb7, B",
            "notes": "Practice modern flat key gospel passing movements. Use a lush Ebm9 chord voicing.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker (Sinach - minor relative bridging chord sections)",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Looping minor-key version. Focus on the flat minor key signatures and smooth transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Oceans (Where Feet May Fail) (transposed to Ebm)",
            "chords": "Ebm, Db, Gb, Ab",
            "notes": "Soaring female vocal key transposition. Practice keeping your hand shapes solid on the black keys.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Beautiful Things (Gungor - minor verses)",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Verses center on Eb minor, evoking dust and brokenness before resolving to major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Break Every Chain (verses flat minor transposition)",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Looping progression. Work on keeping the pulse absolutely steady across the flat keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "There Is A Redeemer (Eb minor passing arrangements)",
            "chords": "Ebm, Abm, Bb7",
            "notes": "Practice adding brief, subtle minor highlights to the transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise Him (Eb minor transitional movements)",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Great practice for rapid black key placement and thumb-passing technique.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Need You More (Gospel passing chords in Ebm)",
            "chords": "Ebm, Abm9, Db9, Gbmaj7",
            "notes": "Classic gospel jazz-voicing sequence. Focus on smooth, close-voiced chords.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Draw Me Close (Gospel transition in Ebm)",
            "chords": "Ebm, B, Db, Gb",
            "notes": "Practice slow, intimate ambient padding with gentle right-hand swells.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "E Minor",
    type: "Natural Minor",
    root: "E",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["E", "F#", "G", "A", "B", "C", "D", "E"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "1 Sharp (F#)",
    circleOfFifthsPos: 1,
    description: "Organic, warm, and highly approachable minor scale.",
    worshipApplication: "Very popular in modern acoustic worship sets. Integrates perfectly with E minor or G major chords.",
    exampleSongs: [
      "Gratitude (Brandon Lake - relative minor Verse in Em)",
      "Come As You Are (Crowder)",
      "Great Are You Lord (relative bridge in Em)",
      "Reckless Love (Cory Asbury - relative Em)",
      "O Come, O Come, Emmanuel (Traditional Em)",
      "Wayfaring Stranger (Traditional Hymn)",
      "God of Wonders (Caedmon's Call - relative minor section)",
      "Revelation Song (Kari Jobe - relative minor key moments)",
      "Holy Spirit (Francesca Battistelli - relative minor verses)",
      "Forever Reign (Hillsong - relative minor progression)"
    ],
    practiceSongs: [
      {
            "title": "Gratitude (Brandon Lake - relative minor Verse in Em)",
            "chords": "Em, C, G, D",
            "notes": "Excellent practice for starting a song on the relative minor vi (Em) of G Major.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Come As You Are (Crowder)",
            "chords": "Em, C, G, D",
            "notes": "Acoustic masterpiece. Focus on the organic, folk-style rhythmic strumming on the keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord (relative bridge in Em)",
            "chords": "Em, C, D",
            "notes": "The powerful bridge ('It's Your breath in our lungs...') centers around E Minor in a heavy 6/8 pulse.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Reckless Love (Cory Asbury - relative Em)",
            "chords": "Em, C, G, D",
            "notes": "Looping 6/8 chord progression starting on the relative minor. Practice building dynamics from quiet to powerful.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Come, O Come, Emmanuel (Traditional Em)",
            "chords": "Em, Am, G, D",
            "notes": "The absolute standard key for this historic hymn. Focus on the haunting natural minor scale steps.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Wayfaring Stranger (Traditional Hymn)",
            "chords": "Em, Am, C, B7",
            "notes": "Soulful folk hymn. Focus on the dramatic B7 leading chord resolving back to Em.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "God of Wonders (relative minor section)",
            "chords": "Em, C, G, D",
            "notes": "The verse has an underlying relative minor movement. Keep your right-hand chords light and airy.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Revelation Song (relative minor key moments)",
            "chords": "Em, G, D, Am",
            "notes": "Focus on the Am to Em transition, creating a beautiful modal floating sense.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Spirit (relative minor verses)",
            "chords": "Em, C, G, D",
            "notes": "The verse utilizes Em and C extensively to build anticipation before the chorus resolves.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Forever Reign (Hillsong - relative minor progression)",
            "chords": "Em, C, G, D",
            "notes": "Practice steady, continuous quarter notes to build a solid rhythmic drive.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F Minor",
    type: "Natural Minor",
    root: "F",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["F", "G", "Ab", "Bb", "C", "Db", "Eb", "F"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 4, 1, 2, 3, 4],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "4 Flats (Bb, Eb, Ab, Db)",
    circleOfFifthsPos: -4,
    description: "Solemn, heavy, and profound. Full of harmonic weight.",
    worshipApplication: "Ideal for deep ambient pad drones and expressive lead themes.",
    exampleSongs: [
      "God of This City (Chris Tomlin - original relative minor)",
      "Beautiful Things (Gungor - Transposed F minor)",
      "Praise to the Lord, the Almighty (Solemn relative minor arrangements)",
      "How Great Is Our God (F Minor Gospel Bridge transposed)",
      "In Christ Alone (Verse relative F minor shifts)",
      "Shout to the Lord (transposed minor section)",
      "I Surrender All (Reflective F minor moments)",
      "Lord Have Mercy (Solemn traditional arrangements in Fm)",
      "You Say (Lauren Daigle - transposed to Fm)",
      "Holy Forever (F minor relative key sections)"
    ],
    practiceSongs: [
      {
            "title": "God of This City (Chris Tomlin - original relative minor)",
            "chords": "Fm, Db, Eb, Bb",
            "notes": "Classic original key bridges. Practice the heavy chord transition from Fm to Db major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Beautiful Things (Gungor - Transposed F minor)",
            "chords": "Fm, Db, Ab, Eb",
            "notes": "Very dramatic transposed key. Focus on the contrast between Fm (verses) and Ab (chorus).",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise to the Lord, the Almighty (Solemn relative minor arrangements)",
            "chords": "Fm, Bbm, C7, Db",
            "notes": "Stately traditional minor arrangement. Focus on the C7 leading chord to Fm resolution.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God (F Minor Gospel Bridge transposed)",
            "chords": "Fm, Db, Eb",
            "notes": "Practice the soaring bridge adapted to a modern minor-chord walk-up.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "In Christ Alone (Verse relative F minor shifts)",
            "chords": "Fm, Db, Eb",
            "notes": "Excellent for practicing subtle classical modulations back to F Major.",
            "tempo": 68,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord (transposed minor section)",
            "chords": "Fm, Db, Eb",
            "notes": "Focus on the brief, dramatic relative minor transitions.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "I Surrender All (Reflective F minor moments)",
            "chords": "Fm, Bbm, C, Db",
            "notes": "Slow, emotional rubato practice. Let the F minor scale carry the melody.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord Have Mercy (Solemn traditional arrangements in Fm)",
            "chords": "Fm, Bbm, C, Db",
            "notes": "Solemn, worshipful choral progression. Focus on deep left-hand roots.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "You Say (Lauren Daigle - transposed to Fm)",
            "chords": "Fm, Db, Ab, Eb",
            "notes": "Excellent key for deep vocal ranges. Keep the right-hand F minor triads clean and resonant.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Forever (F minor relative key sections)",
            "chords": "Fm, Db, Eb",
            "notes": "Soaring modern bridge transition. Practice keeping your right hand tight.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F# Minor",
    type: "Natural Minor",
    root: "F#",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["F#", "G#", "A", "B", "C#", "D", "E", "F#"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [2, 3, 1, 2, 3, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "3 Sharps (F#, C#, G#)",
    circleOfFifthsPos: 3,
    description: "Crisp and sharp minor sound. Highly classical and resonant.",
    worshipApplication: "Provides strong minor presence in heavy bridges and driving modern arrangements.",
    exampleSongs: [
      "Living Hope (Phil Wickham - original bridge section in F#m)",
      "Cornerstone (Hillsong - original bridge section in F#m)",
      "Whom Shall I Fear (Chris Tomlin - relative bridge in F#m)",
      "Amazing Grace (My Chains Are Gone) (F#m chord entries)",
      "No Longer Slaves (relative bridge in F#m)",
      "Gratitude (Brandon Lake - relative F#m verse moments)",
      "Great Are You Lord (Transposed bridge F#m)",
      "Holy Forever (Original F#m relative sections)",
      "How Great Is Our God (F#m Gospel transition)",
      "Build My Life (Relative minor bridges in F#m)"
    ],
    practiceSongs: [
      {
            "title": "Living Hope (Phil Wickham - original bridge section in F#m)",
            "chords": "F#m, D, E, A",
            "notes": "The massive bridge peaks in F# Minor ('Hallelujah, death has lost its grip on me!').",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone (Hillsong - original key bridge in F#m)",
            "chords": "F#m, D, E",
            "notes": "The solemn bridge section utilizes F# Minor to build high dramatic tension before resolving to A Major.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Whom Shall I Fear (Chris Tomlin - relative bridge in F#m)",
            "chords": "F#m, D, E",
            "notes": "The bridge centers on F#m, creating an intense, driving declaration of trust.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace (My Chains Are Gone) (F#m chord entries)",
            "chords": "F#m, D, E",
            "notes": "Modern Chris Tomlin arrangement uses F#m as the relative minor bridge. Focus on timing.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "No Longer Slaves (relative bridge in F#m)",
            "chords": "F#m, D, E, A",
            "notes": "The bridge peaks in F# Minor ('You split the sea so I could walk right through it!').",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gratitude (Brandon Lake - relative F#m verse moments)",
            "chords": "F#m, D, E",
            "notes": "Focus on the delicate transitioning between F#m and D major chords on the verse.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord (Transposed bridge F#m)",
            "chords": "F#m, D, E",
            "notes": "In 6/8 meter. Focus on the heavy pulse of F#m (vi) in a transposed key.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Forever (Original F#m relative sections)",
            "chords": "F#m, D, E",
            "notes": "Work on keeping the F#m triad voicing close to the D Major chord shape.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God (F#m Gospel transition)",
            "chords": "F#m, D, E",
            "notes": "Focus on adding the solid F# root in your left hand under right-hand F#m chords.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life (Relative minor bridges in F#m)",
            "chords": "F#m, D, E, A",
            "notes": "Practice smooth transitions from F#m to D to E in a steady rhythm.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G Minor",
    type: "Natural Minor",
    root: "G",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["G", "A", "Bb", "C", "D", "Eb", "F", "G"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "2 Flats (Bb, Eb)",
    circleOfFifthsPos: -2,
    description: "Majestic yet tragic. Very expressive and standard minor key.",
    worshipApplication: "Perfect for dramatic chord movements and modern worship ballads.",
    exampleSongs: [
      "Shackles (Praise You) (Mary Mary - G Minor)",
      "Awesome God (Rich Mullins - G Minor Chorus)",
      "Whom Shall I Fear (Chris Tomlin - Transposed bridge)",
      "Our God (Chris Tomlin - Transposed Bridge Gm)",
      "O Come, O Come, Emmanuel (G Minor arrangements)",
      "Graves Into Gardens (relative minor sections Gm)",
      "Way Maker (transposed relative minor Gm)",
      "Reckless Love (transposed relative minor Gm)",
      "Rescue (Lauren Daigle - transposed to Gm)",
      "Even If (MercyMe - transposed relative minor)"
    ],
    practiceSongs: [
      {
            "title": "Shackles (Praise You) (Mary Mary - G Minor)",
            "chords": "Gm, Eb, F, Cm",
            "notes": "Classic upbeat gospel/R&B track in G Minor. Focus on the bouncy syncopated keyboard rhythm.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Awesome God (Rich Mullins - G Minor Chorus)",
            "chords": "Gm, Eb, F, Gm",
            "notes": "The iconic minor-chord chorus. Focus on the heavy, stately G minor roots.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Whom Shall I Fear (Chris Tomlin - Transposed bridge)",
            "chords": "Gm, Eb, F",
            "notes": "The bridge peaks in G Minor in a transposed key, creating a deep, resonant declaration.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Our God (Chris Tomlin - Transposed Bridge Gm)",
            "chords": "Gm, Eb, F, C",
            "notes": "Practice the powerful bridge chords in G Minor. Keep left hand octaves tight.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Come, O Come, Emmanuel (G Minor arrangements)",
            "chords": "Gm, Cm, F, D",
            "notes": "Classic traditional minor key. Focus on the D Major dominant leading chord.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Graves Into Gardens (relative minor sections Gm)",
            "chords": "Gm, Eb, F, Bb",
            "notes": "Practice the 6/8 minor-chord verse segments with a strong rhythmic sway.",
            "tempo": 70,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker (transposed relative minor Gm)",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Looping minor progression in a comfortable transposed key. Focus on steady pads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Reckless Love (transposed relative minor Gm)",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Soaring 6/8 progression. Practice building the dynamics from the G Minor verse to major.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Rescue (Lauren Daigle - transposed to Gm)",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Deep, intimate vocal key. Focus on slow, expressive block-chord placement.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Even If (MercyMe - transposed relative minor)",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Reflective verses. Practice keeping the right-hand G minor triads perfectly on the beat.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G# Minor",
    type: "Natural Minor",
    root: "G#",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["G#", "A#", "B", "C#", "D#", "E", "F#", "G#"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [2, 3, 1, 2, 3, 1, 2, 3],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "5 Sharps (F#, C#, G#, D#, A#)",
    circleOfFifthsPos: 5,
    description: "Very sharp and bright minor key. Brilliant concert presence.",
    worshipApplication: "Adds stunning, high-energy classical minor highlights to gospel runs.",
    exampleSongs: [
      "Another In The Fire (Hillsong - relative G#m chords)",
      "Raise a Hallelujah (Bethel - relative bridge in G#m)",
      "Counting Every Blessing (Rend Collective - G#m)",
      "Oceans (Where Feet May Fail) (transposed relative G#m)",
      "What A Beautiful Name (relative bridge in G#m)",
      "King of Kings (relative minor section G#m)",
      "Lord I Need You (relative minor bridge G#m)",
      "Worthy Is the Lamb (relative minor sections)",
      "Cornerstone (original key bridge in G#m)",
      "Jesus Messiah (relative minor bridge in G#m)"
    ],
    practiceSongs: [
      {
            "title": "Another In The Fire (Hillsong - relative G#m chords)",
            "chords": "G#m, E, B, F#",
            "notes": "Original key! Looping progression starting on the relative minor vi (G#m) of B Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Raise a Hallelujah (Bethel - relative bridge in G#m)",
            "chords": "G#m, E, B, F#",
            "notes": "The bridge shifts dynamically to G# Minor to create an intense, driving declaration of faith.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Counting Every Blessing (Rend Collective - G#m)",
            "chords": "G#m, E, B, F#",
            "notes": "Upbeat folk-worship. Practice playing rapid, crisp, staccato G# minor triads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Oceans (Where Feet May Fail) (transposed relative G#m)",
            "chords": "G#m, F#, B, C#",
            "notes": "Focus on the dramatic bridge transition from G#m to F# major.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "What A Beautiful Name (relative bridge in G#m)",
            "chords": "G#m, F#, E",
            "notes": "The bridge peaks beautifully on the relative minor G#m ('Death could not hold You...').",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "King of Kings (relative minor section G#m)",
            "chords": "G#m, E, B, F#",
            "notes": "Focus on the solemn verse sections describing the relative minor's dramatic tension.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (relative minor bridge G#m)",
            "chords": "G#m, E, F#",
            "notes": "The bridge Peaks on G#m, adding instant harmonic depth and resolution back to B Major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Worthy Is the Lamb (relative minor sections)",
            "chords": "G#m, E, F#",
            "notes": "Practice slow, clean chords with 4-5 sharps. Keep your hand shape curved.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone (original key bridge in G#m)",
            "chords": "G#m, E, F#",
            "notes": "Original key bridge peaks in G# Minor. Focus on the powerful left-hand octave roots.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Jesus Messiah (relative minor bridge in G#m)",
            "chords": "G#m, E, F#",
            "notes": "Practice transitioning smoothly from G#m to E with clean, close-voiced chords.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "A Minor",
    type: "Natural Minor",
    root: "A",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["A", "B", "C", "D", "E", "F", "G", "A"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "Relative of C Major (No sharps or flats)",
    circleOfFifthsPos: 0,
    description: "The relative minor of C Major, containing all white keys but starting on A. Melancholy, reflective.",
    worshipApplication: "Perfect for deep, worshipful minor sections. Used for dramatic bridges or reflective intros.",
    exampleSongs: [
      "O Come, O Come, Emmanuel (Traditional Hymn in Am)",
      "Wayfaring Stranger (Traditional)",
      "Graves Into Gardens (Elevation - original key relative minor Am)",
      "Cornerstone (Hillsong - transposed relative minor Am)",
      "10,000 Reasons (Matt Redman - relative minor Verse Am)",
      "How Great Is Our God (relative minor bridge Am)",
      "Amazing Grace (traditional Am arrangements)",
      "Goodness of God (relative minor Am verse section)",
      "Who You Say I Am (relative minor sections)",
      "Lead Me to the Cross (Hillsong - Am)"
    ],
    practiceSongs: [
      {
            "title": "O Come, O Come, Emmanuel (Traditional Hymn in Am)",
            "chords": "Am, Dm, C, G",
            "notes": "Classic traditional minor key. Focus on the natural minor scale steps and clean resolutions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Wayfaring Stranger (Traditional)",
            "chords": "Am, Dm, F, E7",
            "notes": "Soulful, expressive folk-hymn. Focus on the dominant E7 leading chord resolving to Am.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Graves Into Gardens (Elevation - original key relative minor Am)",
            "chords": "Am, F, C, G",
            "notes": "The verse starts on the relative minor Am, creating a highly dramatic, introspective beginning.",
            "tempo": 70,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone (Hillsong - transposed relative minor Am)",
            "chords": "Am, F, G",
            "notes": "Focus on the solemn bridge section starting on Am ('He is Lord, Lord of all...').",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Matt Redman - relative minor Verse Am)",
            "chords": "Am, F, C, G",
            "notes": "The verse starts on Am, creating a beautiful contrast before the triumphant chorus.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "How Great Is Our God (relative minor bridge Am)",
            "chords": "Am, F, G",
            "notes": "Focus on adding the solid A root in your left hand under right-hand Am triads.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Amazing Grace (traditional Am arrangements)",
            "chords": "Am, Dm, E7, F",
            "notes": "A beautifully somber minor key arrangement. Focus on slow, expressive phrasing.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Goodness of God (relative minor Am verse section)",
            "chords": "Am, F, C, G",
            "notes": "Practice transitioning smoothly from C Major to Am on the verse.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Who You Say I Am (relative minor sections)",
            "chords": "Am, F, G, C",
            "notes": "The bridge ('In my Father's house...') peaks on the relative minor Am. Focus on the dynamic build.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Lead Me to the Cross (Hillsong - Am)",
            "chords": "Am, F, C, G",
            "notes": "Original key! Deep, atmospheric, and highly emotional. Focus on the quiet, rolling Am arpeggios.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Bb Minor",
    type: "Natural Minor",
    root: "Bb",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["Bb", "C", "Db", "Eb", "F", "Gb", "Ab", "Bb"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [2, 1, 2, 3, 1, 2, 3, 4],
      leftHand: [3, 2, 1, 4, 3, 2, 1, 3]
    },
    keySignature: "5 Flats (Bb, Eb, Ab, Db, Gb)",
    circleOfFifthsPos: -5,
    description: "Extremely warm and dark. Sounds modern and highly expressive.",
    worshipApplication: "Perfect for solemn modern worship, slow transitions, and deep gospel tones.",
    exampleSongs: [
      "Way Maker (Sinach - original relative minor in Bbm)",
      "How Great Thou Art (traditional Bbm relative section)",
      "Deep Atmospheric Interludes (Gospel flat keys)",
      "Beautiful Things (Gungor - transposed relative minor Bbm)",
      "Deliverer (Matt Maher - transposed relative minor Bbm)",
      "Praise (Elevation Worship - relative minor transitional segments)",
      "Break Every Chain (transposed to Bbm)",
      "God of This City (transposed relative minor Bbm)",
      "Blessed Assurance (Gospel flat minor passing structures)",
      "Amazing Grace (Gospel flat minor chord runs)"
    ],
    practiceSongs: [
      {
            "title": "Way Maker (Sinach - original relative minor in Bbm)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Original relative minor. Focus on the flat minor scale signatures and steady, continuous pads.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Thou Art (traditional Bbm relative section)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Practice adding brief, subtle flat-minor highlight chords to the transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Deep Atmospheric Interludes (Gospel flat keys)",
            "chords": "Bbm, Ebm7, Ab7, Dbmaj7",
            "notes": "Classic gospel jazz sequence. Focus on keeping your hand shapes solid on the black keys.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Beautiful Things (transposed relative minor Bbm)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Focus on the contrast between Bbm (verses) and Db major (chorus).",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Deliverer (transposed relative Bbm)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Driving flat-minor tempo. Use standard Bb natural minor scale runs to lead into the chorus.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Praise (relative minor transitional segments)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Upbeat, energetic praise driver. Practice rapid Bb minor to Gb major transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Break Every Chain (transposed to Bbm)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Looping 4-chord progression. Excellent for muscle memory of Bb Minor's 5 flats.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "God of This City (transposed relative minor Bbm)",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Focus on the heavy, dramatic chord transitions on the bridge.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Blessed Assurance (Gospel flat minor passing structures)",
            "chords": "Bbm, Ebm, F7, Gb",
            "notes": "Practice slow hymn-style rubato playing. Feel the warmth of the perfect fifths.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace (Gospel flat minor chord runs)",
            "chords": "Bbm, Ebm, F, Gb",
            "notes": "Excellent practice for modern urban gospel-style piano chord runs.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      }
]
  },
  {
    name: "B Minor",
    type: "Natural Minor",
    root: "B",
    intervals: [0, 2, 3, 5, 7, 8, 10, 12],
    notes: ["B", "C#", "D", "E", "F#", "G", "A", "B"],
    formula: "W - H - W - W - H - W - W",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [4, 3, 2, 1, 3, 2, 1, 4]
    },
    keySignature: "2 Sharps (F#, C#)",
    circleOfFifthsPos: 2,
    description: "A solid, powerful, and energetic minor key with a bright edge.",
    worshipApplication: "Extremely popular minor key in modern worship (e.g., 'Our God' bridge section is centered here).",
    exampleSongs: [
      "Goodness of God (original key bridge in Bm)",
      "Build My Life (original relative minor bridge in Bm)",
      "Tremble (Bethel - B Minor relative section)",
      "Our God (Chris Tomlin - relative Bm bridge section)",
      "Lord I Need You (transposed relative minor bridge Bm)",
      "What A Beautiful Name (transposed relative minor Bm)",
      "This Is Amazing Grace (relative Bm section)",
      "Here As In Heaven (Elevation - Bm)",
      "O Praise the Name (relative minor bridge Bm)",
      "Glorious Day (relative minor Bm sections)"
    ],
    practiceSongs: [
      {
            "title": "Goodness of God (original key bridge in Bm)",
            "chords": "Bm, G, A, D",
            "notes": "The original key bridge ('Your goodness is running after me!') starts on B Minor (vi).",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life (original relative minor bridge in Bm)",
            "chords": "Bm, G, A",
            "notes": "The massive bridge section peaks in B Minor, creating deep tension before resolving back to D.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble (Bethel - B Minor relative section)",
            "chords": "Bm, G, D, A",
            "notes": "The verse centers on B Minor, evoking heavy atmosphere and mystery before the chorus breaks.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Our God (Chris Tomlin - relative Bm bridge section)",
            "chords": "Bm, G, D, A",
            "notes": "Focus on the massive bridge chords. Keep left-hand octaves tight and rhythmic.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (transposed relative minor bridge Bm)",
            "chords": "Bm, G, A",
            "notes": "The bridge peaks on Bm, adding instant harmonic depth and resolution back to D.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (transposed relative minor Bm)",
            "chords": "Bm, A, G",
            "notes": "The bridge peaks beautifully on the relative minor Bm ('Death could not hold You...').",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "This Is Amazing Grace (relative Bm section)",
            "chords": "Bm, G, D, A",
            "notes": "Focus on the driving relative minor chords on the bridge. Keep the pulse solid.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Here As In Heaven (Elevation - Bm)",
            "chords": "Bm, G, D, A",
            "notes": "Deeply atmospheric. Focus on the slow, expressive block-chord transitions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Praise the Name (relative minor bridge Bm)",
            "chords": "Bm, G, D, A",
            "notes": "Practice stepping up the bass line smoothly from Bm to G to D.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Glorious Day (relative minor Bm sections)",
            "chords": "Bm, G, D, A",
            "notes": "Focus on the high-energy relative minor transitions on the verses.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Harmonic Minor",
    type: "Harmonic Minor",
    root: "C",
    intervals: [0, 2, 3, 5, 7, 8, 11, 12],
    notes: ["C", "D", "Eb", "F", "G", "Ab", "B", "C"],
    formula: "W - H - W - W - H - (W+H) - H",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3, 4, 5],
      leftHand: [5, 4, 3, 2, 1, 3, 2, 1]
    },
    keySignature: "3 Flats (Bb, Eb, Ab) with raised 7th (B natural)",
    circleOfFifthsPos: -3,
    description: "Features a raised 7th note (B natural) which creates a distinctive 1.5 step gap. Majestic, classical, and Middle-Eastern coloring.",
    worshipApplication: "Gives a strong leading-tone tension back to the tonic. Great for intense worship moments.",
    exampleSongs: [
      "Classical Bach Inventions (Sacred variation)",
      "Agnus Dei (Traditional solemn harmonic arrangement)",
      "Middle-Eastern Worship Chants",
      "Holy Holy Holy (Middle Eastern/Harmonic minor arrangements)",
      "Wayfaring Stranger (Eastern European styling)",
      "O Come, O Come, Emmanuel (Harmonic minor variations)",
      "Repentance Prayer Drone in C Harmonic Minor",
      "Gethsemane Prayer Interlude (Harmonic Minor)",
      "The Lord's Prayer (Solemn harmonic minor choral chanting)",
      "Messianic Worship Walk in C Harmonic Minor"
    ],
    practiceSongs: [
      {
            "title": "Classical Bach Inventions (Sacred variation)",
            "chords": "Cm, G, Ab, Bdim",
            "notes": "Practice the distinctive raised 7th note (B natural) to create a beautiful classical touch.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Agnus Dei (Traditional solemn harmonic arrangement)",
            "chords": "Cm, G7, Fm, Ab",
            "notes": "The classic 'Lamb of God' chant. Focus on the powerful, solemn G7 to Cm resolution.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Middle-Eastern Worship Chants",
            "chords": "Cm, Fm, G, Cm",
            "notes": "Looping minor progression with a highly distinctive Eastern modal flare. Emphasize the G major chord.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Holy Holy (Harmonic minor arrangements)",
            "chords": "Cm, G, Fm, Cm",
            "notes": "Hauntingly beautiful harmonic minor version. Practice stepping up the bass line smoothly.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Wayfaring Stranger (Eastern European styling)",
            "chords": "Cm, G7, Ab, Fm",
            "notes": "Focus on the heavy, dramatic G7 leading chord resolving to Cm.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "O Come, O Come, Emmanuel (Harmonic minor variations)",
            "chords": "Cm, Fm, G, Ab",
            "notes": "Practice the distinctive raised 7th scale step to create high harmonic tension.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Repentance Prayer Drone in C Harmonic Minor",
            "chords": "Cm, G, Ab, Cm",
            "notes": "Focus on slow, reflective rubato style playing. Let each chord swell with the pedal.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Gethsemane Prayer Interlude (Harmonic Minor)",
            "chords": "Cm, G7, Fm, Ab",
            "notes": "A solemn prayer background. Play with deep expression, leaning into the Fm minor-four chord.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "The Lord's Prayer (Solemn harmonic minor choral chanting)",
            "chords": "Cm, G, Fm, Cm",
            "notes": "Traditional solemn choral progression. Focus on deep left-hand roots.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Messianic Worship Walk in C Harmonic Minor",
            "chords": "Cm, G7, Ab, Fm",
            "notes": "Practice the classic walk-up: i - iv - V7 - i. Perfect for learning messianic chord progressions.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Pentatonic Major",
    type: "Pentatonic",
    root: "C",
    intervals: [0, 2, 4, 7, 9, 12],
    notes: ["C", "D", "E", "G", "A", "C"],
    formula: "W - W - (W+H) - W - (W+H)",
    fingerings: {
      rightHand: [1, 2, 3, 1, 2, 3],
      leftHand: [5, 4, 3, 2, 1, 2]
    },
    keySignature: "No sharps/flats (5-note scale)",
    circleOfFifthsPos: 0,
    description: "A five-note scale. It is impossible to play a discordant note in this scale! Smooth and flowing.",
    worshipApplication: "The ultimate scale for spontaneous worship melodies, ambient runs, and effortless filling.",
    exampleSongs: [
      "Spontaneous Worship Flow Melodies",
      "Amazing Grace pentatonic run",
      "Ambient Pad Leads",
      "Goodness of God (pentatonic melody line)",
      "10,000 Reasons (pentatonic choruses)",
      "How Great Is Our God (pentatonic motifs)",
      "Beautiful Savior (pentatonic runs)",
      "I Surrender All (traditional pentatonic melody)",
      "Holy Spirit (Francesca Battistelli - pentatonic hooks)",
      "In Christ Alone (simple pentatonic lead lines)"
    ],
    practiceSongs: [
      {
            "title": "Spontaneous Worship Flow Melodies",
            "chords": "C, F, G, Am",
            "notes": "Since there are no discordant notes, any combination of the scale notes (C-D-E-G-A) works as a beautiful fill!",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace pentatonic run",
            "chords": "C, F, C, G",
            "notes": "The entire melody of Amazing Grace is strictly pentatonic! Practice rolling the melody notes in your right hand.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Ambient Pad Leads",
            "chords": "C, F, G, Am",
            "notes": "Create an atmospheric cushion. Focus on gentle, floating right-hand arpeggios.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (pentatonic melody line)",
            "chords": "C, F, G, Am",
            "notes": "The verse melody is heavily pentatonic. Practice playing the melody over simple left-hand octaves.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons (pentatonic choruses)",
            "chords": "F, C, G, Am",
            "notes": "Focus on the soaring pentatonic melody. Keep right-hand chord voicings light and simple.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "How Great Is Our God (pentatonic motifs)",
            "chords": "C, Am, F, G",
            "notes": "Practice the simple, memorable pentatonic keyboard hooks between lines.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Beautiful Savior (pentatonic runs)",
            "chords": "C, G, F, C",
            "notes": "Excellent practice for running the pentatonic scale up and down across multiple octaves.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "I Surrender All (traditional pentatonic melody)",
            "chords": "C, F, G, C",
            "notes": "The melody sits beautifully within the C pentatonic major scale. Focus on slow, reverent phrasing.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Holy Spirit (Francesca Battistelli - pentatonic hooks)",
            "chords": "C, F, Am, G",
            "notes": "Practice playing the distinctive introductory synthesizer hook using the pentatonic notes.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "In Christ Alone (simple pentatonic lead lines)",
            "chords": "C, F, G, Am",
            "notes": "Focus on clean, step-wise pentatonic runs to simulate a warm acoustic violin.",
            "tempo": 68,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      }
]
  }
];

export const CHORDS: ChordDefinition[] = [
  {
    name: "C Major Triad",
    category: "Major",
    root: "C",
    formula: "1 - 3 - 5",
    notes: ["C", "E", "G"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C", "E", "G"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["E", "G", "C"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["G", "C", "E"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "The 'Home' chord of C major. Represents peace, majesty, and resolution.",
    gospelApplication: "Used as the starting anchor, often substituted with Cmaj9 or Cadd9.",
    description: "Built using C (1), E (3), and G (5) of the C Major scale. Clear, bright, and highly stable.",
    exampleSongs: ["Let It Be (The Beatles)", "Goodness of God (Bethel)", "Imagine (John Lennon)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "C, F, G, Am",
            "notes": "Play C Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "F, C, G, Am",
            "notes": "Focus on voicing the C Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "C, F, G, Am",
            "notes": "Use C Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "F, C, G, Am",
            "notes": "Begin the chorus with a rich F major triad resolving down to the standard C Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "C, F, G, Am",
            "notes": "Use the C Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "C, F, C, G",
            "notes": "Keep the C Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "C, G, Am, F",
            "notes": "Focus on the transition from C Major to the dominant G chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "F, Am, G, C",
            "notes": "Focus on resolving the dominant G chord back to the rich C Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "C, Am, F, G",
            "notes": "Focus on C Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "C, G, Am, F",
            "notes": "Use C Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Db Major Triad",
    category: "Major",
    root: "Db",
    formula: "1 - 3 - 5",
    notes: ["Db", "F", "Ab"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Db", "F", "Ab"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["F", "Ab", "Db"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["Ab", "Db", "F"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "Perfect for warm, deep transitions. Shimmers on ambient pads.",
    gospelApplication: "Highly standard starting chord in modern urban gospel piano.",
    description: "Root Db, Major Third F, and Perfect Fifth Ab. Highly warm and rich.",
    exampleSongs: ["Clair de Lune (Debussy)", "What A Beautiful Name (transposed)", "Gospel Passing Walks in Db"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "Play Db Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Gb, Db, Ab, Bbm",
            "notes": "Focus on voicing the Db Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "Use Db Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Gb, Db, Ab, Bbm",
            "notes": "Begin the chorus with a rich Gb major triad resolving down to the standard Db Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "Db, Gb, Ab, Bbm",
            "notes": "Use the Db Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "Db, Gb, Db, Ab",
            "notes": "Keep the Db Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "Db, Ab, Bbm, Gb",
            "notes": "Focus on the transition from Db Major to the dominant Ab chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "Gb, Bbm, Ab, Db",
            "notes": "Focus on resolving the dominant Ab chord back to the rich Db Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "Db, Bbm, Gb, Ab",
            "notes": "Focus on Db Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "Db, Ab, Bbm, Gb",
            "notes": "Use Db Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "D Major Triad",
    category: "Major",
    root: "D",
    formula: "1 - 3 - 5",
    notes: ["D", "F#", "A"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["D", "F#", "A"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["F#", "A", "D"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["A", "D", "F#"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "A cheerful, triumphant major chord. Adds immediate brightness.",
    gospelApplication: "Frequently used as the secondary dominant V/V in other key formats.",
    description: "Root D, with a crisp F# third, resolving to A. Bright and resonant.",
    exampleSongs: ["Build My Life (Housefires)", "Hosanna (Hillsong)", "Joy to the World (Hymn)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "D, G, A, Bm",
            "notes": "Play D Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "G, D, A, Bm",
            "notes": "Focus on voicing the D Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "D, G, A, Bm",
            "notes": "Use D Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "G, D, A, Bm",
            "notes": "Begin the chorus with a rich G major triad resolving down to the standard D Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "D, G, A, Bm",
            "notes": "Use the D Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "D, G, D, A",
            "notes": "Keep the D Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "D, A, Bm, G",
            "notes": "Focus on the transition from D Major to the dominant A chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "G, Bm, A, D",
            "notes": "Focus on resolving the dominant A chord back to the rich D Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "D, Bm, G, A",
            "notes": "Focus on D Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "D, A, Bm, G",
            "notes": "Use D Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Eb Major Triad",
    category: "Major",
    root: "Eb",
    formula: "1 - 3 - 5",
    notes: ["Eb", "G", "Bb"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Eb", "G", "Bb"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["G", "Bb", "Eb"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["Bb", "Eb", "G"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "A warm and massive singing triad. Lends support for deep string sections.",
    gospelApplication: "Fills out large dominant progressions and flat key modulations.",
    description: "Uses Eb, G, and Bb. Exceptionally stable and majestic.",
    exampleSongs: ["Amazing Grace - My Chains Are Gone (Chris Tomlin)", "Symphony No. 3 (Beethoven)", "Praise (Elevation Worship)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Play Eb Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Ab, Eb, Bb, Cm",
            "notes": "Focus on voicing the Eb Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Use Eb Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Ab, Eb, Bb, Cm",
            "notes": "Begin the chorus with a rich Ab major triad resolving down to the standard Eb Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "Eb, Ab, Bb, Cm",
            "notes": "Use the Eb Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "Eb, Ab, Eb, Bb",
            "notes": "Keep the Eb Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "Eb, Bb, Cm, Ab",
            "notes": "Focus on the transition from Eb Major to the dominant Bb chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "Ab, Cm, Bb, Eb",
            "notes": "Focus on resolving the dominant Bb chord back to the rich Eb Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "Eb, Cm, Ab, Bb",
            "notes": "Focus on Eb Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "Eb, Bb, Cm, Ab",
            "notes": "Use Eb Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "E Major Triad",
    category: "Major",
    root: "E",
    formula: "1 - 3 - 5",
    notes: ["E", "G#", "B"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["E", "G#", "B"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["G#", "B", "E"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["B", "E", "G#"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "Bright and brilliant major chord. Standard in acoustic sets.",
    gospelApplication: "Commonly used in transitions, works beautifully as a passing V of vi.",
    description: "Uses E, a sharp G# third, and B. Energetic and clear.",
    exampleSongs: ["One Thing Remains (Bethel)", "Alive (Hillsong Young & Free)", "Behold Him (Paul Baloche)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "E, A, B, C#m",
            "notes": "Play E Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "A, E, B, C#m",
            "notes": "Focus on voicing the E Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "E, A, B, C#m",
            "notes": "Use E Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "A, E, B, C#m",
            "notes": "Begin the chorus with a rich A major triad resolving down to the standard E Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "E, A, B, C#m",
            "notes": "Use the E Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "E, A, E, B",
            "notes": "Keep the E Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "E, B, C#m, A",
            "notes": "Focus on the transition from E Major to the dominant B chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "A, C#m, B, E",
            "notes": "Focus on resolving the dominant B chord back to the rich E Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "E, C#m, A, B",
            "notes": "Focus on E Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "E, B, C#m, A",
            "notes": "Use E Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F Major Triad",
    category: "Major",
    root: "F",
    formula: "1 - 3 - 5",
    notes: ["F", "A", "C"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["F", "A", "C"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["A", "C", "F"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["C", "F", "A"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "The subdominant (IV) of C Major. Sounds highly expansive and open.",
    gospelApplication: "Standard major chord, often layered with G bass to make F/G.",
    description: "Composed of F, A, and C. Exceptionally warm and standard.",
    exampleSongs: ["In Christ Alone (Kristian Stanfill)", "Yesterday (The Beatles)", "How Deep the Father's Love for Us"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "F, Bb, C, Dm",
            "notes": "Play F Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Bb, F, C, Dm",
            "notes": "Focus on voicing the F Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "F, Bb, C, Dm",
            "notes": "Use F Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Bb, F, C, Dm",
            "notes": "Begin the chorus with a rich Bb major triad resolving down to the standard F Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "F, Bb, C, Dm",
            "notes": "Use the F Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "F, Bb, F, C",
            "notes": "Keep the F Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "F, C, Dm, Bb",
            "notes": "Focus on the transition from F Major to the dominant C chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "Bb, Dm, C, F",
            "notes": "Focus on resolving the dominant C chord back to the rich F Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "F, Dm, Bb, C",
            "notes": "Focus on F Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "F, C, Dm, Bb",
            "notes": "Use F Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F# Major Triad",
    category: "Major",
    root: "F#",
    formula: "1 - 3 - 5",
    notes: ["F#", "A#", "C#"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["F#", "A#", "C#"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["A#", "C#", "F#"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["C#", "F#", "A#"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "Very bright major sound. Shimmers intensely on pad systems.",
    gospelApplication: "Essential in urban gospel movements and sharp key arrivals.",
    description: "Built on F# root, A# third, and C# fifth. Brilliant and crisp.",
    exampleSongs: ["Holy Forever (Chris Tomlin)", "Take Me to the King (Tamela Mann)", "Great Are You Lord (transposed)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "F#, B, C#, D#m",
            "notes": "Play F# Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "B, F#, C#, D#m",
            "notes": "Focus on voicing the F# Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "F#, B, C#, D#m",
            "notes": "Use F# Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "B, F#, C#, D#m",
            "notes": "Begin the chorus with a rich B major triad resolving down to the standard F# Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "F#, B, C#, D#m",
            "notes": "Use the F# Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "F#, B, F#, C#",
            "notes": "Keep the F# Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "F#, C#, D#m, B",
            "notes": "Focus on the transition from F# Major to the dominant C# chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "B, D#m, C#, F#",
            "notes": "Focus on resolving the dominant C# chord back to the rich F# Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "F#, D#m, B, C#",
            "notes": "Focus on F# Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "F#, C#, D#m, B",
            "notes": "Use F# Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G Major Triad",
    category: "Major",
    root: "G",
    formula: "1 - 3 - 5",
    notes: ["G", "B", "D"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["G", "B", "D"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["B", "D", "G"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["D", "G", "B"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "The dominant (V) chord of C Major. Offers perfect suspension and resolution.",
    gospelApplication: "A classic anchor. Often voiced as G7 or Gadd9 in congregational praise.",
    description: "Uses G, B, and D. Extremely stable, clear, and bright.",
    exampleSongs: ["How Great Is Our God (Chris Tomlin)", "Great Are You Lord (All Sons & Daughters)", "Graves Into Gardens (Elevation)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "G, C, D, Em",
            "notes": "Play G Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "C, G, D, Em",
            "notes": "Focus on voicing the G Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "G, C, D, Em",
            "notes": "Use G Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "C, G, D, Em",
            "notes": "Begin the chorus with a rich C major triad resolving down to the standard G Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "G, C, D, Em",
            "notes": "Use the G Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "G, C, G, D",
            "notes": "Keep the G Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "G, D, Em, C",
            "notes": "Focus on the transition from G Major to the dominant D chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "C, Em, D, G",
            "notes": "Focus on resolving the dominant D chord back to the rich G Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "G, Em, C, D",
            "notes": "Focus on G Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "G, D, Em, C",
            "notes": "Use G Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Ab Major Triad",
    category: "Major",
    root: "Ab",
    formula: "1 - 3 - 5",
    notes: ["Ab", "C", "Eb"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Ab", "C", "Eb"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["C", "Eb", "Ab"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["Eb", "Ab", "C"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "An incredibly smooth, expressive major sound. Sounds luxurious.",
    gospelApplication: "Excellent substitute flat major key chord, standard for flat key ballads.",
    description: "Uses Ab, C, and Eb. Smooth, gentle, and highly comforting.",
    exampleSongs: ["Amazing Grace (Traditional key)", "Gospel Hymns and Passing Keys", "Beautiful Savior"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Play Ab Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Db, Ab, Eb, Fm",
            "notes": "Focus on voicing the Ab Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Use Ab Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Db, Ab, Eb, Fm",
            "notes": "Begin the chorus with a rich Db major triad resolving down to the standard Ab Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "Ab, Db, Eb, Fm",
            "notes": "Use the Ab Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "Ab, Db, Ab, Eb",
            "notes": "Keep the Ab Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "Ab, Eb, Fm, Db",
            "notes": "Focus on the transition from Ab Major to the dominant Eb chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "Db, Fm, Eb, Ab",
            "notes": "Focus on resolving the dominant Eb chord back to the rich Ab Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "Ab, Fm, Db, Eb",
            "notes": "Focus on Ab Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "Ab, Eb, Fm, Db",
            "notes": "Use Ab Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "A Major Triad",
    category: "Major",
    root: "A",
    formula: "1 - 3 - 5",
    notes: ["A", "C#", "E"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["A", "C#", "E"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["C#", "E", "A"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["E", "A", "C#"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "A luminous, cheerful chord. Perfect for energetic worship builds.",
    gospelApplication: "Common secondary dominant, heading to D major.",
    description: "Uses A, a sharp C# third, and E. Radiant and brilliant.",
    exampleSongs: ["What A Beautiful Name (Hillsong)", "Lord I Need You (Matt Maher)", "Grace to Grace (Hillsong)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "A, D, E, F#m",
            "notes": "Play A Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "D, A, E, F#m",
            "notes": "Focus on voicing the A Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "A, D, E, F#m",
            "notes": "Use A Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "D, A, E, F#m",
            "notes": "Begin the chorus with a rich D major triad resolving down to the standard A Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "A, D, E, F#m",
            "notes": "Use the A Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "A, D, A, E",
            "notes": "Keep the A Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "A, E, F#m, D",
            "notes": "Focus on the transition from A Major to the dominant E chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "D, F#m, E, A",
            "notes": "Focus on resolving the dominant E chord back to the rich A Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "A, F#m, D, E",
            "notes": "Focus on A Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "A, E, F#m, D",
            "notes": "Use A Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Bb Major Triad",
    category: "Major",
    root: "Bb",
    formula: "1 - 3 - 5",
    notes: ["Bb", "D", "F"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Bb", "D", "F"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["D", "F", "Bb"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["F", "Bb", "D"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "A warm and massive major triad. Popular in driving mid-tempo ballads.",
    gospelApplication: "Great passing bVII major chord in the key of C Major.",
    description: "Built on Bb, with D third and F fifth. Exceptionally stable and warm.",
    exampleSongs: ["Way Maker (Sinach)", "How Great Thou Art (Traditional key)", "Ever Be (Bethel)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Play Bb Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Eb, Bb, F, Gm",
            "notes": "Focus on voicing the Bb Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Use Bb Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Eb, Bb, F, Gm",
            "notes": "Begin the chorus with a rich Eb major triad resolving down to the standard Bb Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "Bb, Eb, F, Gm",
            "notes": "Use the Bb Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "Bb, Eb, Bb, F",
            "notes": "Keep the Bb Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "Bb, F, Gm, Eb",
            "notes": "Focus on the transition from Bb Major to the dominant F chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "Eb, Gm, F, Bb",
            "notes": "Focus on resolving the dominant F chord back to the rich Bb Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "Bb, Gm, Eb, F",
            "notes": "Focus on Bb Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "Bb, F, Gm, Eb",
            "notes": "Use Bb Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "B Major Triad",
    category: "Major",
    root: "B",
    formula: "1 - 3 - 5",
    notes: ["B", "D#", "F#"],
    midiOffsets: [0, 4, 7],
    intervals: ["Major Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["B", "D#", "F#"], midiOffsets: [0, 4, 7] },
      { name: "First Inversion", notes: ["D#", "F#", "B"], midiOffsets: [4, 7, 12] },
      { name: "Second Inversion", notes: ["F#", "B", "D#"], midiOffsets: [7, 12, 16] }
    ],
    worshipApplication: "Very crisp and bright major sound. Sharp and highly responsive.",
    gospelApplication: "Excellent dominant arrival or leading tone in E major systems.",
    description: "Composed of B, D# third, and F# fifth. Distinctly sharp and brilliant.",
    exampleSongs: ["This Is Amazing Grace (Phil Wickham)", "Glorious Day (Passion)", "Miracles (Jesus Culture)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "B, E, F#, G#m",
            "notes": "Play B Major as the stable home chord. Practice standard wrist relaxation on the transitions.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "E, B, F#, G#m",
            "notes": "Focus on voicing the B Major triad cleanly in first inversion to resolve the IV chord preceding it.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "B, E, F#, G#m",
            "notes": "Use B Major to anchor the bridge: 'Holy, there is no one like you'. Let the chord ring clearly.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "E, B, F#, G#m",
            "notes": "Begin the chorus with a rich E major triad resolving down to the standard B Major triad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "B, E, F#, G#m",
            "notes": "Use the B Major triad to build the chorus energy. Keep right-hand chord voicings light and simple.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "B, E, B, F#",
            "notes": "Keep the B Major triad flowing in a gentle 3/4 waltz rhythm. Focus on simple down-up-up patterns.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "B, F#, G#m, E",
            "notes": "Focus on the transition from B Major to the dominant F# chord for a bright, open progression.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Great Are You Lord",
            "chords": "E, G#m, F#, B",
            "notes": "Focus on resolving the dominant F# chord back to the rich B Major home tonic with deep expression.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "How Great Is Our God",
            "chords": "B, G#m, E, F#",
            "notes": "Focus on B Major as the home tonic. Strike firmly on beat 1 with solid left-hand octave coordination.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Shout to the Lord",
            "chords": "B, F#, G#m, E",
            "notes": "Use B Major as the foundational tonic to open this majestic anthem. Keep the tone warm and spacious.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Minor Triad",
    category: "Minor",
    root: "C",
    formula: "1 - b3 - 5",
    notes: ["C", "Eb", "G"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C", "Eb", "G"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["Eb", "G", "C"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["G", "C", "Eb"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Used to evoke repentance, deep emotion, awe, or solemnity.",
    gospelApplication: "Acts as a bridge chord, e.g., the ii chord or a passing iv chord in progressions.",
    description: "Lower the third of C major (E) by a half step to Eb. Reflective, mysterious, and rich.",
    exampleSongs: ["In The Hall of the Mountain King", "You Say (Lauren Daigle)", "Clocks (Coldplay)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Focus on the emotional build starting directly on the Cm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "Eb, Ab, Eb, Bb, Cm",
            "notes": "Practice transitioning to the Cm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "Eb, Ab, Cm, Bb",
            "notes": "Focus on the Cm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "Ab, Eb, Bb, Cm",
            "notes": "Use the Cm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "The driving 6/8 groove starts directly on the Cm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Cm, Ab, Eb, Bb",
            "notes": "Atmospheric and deep. Focus on solid Cm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "Eb, Cm, Bb, Eb",
            "notes": "Practice the verse transition: [I] to Cm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "Eb, Bb, Cm, Ab",
            "notes": "The chorus hits the Cm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "Eb, Ab, Eb, Bb, Cm",
            "notes": "Focus on the Cm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "Eb, Bb, Ab, Cm",
            "notes": "The verse starts on the major tonic and resolves down to the Cm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C# Minor Triad",
    category: "Minor",
    root: "C#",
    formula: "1 - b3 - 5",
    notes: ["C#", "E", "G#"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C#", "E", "G#"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["E", "G#", "C#"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["G#", "C#", "E"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Provides massive harmonic drama. Excellent in reflective verses.",
    gospelApplication: "Highly favored relative minor chord in Gospel. Rich and thick.",
    description: "Uses C#, natural E third, and G# fifth. Melancholic and dramatic.",
    exampleSongs: ["Crucified with Christ", "Gratitude (Brandon Lake - original C#m)", "Scars (I Am They)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "C#m, A, E, B",
            "notes": "Focus on the emotional build starting directly on the C#m minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "E, A, E, B, C#m",
            "notes": "Practice transitioning to the C#m minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "E, A, C#m, B",
            "notes": "Focus on the C#m minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "A, E, B, C#m",
            "notes": "Use the C#m minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "C#m, A, E, B",
            "notes": "The driving 6/8 groove starts directly on the C#m minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "C#m, A, E, B",
            "notes": "Atmospheric and deep. Focus on solid C#m minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "E, C#m, B, E",
            "notes": "Practice the verse transition: [I] to C#m minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "E, B, C#m, A",
            "notes": "The chorus hits the C#m minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "E, A, E, B, C#m",
            "notes": "Focus on the C#m minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "E, B, A, C#m",
            "notes": "The verse starts on the major tonic and resolves down to the C#m minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "D Minor Triad",
    category: "Minor",
    root: "D",
    formula: "1 - b3 - 5",
    notes: ["D", "F", "A"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["D", "F", "A"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["F", "A", "D"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["A", "D", "F"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Deeply emotional minor triad. Represents reflective awe.",
    gospelApplication: "Used as the ii chord in C Major, foundational passing chord.",
    description: "Uses D, F natural, and A. Classical, somber, and robust.",
    exampleSongs: ["Sutton Grange", "Our God (Chris Tomlin - original bridge)", "Another One Bites the Dust (Queen)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Dm, Bb, F, C",
            "notes": "Focus on the emotional build starting directly on the Dm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "F, Bb, F, C, Dm",
            "notes": "Practice transitioning to the Dm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "F, Bb, Dm, C",
            "notes": "Focus on the Dm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "Bb, F, C, Dm",
            "notes": "Use the Dm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Dm, Bb, F, C",
            "notes": "The driving 6/8 groove starts directly on the Dm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Dm, Bb, F, C",
            "notes": "Atmospheric and deep. Focus on solid Dm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "F, Dm, C, F",
            "notes": "Practice the verse transition: [I] to Dm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "F, C, Dm, Bb",
            "notes": "The chorus hits the Dm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "F, Bb, F, C, Dm",
            "notes": "Focus on the Dm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "F, C, Bb, Dm",
            "notes": "The verse starts on the major tonic and resolves down to the Dm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Eb Minor Triad",
    category: "Minor",
    root: "Eb",
    formula: "1 - b3 - 5",
    notes: ["Eb", "Gb", "Bb"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Eb", "Gb", "Bb"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["Gb", "Bb", "Eb"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["Bb", "Eb", "Gb"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Sustains a warm, dark background drone. Highly atmospheric.",
    gospelApplication: "Relative minor chord in flat key progressions, extremely plush.",
    description: "Uses Eb, Gb natural third, and Bb. Exceptionally dark and somber.",
    exampleSongs: ["Take Five (Dave Brubeck)", "Gospel Slow Ballads in Ebm", "Superstition (Stevie Wonder)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Focus on the emotional build starting directly on the Ebm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "Gb, B, Gb, Db, Ebm",
            "notes": "Practice transitioning to the Ebm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "Gb, B, Ebm, Db",
            "notes": "Focus on the Ebm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "B, Gb, Db, Ebm",
            "notes": "Use the Ebm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Ebm, B, Gb, Db",
            "notes": "The driving 6/8 groove starts directly on the Ebm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Ebm, B, Gb, Db",
            "notes": "Atmospheric and deep. Focus on solid Ebm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "Gb, Ebm, Db, Gb",
            "notes": "Practice the verse transition: [I] to Ebm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "Gb, Db, Ebm, B",
            "notes": "The chorus hits the Ebm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "Gb, B, Gb, Db, Ebm",
            "notes": "Focus on the Ebm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "Gb, Db, B, Ebm",
            "notes": "The verse starts on the major tonic and resolves down to the Ebm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "E Minor Triad",
    category: "Minor",
    root: "E",
    formula: "1 - b3 - 5",
    notes: ["E", "G", "B"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["E", "G", "B"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["G", "B", "E"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["B", "E", "G"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Organic and warm minor sound. Highly approaching and acoustic.",
    gospelApplication: "The iii chord in C Major, excellent passing substitution.",
    description: "Uses E, G natural, and B. Accessible, organic, and melancholic.",
    exampleSongs: ["Gratitude (Brandon Lake)", "Come As You Are (Crowder)", "Billie Jean (Michael Jackson)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Em, C, G, D",
            "notes": "Focus on the emotional build starting directly on the Em minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "G, C, G, D, Em",
            "notes": "Practice transitioning to the Em minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "G, C, Em, D",
            "notes": "Focus on the Em minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "C, G, D, Em",
            "notes": "Use the Em minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Em, C, G, D",
            "notes": "The driving 6/8 groove starts directly on the Em minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Em, C, G, D",
            "notes": "Atmospheric and deep. Focus on solid Em minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "G, Em, D, G",
            "notes": "Practice the verse transition: [I] to Em minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "G, D, Em, C",
            "notes": "The chorus hits the Em minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "G, C, G, D, Em",
            "notes": "Focus on the Em minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "G, D, C, Em",
            "notes": "The verse starts on the major tonic and resolves down to the Em minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F Minor Triad",
    category: "Minor",
    root: "F",
    formula: "1 - b3 - 5",
    notes: ["F", "Ab", "C"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["F", "Ab", "C"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["Ab", "C", "F"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["C", "F", "Ab"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "The classic 'emotional arrival' minor iv chord resolving to I major.",
    gospelApplication: "Fundamental passing minor iv, adds immediate high drama.",
    description: "Uses F, Ab natural third, and C. Exceptionally solemn and powerful.",
    exampleSongs: ["God of This City (Chris Tomlin)", "Stay (Rihanna)", "Smells Like Teen Spirit (Nirvana)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Fm, Db, Ab, Eb",
            "notes": "Focus on the emotional build starting directly on the Fm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "Ab, Db, Ab, Eb, Fm",
            "notes": "Practice transitioning to the Fm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "Ab, Db, Fm, Eb",
            "notes": "Focus on the Fm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "Db, Ab, Eb, Fm",
            "notes": "Use the Fm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Fm, Db, Ab, Eb",
            "notes": "The driving 6/8 groove starts directly on the Fm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Fm, Db, Ab, Eb",
            "notes": "Atmospheric and deep. Focus on solid Fm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "Ab, Fm, Eb, Ab",
            "notes": "Practice the verse transition: [I] to Fm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "Ab, Eb, Fm, Db",
            "notes": "The chorus hits the Fm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "Ab, Db, Ab, Eb, Fm",
            "notes": "Focus on the Fm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "Ab, Eb, Db, Fm",
            "notes": "The verse starts on the major tonic and resolves down to the Fm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F# Minor Triad",
    category: "Minor",
    root: "F#",
    formula: "1 - b3 - 5",
    notes: ["F#", "A", "C#"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["F#", "A", "C#"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["A", "C#", "F#"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["C#", "F#", "A"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Crisp and sharp minor triad. Standard in contemporary guitar formats.",
    gospelApplication: "The relative minor of A Major, perfect for intense gospel arrivals.",
    description: "Uses F#, A natural, and C#. Brightly sharp yet melancholic.",
    exampleSongs: ["Living Hope (Phil Wickham - Bridge)", "Cornerstone (Hillsong - Bridge)", "Whom Shall I Fear (Chris Tomlin)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "F#m, D, A, E",
            "notes": "Focus on the emotional build starting directly on the F#m minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "A, D, A, E, F#m",
            "notes": "Practice transitioning to the F#m minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "A, D, F#m, E",
            "notes": "Focus on the F#m minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "D, A, E, F#m",
            "notes": "Use the F#m minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "F#m, D, A, E",
            "notes": "The driving 6/8 groove starts directly on the F#m minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "F#m, D, A, E",
            "notes": "Atmospheric and deep. Focus on solid F#m minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "A, F#m, E, A",
            "notes": "Practice the verse transition: [I] to F#m minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "A, E, F#m, D",
            "notes": "The chorus hits the F#m minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "A, D, A, E, F#m",
            "notes": "Focus on the F#m minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "A, E, D, F#m",
            "notes": "The verse starts on the major tonic and resolves down to the F#m minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G Minor Triad",
    category: "Minor",
    root: "G",
    formula: "1 - b3 - 5",
    notes: ["G", "Bb", "D"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["G", "Bb", "D"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["Bb", "D", "G"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["D", "G", "Bb"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Evokes majestic sorrow and heavy symphonic layers. Highly tragic.",
    gospelApplication: "The minor v chord in key transitions and modulation setups.",
    description: "Uses G, Bb, and D. Distinctly robust, solemn, and dark.",
    exampleSongs: ["Symphony No. 40 (Mozart)", "People Need the Lord", "Gospel Ballads in Gm"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Focus on the emotional build starting directly on the Gm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "Bb, Eb, Bb, F, Gm",
            "notes": "Practice transitioning to the Gm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "Bb, Eb, Gm, F",
            "notes": "Focus on the Gm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "Eb, Bb, F, Gm",
            "notes": "Use the Gm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Gm, Eb, Bb, F",
            "notes": "The driving 6/8 groove starts directly on the Gm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Gm, Eb, Bb, F",
            "notes": "Atmospheric and deep. Focus on solid Gm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "Bb, Gm, F, Bb",
            "notes": "Practice the verse transition: [I] to Gm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "Bb, F, Gm, Eb",
            "notes": "The chorus hits the Gm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "Bb, Eb, Bb, F, Gm",
            "notes": "Focus on the Gm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "Bb, F, Eb, Gm",
            "notes": "The verse starts on the major tonic and resolves down to the Gm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "G# Minor Triad",
    category: "Minor",
    root: "G#",
    formula: "1 - b3 - 5",
    notes: ["G#", "B", "D#"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["G#", "B", "D#"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["B", "D#", "G#"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["D#", "G#", "B"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Very sharp and bright minor sound. Highly responsive and clean.",
    gospelApplication: "Excellent relative minor chord in E Major structures.",
    description: "Uses G#, B natural third, and D# fifth. Sharp, bright, and tense.",
    exampleSongs: ["Cornerstone (Hillsong - original key)", "Great Are You Lord (transposed)", "Beautiful Things (Gungor)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "G#m, E, B, F#",
            "notes": "Focus on the emotional build starting directly on the G#m minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "B, E, B, F#, G#m",
            "notes": "Practice transitioning to the G#m minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "B, E, G#m, F#",
            "notes": "Focus on the G#m minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "E, B, F#, G#m",
            "notes": "Use the G#m minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "G#m, E, B, F#",
            "notes": "The driving 6/8 groove starts directly on the G#m minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "G#m, E, B, F#",
            "notes": "Atmospheric and deep. Focus on solid G#m minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "B, G#m, F#, B",
            "notes": "Practice the verse transition: [I] to G#m minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "B, F#, G#m, E",
            "notes": "The chorus hits the G#m minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "B, E, B, F#, G#m",
            "notes": "Focus on the G#m minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "B, F#, E, G#m",
            "notes": "The verse starts on the major tonic and resolves down to the G#m minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "A Minor Triad",
    category: "Minor",
    root: "A",
    formula: "1 - b3 - 5",
    notes: ["A", "C", "E"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["A", "C", "E"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["C", "E", "A"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["E", "A", "C"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "The relative minor (vi) of C Major. Perfect for dramatic bridges.",
    gospelApplication: "Highly standard starting minor anchor in minor key sets.",
    description: "Uses A, C natural, and E. Symmetrical, clean, and expressive.",
    exampleSongs: ["Graves Into Gardens (Elevation - original key)", "Cornerstone (Hillsong - transposed)", "House of the Rising Sun"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Am, F, C, G",
            "notes": "Focus on the emotional build starting directly on the Am minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "C, F, C, G, Am",
            "notes": "Practice transitioning to the Am minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "C, F, Am, G",
            "notes": "Focus on the Am minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "F, C, G, Am",
            "notes": "Use the Am minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Am, F, C, G",
            "notes": "The driving 6/8 groove starts directly on the Am minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Am, F, C, G",
            "notes": "Atmospheric and deep. Focus on solid Am minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "C, Am, G, C",
            "notes": "Practice the verse transition: [I] to Am minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "C, G, Am, F",
            "notes": "The chorus hits the Am minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "C, F, C, G, Am",
            "notes": "Focus on the Am minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "C, G, F, Am",
            "notes": "The verse starts on the major tonic and resolves down to the Am minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "Bb Minor Triad",
    category: "Minor",
    root: "Bb",
    formula: "1 - b3 - 5",
    notes: ["Bb", "Db", "F"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["Bb", "Db", "F"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["Db", "F", "Bb"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["F", "Bb", "Db"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Warm, dark, and deeply resonant minor tone. Richly atmospheric.",
    gospelApplication: "Common in modern gospel transitions to flat minor keys.",
    description: "Uses Bb, Db, and F. Saturated, thick, and highly comforting.",
    exampleSongs: ["Way Maker (Sinach - relative minor)", "How Great Thou Art (relative minor)", "Deep Atmospheric Interludes"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Focus on the emotional build starting directly on the Bbm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "Db, Gb, Db, Ab, Bbm",
            "notes": "Practice transitioning to the Bbm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "Db, Gb, Bbm, Ab",
            "notes": "Focus on the Bbm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "Gb, Db, Ab, Bbm",
            "notes": "Use the Bbm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "The driving 6/8 groove starts directly on the Bbm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Bbm, Gb, Db, Ab",
            "notes": "Atmospheric and deep. Focus on solid Bbm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "Db, Bbm, Ab, Db",
            "notes": "Practice the verse transition: [I] to Bbm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "Db, Ab, Bbm, Gb",
            "notes": "The chorus hits the Bbm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "Db, Gb, Db, Ab, Bbm",
            "notes": "Focus on the Bbm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "Db, Ab, Gb, Bbm",
            "notes": "The verse starts on the major tonic and resolves down to the Bbm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "B Minor Triad",
    category: "Minor",
    root: "B",
    formula: "1 - b3 - 5",
    notes: ["B", "D", "F#"],
    midiOffsets: [0, 3, 7],
    intervals: ["Minor Third", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 3, 5],
      leftHand: [5, 3, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["B", "D", "F#"], midiOffsets: [0, 3, 7] },
      { name: "First Inversion", notes: ["D", "F#", "B"], midiOffsets: [3, 7, 12] },
      { name: "Second Inversion", notes: ["F#", "B", "D"], midiOffsets: [7, 12, 15] }
    ],
    worshipApplication: "Very popular minor chord in modern rock-worship and power ballads.",
    gospelApplication: "The relative minor in D Major systems, standard gospel anchor.",
    description: "Uses B, D natural, and F# fifth. Symmetrical and highly robust.",
    exampleSongs: ["Goodness of God (original bridge in Bm)", "Build My Life (original relative minor)", "Tremble (Bethel)"],
    practiceSongs: [
      {
            "title": "Gratitude",
            "chords": "Bm, G, D, A",
            "notes": "Focus on the emotional build starting directly on the Bm minor chord. Keep your wrist loose and relaxed.",
            "tempo": 75,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God (Relative minor section)",
            "chords": "D, G, D, A, Bm",
            "notes": "Practice transitioning to the Bm minor chord on the bridge: 'Your goodness is running after me'.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone (Pre-Chorus minor transition)",
            "chords": "D, G, Bm, A",
            "notes": "Focus on the Bm minor chord during the pre-chorus shift to create rich, dramatic harmonic tension.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "10,000 Reasons (Bridge minor pass)",
            "chords": "G, D, A, Bm",
            "notes": "Use the Bm minor chord as a passing bridge to add deep emotional value to the soaring melody.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Reckless Love",
            "chords": "Bm, G, D, A",
            "notes": "The driving 6/8 groove starts directly on the Bm minor triad. Keep the bass line solid and accented.",
            "tempo": 83,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Tremble",
            "chords": "Bm, G, D, A",
            "notes": "Atmospheric and deep. Focus on solid Bm minor triad block chords over a warm, low synthesizer drone.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Who You Say I Am (Relative minor verse)",
            "chords": "D, Bm, A, D",
            "notes": "Practice the verse transition: [I] to Bm minor triad, highlighting the minor third voice leading.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "What A Beautiful Name (Chorus minor drop)",
            "chords": "D, A, Bm, G",
            "notes": "The chorus hits the Bm minor chord on 'What a beautiful name it is'. Make it sound rich and spacious.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You (Bridge minor section)",
            "chords": "D, G, D, A, Bm",
            "notes": "Focus on the Bm minor triad as a soft, comforting rest point on 'Every hour I need you'.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Living Hope",
            "chords": "D, A, G, Bm",
            "notes": "The verse starts on the major tonic and resolves down to the Bm minor triad. Ensure smooth, stepwise fingerings.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Suspended 4",
    category: "Suspended",
    root: "C",
    formula: "1 - 4 - 5",
    notes: ["C", "F", "G"],
    midiOffsets: [0, 5, 7],
    intervals: ["Perfect Fourth", "Perfect Fifth"],
    fingerings: {
      rightHand: [1, 4, 5],
      leftHand: [5, 2, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C", "F", "G"], midiOffsets: [0, 5, 7] },
      { name: "First Inversion", notes: ["F", "G", "C"], midiOffsets: [5, 7, 12] },
      { name: "Second Inversion", notes: ["G", "C", "F"], midiOffsets: [7, 12, 17] }
    ],
    worshipApplication: "Perfect for resolving back to C Major. Play Csus4 then C Major to create instant harmonic motion on a sustained chord.",
    gospelApplication: "An essential tension-builder on V7 chords (e.g. G7sus4 resolving to G7).",
    description: "Replaces the third (E) with the fourth (F). Highly floating, unresolved sound.",
    exampleSongs: ["Great Are You Lord (Chris Tomlin)", "Here I Am to Worship (Tim Hughes)", "Hosanna (Praise Intro)"],
    practiceSongs: [
      {
            "title": "Great Are You Lord",
            "chords": "C, Csus4, F, Am",
            "notes": "Resolve Csus4 back to C major to create a beautiful pulsing rhythm on the verse.",
            "tempo": 72,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Here I Am to Worship",
            "chords": "G, D, Em, Csus4",
            "notes": "The Csus4 chord adds a perfect floating suspension before resolving down to the tonic.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Hosanna (Praise Intro)",
            "chords": "C, Csus4, Am, G",
            "notes": "Play Csus4 during the intro lines to mimic the signature guitar and keyboard riff.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Shout to the Lord",
            "chords": "C, Csus4, G, Am",
            "notes": "Use Csus4 on the transition of the verse to add immediate, modern harmonic lift.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Cornerstone",
            "chords": "C, Csus4, F, G",
            "notes": "Add Csus4 to decorate the major-one chord on the quiet piano intro and verses.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Goodness of God",
            "chords": "G, Csus4, C, D",
            "notes": "Use Csus4 to suspend the G major chord before resolving cleanly down to C major.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "C, Csus4, G, Em",
            "notes": "Practice moving from Csus4 to C major to vary your verse keyboard accompaniment.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "In Christ Alone",
            "chords": "C, Csus4, F, G",
            "notes": "Use Csus4 on 'In Christ alone, my hope is found' to elevate the tonic chord shape.",
            "tempo": 68,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Way Maker",
            "chords": "Csus4, C, G, Am",
            "notes": "Add the suspended 4th to the tonic C chord for a modern, highly atmospheric touch.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "C, Csus4, G, Am",
            "notes": "Slightly suspend the C major chord with Csus4 to create a dreamy, floating texture.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Major 7",
    category: "Seventh",
    root: "C",
    formula: "1 - 3 - 5 - 7",
    notes: ["C", "E", "G", "B"],
    midiOffsets: [0, 4, 7, 11],
    intervals: ["Major Third", "Perfect Fifth", "Major Seventh"],
    fingerings: {
      rightHand: [1, 2, 3, 5],
      leftHand: [5, 3, 2, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C", "E", "G", "B"], midiOffsets: [0, 4, 7, 11] },
      { name: "First Inversion", notes: ["E", "G", "B", "C"], midiOffsets: [4, 7, 11, 12] }
    ],
    worshipApplication: "Adds a dreamy, lush layer to your piano playing. Commonly used instead of a plain Major chord for verses.",
    gospelApplication: "Warm, smooth R&B and Gospel foundation.",
    description: "Adds the 7th scale step (B) to the major triad. Elegant, jazzy, and emotional.",
    exampleSongs: ["Don't Know Why (Norah Jones)", "Maybe I'm Amazed (Paul McCartney)", "Oceans (Hillsong - transposed)"],
    practiceSongs: [
      {
            "title": "Oceans (Where Feet May Fail)",
            "chords": "Bm, A/C#, D, A, G, Cmaj7",
            "notes": "Substitute Cmaj7 for a dreamy, deep atmospheric texture on the instrumental bridge.",
            "tempo": 64,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Build My Life",
            "chords": "Cmaj7, F, G, Am",
            "notes": "Use Cmaj7 instead of C Major on the verse to create a shimmering, modern worship sound.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "What A Beautiful Name",
            "chords": "Cmaj7, G, Am, F",
            "notes": "Try Cmaj7 on the verse lines for a warmer, R&B-infused vocal support.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Forever",
            "chords": "Cmaj7, Am7, F, G",
            "notes": "Replace the standard C triad with Cmaj7 to enrich the chorus transition.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Graves Into Gardens",
            "chords": "Cmaj7, F, Am, G",
            "notes": "Add the major 7th note (B) to the C chord to create a lush, modern chord color.",
            "tempo": 70,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Living Hope",
            "chords": "Cmaj7, G, F, Am",
            "notes": "Play Cmaj7 on the quiet acoustic verse for a soft, peaceful classical keyboard vibe.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You",
            "chords": "Cmaj7, F, G, Am",
            "notes": "Use Cmaj7 as a gentle rest point. The major 7th adds a sweet, longing emotional quality.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Worthy Of It All",
            "chords": "Cmaj7, G, D, Am",
            "notes": "Perfect substitute chord for the slow, rolling pad-heavy transitions on the chorus.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Amazing Grace",
            "chords": "Cmaj7, Fmaj7, Cmaj7, G",
            "notes": "Gives a gorgeous, modern jazzy arrangement to the traditional hymn melody.",
            "tempo": 80,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone",
            "chords": "Cmaj7, F, Am, G",
            "notes": "Use Cmaj7 on the bridge to create an expansive, floating feeling before the big build.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "C Added 9 (Cadd9)",
    category: "Added Tone",
    root: "C",
    formula: "1 - 3 - 5 - 9",
    notes: ["C", "E", "G", "D"],
    midiOffsets: [0, 4, 7, 14],
    intervals: ["Major Third", "Perfect Fifth", "Major Ninth"],
    fingerings: {
      rightHand: [1, 2, 3, 5],
      leftHand: [5, 3, 2, 1]
    },
    inversions: [
      { name: "Root Position", notes: ["C", "E", "G", "D"], midiOffsets: [0, 4, 7, 14] }
    ],
    worshipApplication: "The standard worship chord replacement. Instead of C major, always try playing Cadd9 (C-D-E-G or C-E-G-D) for a shimmering, professional sound.",
    gospelApplication: "Standard extension, often voiced as C9 (with Bb) or Cadd9.",
    description: "Adds the 9th step (D) to the standard C major chord while keeping the third. Peaceful, beautiful, and sparkling.",
    exampleSongs: ["Goodness of God (Bethel)", "10,000 Reasons (Matt Redman)", "Who You Say I Am (Hillsong)"],
    practiceSongs: [
      {
            "title": "Goodness of God",
            "chords": "Cadd9, G, Em, D",
            "notes": "The Cadd9 chord is the gold standard for acoustic worship piano. Shimmers beautifully.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "10,000 Reasons",
            "chords": "Cadd9, G, D, Em",
            "notes": "Use Cadd9 instead of C major. The added 9th (D) blends perfectly with the G major family.",
            "tempo": 73,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Who You Say I Am",
            "chords": "Cadd9, G, Em, D",
            "notes": "Practice keeping the right-hand ring and pinky fingers anchored on G and D notes.",
            "tempo": 86,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Build My Life",
            "chords": "Cadd9, G, Em, D",
            "notes": "Anchoring the Cadd9 on the verse creates a modern, highly stable keyboard texture.",
            "tempo": 68,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Living Hope",
            "chords": "Cadd9, G, Em, D",
            "notes": "Use Cadd9 to build the massive verse lines. It sounds full and lush without being muddy.",
            "tempo": 71,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Holy Forever",
            "chords": "Cadd9, G, D, Em",
            "notes": "Add the Cadd9 on the chorus for a massive, stadium-sized chord resonance.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Graves Into Gardens",
            "chords": "Cadd9, G, Em, D",
            "notes": "Keep the D note ringing in the right hand to create a smooth, continuous chime.",
            "tempo": 70,
            "timeSignature": "6/8",
            "difficulty": "Intermediate"
      },
      {
            "title": "Way Maker",
            "chords": "Cadd9, G, D, Em",
            "notes": "Begin the chorus with Cadd9. Let it ring out slowly over a warm synth pad.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Lord I Need You",
            "chords": "Cadd9, G, D, Em",
            "notes": "Voice the Cadd9 with a gentle rolling arpeggio to sound sweet and prayerful.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone",
            "chords": "Cadd9, G, Em, D",
            "notes": "Practice quick transitions to and from Cadd9 on the fast, driving chorus.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  },
  {
    name: "F/G (F over G)",
    category: "Slash Chord",
    root: "G",
    formula: "IV / V Bass",
    notes: ["G", "F", "A", "C"],
    midiOffsets: [-7, 5, 9, 12], // G is played in the bass, F-A-C in right hand
    intervals: ["Bass Root", "Minor Seventh", "Major Ninth", "Perfect Eleventh"],
    fingerings: {
      rightHand: [1, 3, 5], // playing F major triad
      leftHand: [5] // playing G in bass
    },
    inversions: [],
    worshipApplication: "The absolute ultimate 'Worship Cadence' chord. Play F/G and resolve it down to C Major. It gives an incredibly lush, cinematic suspension.",
    gospelApplication: "An essential eleventh chord substitution, perfect for smooth dominant arrivals.",
    description: "An F major triad (F - A - C) played in the right hand over a G bass note in the left hand. Sounds modern, expansive, and floating.",
    exampleSongs: ["Lord I Offer My Life to You", "Shout to the Lord (Darlene Zschech)", "Turn Your Eyes Upon Jesus"],
    practiceSongs: [
      {
            "title": "Lord I Offer My Life to You",
            "chords": "C, F/G, C, F/G",
            "notes": "Use F/G as the classic introductory passing chord back to C major.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Shout to the Lord",
            "chords": "C, F/G, C, F/G",
            "notes": "Play F/G on the word 'shout' to create an incredible, lush eleventh suspension.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Turn Your Eyes Upon Jesus",
            "chords": "C, F/G, G7, C",
            "notes": "Transition from F/G down to G7 to resolve beautifully on C Major.",
            "tempo": 78,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Great Is Thy Faithfulness",
            "chords": "C, F/G, C, F/G",
            "notes": "Play F/G as a majestic, classical suspension before resolving to C major.",
            "tempo": 84,
            "timeSignature": "3/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "Hosanna (F/G transitions)",
            "chords": "C, F/G, Am, G",
            "notes": "Use F/G to drive the bridge build-up, keeping the left hand firmly on G.",
            "tempo": 76,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "As the Deer",
            "chords": "C, F/G, Am, G",
            "notes": "A perfect emotional passing chord. The F triad over the G bass creates a longing quality.",
            "tempo": 72,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Worthy Is the Lamb",
            "chords": "C, F/G, C, F/G",
            "notes": "Play F/G to usher in the chorus arrival. Let the right-hand F triad ring clear.",
            "tempo": 74,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      },
      {
            "title": "To God Be the Glory",
            "chords": "C, F/G, G7, C",
            "notes": "A traditional hymnal transition. Voice the F/G fully with wide octave bass.",
            "tempo": 92,
            "timeSignature": "3/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Holy, Holy, Holy",
            "chords": "C, F/G, C, F/G",
            "notes": "Use F/G on 'Merciful and Mighty' to give a modern, rich orchestral coloring.",
            "tempo": 80,
            "timeSignature": "4/4",
            "difficulty": "Beginner"
      },
      {
            "title": "Cornerstone",
            "chords": "C, F/G, Am, G",
            "notes": "Use F/G on the pre-chorus lines to suspend the harmony before the chorus release.",
            "tempo": 98,
            "timeSignature": "4/4",
            "difficulty": "Intermediate"
      }
]
  }
];
