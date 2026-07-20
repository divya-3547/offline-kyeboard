import React, { useState } from "react";
import { Music, Play, CheckCircle, RotateCcw, HelpCircle, Award } from "lucide-react";
import { playTone } from "../utils/audio";

interface EarTrainingAcademyProps {
  onEarSuccess?: (xpGained: number) => void;
}

export default function EarTrainingAcademy({ onEarSuccess }: EarTrainingAcademyProps) {
  const [activeTab, setActiveTab] = useState<"Intervals" | "Chord Quality" | "Cadences">("Intervals");
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [guessFeedback, setGuessFeedback] = useState<"correct" | "wrong" | null>(null);

  // Active training parameters
  const [targetInterval, setTargetInterval] = useState<{ name: string; notes: number[] }>({ name: "Perfect 5th", notes: [60, 67] });
  const [targetChord, setTargetChord] = useState<{ name: string; notes: number[] }>({ name: "Major Triad", notes: [60, 64, 67] });
  const [targetCadence, setTargetCadence] = useState<{ name: string; chords: number[][] }>({
    name: "Perfect Authentic (V - I)",
    chords: [[55, 59, 62], [60, 64, 67]] // G Major followed by C Major
  });

  // Database of intervals for ear-training
  const intervalQuizOptions = [
    { name: "Minor 2nd", notes: [60, 61] },
    { name: "Major 2nd", notes: [60, 62] },
    { name: "Minor 3rd", notes: [60, 63] },
    { name: "Major 3rd", notes: [60, 64] },
    { name: "Perfect 4th", notes: [60, 65] },
    { name: "Tritone", notes: [60, 66] },
    { name: "Perfect 5th", notes: [60, 67] },
    { name: "Major 6th", notes: [60, 69] },
    { name: "Minor 7th", notes: [60, 70] },
    { name: "Major 7th", notes: [60, 71] },
    { name: "Octave", notes: [60, 72] }
  ];

  // Chord qualities
  const chordQuizOptions = [
    { name: "Major Triad", notes: [60, 64, 67] },
    { name: "Minor Triad", notes: [60, 63, 67] },
    { name: "Suspended 4", notes: [60, 65, 67] },
    { name: "Major 7th", notes: [60, 64, 67, 71] },
    { name: "Added 9 (Cadd9)", notes: [60, 64, 67, 74] }
  ];

  // Cadences
  const cadenceQuizOptions = [
    { name: "Perfect Authentic (V - I)", chords: [[55, 59, 62], [60, 64, 67]] },
    { name: "Plagal (IV - I)", chords: [[53, 57, 60], [60, 64, 67]] },
    { name: "Deceptive (V - vi)", chords: [[55, 59, 62], [52, 55, 59]] },
    { name: "Half Cadence (I - V)", chords: [[60, 64, 67], [55, 59, 62]] }
  ];

  const playActiveInterval = () => {
    setIsPlaying(true);
    // Play notes sequentially (melodic interval)
    playTone(targetInterval.notes[0], 0.8, { instrument: "Piano" });
    
    setTimeout(() => {
      playTone(targetInterval.notes[1], 1.2, { instrument: "Piano" });
      setIsPlaying(false);
    }, 600);
  };

  const playActiveChord = () => {
    setIsPlaying(true);
    // Play chord together (harmonic chord)
    targetChord.notes.forEach((note) => {
      playTone(note, 1.5, { instrument: "Rhodes" });
    });
    setTimeout(() => setIsPlaying(false), 1200);
  };

  const playActiveCadence = () => {
    setIsPlaying(true);
    // Play chord 1
    targetCadence.chords[0].forEach((n) => playTone(n, 1.2, { instrument: "Piano" }));
    
    // Play chord 2
    setTimeout(() => {
      targetCadence.chords[1].forEach((n) => playTone(n, 1.8, { instrument: "Piano", sustain: true }));
      setIsPlaying(false);
    }, 1200);
  };

  const generateNewTest = (tab: typeof activeTab) => {
    setGuessFeedback(null);
    if (tab === "Intervals") {
      const pick = intervalQuizOptions[Math.floor(Math.random() * intervalQuizOptions.length)];
      setTargetInterval(pick);
    } else if (tab === "Chord Quality") {
      const pick = chordQuizOptions[Math.floor(Math.random() * chordQuizOptions.length)];
      setTargetChord(pick);
    } else {
      const pick = cadenceQuizOptions[Math.floor(Math.random() * cadenceQuizOptions.length)];
      setTargetCadence(pick);
    }
  };

  const handleGuessSubmit = (nameGuess: string) => {
    const targetName = activeTab === "Intervals" ? targetInterval.name : activeTab === "Chord Quality" ? targetChord.name : targetCadence.name;
    
    if (nameGuess === targetName) {
      setGuessFeedback("correct");
      setGameScore((prev) => prev + 30);
      setGameStreak((prev) => prev + 1);

      if (gameStreak === 4 && onEarSuccess) {
        onEarSuccess(120);
      }

      setTimeout(() => {
        generateNewTest(activeTab);
      }, 1500);
    } else {
      setGuessFeedback("wrong");
      setGameStreak(0);
      setTimeout(() => setGuessFeedback(null), 1200);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Music className="w-6 h-6 text-forest-gold" />
            Ear Training Academy
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Build bulletproof pitch recognition. Train your ears to instantly identify intervals, chord qualities, and resolution cadences.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3.5 py-1.5 rounded-xl text-xs font-mono">
          Skill: Auditory Focus
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex bg-forest-cream/5 border border-forest-cream/10 p-1 rounded-xl w-fit">
        {(["Intervals", "Chord Quality", "Cadences"] as const).map((tab) => (
          <button
            key={tab}
            id={`tab-ear-${tab.replace(" ", "-")}`}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-forest-gold text-forest-dark font-black shadow"
                : "text-forest-cream/80 hover:text-forest-gold"
            }`}
            onClick={() => {
              setActiveTab(tab);
              generateNewTest(tab);
              setGameStreak(0);
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side Game panel */}
        <div className="lg:col-span-7 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-5">
          
          <div className="flex justify-between items-center bg-forest-dark/30 p-3 rounded-xl border border-forest-cream/5">
            <span className="text-xs font-mono text-forest-gold uppercase tracking-wider font-semibold">Auditory Sight Trainer</span>
            <div className="text-right text-xs font-mono text-forest-cream/80">
              Score: <span className="text-emerald-400 font-bold">{gameScore}</span> · Streak: <span className="text-forest-gold font-bold">{gameStreak} / 5</span>
            </div>
          </div>

          {/* Listening core button */}
          <div className="bg-forest-gold/5 rounded-2xl border border-forest-gold/10 p-8 flex flex-col items-center gap-4 relative">
            
            {/* Visual sound ripple */}
            <div className="relative w-20 h-20 rounded-full bg-forest-gold/10 flex items-center justify-center border border-forest-gold/20 shadow-md">
              <Music className="w-8 h-8 text-forest-gold animate-pulse" />
              {isPlaying && (
                <div className="absolute inset-0 rounded-full border border-forest-gold animate-ping opacity-40" />
              )}
            </div>

            <button
              id="btn-ear-play"
              onClick={
                activeTab === "Intervals"
                  ? playActiveInterval
                  : activeTab === "Chord Quality"
                  ? playActiveChord
                  : playActiveCadence
              }
              className="px-5 py-2.5 bg-forest-gold hover:bg-amber-400 text-forest-dark font-black text-xs rounded-xl shadow transition flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-forest-dark text-forest-dark" />
              <span>Listen to Sound</span>
            </button>

            {guessFeedback === "correct" && (
              <div className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-5 h-5 shrink-0 mr-1.5" />
                Correct! +30 XP gained.
              </div>
            )}

            {guessFeedback === "wrong" && (
              <div className="absolute inset-0 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center text-rose-400 font-bold text-sm">
                ❌ Wrong guess! Try listening again before guessing.
              </div>
            )}
          </div>

          {/* Guess choices */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono text-forest-cream/50 uppercase tracking-widest font-semibold">What did you hear?</span>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {activeTab === "Intervals" &&
                intervalQuizOptions.map((opt) => (
                  <button
                    key={opt.name}
                    id={`btn-guess-interval-${opt.name.replace(/\s/g, "-")}`}
                    onClick={() => handleGuessSubmit(opt.name)}
                    className="py-3 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-xl font-bold text-xs text-forest-cream transition active:scale-98 text-left px-4 cursor-pointer"
                  >
                    {opt.name}
                  </button>
                ))}

              {activeTab === "Chord Quality" &&
                chordQuizOptions.map((opt) => (
                  <button
                    key={opt.name}
                    id={`btn-guess-chord-${opt.name.replace(/\s/g, "-")}`}
                    onClick={() => handleGuessSubmit(opt.name)}
                    className="py-3 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-xl font-bold text-xs text-forest-cream transition active:scale-98 text-left px-4 cursor-pointer"
                  >
                    {opt.name}
                  </button>
                ))}

              {activeTab === "Cadences" &&
                cadenceQuizOptions.map((opt) => (
                  <button
                    key={opt.name}
                    id={`btn-guess-cadence-${opt.name.replace(/[\(\):\s]/g, "-")}`}
                    onClick={() => handleGuessSubmit(opt.name)}
                    className="py-3 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-xl font-bold text-xs text-forest-cream transition active:scale-98 text-left px-4 cursor-pointer"
                  >
                    {opt.name}
                  </button>
                ))}
            </div>
          </div>

          <div className="flex justify-between items-center border-t border-forest-cream/10 pt-4">
            <span className="text-[10px] text-forest-cream/40 font-mono">Reach a 5-streak to complete this level's ear test challenge.</span>
            <button
              id="btn-ear-new-test"
              onClick={() => generateNewTest(activeTab)}
              className="text-xs text-forest-gold hover:underline flex items-center gap-1 cursor-pointer font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Skip / New Sound
            </button>
          </div>

        </div>

        {/* Right side explanation box */}
        <div className="lg:col-span-5 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
          <h3 className="text-md font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <HelpCircle className="w-5 h-5 text-forest-gold" />
            {activeTab === "Intervals" && "Interval Ear Secrets"}
            {activeTab === "Chord Quality" && "Chord Quality Secrets"}
            {activeTab === "Cadences" && "Cadence Recognition Secrets"}
          </h3>

          <p className="text-xs text-forest-cream/80 leading-relaxed">
            {activeTab === "Intervals" && "Expert musicians recognize intervals by matching them to familiar song starters!"}
            {activeTab === "Chord Quality" && "Recognize chord flavors by their emotional 'vibe' and tension levels!"}
            {activeTab === "Cadences" && "Cadences are harmonic punctuation marks. Hear how they resolve or suspend the musical sentence!"}
          </p>

          <div className="flex flex-col gap-3 text-xs">
            {activeTab === "Intervals" && (
              <>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Major 3rd vs Minor 3rd:</span>
                  <span className="text-forest-cream/70 text-[11px]">Major 3rd ("Saints Go Marching") sounds triumphant; Minor 3rd ("Greensleeves") sounds melancholic.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Perfect 4th:</span>
                  <span className="text-forest-cream/70 text-[11px]">Sounds like the wedding march: "Here Comes the Bride" or "Amazing Grace."</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Perfect 5th:</span>
                  <span className="text-forest-cream/70 text-[11px]">Sounds like the opening of Star Wars or "Twinkle Twinkle."</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Octave:</span>
                  <span className="text-forest-cream/70 text-[11px]">Sounds like the soaring jump in "Somewhere Over the Rainbow."</span>
                </div>
              </>
            )}

            {activeTab === "Chord Quality" && (
              <>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Major vs Minor Triad:</span>
                  <span className="text-forest-cream/70 text-[11px]">Major is open, bright, and resolved. Minor is introspective, mysterious, and darker.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Suspended 4 (Sus4):</span>
                  <span className="text-forest-cream/70 text-[11px]">Feels like it's floating or hanging, wanting to resolve down to the major third.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Major 7th:</span>
                  <span className="text-forest-cream/70 text-[11px]">Very dreamy, warm, and sophisticated. Sounds like a cozy rainy day.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Added 9 (Cadd9):</span>
                  <span className="text-forest-cream/70 text-[11px]">Sparkling, majestic, and contemporary. Standard modern worship chord footprint.</span>
                </div>
              </>
            )}

            {activeTab === "Cadences" && (
              <>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Perfect Authentic (V - I):</span>
                  <span className="text-forest-cream/70 text-[11px]">Strongest classical finish. Total finality, like a full stop at the end of a sentence.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Plagal Cadence (IV - I):</span>
                  <span className="text-forest-cream/70 text-[11px]">The church "Amen" cadence. Smooth, gentle, peaceful resolution.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Deceptive Cadence (V - vi):</span>
                  <span className="text-forest-cream/70 text-[11px]">Expects home (I) but lands on the relative minor (vi), producing surprise and tension.</span>
                </div>
                <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5">
                  <span className="font-bold text-forest-gold block">Half Cadence (I - V):</span>
                  <span className="text-forest-cream/70 text-[11px]">Stops on V. Sounds like a question mark, leaving the phrase incomplete and waiting to continue.</span>
                </div>
              </>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
