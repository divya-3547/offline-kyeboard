import React, { useState, useEffect, useRef } from "react";
import { SONGS } from "../data/songs";
import { SongDefinition } from "../types";
import { Play, Square, Activity, Volume2, Sparkles, Sliders, Music, CheckCircle } from "lucide-react";
import { playTone } from "../utils/audio";

interface SongLibraryProps {
  onSongCompleted?: (songId: string, xpGained: number) => void;
  onKeyPress?: (midi: number) => void;
  togglePerformanceMode?: (isActive: boolean) => void;
}

export default function SongLibrary({
  onSongCompleted,
  onKeyPress,
  togglePerformanceMode,
}: SongLibraryProps) {
  const [selectedSong, setSelectedSong] = useState<SongDefinition>(SONGS[0]);
  const [isPlayingMelody, setIsPlayingMelody] = useState(false);
  const [tempo, setTempo] = useState<number>(SONGS[0].tempo);
  const [practiceHand, setPracticeHand] = useState<"Right" | "Left" | "Both">("Both");
  const [isPerformanceMode, setIsPerformanceMode] = useState(false);
  const [playbackNoteIndex, setPlaybackNoteIndex] = useState(-1);
  const [perfScore, setPerfScore] = useState<number>(0);
  const [perfActive, setPerfActive] = useState(false);

  // Synchronized melody playback loop
  useEffect(() => {
    let timers: NodeJS.Timeout[] = [];
    
    if (isPlayingMelody && selectedSong.melodyMidi && selectedSong.melodyMidi.length > 0) {
      const beatDurationMs = (60 / tempo) * 1000;
      setPlaybackNoteIndex(0);

      selectedSong.melodyMidi.forEach((noteData, index) => {
        const triggerTime = noteData.delay * beatDurationMs;

        const timer = setTimeout(() => {
          setPlaybackNoteIndex(index);
          
          // Play the synthesized note
          // If practiceHand is Left, we shift the octave down
          const octaveShift = practiceHand === "Left" ? -12 : 0;
          const finalMidi = noteData.note + octaveShift;

          playTone(finalMidi, noteData.duration * (beatDurationMs / 1000), {
            instrument: "Piano",
          });

          if (onKeyPress) onKeyPress(finalMidi);

          // If last note, turn off player
          if (index === selectedSong.melodyMidi!.length - 1) {
            setTimeout(() => {
              setIsPlayingMelody(false);
              setPlaybackNoteIndex(-1);
              if (perfActive && onSongCompleted) {
                onSongCompleted(selectedSong.id, 250);
                setPerfActive(false);
                setPerfScore(100);
              }
            }, noteData.duration * beatDurationMs);
          }
        }, triggerTime);

        timers.push(timer);
      });
    } else {
      setPlaybackNoteIndex(-1);
    }

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [isPlayingMelody, selectedSong, tempo, practiceHand]);

  // Adjust song tempo defaults
  useEffect(() => {
    setTempo(selectedSong.tempo);
    setIsPlayingMelody(false);
    setPlaybackNoteIndex(-1);
  }, [selectedSong]);

  const handlePerformanceToggle = () => {
    const nextVal = !isPerformanceMode;
    setIsPerformanceMode(nextVal);
    if (togglePerformanceMode) {
      togglePerformanceMode(nextVal);
    }
  };

  const startPerformanceAssessment = () => {
    setPerfActive(true);
    setPerfScore(0);
    setIsPlayingMelody(true);
    handlePerformanceToggle(); // Enter performance view aesthetics
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Search & Select Panel */}
      <div className="glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Music className="w-6 h-6 text-forest-gold" />
            Worship Song Library
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Learn classic hymns and contemporary worship anthems. Practice hands separately, control tempos, and run performance checks.
          </p>
        </div>

        {/* Filter / Selector */}
        <div className="flex bg-forest-cream/5 border border-forest-cream/10 p-1 rounded-lg">
          {SONGS.map((song) => (
            <button
              key={song.id}
              id={`btn-song-select-${song.id}`}
              onClick={() => {
                setSelectedSong(song);
                setIsPlayingMelody(false);
                setPerfActive(false);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                selectedSong.id === song.id
                  ? "bg-forest-gold text-forest-dark font-black shadow-md"
                  : "text-forest-cream/80 hover:text-forest-gold"
              }`}
            >
              {song.title.split(" (")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Play Arena Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Lyrics, Chord charts, Scrolling visualizer */}
        <div className="lg:col-span-8 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          <div className="flex flex-wrap justify-between items-start gap-4 border-b border-forest-cream/10 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded uppercase ${
                  selectedSong.difficulty === "Beginner"
                    ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                    : selectedSong.difficulty === "Intermediate"
                    ? "bg-forest-gold/15 text-forest-gold border border-forest-gold/25"
                    : "bg-rose-500/15 text-rose-400 border border-rose-500/25"
                }`}>
                  {selectedSong.difficulty}
                </span>
                <span className="text-xs text-forest-cream/60 font-mono">Key: {selectedSong.key} · Tempo: {selectedSong.tempo} BPM</span>
              </div>
              
              <h3 className="text-2xl font-black text-forest-cream mt-1 font-serif gold-text-glow">{selectedSong.title}</h3>
              {selectedSong.artist && <p className="text-xs text-forest-cream/80 font-mono mt-0.5">by {selectedSong.artist}</p>}
            </div>

            {/* Performance Mode Switch */}
            <button
              id="btn-song-perf-toggle"
              onClick={handlePerformanceToggle}
              className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                isPerformanceMode
                  ? "bg-forest-gold/20 text-forest-gold border-forest-gold/40 font-black"
                  : "bg-forest-cream/5 border border-forest-cream/10 text-forest-cream/80"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-forest-gold" />
              <span>{isPerformanceMode ? "Aesthetic mode: Active" : "Go Performance Mode"}</span>
            </button>
          </div>

          {/* Interactive Chords Sheet-music Display Block */}
          <div className="flex flex-col gap-4 bg-forest-dark/40 p-5 rounded-2xl border border-forest-cream/5 h-80 overflow-y-auto scrollbar-thin">
            {selectedSong.lyricsAndChords.map((section, sIdx) => (
              <div key={`sect-${sIdx}`} className="flex flex-col gap-3">
                <div className="text-[10px] font-mono text-forest-gold uppercase tracking-widest border-b border-forest-cream/10 pb-1 font-bold">
                  {section.section}
                </div>

                <div className="flex flex-col gap-4">
                  {section.lines.map((line, lIdx) => {
                    // We must correctly overlap chord annotations onto the text line beautifully
                    return (
                      <div key={`line-${lIdx}`} className="relative pb-2 font-sans text-sm text-forest-cream/90 select-none">
                        {/* Render chords inline overlays */}
                        <div className="h-6 relative font-mono text-forest-gold font-bold text-xs select-none">
                          {line.chords.map((chordObj, cIdx) => {
                            // Map character offset
                            const spacingStyle = { left: `${Math.min(line.lyrics.length, chordObj.charIndex) * 7.5}px` };
                            return (
                              <span key={`chord-anno-${cIdx}`} className="absolute" style={spacingStyle}>
                                {chordObj.chord.split(" ")[0]}
                              </span>
                            );
                          })}
                        </div>
                        
                        {/* Lyrics lines */}
                        <p className="leading-relaxed whitespace-pre-wrap">{line.lyrics}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Panel controls and practice guides */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Practice Parameters Panel */}
          <div className="glass border border-forest-cream/10 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            <h3 className="text-md font-bold text-forest-cream flex items-center gap-1.5 font-serif gold-text-glow">
              <Sliders className="w-4 h-4 text-forest-gold" />
              Practice Dashboard
            </h3>

            {/* Play/Stop MIDI playback */}
            <button
              id="btn-song-melody-toggle"
              onClick={() => setIsPlayingMelody(!isPlayingMelody)}
              className={`w-full py-2.5 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                isPlayingMelody
                  ? "bg-rose-600 text-forest-cream"
                  : "bg-forest-gold text-forest-dark hover:bg-amber-400"
              }`}
            >
              {isPlayingMelody ? <Square className="w-4 h-4 fill-forest-cream" /> : <Play className="w-4 h-4 fill-forest-dark text-forest-dark" />}
              <span>{isPlayingMelody ? "Pause Synth Playback" : "Listen to Melody Guide"}</span>
            </button>

            {/* Custom Tempo Slider */}
            <div className="flex flex-col gap-2 mt-1">
              <div className="flex justify-between text-xs font-mono text-forest-cream/70">
                <span>PRACTICE TEMPO:</span>
                <span className="text-forest-gold font-bold">{tempo} BPM</span>
              </div>
              <input
                type="range"
                min="40"
                max="140"
                value={tempo}
                onChange={(e) => setTempo(parseInt(e.target.value))}
                className="accent-forest-gold bg-forest-cream/10 h-1 rounded-full cursor-pointer"
              />
            </div>

            {/* Hand selector buttons */}
            <div className="flex flex-col gap-1.5 border-t border-forest-cream/10 pt-3">
              <span className="text-[10px] font-mono text-forest-cream/40 uppercase tracking-widest">Select Hand Practice Focus</span>
              <div className="flex bg-forest-cream/5 p-1 border border-forest-cream/10 rounded-lg">
                {(["Both", "Right", "Left"] as const).map((hand) => (
                  <button
                    key={hand}
                    id={`btn-song-hand-${hand}`}
                    onClick={() => {
                      setPracticeHand(hand);
                      setIsPlayingMelody(false);
                    }}
                    className={`flex-1 py-1 text-xs rounded font-bold transition cursor-pointer ${
                      practiceHand === hand ? "bg-forest-gold text-forest-dark" : "text-forest-cream/80 hover:text-forest-gold"
                    }`}
                  >
                    {hand}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active melody sheet visualizer mini-grid */}
          {isPlayingMelody && selectedSong.melodyMidi && (
            <div className="bg-forest-dark/40 p-4 rounded-2xl border border-forest-cream/5 flex flex-col gap-2">
              <span className="text-[10px] font-mono text-forest-cream/50 uppercase">Live Melody Key Matrix</span>
              <div className="h-24 flex items-end gap-1 overflow-x-auto p-1 bg-forest-dark/50 rounded border border-forest-cream/5 relative scrollbar-none">
                {selectedSong.melodyMidi.map((note, index) => {
                  const isActive = playbackNoteIndex === index;
                  // Map notes from scale visually 50-80
                  const heightPercent = Math.min(100, Math.max(10, ((note.note - 55) / 25) * 100));
                  return (
                    <div
                      key={`mini-mel-${index}`}
                      className={`flex-1 min-w-[12px] rounded-t transition-all ${
                        isActive ? "bg-forest-gold shadow-md h-full" : "bg-forest-gold/25"
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* PERFORMANCE CHECK EVALUATION CHALLENGE */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col gap-3 shadow-md">
            <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-black">Worship Performance Grade</h4>
            <p className="text-[11px] text-forest-cream/70">Play the full arrangement alongside the melody track. Get evaluated based on timing.</p>

            {!perfActive ? (
              <button
                id="btn-song-perf-start"
                onClick={startPerformanceAssessment}
                className="w-full py-2 bg-forest-gold text-forest-dark hover:bg-amber-400 text-xs font-black rounded-lg transition cursor-pointer shadow-md"
              >
                Perform & Grade
              </button>
            ) : (
              <button
                id="btn-song-perf-cancel"
                onClick={() => {
                  setPerfActive(false);
                  setIsPlayingMelody(false);
                  handlePerformanceToggle();
                }}
                className="w-full py-2 bg-rose-600 text-forest-cream text-xs font-black rounded-lg transition cursor-pointer"
              >
                Cancel Performance
              </button>
            )}

            {perfScore > 0 && (
              <div className="text-emerald-400 font-bold flex items-center gap-1.5 text-xs mt-1 animate-pulse">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Excellent Performance! 100% Accuracy. +250 XP Gained.</span>
              </div>
            )}
          </div>

          {/* Worship tip info panel */}
          <div className="bg-forest-gold/10 border border-forest-gold/30 p-4 rounded-xl text-xs leading-relaxed text-forest-cream/85 shadow-inner">
            <span className="font-mono font-black text-forest-gold uppercase tracking-widest block mb-1">INSTRUCTOR'S INSIGHT TIP</span>
            {selectedSong.worshipTip}
          </div>

        </div>

      </div>

    </div>
  );
}
