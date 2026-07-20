import React, { useState, useEffect } from "react";
import { Sparkles, Info, ArrowRight, Play, Square, FastForward, RotateCcw } from "lucide-react";

export default function FingeringAcademy() {
  const [activeTab, setActiveTab] = useState<"Posture" | "Finger Numbers" | "Thumb Crossing">("Posture");
  const [speed, setSpeed] = useState<0.25 | 0.5 | 0.75 | 1>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const [handView, setHandView] = useState<"Right" | "Left" | "Both">("Right");

  // Demonstration frames for animation
  // Mimics: Hand approach, Key strike (1), Thumb cross (1 under 3), Key strike (2), Release, Relaxation
  const frames = [
    { label: "1. Resting Hand", desc: "Hand hovering naturally, fingers relaxed and curved.", pressedKey: null, activeFinger: null, wristPos: "Normal" },
    { label: "2. Play Thumb (1)", desc: "Right Hand thumb (1) strikes Middle C (MIDI 60).", pressedKey: 60, activeFinger: 1, wristPos: "Firm" },
    { label: "3. Play Index (2)", desc: "Finger 2 strikes D (MIDI 62) while keeping wrist loose.", pressedKey: 62, activeFinger: 2, wristPos: "Normal" },
    { label: "4. Play Middle (3)", desc: "Finger 3 strikes E (MIDI 64), preparing for thumb cross.", pressedKey: 64, activeFinger: 3, wristPos: "Slight lift" },
    { label: "5. Thumb Crossing Under", desc: "Thumb (1) tucks smoothly under Finger 3 to strike F (MIDI 65).", pressedKey: 65, activeFinger: 1, wristPos: "Dip" },
    { label: "6. Play Index (2) again", desc: "Finger 2 strikes G (MIDI 67). Hand has completely shifted position.", pressedKey: 67, activeFinger: 2, wristPos: "Normal" },
    { label: "7. Release & Relax", desc: "Fingers lift gently. Hand relaxes back to original curved bubble posture.", pressedKey: null, activeFinger: null, wristPos: "Lush" }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      const intervalDuration = (1200 * (1 / speed));
      timer = setInterval(() => {
        setFrameIndex((prev) => (prev + 1) % frames.length);
      }, intervalDuration);
    }
    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  const currentFrame = frames[frameIndex];

  return (
    <div className="flex flex-col gap-6">
      
      {/* Academy Title Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-2xl font-bold font-serif text-forest-cream flex items-center gap-2 gold-text-glow">
            <Sparkles className="w-6 h-6 text-forest-gold" />
            Fingering Academy
          </h2>
          <p className="text-forest-cream/80 text-sm mt-1">
            Master the foundation of physical technique, hand alignment, and correct finger mechanics.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3 py-1.5 rounded-xl text-xs font-mono">
          Posture: Professional Piano Grade
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex bg-forest-cream/5 p-1 rounded-xl border border-forest-cream/10 w-fit">
        {(["Posture", "Finger Numbers", "Thumb Crossing"] as const).map((tab) => (
          <button
            key={tab}
            id={`tab-fingering-${tab.replace(" ", "-")}`}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-forest-gold text-forest-dark shadow font-black"
                : "text-forest-cream/80 hover:text-forest-gold"
            }`}
            onClick={() => {
              setActiveTab(tab);
              setIsPlaying(false);
              setFrameIndex(0);
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Panel Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Visual guides & animations */}
        <div className="lg:col-span-7 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
          
          {activeTab === "Posture" && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Proper Posture & Hand Shape</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5">
                  <div className="text-xs font-mono text-forest-gold uppercase tracking-wider mb-2">1. Body Alignment</div>
                  <p className="text-xs text-forest-cream/85 leading-relaxed">
                    Sit with your back straight but completely relaxed. Do not curve your shoulders or lean too far forward. Your forearms should be level with the keyboard or sloping slightly downward. Keep both feet flat on the ground.
                  </p>
                </div>

                <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5">
                  <div className="text-xs font-mono text-forest-gold uppercase tracking-wider mb-2">2. The Curved Hand shape</div>
                  <p className="text-xs text-forest-cream/85 leading-relaxed">
                    Curving your fingers enables maximum dexterity and speed. Imagine holding a delicate bubble in your palms. Strike keys with the tip of your fingers (except the thumb, which plays on its outer side).
                  </p>
                </div>
              </div>

              {/* Hand Vector Demonstration Visualizer */}
              <div className="bg-forest-gold/5 border border-forest-gold/10 rounded-xl p-8 flex flex-col items-center justify-center relative overflow-hidden mt-2">
                {/* Abstract vector illustration of hand curve */}
                <svg className="w-48 h-32 text-forest-gold" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Arm forearm */}
                  <path d="M10 80 L60 80 Q90 60 120 70" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  {/* Curved wrist */}
                  <path d="M120 70 Q140 50 160 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  {/* Curved finger bones */}
                  <path d="M160 80 Q170 95 180 110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  {/* Piano Key */}
                  <line x1="140" y1="110" x2="200" y2="110" stroke="#FFF" strokeWidth="6" />
                  <line x1="140" y1="110" x2="200" y2="110" stroke="#000" strokeWidth="1" />
                </svg>
                <div className="absolute bottom-3 text-[10px] font-mono text-forest-gold">
                  Ideal Wrist Height & Natural Hammer Action
                </div>
              </div>
            </div>
          )}

          {activeTab === "Finger Numbers" && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">The Universal Piano Finger Mapping</h3>
              <p className="text-xs text-forest-cream/80">
                Piano music utilizes a standardized numbering system from 1 (thumb) to 5 (pinky) to guide keyboard fingering. It is perfectly symmetrical between both hands.
              </p>

              {/* Symmetrical hand mapping graphic */}
              <div className="grid grid-cols-2 gap-4 my-2">
                {/* Left hand */}
                <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5 flex flex-col items-center">
                  <div className="text-xs font-mono text-forest-gold uppercase tracking-widest mb-3">Left Hand</div>
                  <div className="flex items-end gap-3 h-28 relative">
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">5</span><div className="w-3.5 h-16 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">4</span><div className="w-3.5 h-20 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">3</span><div className="w-3.5 h-22 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">2</span><div className="w-3.5 h-20 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-gold">1</span><div className="w-4 h-14 bg-forest-gold rounded-full" /></div>
                  </div>
                  <span className="text-[10px] text-forest-cream/60 font-mono mt-2">Thumb is 1, Pinky is 5</span>
                </div>

                {/* Right hand */}
                <div className="bg-forest-dark/40 p-4 rounded-xl border border-forest-cream/5 flex flex-col items-center">
                  <div className="text-xs font-mono text-forest-gold uppercase tracking-widest mb-3">Right Hand</div>
                  <div className="flex items-end gap-3 h-28 relative">
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-gold">1</span><div className="w-4 h-14 bg-forest-gold rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">2</span><div className="w-3.5 h-20 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">3</span><div className="w-3.5 h-22 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">4</span><div className="w-3.5 h-20 bg-forest-cream/20 rounded-full" /></div>
                    <div className="flex flex-col items-center"><span className="text-xs font-mono font-bold text-forest-cream/40">5</span><div className="w-3.5 h-16 bg-forest-cream/20 rounded-full" /></div>
                  </div>
                  <span className="text-[10px] text-forest-cream/60 font-mono mt-2">Thumb is 1, Pinky is 5</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Thumb Crossing" && (
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-forest-cream font-serif gold-text-glow">Thumb Crossing Under Demonstration</h3>
              <p className="text-xs text-forest-cream/80">
                To play continuous scales smoothly, you must tuck your thumb (1) under fingers 2 or 3 to shift positions without any breaks in sound. Watch this interactive, frame-by-frame guide!
              </p>

              {/* Live interactive visualizer */}
              <div className="bg-forest-dark/30 border border-forest-cream/10 rounded-xl p-4 flex flex-col gap-4">
                
                {/* Speed Controls & playback */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-forest-cream/5 border border-forest-cream/10 p-1 rounded-lg">
                    {([0.25, 0.5, 0.75, 1] as const).map((sp) => (
                      <button
                        key={sp}
                        id={`btn-speed-${sp.toString().replace(".", "-")}`}
                        onClick={() => setSpeed(sp)}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded cursor-pointer ${
                          speed === sp ? "bg-forest-gold text-forest-dark font-black" : "text-forest-cream/70 hover:text-forest-gold"
                        }`}
                      >
                        {sp * 100}%
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id="btn-crossing-play"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className={`px-3 py-1 text-xs rounded-lg flex items-center gap-1.5 font-bold transition cursor-pointer ${
                        isPlaying ? "bg-rose-600 text-forest-cream" : "bg-forest-gold text-forest-dark hover:bg-amber-400"
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-3 h-3 fill-forest-cream" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-forest-dark text-forest-dark" /> Play Animation
                        </>
                      )}
                    </button>
                    
                    <button
                      id="btn-crossing-reset"
                      onClick={() => { setIsPlaying(false); setFrameIndex(0); }}
                      className="p-1.5 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-lg text-forest-cream/80 cursor-pointer"
                      title="Reset"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      id="btn-crossing-next"
                      onClick={() => { setIsPlaying(false); setFrameIndex((prev) => (prev + 1) % frames.length); }}
                      className="px-2 py-1 bg-forest-cream/5 border border-forest-cream/10 text-xs text-forest-cream/80 rounded hover:text-forest-gold flex items-center gap-1 cursor-pointer"
                      title="Frame-by-frame mode"
                    >
                      <span>Next Frame</span>
                      <FastForward className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Animated Keyboard & Hand Overlay */}
                <div className="border border-forest-cream/10 rounded-lg p-6 bg-forest-gold/5 relative flex flex-col items-center">
                  <div className="text-sm font-bold text-forest-gold font-mono mb-2">
                    {currentFrame.label}
                  </div>
                  <p className="text-xs text-forest-cream/80 text-center max-w-md h-10">
                    {currentFrame.desc}
                  </p>

                  {/* Symmetrical mini key diagram */}
                  <div className="flex gap-1.5 border border-forest-cream/10 bg-forest-dark/60 p-2 rounded-lg mt-2 select-none">
                    {[60, 62, 64, 65, 67, 69, 71, 72].map((midi) => {
                      const isActive = currentFrame.pressedKey === midi;
                      return (
                        <div
                          key={midi}
                          className={`w-10 h-28 rounded-b-md flex flex-col justify-end items-center pb-2 transition-all ${
                            isActive
                              ? "bg-forest-gold text-forest-dark font-black scale-98"
                              : "bg-forest-cream text-forest-dark"
                          }`}
                        >
                          {isActive && (
                            <div className="w-5 h-5 rounded-full bg-forest-dark text-forest-gold font-mono font-extrabold text-[10px] flex items-center justify-center border border-forest-cream/20 mb-2">
                              {currentFrame.activeFinger}
                            </div>
                          )}
                          <span className="text-[10px] font-mono font-bold select-none">
                            {midi === 60 ? "C4" : midi === 62 ? "D4" : midi === 64 ? "E4" : midi === 65 ? "F4" : midi === 67 ? "G4" : midi === 69 ? "A4" : midi === 71 ? "B4" : "C5"}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Wrist state monitor */}
                  <div className="mt-4 flex gap-4 text-xs font-mono">
                    <div>
                      Wrist: <span className="text-forest-gold font-bold">{currentFrame.wristPos}</span>
                    </div>
                    <div>
                      Target: <span className="text-emerald-400 font-bold">C Major Crossing</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Right column: Instructions, checklists & assessments */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Posture tips info box */}
          <div className="glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-md font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
              <Info className="w-4 h-4 text-forest-gold" />
              Instructor's Posture Checklist
            </h3>
            
            <ul className="flex flex-col gap-3 text-xs text-forest-cream/80 leading-relaxed">
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-forest-gold shrink-0 mt-0.5" />
                <span><strong>Shoulders:</strong> Keep them dropped and fully relaxed. Tension here locks up your wrist!</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-forest-gold shrink-0 mt-0.5" />
                <span><strong>Elbows:</strong> Should hang comfortably by your side, slightly forward of your spine.</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-forest-gold shrink-0 mt-0.5" />
                <span><strong>Wrist:</strong> Maintain a neutral straight line. Avoid dropping your wrists below the key line.</span>
              </li>
              <li className="flex items-start gap-2">
                <ArrowRight className="w-4 h-4 text-forest-gold shrink-0 mt-0.5" />
                <span><strong>Fingernails:</strong> Keep fingernails short. If you hear click-clacking on the keys, your fingers are too flat or nails are too long!</span>
              </li>
            </ul>
          </div>

          {/* Symmetrical Practice Challenge */}
          <div className="bg-forest-gold/10 border border-forest-gold/30 rounded-2xl p-6 backdrop-blur-md flex flex-col gap-4 shadow-lg">
            <h3 className="text-md font-bold text-forest-cream font-serif">
              Daily Fingering Drills
            </h3>
            <p className="text-xs text-forest-cream/80 leading-relaxed">
              Practicing slow, symmetrical fingering builds finger independence and neural pathways faster than high-speed practice.
            </p>
            <div className="p-3 bg-forest-dark/40 rounded-xl border border-forest-cream/5">
              <div className="text-[11px] font-mono text-forest-gold mb-1">THE 5-FINGER PATTERN CHALLENGE</div>
              <p className="text-[11px] text-forest-cream/80">
                Play ascending C-D-E-F-G and descending G-F-E-D-C in both hands simultaneously using fingers (RH: 1-2-3-4-5-4-3-2-1, LH: 5-4-3-2-1-2-3-4-5). Strive for perfect timing!
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
