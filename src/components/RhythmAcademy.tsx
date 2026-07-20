import React, { useState, useEffect, useRef } from "react";
import { Play, Square, Circle, Award, RotateCcw, Volume2, HelpCircle } from "lucide-react";
import { playTone, getAudioContext } from "../utils/audio";

interface RhythmAcademyProps {
  onRhythmSuccess?: (xpGained: number) => void;
}

export default function RhythmAcademy({ onRhythmSuccess }: RhythmAcademyProps) {
  const [bpm, setBpm] = useState<number>(90);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeSig, setTimeSig] = useState<3 | 4>(4);
  const [subdivision, setSubdivision] = useState<"Quarter" | "Triplet" | "Swing">("Quarter");
  const [activeBeat, setActiveBeat] = useState<number>(0);
  
  // Tap tempo state
  const tapTimesRef = useRef<number[]>([]);
  const [tappedBpm, setTappedBpm] = useState<number | null>(null);

  // Polyrhythm state
  const [polyrhythmActive, setPolyrhythmActive] = useState(false);
  const [polyRatio, setPolyRatio] = useState<"3:2" | "4:3">("3:2");

  // Live rhythm training state
  const [gameActive, setGameActive] = useState(false);
  const [tapScore, setTapScore] = useState<"Perfect" | "Good" | "Late" | "Early" | "Miss" | null>(null);
  const [tapsMade, setTapsMade] = useState(0);
  const [perfectCount, setPerfectCount] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const nextNoteTimeRef = useRef(0.0);
  const beatRef = useRef(0);
  const timerIDRef = useRef<any>(null);

  // Clean timers
  useEffect(() => {
    return () => {
      if (timerIDRef.current) clearInterval(timerIDRef.current);
    };
  }, []);

  // Metronome scheduler logic using stable timeouts
  const startMetronome = () => {
    audioCtxRef.current = getAudioContext();
    nextNoteTimeRef.current = audioCtxRef.current.currentTime;
    beatRef.current = 0;
    setIsPlaying(true);

    const scheduler = () => {
      while (nextNoteTimeRef.current < audioCtxRef.current!.currentTime + 0.1) {
        scheduleNote(beatRef.current, nextNoteTimeRef.current);
        advanceNote();
      }
    };

    timerIDRef.current = setInterval(scheduler, 25);
  };

  const stopMetronome = () => {
    setIsPlaying(false);
    if (timerIDRef.current) clearInterval(timerIDRef.current);
    setActiveBeat(0);
  };

  const advanceNote = () => {
    const secondsPerBeat = 60.0 / bpm;
    beatRef.current = (beatRef.current + 1) % timeSig;
    nextNoteTimeRef.current += secondsPerBeat;
  };

  const scheduleNote = (beatNumber: number, time: number) => {
    // Visual flash sync
    setTimeout(() => {
      setActiveBeat(beatNumber);
    }, (time - audioCtxRef.current!.currentTime) * 1000);

    // Accent beat 1 with a higher pitch click
    const freq = beatNumber === 0 ? 1000 : 600;
    
    const osc = audioCtxRef.current!.createOscillator();
    const gain = audioCtxRef.current!.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtxRef.current!.destination);
    
    osc.frequency.value = freq;
    
    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);
    
    osc.start(time);
    osc.stop(time + 0.05);
  };

  // Tap Tempo Analyzer
  const handleTapTempo = () => {
    const now = performance.now();
    const tapTimes = tapTimesRef.current;
    tapTimes.push(now);

    // Only keep last 4 taps
    if (tapTimes.length > 4) tapTimes.shift();

    if (tapTimes.length >= 2) {
      let totalDiff = 0;
      for (let i = 1; i < tapTimes.length; i++) {
        totalDiff += tapTimes[i] - tapTimes[i - 1];
      }
      const avgDiffMs = totalDiff / (tapTimes.length - 1);
      const calculatedBpm = Math.round(60000 / avgDiffMs);
      
      if (calculatedBpm >= 40 && calculatedBpm <= 220) {
        setBpm(calculatedBpm);
        setTappedBpm(calculatedBpm);
      }
    }
  };

  // Live rhythm-tapping evaluation
  const handleRhythmTapInput = () => {
    if (!isPlaying) return;

    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Find expected beat time
    const currentBpmInterval = 60.0 / bpm;
    const timeSinceLastBeatStart = (now - nextNoteTimeRef.current + currentBpmInterval) % currentBpmInterval;

    const diff = Math.min(timeSinceLastBeatStart, currentBpmInterval - timeSinceLastBeatStart);

    let score: "Perfect" | "Good" | "Late" | "Early" | "Miss" = "Miss";
    
    if (diff < 0.05) {
      score = "Perfect";
      setPerfectCount((prev) => prev + 1);
    } else if (diff < 0.12) {
      score = "Good";
    } else {
      score = timeSinceLastBeatStart < currentBpmInterval / 2 ? "Late" : "Early";
    }

    setTapScore(score);
    setTapsMade((prev) => prev + 1);

    // Audio confirmation tap
    playTone(72, 0.1, { instrument: "Piano" });

    // Assessment completion check
    if (perfectCount >= 10 && onRhythmSuccess) {
      onRhythmSuccess(120);
      setGameActive(false);
      stopMetronome();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Title Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Award className="w-6 h-6 text-forest-gold" />
            Rhythm Academy
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Develop flawless timing. Master odd meters, syncopations, triplets, polyrhythms, and lock in with live tapping tests.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3.5 py-1.5 rounded-xl text-xs font-mono">
          Metronome: On-Device DSP
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left pane: Metronome controls */}
        <div className="lg:col-span-7 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          <div className="flex flex-wrap justify-between items-center gap-4 border-b border-forest-cream/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Interactive Metronome</h3>
              <p className="text-xs text-forest-cream/60 mt-0.5">Adjust BPM, select time signatures, or subdivision structures.</p>
            </div>

            {/* Metronome Play Toggle */}
            <button
              id="btn-metronome-toggle"
              onClick={isPlaying ? stopMetronome : startMetronome}
              className={`px-5 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer ${
                isPlaying
                  ? "bg-rose-600 text-forest-cream"
                  : "bg-forest-gold text-forest-dark hover:bg-amber-400"
              }`}
            >
              {isPlaying ? <Square className="w-4 h-4 fill-forest-cream" /> : <Play className="w-4 h-4 fill-forest-dark text-forest-dark" />}
              <span>{isPlaying ? "Stop Metronome" : "Start Metronome"}</span>
            </button>
          </div>

          {/* BPM slider control */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-mono text-forest-cream/70">
              <span>TEMPO SPEED:</span>
              <span className="text-forest-gold font-extrabold text-lg">{bpm} BPM</span>
            </div>
            <input
              type="range"
              min="40"
              max="220"
              value={bpm}
              onChange={(e) => setBpm(parseInt(e.target.value))}
              className="w-full accent-forest-gold bg-forest-cream/10 h-1.5 rounded-full cursor-pointer"
            />
          </div>

          {/* Settings grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Time signature */}
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 flex flex-col gap-2">
              <span className="text-[10px] font-mono text-forest-cream/50 uppercase">Time signature</span>
              <div className="flex gap-1.5 mt-1">
                {([3, 4] as const).map((sig) => (
                  <button
                    key={sig}
                    id={`btn-rhythm-sig-${sig}`}
                    onClick={() => { setTimeSig(sig); stopMetronome(); }}
                    className={`flex-1 py-1 text-xs rounded font-bold cursor-pointer ${
                      timeSig === sig ? "bg-forest-gold text-forest-dark" : "bg-forest-cream/5 text-forest-cream"
                    }`}
                  >
                    {sig}/4
                  </button>
                ))}
              </div>
            </div>

            {/* Subdivisions */}
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 flex flex-col gap-2">
              <span className="text-[10px] font-mono text-forest-cream/50 uppercase">Subdivisions</span>
              <div className="flex flex-col gap-1.5 mt-1">
                {(["Quarter", "Triplet", "Swing"] as const).map((sub) => (
                  <button
                    key={sub}
                    id={`btn-rhythm-sub-${sub}`}
                    onClick={() => setSubdivision(sub)}
                    className={`py-1 text-[11px] rounded font-medium cursor-pointer ${
                      subdivision === sub ? "bg-forest-gold text-forest-dark font-black" : "bg-forest-cream/5 text-forest-cream/80"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Tap Tempo box */}
            <div className="bg-forest-dark/40 p-3 rounded-xl border border-forest-cream/5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-forest-cream/50 uppercase">Tap Tempo</span>
                {tappedBpm && <div className="text-xs text-forest-gold font-mono mt-1 font-bold">Detected: {tappedBpm} BPM</div>}
              </div>
              <button
                id="btn-rhythm-tap-tempo"
                onClick={handleTapTempo}
                className="w-full mt-2 py-2 bg-forest-cream/5 hover:bg-forest-cream/10 text-xs border border-forest-cream/10 rounded-lg text-forest-gold hover:text-forest-cream font-mono active:scale-95 transition cursor-pointer"
              >
                TAP HERE
              </button>
            </div>

          </div>

          {/* Symmetrical Visual Beat Metronome circles */}
          <div className="flex justify-center gap-6 p-4 bg-forest-dark/50 rounded-xl border border-forest-cream/5">
            {Array.from({ length: timeSig }).map((_, idx) => {
              const isActive = activeBeat === idx && isPlaying;
              return (
                <div
                  key={`beat-indicator-${idx}`}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border font-mono font-black transition-all ${
                    isActive
                      ? "bg-forest-gold text-forest-dark border-forest-gold/30 shadow-lg scale-110"
                      : "bg-forest-cream/5 text-forest-cream/40 border-forest-cream/10"
                  }`}
                >
                  {idx + 1}
                </div>
              );
            })}
          </div>

        </div>

        {/* Right pane: Tapping training game & Polyrhythm visualizer */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Polyrhythm Visualizer */}
          <div className="glass border border-forest-cream/10 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            <h3 className="text-md font-bold text-forest-cream flex items-center gap-1.5 font-serif gold-text-glow">
              <Volume2 className="w-4 h-4 text-forest-gold" />
              Polyrhythm Trainer
            </h3>

            <p className="text-xs text-forest-cream/80">
              Polyrhythms arise when two distinct beat divisions overlap. Practice feeling these interlocking lines.
            </p>

            <div className="flex gap-2">
              {(["3:2", "4:3"] as const).map((ratio) => (
                <button
                  key={ratio}
                  id={`btn-poly-ratio-${ratio.replace(":", "-")}`}
                  onClick={() => setPolyRatio(ratio)}
                  className={`flex-1 py-1.5 text-xs rounded border cursor-pointer ${
                    polyRatio === ratio ? "bg-forest-gold text-forest-dark border-forest-gold font-black" : "bg-forest-cream/5 text-forest-cream/80 border-forest-cream/10 hover:bg-forest-cream/10"
                  }`}
                >
                  Ratio {ratio}
                </button>
              ))}
            </div>

            {/* Simulated bouncing line for polyrhythm visualizer */}
            <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5 flex flex-col gap-3">
              <div className="flex justify-between text-[10px] font-mono text-forest-cream/50">
                <span>Hand 1 (Barlines)</span>
                <span>Hand 2 (Counterpoints)</span>
              </div>
              
              <div className="h-6 relative bg-forest-cream/5 rounded-full overflow-hidden flex items-center">
                {/* 3:2 and 4:3 visual flash markers */}
                <div className="absolute left-0 w-2 h-2 rounded-full bg-forest-gold animate-ping" />
                <div className="absolute left-1/3 w-2 h-2 rounded-full bg-emerald-400 animate-ping" style={{ animationDelay: "0.2s" }} />
                <div className="absolute left-2/3 w-2 h-2 rounded-full bg-emerald-400 animate-ping" style={{ animationDelay: "0.4s" }} />
                <div className="absolute right-0 w-2 h-2 rounded-full bg-forest-gold animate-ping" />
              </div>
            </div>
          </div>

          {/* Rhythm Tapping game block */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex flex-col gap-3 shadow-md">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-sm font-bold text-emerald-400">Live Tapping Test</h4>
                <p className="text-[10px] text-forest-cream/70 mt-0.5">Tap in perfect unison with the metronome. Score 10 'Perfect' hits.</p>
              </div>

              {!gameActive ? (
                <button
                  id="btn-rhythm-game-start"
                  onClick={() => {
                    setGameActive(true);
                    setPerfectCount(0);
                    setTapsMade(0);
                    setTapScore(null);
                    startMetronome();
                  }}
                  className="px-3.5 py-1.5 bg-forest-gold text-forest-dark hover:bg-amber-400 text-xs font-black rounded-lg transition cursor-pointer shadow-md"
                >
                  Start Game
                </button>
              ) : (
                <button
                  id="btn-rhythm-game-quit"
                  onClick={() => {
                    setGameActive(false);
                    stopMetronome();
                  }}
                  className="px-3 py-1 bg-rose-600 text-forest-cream text-xs rounded-lg transition cursor-pointer font-black"
                >
                  Quit
                </button>
              )}
            </div>

            {/* Playing area */}
            {gameActive && (
              <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5 flex flex-col gap-4 items-center">
                
                {/* Visual feedback word */}
                {tapScore && (
                  <div
                    className={`text-lg font-black tracking-wider animate-pulse ${
                      tapScore === "Perfect"
                        ? "text-emerald-400"
                        : tapScore === "Good"
                        ? "text-forest-gold"
                        : "text-rose-400"
                    }`}
                  >
                    {tapScore}
                  </div>
                )}

                {/* Score indicators */}
                <div className="flex justify-between w-full text-xs font-mono text-forest-cream/60">
                  <span>Hits Made: {tapsMade}</span>
                  <span className="text-emerald-400 font-bold">Perfects: {perfectCount} / 10</span>
                </div>

                {/* Tap interaction button */}
                <button
                  id="btn-rhythm-user-tap"
                  onMouseDown={handleRhythmTapInput}
                  className="w-full py-6 bg-forest-gold hover:bg-amber-400 text-forest-dark text-sm font-black rounded-xl shadow-lg border border-forest-gold/15 transition transform active:scale-95 cursor-pointer"
                >
                  TAP HERE ON BEAT 1
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
