import React, { useState, useEffect } from "react";
import { CHORDS } from "../data/curriculum";
import { ChordDefinition } from "../types";
import { Play, Square, Circle, Award, RotateCcw, FastForward, Info, HelpCircle, CheckCircle, Activity } from "lucide-react";
import { playTone } from "../utils/audio";

interface ChordAcademyProps {
  onChordMastered?: (chordName: string, xpGained: number) => void;
  onKeyPress?: (midi: number) => void;
  onHighlightChange?: (midiList: number[], fingers?: { [key: number]: number }) => void;
  lastUserKeyPress?: { midi: number; timestamp: number } | null;
}

interface ResolvedChord {
  name: string;
  notes: string[];
  midis: number[];
  fingers: number[];
}

function resolveChord(chordName: string): ResolvedChord {
  const trimmed = chordName.trim();
  
  if (trimmed.includes("/")) {
    const [topChord, bassNote] = trimmed.split("/");
    const resolvedTop = resolveChord(topChord);
    const rootMapping: { [key: string]: number } = {
      C: 48, "C#": 49, Db: 49, D: 50, "D#": 51, Eb: 51, E: 52, F: 53, "F#": 54, Gb: 54, G: 55, "G#": 56, Ab: 56, A: 57, "A#": 58, Bb: 58, B: 59
    };
    const bassMidi = rootMapping[bassNote.trim()] || 48;
    return {
      name: trimmed,
      notes: [bassNote.trim(), ...resolvedTop.notes],
      midis: [bassMidi, ...resolvedTop.midis],
      fingers: [5, ...resolvedTop.fingers]
    };
  }

  let root = "";
  if (trimmed.length > 1 && (trimmed[1] === "#" || trimmed[1] === "b")) {
    root = trimmed.substring(0, 2);
  } else if (trimmed.length > 0) {
    root = trimmed.substring(0, 1);
  }

  const suffix = trimmed.substring(root.length);
  const rootMapping: { [key: string]: number } = {
    C: 60, "C#": 61, Db: 61, D: 62, "D#": 63, Eb: 63, E: 64, F: 65, "F#": 66, Gb: 66, G: 67, "G#": 68, Ab: 68, A: 69, "A#": 70, Bb: 70, B: 71
  };
  const rootMidi = rootMapping[root] || 60;
  
  let intervals = [0, 4, 7];
  let fingers = [1, 3, 5];
  
  if (suffix === "m" || suffix === "min") {
    intervals = [0, 3, 7];
    fingers = [1, 3, 5];
  } else if (suffix === "sus4" || suffix === "sus") {
    intervals = [0, 5, 7];
    fingers = [1, 3, 5];
  } else if (suffix === "maj7" || suffix === "M7") {
    intervals = [0, 4, 7, 11];
    fingers = [1, 2, 3, 5];
  } else if (suffix === "m7" || suffix === "min7") {
    intervals = [0, 3, 7, 10];
    fingers = [1, 2, 3, 5];
  } else if (suffix === "7") {
    intervals = [0, 4, 7, 10];
    fingers = [1, 2, 3, 5];
  } else if (suffix === "add9" || suffix === "add2" || suffix === "2" || suffix === "9") {
    intervals = [0, 4, 7, 14];
    fingers = [1, 2, 3, 5];
  } else if (suffix === "5") {
    intervals = [0, 7];
    fingers = [1, 5];
  }

  const midis = intervals.map(interval => rootMidi + interval);
  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const notes = midis.map(midi => {
    const noteName = noteNames[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return `${noteName}${octave}`;
  });

  return {
    name: trimmed,
    notes,
    midis,
    fingers
  };
}

export default function ChordAcademy({ 
  onChordMastered, 
  onKeyPress,
  onHighlightChange,
  lastUserKeyPress
}: ChordAcademyProps) {
  const [selectedChord, setSelectedChord] = useState<ChordDefinition>(CHORDS[0]);
  const [activeInversionIndex, setActiveInversionIndex] = useState<number>(0);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 0.75 | 1>(1);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [currentStep, setCurrentStep] = useState(0); // For finger-by-finger simulation
  const [testActive, setTestActive] = useState(false);
  const [testScore, setTestScore] = useState<"idle" | "listening" | "success" | "failed">("idle");
  const [pressedDuringTest, setPressedDuringTest] = useState<number[]>([]);

  // Interactive practice songs states
  const [activeSongIndex, setActiveSongIndex] = useState<number | null>(null);
  const [playingSongProgression, setPlayingSongProgression] = useState(false);
  const [currentSongChordIndex, setCurrentSongChordIndex] = useState<number>(-1);
  const [songPracticeActive, setSongPracticeActive] = useState(false);
  const [songPracticeStep, setSongPracticeStep] = useState(0);
  const [songPracticePressed, setSongPracticePressed] = useState<number[]>([]);
  const [songPracticeStatus, setSongPracticeStatus] = useState<"idle" | "playing" | "success" | "failed">("idle");

  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const getMidiName = (midi: number): string => {
    const note = noteNames[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return `${note}${octave}`;
  };

  // Simulation Steps to replicate:
  // - Hand Hovering, Finger Positioning, Keys pressed one finger at a time, Chord played together, Wrist relaxation, Release
  const simulationSteps = [
    { label: "1. Hand Hovering", desc: "Hand approaching piano, fingers aligned over key paths.", activeMidiOffset: null, playChordTogether: false, wrist: "Floating" },
    { label: "2. Strike Finger 1 (Root)", desc: "Left thumb or right finger strikes the bottom note first.", activeMidiOffset: 0, playChordTogether: false, wrist: "Flexed" },
    { label: "3. Strike Finger 2 (Third)", desc: "Fingers drop sequentially, adding the third interval.", activeMidiOffset: 1, playChordTogether: false, wrist: "Normal" },
    { label: "4. Strike Finger 3 (Fifth)", desc: "The fifth interval strikes, completing the chord triad.", activeMidiOffset: 2, playChordTogether: false, wrist: "Relaxed" },
    { label: "5. Strike All Together", desc: "Sustain pedal is pressed; full chord played in solid block shape.", activeMidiOffset: null, playChordTogether: true, wrist: "Loose" },
    { label: "6. Hand Release & Lift", desc: "Keys released smoothly, hand floats back up, avoiding tension.", activeMidiOffset: null, playChordTogether: false, wrist: "Elevated" }
  ];

  // Sequence player for hand-demonstration steps with visual highlights
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingSeq) {
      const stepDuration = 1500 * (1 / speed);
      
      const executeStep = () => {
        const nextStep = (currentStep + 1) % simulationSteps.length;
        setCurrentStep(nextStep);

        const activeMidiOffsets = getActiveMidiNotes();
        
        // Dynamic sound cues & key highlighting on Virtual Keyboard
        if (nextStep === 0) {
          if (onHighlightChange) onHighlightChange([], {});
        } else if (nextStep === 1) {
          playTone(activeMidiOffsets[0], 0.6, { instrument: "Rhodes" });
          if (onHighlightChange) {
            onHighlightChange([activeMidiOffsets[0]], { [activeMidiOffsets[0]]: 1 });
          }
        } else if (nextStep === 2) {
          playTone(activeMidiOffsets[1], 0.6, { instrument: "Rhodes" });
          if (onHighlightChange) {
            onHighlightChange([activeMidiOffsets[0], activeMidiOffsets[1]], { 
              [activeMidiOffsets[0]]: 1, 
              [activeMidiOffsets[1]]: 3 
            });
          }
        } else if (nextStep === 3) {
          playTone(activeMidiOffsets[2], 0.6, { instrument: "Rhodes" });
          if (onHighlightChange) {
            onHighlightChange([activeMidiOffsets[0], activeMidiOffsets[1], activeMidiOffsets[2]], { 
              [activeMidiOffsets[0]]: 1, 
              [activeMidiOffsets[1]]: 3, 
              [activeMidiOffsets[2]]: 5 
            });
          }
        } else if (nextStep === 4) {
          // Play all notes simultaneously for block chord
          activeMidiOffsets.forEach((note) => {
            playTone(note, 1.2, { instrument: "Rhodes" });
          });
          if (onHighlightChange) {
            const fingers = [1, 3, 5];
            const fingersMap = activeMidiOffsets.reduce((acc, m, idx) => {
              acc[m] = fingers[idx] || 5;
              return acc;
            }, {} as { [key: number]: number });
            onHighlightChange(activeMidiOffsets, fingersMap);
          }
        } else if (nextStep === 5) {
          if (onHighlightChange) onHighlightChange([], {});
        }
      };

      timer = setTimeout(executeStep, stepDuration);
    } else {
      if (onHighlightChange) onHighlightChange([], {});
    }
    return () => clearTimeout(timer);
  }, [isPlayingSeq, currentStep, speed, selectedChord, onHighlightChange]);

  const getActiveMidiNotes = (): number[] => {
    // Return midi values centered around Middle C (60)
    const rootMapping: { [key: string]: number } = {
      C: 60, "C#": 61, Db: 61,
      D: 62, "D#": 63, Eb: 63,
      E: 64,
      F: 65, "F#": 66, Gb: 66,
      G: 67, "G#": 68, Ab: 68,
      A: 69, "A#": 70, Bb: 70,
      B: 71
    };
    const rootMidi = rootMapping[selectedChord.root] || 60;
    
    // Check if slash chord or custom
    if (selectedChord.category === "Slash Chord") {
      return selectedChord.midiOffsets.map((offset) => 60 + offset);
    }

    // Standard chords and inversions
    if (selectedChord.inversions && selectedChord.inversions[activeInversionIndex]) {
      return selectedChord.inversions[activeInversionIndex].midiOffsets.map((offset) => rootMidi + offset);
    }

    return selectedChord.midiOffsets.map((offset) => rootMidi + offset);
  };

  // Test chord matching
  const handleKeyTriggerTest = (midi: number) => {
    if (!testActive) return;

    const chordTargetMidi = getActiveMidiNotes();
    const updated = [...pressedDuringTest, midi].slice(-chordTargetMidi.length);
    setPressedDuringTest(updated);

    // Evaluate if correct set of keys are hit
    const targetSorted = [...chordTargetMidi].sort();
    const inputSorted = [...updated].sort();
    const matched = targetSorted.every((val, i) => inputSorted[i] === val);

    if (matched) {
      chordTargetMidi.forEach(m => playTone(m, 1.2, { instrument: "Rhodes" }));
      setTestScore("success");
      setTestActive(false);
      if (onChordMastered) {
        onChordMastered(selectedChord.name, 120);
      }
    } else if (updated.length >= chordTargetMidi.length) {
      setTestScore("failed");
    }
  };

  // Interactive song practice logic and keypress evaluator
  const handleSongPracticeKeyPress = (midi: number) => {
    if (!songPracticeActive || activeSongIndex === null) return;
    
    const song = selectedChord.practiceSongs?.[activeSongIndex];
    if (!song) return;

    const chordsList = song.chords.split(",").map(c => c.trim());
    const targetChordName = chordsList[songPracticeStep];
    const resolved = resolveChord(targetChordName);
    
    const targetMidis = resolved.midis;
    const updated = [...songPracticePressed, midi].slice(-targetMidis.length);
    setSongPracticePressed(updated);

    // Evaluate if user holds or played the correct keys
    const targetSorted = [...targetMidis].sort();
    const inputSorted = [...updated].sort();
    const matched = targetSorted.every((val, i) => inputSorted[i] === val);

    if (matched) {
      // Play full chord beautifully to confirm
      targetMidis.forEach(m => playTone(m, 1.2, { instrument: "Piano", sustain: true }));
      
      const nextStep = songPracticeStep + 1;
      if (nextStep < chordsList.length) {
        setSongPracticeStep(nextStep);
        setSongPracticePressed([]);
        
        // Highlight next chord as guide
        const nextResolved = resolveChord(chordsList[nextStep]);
        if (onHighlightChange) {
          const fingersMap = nextResolved.midis.reduce((acc, m, fIdx) => {
            acc[m] = nextResolved.fingers[fIdx];
            return acc;
          }, {} as { [key: number]: number });
          onHighlightChange(nextResolved.midis, fingersMap);
        }
      } else {
        // Complete!
        setSongPracticeStatus("success");
        setSongPracticeActive(false);
        setSongPracticeStep(0);
        setSongPracticePressed([]);
        if (onHighlightChange) {
          onHighlightChange([], {});
        }
        
        // Play success arpeggio
        const rootMidi = resolved.midis[0] || 60;
        const arpeggio = [rootMidi, rootMidi + 4, rootMidi + 7, rootMidi + 12, rootMidi + 16];
        arpeggio.forEach((m, idx) => {
          setTimeout(() => playTone(m, 0.9, { instrument: "Piano" }), idx * 150);
        });

        // Award 50 XP
        if (onChordMastered) {
          onChordMastered(`Song Mastery: ${song.title}`, 50);
        }
      }
    }
  };

  // Capture global keypress events from VirtualKeyboard / MIDIAccess
  useEffect(() => {
    if (lastUserKeyPress) {
      handleKeyTriggerTest(lastUserKeyPress.midi);
      handleSongPracticeKeyPress(lastUserKeyPress.midi);
    }
  }, [lastUserKeyPress]);

  // Song progression sequential player effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playingSongProgression && activeSongIndex !== null) {
      const song = selectedChord.practiceSongs?.[activeSongIndex];
      if (song) {
        const chordsList = song.chords.split(",").map(c => c.trim());
        if (currentSongChordIndex >= 0 && currentSongChordIndex < chordsList.length) {
          const chordName = chordsList[currentSongChordIndex];
          const resolved = resolveChord(chordName);
          
          // Play notes
          resolved.midis.forEach(midi => {
            playTone(midi, 0.8, { instrument: "Piano", sustain: true });
          });
          
          // Highlight keys and display fingers
          if (onHighlightChange) {
            const fingersMap = resolved.midis.reduce((acc, midi, idx) => {
              acc[midi] = resolved.fingers[idx];
              return acc;
            }, {} as { [key: number]: number });
            onHighlightChange(resolved.midis, fingersMap);
          }

          // Advance after a comfortable duration based on BPM
          const intervalMs = (60 / (song.tempo || 75)) * 1000 * 2.5;
          timer = setTimeout(() => {
            setCurrentSongChordIndex(prev => prev + 1);
          }, intervalMs);
        } else if (currentSongChordIndex >= chordsList.length) {
          // Finished playing entire progression
          setPlayingSongProgression(false);
          setCurrentSongChordIndex(-1);
          if (onHighlightChange) {
            onHighlightChange([], {});
          }
        }
      }
    }
    return () => clearTimeout(timer);
  }, [playingSongProgression, currentSongChordIndex, activeSongIndex, selectedChord, onHighlightChange]);

  // Reset song practice states when active song changes
  useEffect(() => {
    setPlayingSongProgression(false);
    setCurrentSongChordIndex(-1);
    setSongPracticeActive(false);
    setSongPracticeStep(0);
    setSongPracticePressed([]);
    setSongPracticeStatus("idle");
    if (onHighlightChange) {
      onHighlightChange([], {});
    }
  }, [activeSongIndex, onHighlightChange]);

  // Capture keys from custom keyboard trigger & reset chord test
  useEffect(() => {
    setPressedDuringTest([]);
    setTestScore("idle");
    setTestActive(false);
    setIsPlayingSeq(false);
    setCurrentStep(0);

    // Reset song practice states
    setActiveSongIndex(null);
    setPlayingSongProgression(false);
    setCurrentSongChordIndex(-1);
    setSongPracticeActive(false);
    setSongPracticeStep(0);
    setSongPracticePressed([]);
    setSongPracticeStatus("idle");
    if (onHighlightChange) {
      onHighlightChange([], {});
    }
  }, [selectedChord, activeInversionIndex, onHighlightChange]);

  const activeStepObj = simulationSteps[currentStep];

  return (
    <div className="flex flex-col gap-6">
      
      {/* Title Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Award className="w-6 h-6 text-forest-gold" />
            Chord Academy
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Build chord voice structures, learn inversions, and practice hand-relaxation mechanics in slow-motion.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3.5 py-1.5 rounded-xl text-xs font-mono">
          Chord Families: Triads & Extensions
        </div>
      </div>

      {/* Workspace Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left chord list selector */}
        <div className="lg:col-span-4 glass border border-forest-cream/10 rounded-2xl p-4 flex flex-col gap-2 shadow-xl max-h-[500px] overflow-y-auto scrollbar-thin">
          <div className="text-xs font-mono text-forest-cream/50 uppercase tracking-widest px-2 pb-1 border-b border-forest-cream/10">
            Select Chord Family
          </div>
          {CHORDS.map((chord) => (
            <button
              key={chord.name}
              id={`chord-select-${chord.name.replace(/\//g, "-").replace(/\s/g, "-")}`}
              onClick={() => setSelectedChord(chord)}
              className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedChord.name === chord.name
                  ? "bg-forest-gold/20 border-forest-gold text-forest-gold font-bold shadow-md"
                  : "bg-forest-cream/5 border border-forest-cream/10 text-forest-cream/85 hover:bg-forest-cream/10 hover:border-forest-cream/20"
              }`}
            >
              <div>
                <div className="text-xs font-bold">{chord.name}</div>
                <div className="text-[10px] text-forest-cream/60 mt-0.5">{chord.category} · {chord.formula}</div>
              </div>
              <Circle className={`w-3.5 h-3.5 ${selectedChord.name === chord.name ? "text-forest-gold fill-forest-gold" : "text-forest-cream/35"}`} />
            </button>
          ))}
        </div>

        {/* Right Active Chord Interface details */}
        <div className="lg:col-span-8 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          {/* Header */}
          <div className="flex flex-wrap justify-between items-start gap-4 border-b border-forest-cream/10 pb-4">
            <div>
              <div className="text-[10px] font-mono text-forest-gold uppercase tracking-widest">{selectedChord.category}</div>
              <h3 className="text-2xl font-black text-forest-cream mt-1 font-serif gold-text-glow">{selectedChord.name}</h3>
              <p className="text-xs text-forest-cream/85 mt-1 leading-relaxed max-w-lg">
                {selectedChord.description}
              </p>
            </div>

            <div className="bg-forest-gold/15 border border-forest-gold/25 px-4 py-2.5 rounded-xl text-center">
              <span className="text-[9px] font-mono text-forest-gold uppercase tracking-widest">Formula</span>
              <div className="text-md font-bold text-forest-gold font-mono mt-0.5">{selectedChord.formula}</div>
            </div>
          </div>

          {/* Construction Theory Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5">
              <span className="text-xs font-mono text-forest-gold uppercase tracking-wider block mb-1">Chord Notes</span>
              <div className="text-sm font-bold text-forest-cream font-mono tracking-wider">
                {selectedChord.notes.join(" - ")}
              </div>
            </div>

            <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5">
              <span className="text-xs font-mono text-forest-gold uppercase tracking-wider block mb-1">Interval construction</span>
              <div className="text-xs text-forest-cream/80">
                {selectedChord.intervals.join(" + ")}
              </div>
            </div>
          </div>

          {/* Inversions Selector (if present) */}
          {selectedChord.inversions && selectedChord.inversions.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-forest-cream/60 uppercase tracking-widest font-semibold">Explore Chord Inversions:</span>
              <div className="flex flex-wrap gap-2">
                {selectedChord.inversions.map((inv, index) => (
                  <button
                    key={inv.name}
                    id={`btn-inversion-${index}`}
                    onClick={() => setActiveInversionIndex(index)}
                    className={`px-3 py-1.5 text-xs rounded-xl border font-medium transition-all cursor-pointer ${
                      activeInversionIndex === index
                        ? "bg-forest-gold border-forest-gold text-forest-dark font-black"
                        : "bg-forest-cream/5 border border-forest-cream/10 text-forest-cream/80 hover:bg-forest-cream/10"
                    }`}
                  >
                    {inv.name} ({inv.notes.join("-")})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Slow Hand Demonstration Animation Suite */}
          <div className="bg-forest-dark/30 border border-forest-cream/10 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h4 className="text-xs font-mono text-forest-gold uppercase tracking-widest font-bold flex items-center gap-1 font-serif gold-text-glow">
                  <Info className="w-3.5 h-3.5 text-forest-gold" />
                  Slow-Motion Hand Demonstration
                </h4>
                <p className="text-[11px] text-forest-cream/60 mt-0.5">Visualize correct wrist posture, sequential notes pressing, and release physics.</p>
              </div>

              {/* Speed Controller */}
              <div className="flex items-center gap-1.5 bg-forest-cream/5 p-1 border border-forest-cream/10 rounded-lg">
                {([0.25, 0.5, 0.75, 1] as const).map((sp) => (
                  <button
                    key={sp}
                    id={`btn-chord-speed-${sp.toString().replace(".", "-")}`}
                    onClick={() => setSpeed(sp)}
                    className={`px-2 py-0.5 text-[9px] font-mono rounded cursor-pointer ${
                      speed === sp ? "bg-forest-gold text-forest-dark font-extrabold" : "text-forest-cream/60 hover:text-forest-gold"
                    }`}
                  >
                    {sp * 100}%
                  </button>
                ))}
              </div>
            </div>

            {/* Play controls container */}
            <div className="bg-forest-gold/5 rounded-xl border border-forest-gold/10 p-5 flex flex-col items-center gap-3 relative">
              <div className="text-sm font-bold text-forest-gold font-mono">
                {activeStepObj.label}
              </div>
              <p className="text-xs text-forest-cream/80 text-center max-w-md h-12">
                {activeStepObj.desc}
              </p>

              {/* Wrist state monitor & hand properties */}
              <div className="flex gap-4 border-b border-forest-cream/10 pb-3 w-full justify-center text-xs font-mono text-forest-cream/60">
                <div>Wrist: <span className="text-forest-gold font-bold">{activeStepObj.wrist}</span></div>
                <div>LH fingerings: <span className="text-forest-cream/85">{selectedChord.fingerings.leftHand.join("-")}</span></div>
                <div>RH fingerings: <span className="text-forest-cream/85">{selectedChord.fingerings.rightHand.join("-")}</span></div>
              </div>

              {/* Manual navigation of steps (Frame by Frame) */}
              <div className="flex items-center gap-3 mt-1">
                <button
                  id="btn-chord-demo-play"
                  onClick={() => setIsPlayingSeq(!isPlayingSeq)}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
                    isPlayingSeq ? "bg-rose-600 text-forest-cream" : "bg-forest-gold text-forest-dark hover:bg-amber-400"
                  }`}
                >
                  {isPlayingSeq ? <Square className="w-3.5 h-3.5 fill-forest-cream" /> : <Play className="w-3.5 h-3.5 fill-forest-dark text-forest-dark" />}
                  <span>{isPlayingSeq ? "Pause" : "Play Hand Demo"}</span>
                </button>

                <button
                  id="btn-chord-demo-next"
                  onClick={() => {
                    setIsPlayingSeq(false);
                    setCurrentStep((prev) => (prev + 1) % simulationSteps.length);
                  }}
                  className="px-2.5 py-1 bg-forest-cream/5 border border-forest-cream/10 text-[11px] text-forest-cream/80 rounded hover:text-forest-gold flex items-center gap-1 cursor-pointer"
                >
                  <span>Next Frame</span>
                  <FastForward className="w-3.5 h-3.5" />
                </button>

                <button
                  id="btn-chord-demo-reset"
                  onClick={() => {
                    setIsPlayingSeq(false);
                    setCurrentStep(0);
                  }}
                  className="p-1.5 bg-forest-cream/5 border border-forest-cream/10 rounded-lg text-forest-cream/60 hover:text-forest-gold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Worship applications details block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-forest-gold/10 border border-forest-gold/30 p-4 rounded-xl text-forest-cream/85 leading-relaxed shadow-sm">
              <span className="font-mono font-black text-forest-gold uppercase tracking-widest block mb-1">Modern Worship Application</span>
              {selectedChord.worshipApplication}
            </div>

            <div className="bg-forest-gold/10 border border-forest-gold/30 p-4 rounded-xl text-forest-cream/85 leading-relaxed shadow-sm">
              <span className="font-mono font-black text-forest-gold uppercase tracking-widest block mb-1">Gospel Piano Application</span>
              {selectedChord.gospelApplication}
            </div>
          </div>

          {/* Practice Songs block */}
          {selectedChord.practiceSongs && selectedChord.practiceSongs.length > 0 && (
            <div className="bg-forest-dark/40 border border-forest-cream/10 p-5 rounded-xl shadow-lg text-xs flex flex-col gap-4">
              <div>
                <span className="font-mono font-black text-forest-gold uppercase tracking-widest flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-forest-gold" />
                  INTERACTIVE PERFORMANCE PLAYGROUND
                </span>
                <p className="text-[11px] text-forest-cream/60 mt-1">
                  Select a classic song progression to practice. Listen to automatic backing playback, or enable interactive keyboard mode to play note-by-note.
                </p>
              </div>

              {/* Active Song Dashboard / Practice Panel */}
              {activeSongIndex !== null && (
                <div className="bg-forest-gold/5 border border-forest-gold/20 rounded-xl p-4 flex flex-col gap-4">
                  {/* Title & Stats */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest-cream/10 pb-3">
                    <div>
                      <div className="text-[10px] font-mono text-forest-gold uppercase tracking-wider font-bold">
                        Now Practicing (Song {(activeSongIndex + 1).toString().padStart(2, "0")})
                      </div>
                      <h4 className="text-sm font-sans font-black text-forest-cream mt-0.5">
                        🎵 {selectedChord.practiceSongs[activeSongIndex].title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] font-mono text-forest-cream/60">
                      {selectedChord.practiceSongs[activeSongIndex].tempo && (
                        <span className="bg-forest-dark/50 px-2 py-0.5 rounded border border-forest-cream/5">
                          ⏱️ <strong className="text-forest-cream/90">{selectedChord.practiceSongs[activeSongIndex].tempo} BPM</strong>
                        </span>
                      )}
                      {selectedChord.practiceSongs[activeSongIndex].timeSignature && (
                        <span className="bg-forest-dark/50 px-2 py-0.5 rounded border border-forest-cream/5">
                          🎼 <strong className="text-forest-cream/90">{selectedChord.practiceSongs[activeSongIndex].timeSignature}</strong>
                        </span>
                      )}
                      {selectedChord.practiceSongs[activeSongIndex].difficulty && (
                        <span className="bg-forest-dark/50 px-2 py-0.5 rounded border border-forest-cream/5">
                          🔥 <strong className="text-forest-gold">{selectedChord.practiceSongs[activeSongIndex].difficulty}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap gap-2">
                    {/* Auto-Play Progression */}
                    <button
                      id="btn-song-play-progression"
                      onClick={() => {
                        if (playingSongProgression) {
                          setPlayingSongProgression(false);
                          setCurrentSongChordIndex(-1);
                          if (onHighlightChange) onHighlightChange([], {});
                        } else {
                          setSongPracticeActive(false);
                          setPlayingSongProgression(true);
                          setCurrentSongChordIndex(0);
                        }
                      }}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                        playingSongProgression 
                          ? "bg-rose-600 text-forest-cream" 
                          : "bg-forest-gold text-forest-dark hover:bg-amber-400"
                      }`}
                    >
                      {playingSongProgression ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-forest-cream" />
                          <span>Stop Backing Playback</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-forest-dark text-forest-dark" />
                          <span>Auto Play Progression</span>
                        </>
                      )}
                    </button>

                    {/* Interactive Key Match Practice */}
                    <button
                      id="btn-song-practice-toggle"
                      onClick={() => {
                        if (songPracticeActive) {
                          setSongPracticeActive(false);
                          setSongPracticeStep(0);
                          setSongPracticePressed([]);
                          if (onHighlightChange) onHighlightChange([], {});
                        } else {
                          setPlayingSongProgression(false);
                          setCurrentSongChordIndex(-1);
                          setSongPracticeActive(true);
                          setSongPracticeStep(0);
                          setSongPracticePressed([]);
                          setSongPracticeStatus("playing");
                          
                          // Pre-highlight first chord
                          const chords = selectedChord.practiceSongs![activeSongIndex].chords.split(",").map(c => c.trim());
                          const firstChord = chords[0];
                          const resolved = resolveChord(firstChord);
                          if (onHighlightChange) {
                            const fingersMap = resolved.midis.reduce((acc, m, fIdx) => {
                              acc[m] = resolved.fingers[fIdx];
                              return acc;
                            }, {} as { [key: number]: number });
                            onHighlightChange(resolved.midis, fingersMap);
                          }
                        }
                      }}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                        songPracticeActive 
                          ? "bg-emerald-600 text-forest-cream" 
                          : "bg-forest-cream/10 text-forest-cream hover:bg-forest-cream/20 border border-forest-cream/10"
                      }`}
                    >
                      <Circle className={`w-3.5 h-3.5 ${songPracticeActive ? "fill-forest-cream animate-pulse" : ""}`} />
                      <span>{songPracticeActive ? "Active: Playing Mode" : "Start Piano Practice Mode"}</span>
                    </button>
                  </div>

                  {/* Practice Instructions / Help Notes */}
                  <div className="bg-forest-dark/30 rounded-xl p-3 border border-forest-cream/5 leading-relaxed text-forest-cream/80 text-[11px]">
                    <span className="font-mono text-forest-gold text-[10px] uppercase font-black tracking-wider block mb-1">Performance Note:</span>
                    {selectedChord.practiceSongs[activeSongIndex].notes}
                  </div>

                  {/* Chord sequence progress board */}
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-forest-cream/50 text-[10px] uppercase font-black tracking-wider">Progression Steps:</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedChord.practiceSongs[activeSongIndex].chords.split(",").map((chord, stepIdx) => {
                        const trimmedChord = chord.trim();
                        const isCurrent = (songPracticeActive && songPracticeStep === stepIdx) || (playingSongProgression && currentSongChordIndex === stepIdx);
                        const isPast = (songPracticeActive && songPracticeStep > stepIdx) || (playingSongProgression && currentSongChordIndex > stepIdx);
                        const resolved = resolveChord(trimmedChord);
                        
                        return (
                          <div
                            key={stepIdx}
                            className={`px-3 py-2 rounded-xl flex flex-col items-center border transition-all min-w-[70px] ${
                              isCurrent 
                                ? "bg-forest-gold/25 border-forest-gold text-forest-gold scale-105 shadow-md font-bold"
                                : isPast
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/60"
                            }`}
                          >
                            <span className="text-[11px] font-mono font-black">{trimmedChord}</span>
                            <span className="text-[9px] text-forest-cream/40 mt-1 font-mono">{resolved.notes.join(" ")}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Practice status report bar */}
                  {songPracticeActive && (
                    <div className="bg-forest-dark/60 border border-forest-cream/10 rounded-lg p-2.5 flex flex-col gap-1.5 font-mono text-[11px]">
                      <div className="flex justify-between items-center text-forest-cream/80">
                        <span>Active Chord Target:</span>
                        <span className="text-forest-gold font-bold">
                          {selectedChord.practiceSongs[activeSongIndex].chords.split(",").map(c => c.trim())[songPracticeStep]}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-forest-cream/60 text-[10px]">
                        <span>Play these notes:</span>
                        <span className="text-forest-cream/80 font-bold">
                          {resolveChord(selectedChord.practiceSongs[activeSongIndex].chords.split(",").map(c => c.trim())[songPracticeStep]).notes.join(" - ")}
                        </span>
                      </div>
                      <div className="text-emerald-400 animate-pulse text-[10px] mt-0.5">
                        🎹 waiting for you to hold down the chord on your MIDI keyboard or clicking virtual keys...
                      </div>
                    </div>
                  )}

                  {songPracticeStatus === "success" && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 text-[11px] text-emerald-400 flex items-center gap-1.5 animate-pulse">
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>Congratulations! You mastered this entire song progression beautifully! +50 XP gained.</span>
                    </div>
                  )}
                </div>
              )}

              {/* Master Song Grid List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedChord.practiceSongs.map((song, i) => {
                  const isActive = activeSongIndex === i;
                  return (
                    <div
                      key={song.title}
                      onClick={() => setActiveSongIndex(isActive ? null : i)}
                      className={`p-3.5 bg-forest-cream/5 border rounded-xl cursor-pointer text-forest-cream/85 transition-all ${
                        isActive 
                          ? "bg-forest-gold/15 border-forest-gold/50 shadow-md scale-[1.01]" 
                          : "border-forest-cream/5 hover:border-forest-cream/20 hover:bg-forest-cream/10"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 border-b border-forest-cream/10 pb-1.5 mb-1.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[9px] font-mono text-forest-gold/70 bg-forest-cream/10 px-1.5 py-0.5 rounded">
                            {(i + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="font-sans font-bold text-[12px] text-forest-cream truncate" title={song.title}>
                            {song.title}
                          </span>
                        </div>
                        {song.difficulty && (
                          <span className={`text-[8px] font-mono font-bold uppercase px-1 py-0.5 rounded border shrink-0 ${
                            song.difficulty === "Beginner" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                            song.difficulty === "Intermediate" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
                            "text-purple-400 bg-purple-500/10 border-purple-500/20"
                          }`}>
                            {song.difficulty}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] font-mono mb-2">
                        <span className="font-black text-forest-gold text-[9px] uppercase tracking-wider">Chords:</span>
                        <span className="text-forest-cream/90 font-bold bg-forest-dark/50 px-1.5 py-0.5 rounded border border-forest-cream/5 truncate tracking-wide">
                          {song.chords}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[9px] text-forest-cream/40 font-mono mt-1">
                        <div className="flex gap-2">
                          <span>⏱️ {song.tempo || 75} BPM</span>
                          <span>🎼 {song.timeSignature || "4/4"}</span>
                        </div>
                        <span className="text-forest-gold hover:underline font-bold">
                          {isActive ? "Close Practice Screen" : "Open in Interactive Practice"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* INTERACTIVE CHORD GRADER TEST */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-xl flex flex-col gap-4 mt-2 shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">Chord Block-shape Mastery</h4>
                <p className="text-[11px] text-forest-cream/70 mt-0.5">Play all notes of this chord inversion simultaneously to pass.</p>
              </div>

              {!testActive ? (
                <button
                  id="btn-chord-test-start"
                  onClick={() => {
                    setTestActive(true);
                    setPressedDuringTest([]);
                    setTestScore("listening");
                  }}
                  className="px-3.5 py-1.5 bg-forest-gold hover:bg-amber-400 text-forest-dark font-black text-xs rounded-lg transition cursor-pointer shadow-md"
                >
                  Test This Chord
                </button>
              ) : (
                <button
                  id="btn-chord-test-cancel"
                  onClick={() => {
                    setTestActive(false);
                    setTestScore("idle");
                  }}
                  className="px-3 py-1 bg-rose-600 text-forest-cream text-xs rounded-lg transition font-black cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>

            {/* Test assessment scoreboard */}
            {testScore !== "idle" && (
              <div className="bg-forest-dark/40 rounded-lg p-3 border border-forest-cream/10 text-xs flex flex-col gap-2">
                <div className="flex justify-between items-center text-[11px] font-mono text-forest-cream/85">
                  <span>Target notes:</span>
                  <span className="text-forest-gold font-bold">{selectedChord.notes.join(" + ")}</span>
                </div>

                {testScore === "listening" && (
                  <div className="text-forest-gold animate-pulse font-mono text-[11px]">
                    🎹 Hold down the notes on the keyboard! Waiting for chord keys...
                  </div>
                )}

                {testScore === "success" && (
                  <div className="text-emerald-400 flex items-center gap-1.5 font-bold animate-pulse">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Chord fully mastered! +120 XP gained. Beautiful harmony!</span>
                  </div>
                )}

                {testScore === "failed" && (
                  <div className="text-rose-400 font-bold">
                    ❌ Chord shape mismatched. Release and press all notes together clearly.
                  </div>
                )}
              </div>
            )}
          </div>

         </div>

      </div>

    </div>
  );
}
