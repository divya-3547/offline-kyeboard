import React, { useState } from "react";
import { BookOpen, CheckCircle, ArrowRight, Play, Award, RotateCcw } from "lucide-react";
import { playTone } from "../utils/audio";

interface MusicTheoryAcademyProps {
  onTheoryQuizPassed?: (xpGained: number) => void;
}

export default function MusicTheoryAcademy({ onTheoryQuizPassed }: MusicTheoryAcademyProps) {
  const [activeCategory, setActiveCategory] = useState<"Staff" | "Intervals" | "Worship Harmony">("Staff");
  
  // Flashcard game state
  const [gameActive, setGameActive] = useState(false);
  const [currentClef, setCurrentClef] = useState<"Treble" | "Bass">("Treble");
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [guessResult, setGuessResult] = useState<"correct" | "wrong" | null>(null);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);

  // Notes database with absolute positions on staff
  const trebleNotes = [
    { name: "C4", midi: 60, staffOffset: 5, label: "Middle C" }, // C4 is below staff
    { name: "D4", midi: 62, staffOffset: 4 },
    { name: "E4", midi: 64, staffOffset: 3 }, // First line
    { name: "F4", midi: 65, staffOffset: 2 }, // First space
    { name: "G4", midi: 67, staffOffset: 1 }, // Second line
    { name: "A4", midi: 69, staffOffset: 0 }, // Second space
    { name: "B4", midi: 71, staffOffset: -1 }, // Third line
    { name: "C5", midi: 72, staffOffset: -2 }, // Third space
    { name: "D5", midi: 74, staffOffset: -3 }, // Fourth line
    { name: "E5", midi: 76, staffOffset: -4 }, // Fourth space
    { name: "F5", midi: 77, staffOffset: -5 }  // Fifth line
  ];

  const bassNotes = [
    { name: "G2", midi: 43, staffOffset: 3 }, // First line
    { name: "A2", midi: 45, staffOffset: 2 }, // First space
    { name: "B2", midi: 47, staffOffset: 1 }, // Second line
    { name: "C3", midi: 48, staffOffset: 0 }, // Second space
    { name: "D3", midi: 50, staffOffset: -1 }, // Third line
    { name: "E3", midi: 52, staffOffset: -2 }, // Third space
    { name: "F3", midi: 53, staffOffset: -3 }, // Fourth line
    { name: "G3", midi: 55, staffOffset: -4 }, // Fourth space
    { name: "A3", midi: 57, staffOffset: -5 }  // Fifth line
  ];

  const notesList = currentClef === "Treble" ? trebleNotes : bassNotes;
  const activeNote = notesList[currentNoteIndex];

  const handleNoteGuess = (guessedName: string) => {
    if (guessedName === activeNote.name.substring(0, 1)) {
      setGuessResult("correct");
      setScore((prev) => prev + 20);
      setStreak((prev) => prev + 1);
      playTone(activeNote.midi, 0.6, { instrument: "Piano" });

      // If they reach 5 correct, reward theory XP
      if (streak === 4 && onTheoryQuizPassed) {
        onTheoryQuizPassed(100);
      }

      setTimeout(() => {
        // Next note
        setGuessResult(null);
        setCurrentNoteIndex(Math.floor(Math.random() * notesList.length));
      }, 1000);
    } else {
      setGuessResult("wrong");
      setStreak(0);
      setTimeout(() => {
        setGuessResult(null);
      }, 1200);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Title Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <BookOpen className="w-6 h-6 text-forest-gold" />
            Music Theory Academy
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Demystify clef reading, ledger lines, chord construction, circle of fifths, and modern worship chord progressions.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3 py-1 rounded-xl text-xs font-mono">
          Theory Grade: 1-7 Classical & Worship
        </div>
      </div>

      {/* Categories Tab Selector */}
      <div className="flex bg-forest-cream/5 border border-forest-cream/10 p-1 rounded-xl w-fit">
        {(["Staff", "Intervals", "Worship Harmony"] as const).map((cat) => (
          <button
            key={cat}
            id={`tab-theory-${cat.replace(" ", "-")}`}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-forest-gold text-forest-dark font-black shadow"
                : "text-forest-cream/80 hover:text-forest-gold"
            }`}
            onClick={() => {
              setActiveCategory(cat);
              setGameActive(false);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Material or Flashcard Game */}
        <div className="lg:col-span-7 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          {activeCategory === "Staff" && !gameActive && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Reading Staff Notation</h3>
              <p className="text-xs text-forest-cream/85 leading-relaxed">
                The music staff contains **five horizontal lines** and **four spaces**. Notes can be drawn on lines, in spaces, or on temporary helper lines called **ledger lines** (which extend below or above the staff, such as Middle C).
              </p>

              {/* Explanatory notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                <div className="p-4 bg-forest-dark/40 rounded-xl border border-forest-cream/5">
                  <div className="text-xs font-mono text-forest-gold mb-1">Treble Clef (𝄞) Notes</div>
                  <ul className="text-xs text-forest-cream/85 flex flex-col gap-1 list-disc list-inside">
                    <li>Lines (bottom to top): **E, G, B, D, F** (Every Good Boy Does Fine)</li>
                    <li>Spaces (bottom to top): **F, A, C, E** (Spells FACE)</li>
                  </ul>
                </div>

                <div className="p-4 bg-forest-dark/40 rounded-xl border border-forest-cream/5">
                  <div className="text-xs font-mono text-forest-gold mb-1">Bass Clef (𝄢) Notes</div>
                  <ul className="text-xs text-forest-cream/85 flex flex-col gap-1 list-disc list-inside">
                    <li>Lines (bottom to top): **G, B, D, F, A** (Good Boys Do Fine Always)</li>
                    <li>Spaces (bottom to top): **A, C, E, G** (All Cows Eat Grass)</li>
                  </ul>
                </div>
              </div>

              {/* Play game prompt */}
              <div className="bg-forest-gold/10 border border-forest-gold/25 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-forest-cream font-serif">Test Your Clef Sight-Reading!</h4>
                  <p className="text-[11px] text-forest-cream/80 mt-1">Play the interactive Note Flashcard Game to earn XP and speed up note recognition.</p>
                </div>
                <button
                  id="btn-theory-game-start"
                  onClick={() => {
                    setGameActive(true);
                    setScore(0);
                    setStreak(0);
                    setCurrentNoteIndex(Math.floor(Math.random() * trebleNotes.length));
                  }}
                  className="px-4 py-2 bg-forest-gold hover:bg-amber-400 text-forest-dark font-black text-xs rounded-xl shadow-lg transition cursor-pointer"
                >
                  Start Note Trainer
                </button>
              </div>
            </div>
          )}

          {/* Flashcard Game Active Screen */}
          {gameActive && (
            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center bg-forest-dark/30 p-3 rounded-xl border border-forest-cream/5">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-forest-cream/55 font-mono">CLEF MODE:</span>
                  <div className="flex bg-forest-cream/5 p-0.5 rounded border border-forest-cream/10">
                    {(["Treble", "Bass"] as const).map((cl) => (
                      <button
                        key={cl}
                        id={`btn-theory-clef-${cl}`}
                        onClick={() => {
                          setCurrentClef(cl);
                          setCurrentNoteIndex(Math.floor(Math.random() * (cl === "Treble" ? trebleNotes : bassNotes).length));
                          setStreak(0);
                        }}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${
                          currentClef === cl ? "bg-forest-gold text-forest-dark font-black" : "text-forest-cream/70"
                        }`}
                      >
                        {cl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-right text-xs font-mono text-forest-cream/80">
                  Score: <span className="text-emerald-400 font-bold">{score}</span> · Streak: <span className="text-forest-gold font-bold">{streak}</span>
                </div>
              </div>

              {/* DYNAMIC STAFF RENDERING SVG */}
              <div className="bg-forest-cream rounded-2xl border border-forest-cream/15 shadow-xl p-8 flex justify-center items-center relative overflow-hidden h-44">
                
                {/* 5-line staff structure */}
                <svg className="w-72 h-32 text-gray-800" viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg">
                  {/* Staff lines */}
                  <line x1="10" y1="30" x2="290" y2="30" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10" y1="45" x2="290" y2="45" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10" y1="60" x2="290" y2="60" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10" y1="75" x2="290" y2="75" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="10" y1="90" x2="290" y2="90" stroke="currentColor" strokeWidth="1.5" />

                  {/* Clef Graphics */}
                  {currentClef === "Treble" ? (
                    // Simple Treble clef glyph approximation
                    <g transform="translate(15, 12) scale(0.65)" stroke="currentColor" fill="none" strokeWidth="2.5">
                      <path d="M15 130 C30 110 40 70 20 40 C10 20 -5 10 5 -5 C15 -15 30 -10 30 20 C30 60 -10 80 15 105 Z" />
                      <line x1="15" y1="-10" x2="15" y2="135" strokeWidth="2" />
                      <circle cx="15" cy="135" r="4" fill="currentColor" />
                    </g>
                  ) : (
                    // Simple Bass clef glyph approximation
                    <g transform="translate(15, 45) scale(0.85)" stroke="currentColor" fill="none" strokeWidth="3">
                      <path d="M5 10 C15 -5 30 0 25 20 C20 35 10 40 5 45" strokeLinecap="round" />
                      <circle cx="5" cy="10" r="3" fill="currentColor" />
                      <circle cx="32" cy="10" r="2" fill="currentColor" />
                      <circle cx="32" cy="22" r="2" fill="currentColor" />
                    </g>
                  )}

                  {/* Dynamic Note Placement */}
                  {(() => {
                    // C4 Middle C ledger line requirement
                    const isLedgerLineNeeded = currentClef === "Treble" && activeNote.name === "C4";
                    
                    // Staff positioning calculations
                    // y coordinate of middle line (60px) + offset * step (7.5px)
                    const noteY = 60 + activeNote.staffOffset * 7.5;
                    const noteX = 150;

                    return (
                      <g>
                        {/* Draw ledger line if note is Middle C */}
                        {isLedgerLineNeeded && (
                          <line x1={noteX - 18} y1={noteY} x2={noteX + 18} y2={noteY} stroke="currentColor" strokeWidth="2" />
                        )}

                        {/* Outer glow during correct/incorrect answer feedback */}
                        <ellipse
                          cx={noteX}
                          cy={noteY}
                          rx="9"
                          ry="6.5"
                          transform={`rotate(-20 ${noteX} ${noteY})`}
                          fill={
                            guessResult === "correct"
                              ? "#10B981"
                              : guessResult === "wrong"
                              ? "#EF4444"
                              : "currentColor"
                          }
                        />

                        {/* Note stem (ascending / descending based on staff position) */}
                        <line
                          x1={noteX + 8}
                          y1={noteY}
                          x2={noteX + 8}
                          y2={noteY - 28}
                          stroke={
                            guessResult === "correct"
                              ? "#10B981"
                              : guessResult === "wrong"
                              ? "#EF4444"
                              : "currentColor"
                          }
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })()}
                </svg>

                {/* Score popups */}
                {guessResult === "correct" && (
                  <div className="absolute top-2 right-4 text-emerald-800 font-bold text-xs animate-bounce bg-emerald-100 px-3 py-1 rounded-full border border-emerald-400">
                    Correct! +20 XP
                  </div>
                )}
                {guessResult === "wrong" && (
                  <div className="absolute top-2 right-4 text-red-800 font-bold text-xs animate-pulse bg-red-100 px-3 py-1 rounded-full border border-red-400">
                    Try Again!
                  </div>
                )}
              </div>

              {/* Multiple choice note selections */}
              <div className="grid grid-cols-7 gap-2">
                {["C", "D", "E", "F", "G", "A", "B"].map((noteChar) => (
                  <button
                    key={noteChar}
                    id={`btn-theory-guess-${noteChar}`}
                    onClick={() => handleNoteGuess(noteChar)}
                    className="py-3 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-xl font-bold font-mono text-center text-sm text-forest-cream hover:text-forest-gold transition active:scale-95 cursor-pointer"
                  >
                    {noteChar}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[10px] text-forest-cream/50 font-mono">Streak challenge: Reach 5 correct to pass lesson assessment.</span>
                <button
                  id="btn-theory-game-quit"
                  onClick={() => setGameActive(false)}
                  className="text-xs text-forest-gold hover:underline flex items-center gap-1 cursor-pointer font-bold"
                >
                  <RotateCcw className="w-3 h-3" /> Quit game
                </button>
              </div>
            </div>
          )}

          {activeCategory === "Intervals" && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Understanding Intervals & Ear Mnemonics</h3>
              <p className="text-xs text-forest-cream/80 leading-relaxed">
                An interval is the **distance in pitch** between two notes. Intervals are measured in half steps (semitones) and assigned classical names. Use the songs below as on-the-spot memory hooks!
              </p>

              <div className="bg-forest-dark/40 rounded-xl border border-forest-cream/5 p-4 flex flex-col gap-3">
                <div className="text-xs font-mono text-forest-gold uppercase tracking-widest pb-1 border-b border-forest-cream/10 font-bold">Comprehensive Interval reference table</div>
                
                <div className="grid grid-cols-4 text-[10px] font-mono text-forest-cream/50 border-b border-forest-cream/10 pb-1">
                  <span>INTERVAL</span>
                  <span>HALF STEPS</span>
                  <span>EX. (C key)</span>
                  <span>SONG MNEMONIC HOOK</span>
                </div>

                <div className="flex flex-col gap-2.5 text-xs">
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Minor 2nd</span>
                    <span className="text-forest-cream/60 font-mono">1</span>
                    <span className="text-forest-gold font-mono">C to C#</span>
                    <span className="text-forest-cream/80 italic">Jaws Theme, Für Elise</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Major 2nd</span>
                    <span className="text-forest-cream/60 font-mono">2</span>
                    <span className="text-forest-gold font-mono">C to D</span>
                    <span className="text-forest-cream/80 italic">Happy Birthday, Silent Night</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Minor 3rd</span>
                    <span className="text-forest-cream/60 font-mono">3</span>
                    <span className="text-forest-gold font-mono">C to Eb</span>
                    <span className="text-forest-cream/80 italic">Greensleeves, Brahms' Lullaby</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Major 3rd</span>
                    <span className="text-forest-cream/60 font-mono">4</span>
                    <span className="text-forest-gold font-mono">C to E</span>
                    <span className="text-forest-cream/80 italic">When the Saints Go Marching In</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Perfect 4th</span>
                    <span className="text-forest-cream/60 font-mono">5</span>
                    <span className="text-forest-gold font-mono">C to F</span>
                    <span className="text-forest-cream/80 italic">Here Comes the Bride, Amazing Grace</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Tritone</span>
                    <span className="text-forest-cream/60 font-mono">6</span>
                    <span className="text-forest-gold font-mono">C to F#</span>
                    <span className="text-forest-cream/80 italic">The Simpsons Theme, Maria (WSS)</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Perfect 5th</span>
                    <span className="text-forest-cream/60 font-mono">7</span>
                    <span className="text-forest-gold font-mono">C to G</span>
                    <span className="text-forest-cream/80 italic">Star Wars Theme, Twinkle Twinkle</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Minor 6th</span>
                    <span className="text-forest-cream/60 font-mono">8</span>
                    <span className="text-forest-gold font-mono">C to Ab</span>
                    <span className="text-forest-cream/80 italic">Love Story Theme, In My Life (solo)</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Major 6th</span>
                    <span className="text-forest-cream/60 font-mono">9</span>
                    <span className="text-forest-gold font-mono">C to A</span>
                    <span className="text-forest-cream/80 italic">My Bonnie Lies Over the Ocean, NBC</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Minor 7th</span>
                    <span className="text-forest-cream/60 font-mono">10</span>
                    <span className="text-forest-gold font-mono">C to Bb</span>
                    <span className="text-forest-cream/80 italic">Somewhere (West Side Story)</span>
                  </div>
                  <div className="grid grid-cols-4 border-b border-forest-cream/5 pb-1.5">
                    <span className="font-bold text-forest-cream">Major 7th</span>
                    <span className="text-forest-cream/60 font-mono">11</span>
                    <span className="text-forest-gold font-mono">C to B</span>
                    <span className="text-forest-cream/80 italic">Take On Me (chorus skip), Pure Imagination</span>
                  </div>
                  <div className="grid grid-cols-4 pb-0.5">
                    <span className="font-bold text-forest-cream">Perfect 8ve</span>
                    <span className="text-forest-cream/60 font-mono">12</span>
                    <span className="text-forest-gold font-mono">C to C'</span>
                    <span className="text-forest-cream/80 italic">Somewhere Over the Rainbow</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeCategory === "Worship Harmony" && (
            <div className="flex flex-col gap-5">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Modern Worship Harmony Rules</h3>
              <p className="text-xs text-forest-cream/80 leading-relaxed">
                Modern worship music hinges on standard chord scales and smooth, emotional flow. Most songs are built entirely around four chord steps: **I, V, vi, IV** (e.g. 1, 5, 6, 4).
              </p>

              {/* G Major Chord Scale */}
              <div className="bg-forest-dark/40 rounded-xl border border-forest-cream/5 p-4">
                <div className="text-xs font-mono text-forest-gold uppercase tracking-widest mb-2 pb-1 border-b border-forest-cream/10 font-bold">The Classic G Major Chord Scale</div>
                <div className="flex flex-col gap-2 text-xs text-forest-cream/80">
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">I Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">G Major</span>
                    <span className="text-forest-cream/60">Home key, bright resolution.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">ii Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">A minor</span>
                    <span className="text-forest-cream/60">Reflective transition, builds drama.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">iii Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">B minor</span>
                    <span className="text-forest-cream/60">Somber, classical coloring.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">IV Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">C Major</span>
                    <span className="text-forest-cream/60">Powerful arrival, lifts choruses.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">V Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">D Major</span>
                    <span className="text-forest-cream/60">Dominant tension, wants to go home.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-forest-cream w-12">vi Step:</span>
                    <span className="font-mono text-forest-gold w-24 font-bold">E minor</span>
                    <span className="text-forest-cream/60">Somber contrast, ideal for emotional verses.</span>
                  </div>
                </div>
              </div>

              {/* Worship Progressions Examples block */}
              <div className="bg-forest-gold/10 border border-forest-gold/30 rounded-xl p-4 flex flex-col gap-3">
                <div className="text-xs font-mono text-forest-gold uppercase tracking-widest pb-1 border-b border-forest-gold/20 font-bold">Famous Worship Progressions</div>
                
                <div className="flex flex-col gap-3 text-xs">
                  <div>
                    <div className="flex justify-between font-mono font-bold text-forest-cream">
                      <span>1. Standard Hope Progression (I - V - vi - IV)</span>
                      <span className="text-forest-gold">G - D - Em - C</span>
                    </div>
                    <div className="text-[11px] text-forest-cream/70 mt-0.5">Used in: "How Great Is Our God", "Mighty to Save", "10,000 Reasons", "Goodness of God".</div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono font-bold text-forest-cream">
                      <span>2. Sentimental/Verse Progression (vi - IV - I - V)</span>
                      <span className="text-forest-gold">Em - C - G - D</span>
                    </div>
                    <div className="text-[11px] text-forest-cream/70 mt-0.5">Used in: "Beautiful Things", "What a Beautiful Name" (Verse), "Tremble", "Graves Into Gardens".</div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono font-bold text-forest-cream">
                      <span>3. Majestic Hymn Cadence (I - IV - I - V)</span>
                      <span className="text-forest-gold">G - C - G - D</span>
                    </div>
                    <div className="text-[11px] text-forest-cream/70 mt-0.5">Used in: "Holy Holy Holy", "In Christ Alone", "Lord I Need You" (Chorus).</div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono font-bold text-forest-cream">
                      <span>4. Modern Cinematic Ascent (IV - V - vi - I/3)</span>
                      <span className="text-forest-gold">C - D - Em - G/B</span>
                    </div>
                    <div className="text-[11px] text-forest-cream/70 mt-0.5">Used in: "Oceans (Where Feet May Fail)" (Bridge), "Touch the Sky" (Chorus).</div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right: Circle of Fifths educational interactive graphic */}
        <div className="lg:col-span-5 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-5">
          <h3 className="text-md font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Award className="w-5 h-5 text-forest-gold" />
            The Circle of Fifths
          </h3>
          
          <p className="text-xs text-forest-cream/80 leading-relaxed">
            The Circle of Fifths illustrates relationships between key signatures, sharps, flats, and relative minor keys. Neighboring keys share almost all the same notes, making chord substitutions seamless!
          </p>

          {/* Interactive Circle approximation */}
          <div className="border border-forest-cream/5 rounded-xl bg-forest-dark/40 p-5 flex flex-col items-center gap-3 relative">
            <div className="relative w-40 h-40 border-4 border-forest-gold/40 rounded-full flex items-center justify-center">
              
              {/* Render key labels circularly */}
              <span className="absolute top-2 font-mono font-extrabold text-sm text-forest-cream">C</span>
              <span className="absolute right-2.5 top-10 font-mono font-extrabold text-sm text-forest-cream">G</span>
              <span className="absolute right-1 bottom-10 font-mono font-extrabold text-sm text-forest-cream">D</span>
              <span className="absolute bottom-1.5 font-mono font-extrabold text-sm text-forest-cream">A</span>
              <span className="absolute left-1 bottom-10 font-mono font-extrabold text-sm text-forest-cream">Bb</span>
              <span className="absolute left-2.5 top-10 font-mono font-extrabold text-sm text-forest-cream">F</span>

              <div className="text-center font-mono select-none">
                <div className="text-[10px] text-forest-cream/50 uppercase">Key Center</div>
                <div className="text-xs font-bold text-forest-gold">Perfect Fifths</div>
              </div>
            </div>

            <p className="text-[11px] text-forest-cream/60 text-center leading-relaxed mt-2">
              Moving **clockwise** adds one sharp (#) to the key signature. Moving **counter-clockwise** adds one flat (♭).
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
