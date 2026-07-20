import React, { useState, useEffect } from "react";
import { SCALES } from "../data/curriculum";
import { ScaleDefinition } from "../types";
import { Play, Square, CircleDot, Award, CheckCircle, Search, HelpCircle, Activity } from "lucide-react";
import { playTone, midiToFreq } from "../utils/audio";

interface ScaleAcademyProps {
  onScaleMastered?: (scaleName: string, xpGained: number) => void;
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

export default function ScaleAcademy({ 
  onScaleMastered, 
  onKeyPress,
  onHighlightChange,
  lastUserKeyPress
}: ScaleAcademyProps) {
  const [selectedScale, setSelectedScale] = useState<ScaleDefinition>(SCALES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [tempo, setTempo] = useState<number>(80);
  const [activeHand, setActiveHand] = useState<"Right" | "Left" | "Both">("Right");
  const [isPlayingScale, setIsPlayingScale] = useState(false);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number>(-1);
  const [practiceNotesPressed, setPracticeNotesPressed] = useState<number[]>([]);
  const [testModeActive, setTestModeActive] = useState(false);
  const [testStatus, setTestStatus] = useState<"idle" | "playing" | "passed" | "failed">("idle");
  const [testMidiInput, setTestMidiInput] = useState<number[]>([]);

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

  // Filter scales
  const filteredScales = SCALES.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Play scale notes sequentially with interactive highlights
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingScale) {
      const notesToPlay = getMidiNotesForScale();
      let currentIndex = 0;
      setCurrentNoteIndex(0);

      const intervalMs = (60 / tempo) * 1000;

      const playNext = () => {
        if (currentIndex < notesToPlay.length) {
          const midi = notesToPlay[currentIndex];
          playTone(midi, 0.8, { instrument: "Piano", sustain: false });
          if (onKeyPress) onKeyPress(midi);

          if (onHighlightChange) {
            const fingers = activeHand === "Right" ? selectedScale.fingerings.rightHand : selectedScale.fingerings.leftHand;
            const fingerForNote = fingers[currentIndex];
            onHighlightChange([midi], { [midi]: fingerForNote });
          }

          setCurrentNoteIndex(currentIndex);
          currentIndex++;
          timer = setTimeout(playNext, intervalMs);
        } else {
          setIsPlayingScale(false);
          setCurrentNoteIndex(-1);
          if (onHighlightChange) {
            onHighlightChange([], {});
          }
        }
      };

      playTone(notesToPlay[0], 0.8, { instrument: "Piano", sustain: false });
      if (onKeyPress) onKeyPress(notesToPlay[0]);
      
      if (onHighlightChange) {
        const fingers = activeHand === "Right" ? selectedScale.fingerings.rightHand : selectedScale.fingerings.leftHand;
        const fingerForNote = fingers[0];
        onHighlightChange([notesToPlay[0]], { [notesToPlay[0]]: fingerForNote });
      }

      currentIndex = 1;
      timer = setTimeout(playNext, intervalMs);
    } else {
      setCurrentNoteIndex(-1);
    }

    return () => clearTimeout(timer);
  }, [isPlayingScale, selectedScale, tempo, activeHand, onHighlightChange]);

  // Translate scale definitions to absolute MIDI notes (starting around C4 = 60)
  const getMidiNotesForScale = (): number[] => {
    const rootMapping: { [key: string]: number } = {
      C: 60, "C#": 61, Db: 61,
      D: 62, "D#": 63, Eb: 63,
      E: 64,
      F: 65, "F#": 66, Gb: 66,
      G: 67, "G#": 68, Ab: 68,
      A: 69, "A#": 70, Bb: 70,
      B: 71
    };
    const startMidi = rootMapping[selectedScale.root] || 60;
    
    // Convert intervals to absolute MIDI note values
    return selectedScale.intervals.map((step) => {
      // If Left Hand, we shift the octave down
      const octaveShift = activeHand === "Left" ? -12 : 0;
      return startMidi + step + octaveShift;
    });
  };

  // MIDI input analyzer for testing scale mastery
  const handleKeyPlayAttempt = (midi: number) => {
    if (!testModeActive) return;

    const scaleMidiNotes = getMidiNotesForScale();
    const expectedNote = scaleMidiNotes[testMidiInput.length];

    if (midi === expectedNote) {
      const updatedInput = [...testMidiInput, midi];
      setTestMidiInput(updatedInput);

      // Check if scale completed successfully
      if (updatedInput.length === scaleMidiNotes.length) {
        setTestStatus("passed");
        setTestModeActive(false);
        if (onScaleMastered) {
          onScaleMastered(selectedScale.name, 150);
        }
      }
    } else {
      // Wrong note pressed! Restart test
      setTestStatus("failed");
      setTestMidiInput([]);
    }
  };

  // Interactive song practice logic and keypress evaluator
  const handleSongPracticeKeyPress = (midi: number) => {
    if (!songPracticeActive || activeSongIndex === null) return;
    
    const song = selectedScale.practiceSongs?.[activeSongIndex];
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
        
        // Play success chime / arpeggio
        const rootMidi = resolved.midis[0] || 60;
        const arpeggio = [rootMidi, rootMidi + 4, rootMidi + 7, rootMidi + 12, rootMidi + 16];
        arpeggio.forEach((m, idx) => {
          setTimeout(() => playTone(m, 0.9, { instrument: "Piano" }), idx * 150);
        });

        // Award 50 XP
        if (onScaleMastered) {
          onScaleMastered(`Song Mastery: ${song.title}`, 50);
        }
      }
    }
  };

  // Capture global keypress events from VirtualKeyboard / MIDIAccess
  useEffect(() => {
    if (lastUserKeyPress) {
      handleKeyPlayAttempt(lastUserKeyPress.midi);
      handleSongPracticeKeyPress(lastUserKeyPress.midi);
    }
  }, [lastUserKeyPress]);

  // Song progression sequential player effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (playingSongProgression && activeSongIndex !== null) {
      const song = selectedScale.practiceSongs?.[activeSongIndex];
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
  }, [playingSongProgression, currentSongChordIndex, activeSongIndex, selectedScale, onHighlightChange]);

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

  // Capture keys from custom keyboard trigger & reset scale test
  useEffect(() => {
    // When selected scale changes, reset inputs
    setTestMidiInput([]);
    setTestStatus("idle");
    setTestModeActive(false);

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
  }, [selectedScale, onHighlightChange]);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Award className="w-6 h-6 text-forest-gold" />
            Scale Academy
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Build incredible dexterity. Study scales, fingering maps, intervals, and pass the Mastery Tests.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-forest-cream/40" />
          <input
            type="text"
            id="scale-search"
            placeholder="Search scales (e.g. Major)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4 py-1.5 w-60 bg-forest-dark/30 text-forest-cream rounded-xl border border-forest-cream/10 text-xs outline-none focus:border-forest-gold focus:bg-forest-dark/50"
          />
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Scales Selector Side-panel */}
        <div className="lg:col-span-4 glass border border-forest-cream/10 rounded-2xl p-4 flex flex-col gap-3 shadow-xl max-h-[500px] overflow-y-auto scrollbar-thin">
          <div className="text-xs font-mono text-forest-cream/50 uppercase tracking-widest px-2 pb-1 border-b border-forest-cream/10">
            Scales Directory ({filteredScales.length})
          </div>
          {filteredScales.map((scale) => (
            <button
              key={scale.name}
              id={`scale-select-${scale.name.replace(" ", "-")}`}
              onClick={() => {
                setSelectedScale(scale);
                setIsPlayingScale(false);
              }}
              className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedScale.name === scale.name
                  ? "bg-forest-gold/20 border-forest-gold text-forest-gold font-bold shadow-md"
                  : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/80 hover:bg-forest-cream/10 hover:border-forest-cream/20"
              }`}
            >
              <div>
                <div className="text-xs font-bold">{scale.name}</div>
                <div className="text-[10px] text-forest-cream/60 mt-0.5">{scale.type} · {scale.keySignature}</div>
              </div>
              <CircleDot className={`w-4 h-4 ${selectedScale.name === scale.name ? "text-forest-gold animate-pulse" : "text-forest-cream/30"}`} />
            </button>
          ))}
        </div>

        {/* Right Side: Active Scale Details & Interactive Trainer */}
        <div className="lg:col-span-8 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          {/* Header Info */}
          <div className="flex flex-wrap justify-between items-start gap-4 border-b border-forest-cream/10 pb-4">
            <div>
              <div className="text-[10px] font-mono text-forest-gold uppercase tracking-widest">{selectedScale.type}</div>
              <h3 className="text-2xl font-black text-forest-cream mt-1 font-serif gold-text-glow">{selectedScale.name}</h3>
              <p className="text-xs text-forest-cream/85 mt-1 leading-relaxed max-w-lg">
                {selectedScale.description}
              </p>
            </div>
            
            <div className="bg-forest-gold/15 border border-forest-gold/25 p-3 rounded-xl text-right">
              <div className="text-[10px] font-mono text-forest-gold">KEY SIGNATURE</div>
              <div className="text-sm font-bold text-forest-gold font-sans mt-0.5">{selectedScale.keySignature}</div>
            </div>
          </div>

          {/* Scale Construction Theory Block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 text-center">
              <span className="text-[10px] font-mono text-forest-cream/55 uppercase">Step Formula</span>
              <div className="text-xs font-bold text-forest-cream mt-1">{selectedScale.formula}</div>
            </div>
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 text-center">
              <span className="text-[10px] font-mono text-forest-cream/55 uppercase">Scale Notes</span>
              <div className="text-xs font-bold text-forest-cream mt-1 tracking-wider">{selectedScale.notes.join(" - ")}</div>
            </div>
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 text-center">
              <span className="text-[10px] font-mono text-forest-cream/55 uppercase">Circle of Fifths Pos</span>
              <div className="text-xs font-bold text-forest-cream mt-1">{selectedScale.circleOfFifthsPos === 0 ? "Neutral" : selectedScale.circleOfFifthsPos > 0 ? `${selectedScale.circleOfFifthsPos} Sharps` : `${Math.abs(selectedScale.circleOfFifthsPos)} Flats`}</div>
            </div>
          </div>

          {/* Interactive Keyboard Trainer Settings */}
          <div className="bg-forest-dark/30 border border-forest-cream/10 p-4 rounded-xl flex flex-col gap-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <span className="text-xs font-mono text-forest-gold uppercase tracking-widest font-semibold">Scale Practice Studio</span>
              
              <div className="flex items-center gap-4">
                {/* Tempo slider */}
                <div className="flex items-center gap-2 text-xs font-mono text-forest-cream/70">
                  <span>TEMPO: {tempo} BPM</span>
                  <input
                    type="range"
                    min="40"
                    max="180"
                    value={tempo}
                    onChange={(e) => setTempo(parseInt(e.target.value))}
                    className="w-20 accent-forest-gold h-1 rounded-full bg-forest-cream/10 cursor-pointer"
                  />
                </div>

                {/* Hand select */}
                <div className="flex bg-forest-cream/5 border border-forest-cream/10 p-1 rounded-lg">
                  {(["Right", "Left"] as const).map((hand) => (
                    <button
                      key={hand}
                      id={`btn-scale-hand-${hand}`}
                      onClick={() => {
                        setActiveHand(hand);
                        setIsPlayingScale(false);
                      }}
                      className={`px-2 py-0.5 text-[10px] rounded cursor-pointer transition-all ${
                        activeHand === hand ? "bg-forest-gold text-forest-dark font-black" : "text-forest-cream/60 hover:text-forest-cream/80"
                      }`}
                    >
                      {hand} Hand
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Fingering overlays text */}
            <div className="flex flex-wrap items-center justify-between text-xs border-t border-forest-cream/10 pt-3 gap-3">
              <div className="flex items-center gap-2 text-forest-cream/80">
                <HelpCircle className="w-3.5 h-3.5 text-forest-gold" />
                <span>Recommended Finger Pattern:</span>
                <span className="font-mono font-bold text-forest-gold">
                  {activeHand === "Right" ? selectedScale.fingerings.rightHand.join(" - ") : selectedScale.fingerings.leftHand.join(" - ")}
                </span>
              </div>

              {/* Play buttons */}
              <button
                id="btn-scale-listen"
                onClick={() => setIsPlayingScale(!isPlayingScale)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
                  isPlayingScale
                    ? "bg-rose-600 text-forest-cream"
                    : "bg-forest-gold text-forest-dark hover:bg-amber-400"
                }`}
              >
                {isPlayingScale ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-forest-cream" /> Stop
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-forest-dark text-forest-dark" /> Listen & Learn
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Worship Context Insights block */}
          <div className="bg-forest-gold/10 border border-forest-gold/30 p-4 rounded-xl text-xs leading-relaxed text-forest-cream/85 shadow-inner">
            <span className="font-mono font-black text-forest-gold uppercase tracking-widest block mb-1">WORSHIP ACADEMY INSIGHT</span>
            {selectedScale.worshipApplication}
          </div>

          {/* Practice Songs block */}
          {selectedScale.practiceSongs && selectedScale.practiceSongs.length > 0 ? (
            <div className="bg-forest-dark/40 border border-forest-cream/10 p-5 rounded-xl shadow-lg text-xs flex flex-col gap-4">
              <div>
                <span className="font-mono font-black text-forest-gold uppercase tracking-widest block">
                  PRACTICE & APPLICATION SONGS ({selectedScale.practiceSongs.length})
                </span>
                <p className="text-[11px] text-forest-cream/60 mt-1">
                  Here are 10 Christian songs with specific chord progressions and keyboard performance notes to practice in <strong className="text-forest-gold">{selectedScale.name}</strong>. Click any song to open its interactive Note Event and Finger Action playground!
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {selectedScale.practiceSongs.map((song, i) => {
                  const isExpanded = activeSongIndex === i;
                  const songChords = song.chords.split(",").map(c => c.trim());
                  
                  // Determine active chord during playback/practice
                  const currentChordIdx = playingSongProgression 
                    ? currentSongChordIndex 
                    : songPracticeActive 
                    ? songPracticeStep 
                    : 0;
                  
                  const activeChordName = songChords[currentChordIdx] || songChords[0];
                  const resolvedActive = resolveChord(activeChordName);

                  return (
                    <div 
                      key={song.title} 
                      className={`flex flex-col gap-3 p-4 bg-forest-cream/5 border rounded-xl text-forest-cream/85 transition-all ${
                        isExpanded 
                          ? "border-forest-gold bg-forest-cream/10 shadow-lg ring-1 ring-forest-gold/20" 
                          : "border-forest-cream/5 hover:border-forest-gold/20 hover:bg-forest-cream/10"
                      }`}
                    >
                      {/* Song Card Header */}
                      <div 
                        onClick={() => setActiveSongIndex(isExpanded ? null : i)}
                        className="flex items-start justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-mono text-forest-gold/70 bg-forest-cream/10 px-1.5 py-0.5 rounded font-black">
                            {(i + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="font-sans font-bold text-[12px] text-forest-cream truncate">
                            🎵 {song.title}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {song.difficulty && (
                            <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${
                              song.difficulty === "Beginner" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" :
                              song.difficulty === "Intermediate" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" :
                              "text-purple-400 bg-purple-500/10 border-purple-500/20"
                            }`}>
                              {song.difficulty}
                            </span>
                          )}
                          <span className="text-[10px] text-forest-gold font-mono font-bold">
                            {isExpanded ? "▲ Collapse" : "▼ Expand & Practice"}
                          </span>
                        </div>
                      </div>

                      {/* Summary Tags (visible when collapsed) */}
                      {!isExpanded && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-forest-cream/50 font-mono mt-1">
                          {song.tempo && (
                            <span className="flex items-center gap-1 bg-forest-dark/30 px-1.5 py-0.5 rounded border border-forest-cream/5">
                              ⏱️ <span className="text-forest-cream/85 font-bold">{song.tempo} BPM</span>
                            </span>
                          )}
                          {song.timeSignature && (
                            <span className="flex items-center gap-1 bg-forest-dark/30 px-1.5 py-0.5 rounded border border-forest-cream/5">
                              🎼 <span className="text-forest-cream/85 font-bold">{song.timeSignature} Time</span>
                            </span>
                          )}
                          <span className="flex items-center gap-1 bg-forest-dark/30 px-1.5 py-0.5 rounded border border-forest-cream/5">
                            🎹 <span className="text-forest-gold font-bold">{song.chords}</span>
                          </span>
                        </div>
                      )}

                      {/* Expanded Interactive Playground */}
                      {isExpanded && (
                        <div className="flex flex-col gap-4 border-t border-forest-cream/10 pt-3.5 mt-1.5">
                          {/* Song Details & Performance Tips */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="sm:col-span-2 bg-forest-dark/40 p-3 rounded-lg border border-forest-cream/5 leading-relaxed text-forest-cream/90">
                              <span className="font-mono text-forest-gold text-[10px] uppercase font-black tracking-wider block mb-1">Performance Notes:</span>
                              {song.notes}
                            </div>
                            <div className="bg-forest-dark/40 p-3 rounded-lg border border-forest-cream/5 flex flex-col justify-center gap-1.5">
                              <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-forest-cream/50">TEMPO:</span>
                                <span className="text-forest-cream font-bold">{song.tempo} BPM</span>
                              </div>
                              <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-forest-cream/50">TIME SIGNATURE:</span>
                                <span className="text-forest-cream font-bold">{song.timeSignature}</span>
                              </div>
                              <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-forest-cream/50">CHORDS SEQUENCE:</span>
                                <span className="text-forest-gold font-bold font-mono tracking-wide">{song.chords}</span>
                              </div>
                            </div>
                          </div>

                          {/* INTERACTIVE BOARD: NOTE EVENTS & FINGER ACTIONS */}
                          <div className="bg-forest-cream/5 border border-forest-gold/15 rounded-xl p-4 flex flex-col gap-4">
                            
                            {/* Chord Progression Pathway */}
                            <div>
                              <span className="font-mono text-forest-gold text-[10px] uppercase font-bold tracking-wider block mb-2">Chord Progression Pathway</span>
                              <div className="flex flex-wrap items-center gap-2">
                                {songChords.map((chordName, idx) => {
                                  const isActive = idx === currentChordIdx;
                                  const isPast = idx < currentChordIdx;
                                  return (
                                    <React.Fragment key={`${chordName}-${idx}`}>
                                      {idx > 0 && <span className="text-forest-cream/30 text-[11px] font-mono">➔</span>}
                                      <button
                                        onClick={() => {
                                          if (playingSongProgression || songPracticeActive) return;
                                          // Play chord instantly
                                          const res = resolveChord(chordName);
                                          res.midis.forEach(m => playTone(m, 0.8, { instrument: "Piano" }));
                                          if (onHighlightChange) {
                                            const fingersMap = res.midis.reduce((acc, m, fIdx) => {
                                              acc[m] = res.fingers[fIdx];
                                              return acc;
                                            }, {} as { [key: number]: number });
                                            onHighlightChange(res.midis, fingersMap);
                                          }
                                        }}
                                        disabled={playingSongProgression || songPracticeActive}
                                        className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                                          isActive 
                                            ? "bg-forest-gold text-forest-dark border-forest-gold shadow-md font-black ring-1 ring-forest-gold/40 scale-105" 
                                            : isPast 
                                            ? "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/50 line-through" 
                                            : "bg-forest-dark/40 border-forest-cream/10 text-forest-cream/80 hover:border-forest-gold/40 hover:bg-forest-cream/5"
                                        }`}
                                      >
                                        {chordName}
                                      </button>
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Dynamic Details block for the Active Chord */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-forest-dark/50 p-3.5 rounded-xl border border-forest-cream/5">
                              {/* Note Events (Absolute pitches) */}
                              <div className="flex flex-col gap-1.5 border-r border-forest-cream/5 pr-2 sm:border-r">
                                <span className="font-mono text-forest-cream/50 text-[10px] uppercase font-bold tracking-wider">Note Events (Pitches)</span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {resolvedActive.notes.map((n, idx) => (
                                    <span key={`${n}-${idx}`} className="px-2 py-1 bg-forest-gold/10 text-forest-gold rounded-lg font-mono font-bold text-xs border border-forest-gold/25">
                                      🎵 {n} <span className="text-[10px] text-forest-cream/55 font-normal font-sans">({resolvedActive.midis[idx]})</span>
                                    </span>
                                  ))}
                                </div>
                                <p className="text-[10px] text-forest-cream/60 leading-normal mt-1">
                                  These specific keys are triggered sequentially or simultaneously to sound the <strong className="text-forest-cream font-bold">{activeChordName}</strong> chord.
                                </p>
                              </div>

                              {/* Finger Actions */}
                              <div className="flex flex-col gap-1.5 pl-0 sm:pl-2">
                                <span className="font-mono text-forest-cream/50 text-[10px] uppercase font-bold tracking-wider">Finger Actions (Recommendation)</span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {resolvedActive.fingers.map((f, idx) => {
                                    const fingerNames = ["Thumb", "Index", "Middle", "Ring", "Pinky"];
                                    const name = fingerNames[f - 1] || "Thumb";
                                    return (
                                      <span key={idx} className="flex items-center gap-1.5 px-2 py-1 bg-forest-cream/15 text-forest-cream rounded-lg font-mono font-bold text-xs border border-forest-cream/10">
                                        <span className="w-4 h-4 bg-forest-gold text-forest-dark rounded-full text-[10px] flex items-center justify-center font-black">{f}</span>
                                        <span>{name}</span>
                                      </span>
                                    );
                                  })}
                                </div>
                                <p className="text-[10px] text-forest-cream/60 leading-normal mt-1">
                                  Use these fingers to strike the piano keys with proper hand positioning and release tension.
                                </p>
                              </div>
                            </div>

                            {/* CONTROLS PANELS */}
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-forest-cream/5 pt-3">
                              
                              {/* Left status / tips */}
                              <div className="text-xs">
                                {playingSongProgression && (
                                  <div className="text-forest-gold flex items-center gap-1.5 font-mono animate-pulse">
                                    <Activity className="w-4 h-4" />
                                    <span>Playing... active chord: <strong className="font-black">{activeChordName}</strong></span>
                                  </div>
                                )}
                                {songPracticeActive && (
                                  <div className="text-amber-400 flex items-center gap-1.5 font-mono animate-pulse">
                                    <HelpCircle className="w-4 h-4" />
                                    <span>Practice active: Play <strong className="font-black">{activeChordName}</strong></span>
                                  </div>
                                )}
                                {!playingSongProgression && !songPracticeActive && songPracticeStatus === "success" && (
                                  <div className="text-emerald-400 flex items-center gap-1.5 font-bold animate-fadeIn">
                                    <CheckCircle className="w-4 h-4" />
                                    <span>Perfect progression performed! +50 XP Awarded</span>
                                  </div>
                                )}
                                {!playingSongProgression && !songPracticeActive && songPracticeStatus === "idle" && (
                                  <span className="text-forest-cream/60 font-sans">Ready to play or challenge chord actions?</span>
                                )}
                              </div>

                              {/* Right buttons */}
                              <div className="flex items-center gap-2">
                                {/* Auto play */}
                                {!songPracticeActive && (
                                  <button
                                    onClick={() => {
                                      if (playingSongProgression) {
                                        setPlayingSongProgression(false);
                                        setCurrentSongChordIndex(-1);
                                        if (onHighlightChange) onHighlightChange([], {});
                                      } else {
                                        setPlayingSongProgression(true);
                                        setCurrentSongChordIndex(0);
                                      }
                                    }}
                                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                                      playingSongProgression
                                        ? "bg-rose-600 text-forest-cream"
                                        : "bg-forest-gold text-forest-dark hover:bg-amber-400"
                                    }`}
                                  >
                                    {playingSongProgression ? (
                                      <>
                                        <Square className="w-3.5 h-3.5 fill-forest-cream" /> Stop Demo
                                      </>
                                    ) : (
                                      <>
                                        <Play className="w-3.5 h-3.5 fill-forest-dark text-forest-dark" /> Play Progression
                                      </>
                                    )}
                                  </button>
                                )}

                                {/* Interactive practice */}
                                {!playingSongProgression && (
                                  <button
                                    onClick={() => {
                                      if (songPracticeActive) {
                                        setSongPracticeActive(false);
                                        setSongPracticeStep(0);
                                        setSongPracticePressed([]);
                                        if (onHighlightChange) onHighlightChange([], {});
                                      } else {
                                        setSongPracticeActive(true);
                                        setSongPracticeStep(0);
                                        setSongPracticePressed([]);
                                        setSongPracticeStatus("playing");
                                        
                                        // Highlight first chord as guide
                                        const firstResolved = resolveChord(songChords[0]);
                                        if (onHighlightChange) {
                                          const fingersMap = firstResolved.midis.reduce((acc, m, fIdx) => {
                                            acc[m] = firstResolved.fingers[fIdx];
                                            return acc;
                                          }, {} as { [key: number]: number });
                                          onHighlightChange(firstResolved.midis, fingersMap);
                                        }
                                      }
                                    }}
                                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                                      songPracticeActive
                                        ? "bg-rose-600 text-forest-cream animate-pulse"
                                        : "bg-emerald-600 hover:bg-emerald-500 text-white"
                                    }`}
                                  >
                                    {songPracticeActive ? (
                                      <>
                                        <Square className="w-3.5 h-3.5 fill-forest-cream" /> Cancel Practice
                                      </>
                                    ) : (
                                      <>
                                        🎹 Try Interactive Practice
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>

                            </div>

                            {/* Live Practice Guide instructions */}
                            {songPracticeActive && (
                              <div className="bg-forest-dark/70 p-3 rounded-lg border border-amber-500/20 text-center text-[11px] leading-relaxed text-amber-200">
                                <div>
                                  👉 <strong>Step {songPracticeStep + 1} of {songChords.length}:</strong> Play <span className="text-forest-gold text-xs font-mono font-black">{activeChordName}</span> chord on the keyboard.
                                </div>
                                <div className="text-[10px] text-forest-cream/75 mt-1 font-mono">
                                  Notes to play: {resolvedActive.notes.join(" - ")} | Fingers: {resolvedActive.fingers.join(" - ")}
                                </div>
                                {songPracticePressed.length > 0 && (
                                  <div className="text-[10px] text-forest-cream/50 mt-1 font-mono">
                                    Keys detected: {songPracticePressed.map(m => getMidiName(m)).join(" , ")}
                                  </div>
                                )}
                              </div>
                            )}

                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : selectedScale.exampleSongs && selectedScale.exampleSongs.length > 0 ? (
            <div className="bg-forest-dark/40 border border-forest-cream/10 p-4 rounded-xl shadow-sm text-xs">
              <span className="font-mono font-black text-forest-gold uppercase tracking-widest block mb-2">PRACTICE & APPLICATION SONGS ({selectedScale.exampleSongs.length})</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedScale.exampleSongs.map((song, i) => (
                  <div key={song} className="flex items-center gap-2 px-3 py-2 bg-forest-cream/5 border border-forest-cream/5 hover:border-forest-gold/25 rounded-lg text-forest-cream/85 transition-colors">
                    <span className="text-[10px] font-mono text-forest-gold/60">{(i + 1).toString().padStart(2, "0")}</span>
                    <span className="font-sans font-medium text-[11px] truncate">🎵 {song}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* MASTERY ASSESSMENT CHANNELS */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-xl flex flex-col gap-4 shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">Mastery Assessment Test</h4>
                <p className="text-[11px] text-forest-cream/70 mt-0.5">Play the ascending scale in sequence below to unlock achievements.</p>
              </div>

              {!testModeActive ? (
                <button
                  id="btn-scale-test-start"
                  onClick={() => {
                    setTestModeActive(true);
                    setTestMidiInput([]);
                    setTestStatus("playing");
                  }}
                  className="px-3.5 py-1.5 bg-forest-gold text-forest-dark hover:bg-amber-400 rounded-lg text-xs font-black transition cursor-pointer"
                >
                  Start Assessment
                </button>
              ) : (
                <button
                  id="btn-scale-test-cancel"
                  onClick={() => {
                    setTestModeActive(false);
                    setTestStatus("idle");
                  }}
                  className="px-3.5 py-1.5 bg-rose-600 text-forest-cream rounded-lg text-xs font-black transition cursor-pointer"
                >
                  Cancel Test
                </button>
              )}
            </div>

            {/* Test progress visualizer */}
            {testStatus !== "idle" && (
              <div className="p-3 bg-forest-dark/40 rounded-lg border border-forest-cream/10 text-xs">
                <div className="flex justify-between items-center mb-2 text-forest-cream/80">
                  <span>Progress:</span>
                  <span className="font-mono text-forest-gold font-bold">
                    {testMidiInput.length} / {getMidiNotesForScale().length} Notes
                  </span>
                </div>

                {/* Dots represent notes of the scale */}
                <div className="flex gap-2">
                  {getMidiNotesForScale().map((note, index) => {
                    const isCorrect = testMidiInput[index] === note;
                    const isPending = index === testMidiInput.length;
                    return (
                      <div
                        key={`test-note-${index}`}
                        className={`flex-1 h-3 rounded transition-all ${
                          isCorrect
                            ? "bg-emerald-400"
                            : isPending
                            ? "bg-forest-gold animate-pulse border border-forest-gold/30"
                            : "bg-forest-cream/20"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Score Messages */}
                {testStatus === "passed" && (
                  <div className="text-emerald-400 flex items-center gap-1.5 font-bold mt-3 animate-pulse">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Scale Mastered! +150 XP rewarded. Good job!</span>
                  </div>
                )}
                {testStatus === "failed" && (
                  <div className="text-rose-400 font-bold mt-3">
                    ❌ Wrong note pressed! Test restarted. Focus and play sequentially.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Play note monitoring */}
          {testModeActive && (
            <div className="text-center font-mono text-xs text-forest-gold animate-pulse">
              🎹 Play the keys shown in the mini trainer above! Waiting for MIDI/keyboard input...
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
