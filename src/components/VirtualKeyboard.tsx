import React, { useEffect, useState, useRef } from "react";
import { playTone, getNoteName, PlayToneOptions } from "../utils/audio";
import { Volume2, Music, Shuffle, Activity } from "lucide-react";

interface VirtualKeyboardProps {
  // Configs
  activeKeysHighlight?: number[]; // MIDI notes to highlight (e.g. from scale or chord lesson)
  fingerOverlays?: { [key: number]: number }; // MIDI Note -> Finger number (1-5)
  correctKeys?: number[]; // Keys successfully pressed
  incorrectKeys?: number[]; // Keys incorrectly pressed
  onKeyPress?: (midiNumber: number) => void;
}

export default function VirtualKeyboard({
  activeKeysHighlight = [],
  fingerOverlays = {},
  correctKeys = [],
  incorrectKeys = [],
  onKeyPress,
}: VirtualKeyboardProps) {
  const [keysCount, setKeysCount] = useState<49 | 61 | 76 | 88>(61);
  const [instrument, setInstrument] = useState<"Piano" | "Rhodes" | "Ambient Pad">("Piano");
  const [sustain, setSustain] = useState(false);
  const [splitMode, setSplitMode] = useState(false);
  const [layerMode, setLayerMode] = useState(false);
  const [pitchBend, setPitchBend] = useState(0); // -1 to +1
  const [modulation, setModulation] = useState(0); // 0 to 1
  const [pressedKeys, setPressedKeys] = useState<Set<number>>(new Set());
  const [midiAccessInfo, setMidiAccessInfo] = useState<string>("Ready to connect USB/Bluetooth MIDI");
  const [volume, setVolumeState] = useState<number>(0.5);

  const midiAccessRef = useRef<any>(null);

  // Determine MIDI range based on key count
  const getMidiRange = (): { start: number; end: number } => {
    switch (keysCount) {
      case 49:
        return { start: 48, end: 96 }; // C3 to C7
      case 76:
        return { start: 28, end: 103 }; // E1 to G7
      case 88:
        return { start: 21, end: 108 }; // A0 to C8
      case 61:
      default:
        return { start: 36, end: 96 }; // C2 to C7
    }
  };

  const { start: startMidi, end: endMidi } = getMidiRange();

  // Web MIDI API Integration
  useEffect(() => {
    if (typeof navigator !== "undefined" && (navigator as any).requestMIDIAccess) {
      (navigator as any)
        .requestMIDIAccess()
        .then((access: any) => {
          midiAccessRef.current = access;
          setMidiAccessInfo("✅ USB/Bluetooth MIDI Connected & Active");
          
          const handleMidiMessage = (message: any) => {
            const [status, note, velocity] = message.data;
            const command = status & 0xf0;

            if (command === 144 && velocity > 0) {
              // Note On
              triggerKeyPress(note, velocity / 127);
            } else if (command === 128 || (command === 144 && velocity === 0)) {
              // Note Off
              triggerKeyRelease(note);
            }
          };

          // Attach to all inputs
          for (const input of access.inputs.values()) {
            input.onmidimessage = handleMidiMessage;
          }

          access.onstatechange = () => {
            let found = false;
            for (const input of access.inputs.values()) {
              input.onmidimessage = handleMidiMessage;
              found = true;
            }
            setMidiAccessInfo(found ? "✅ USB/Bluetooth MIDI Connected & Active" : "MIDI devices changed");
          };
        })
        .catch(() => {
          setMidiAccessInfo("⚠️ MIDI permission declined/unsupported by browser");
        });
    } else {
      setMidiAccessInfo("❌ Web MIDI API not supported in this browser");
    }

    return () => {
      if (midiAccessRef.current) {
        for (const input of midiAccessRef.current.inputs.values()) {
          input.onmidimessage = null;
        }
      }
    };
  }, [keysCount, instrument, sustain, splitMode, layerMode, pitchBend, volume]);

  // Handle note triggering
  const triggerKeyPress = (midiNumber: number, forceVelocity = 0.8) => {
    if (midiNumber < startMidi || midiNumber > endMidi) return;

    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.add(midiNumber);
      return next;
    });

    // Custom Instrument mapping for split mode: left is pad, right is selected instrument
    let selectedInst = instrument;
    if (splitMode) {
      const splitPoint = startMidi + Math.floor((endMidi - startMidi) / 2);
      selectedInst = midiNumber < splitPoint ? "Ambient Pad" : instrument;
    }

    const options: PlayToneOptions = {
      instrument: selectedInst,
      sustain,
      layerActive: layerMode,
      pitchBend,
    };

    // Play tone offline
    playTone(midiNumber, 1.5, options);

    if (onKeyPress) {
      onKeyPress(midiNumber);
    }
  };

  const triggerKeyRelease = (midiNumber: number) => {
    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.delete(midiNumber);
      return next;
    });
  };

  // Keyboard mapping for computer keys
  useEffect(() => {
    const keyMap: { [key: string]: number } = {
      a: 60, // C4 (Middle C)
      w: 61, // C#4
      s: 62, // D4
      e: 63, // D#4
      d: 64, // E4
      f: 65, // F4
      t: 66, // F#4
      g: 67, // G4
      y: 68, // G#4
      h: 69, // A4
      u: 70, // A#4
      j: 71, // B4
      k: 72, // C5
      o: 73, // C#5
      l: 74, // D5
      p: 75, // D#5
      ";": 76, // E5
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (keyMap[key]) {
        triggerKeyPress(keyMap[key]);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (keyMap[key]) {
        triggerKeyRelease(keyMap[key]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [keysCount, instrument, sustain, splitMode, layerMode, pitchBend, volume]);

  // Determine if a note is flat / black key
  const isBlackKey = (midiNumber: number): boolean => {
    const noteInOctave = midiNumber % 12;
    return [1, 3, 6, 8, 10].includes(noteInOctave);
  };

  // Build key array
  const keyArray: number[] = [];
  for (let m = startMidi; m <= endMidi; m++) {
    keyArray.push(m);
  }

  return (
    <div className="w-full glass rounded-2xl p-6 shadow-2xl flex flex-col gap-6 select-none relative overflow-hidden border-forest-cream/10">
      
      {/* Dynamic ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[3px] bg-gradient-to-r from-transparent via-forest-gold to-transparent opacity-60" />

      {/* Top Controls Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 border-b border-forest-cream/10 pb-4">
        
        {/* Left: Size Selector & Instrument */}
        <div className="flex items-center gap-3">
          <div className="flex bg-forest-cream/5 p-1 rounded-lg border border-forest-cream/10">
            {([49, 61, 76, 88] as const).map((sz) => (
              <button
                key={sz}
                id={`btn-keys-${sz}`}
                className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all cursor-pointer ${
                  keysCount === sz
                    ? "bg-forest-gold text-forest-dark shadow-md font-black"
                    : "text-forest-cream/75 hover:text-forest-gold"
                }`}
                onClick={() => setKeysCount(sz)}
              >
                {sz}k
              </button>
            ))}
          </div>

          <div className="flex bg-forest-cream/5 p-1 rounded-lg border border-forest-cream/10">
            {(["Piano", "Rhodes", "Ambient Pad"] as const).map((inst) => (
              <button
                key={inst}
                id={`btn-inst-${inst}`}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  instrument === inst
                    ? "bg-forest-gold text-forest-dark shadow-md font-extrabold"
                    : "text-forest-cream/75 hover:text-forest-gold"
                }`}
                onClick={() => setInstrument(inst)}
              >
                {inst}
              </button>
            ))}
          </div>
        </div>

        {/* Center: MIDI Connection Indicator Status */}
        <div className="flex items-center gap-2 px-3 py-1 bg-forest-cream/5 border border-forest-cream/10 rounded-full text-[11px] text-forest-gold font-mono">
          <Activity className="w-3 h-3 text-forest-gold animate-pulse" />
          <span>{midiAccessInfo}</span>
        </div>

        {/* Right: Synthesis layers & Sustain Pedal */}
        <div className="flex items-center gap-2">
          {/* Split Keyboard Mode */}
          <button
            id="btn-split"
            onClick={() => setSplitMode(!splitMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              splitMode
                ? "bg-forest-gold/20 text-forest-gold border-forest-gold/45 shadow-inner"
                : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/80 hover:text-forest-gold"
            }`}
            title="Split: Left Hand Pad Synth, Right Hand Selected Instrument"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Split Mode</span>
          </button>

          {/* Layer mode */}
          <button
            id="btn-layer"
            onClick={() => setLayerMode(!layerMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              layerMode
                ? "bg-forest-gold/20 text-forest-gold border-forest-gold/45 shadow-inner"
                : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/80 hover:text-forest-gold"
            }`}
            title="Layer: Blends background textures with the core sound"
          >
            <Music className="w-3.5 h-3.5" />
            <span>Layer Mode</span>
          </button>

          {/* Sustain Pedal simulation */}
          <button
            id="btn-sustain"
            onClick={() => setSustain(!sustain)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              sustain
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 shadow-inner scale-98"
                : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/80 hover:text-forest-gold"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${sustain ? "bg-emerald-400 animate-ping" : "bg-forest-cream/40"}`} />
            <span>Sustain Pedal</span>
          </button>
        </div>
      </div>

      {/* Main Playing Interface Area */}
      <div className="flex gap-4 items-stretch relative">
        
        {/* Left side: Pitch Bend and Mod Wheels */}
        <div className="flex gap-3 justify-center">
          {/* Pitch Bend Wheel */}
          <div className="flex flex-col items-center justify-between h-40 bg-forest-cream/5 border border-forest-cream/10 rounded-xl p-2 w-10 relative">
            <span className="text-[9px] font-mono text-forest-cream/50 uppercase tracking-wider select-none">Pitch</span>
            <input
              type="range"
              min="-1"
              max="1"
              step="0.05"
              value={pitchBend}
              onChange={(e) => setPitchBend(parseFloat(e.target.value))}
              onMouseUp={() => setPitchBend(0)} // Snap back to center
              onTouchEnd={() => setPitchBend(0)}
              className="vertical-slider appearance-none bg-forest-gold/20 w-1.5 h-24 rounded-full accent-forest-gold cursor-ns-resize"
              style={{ transform: "rotate(270deg) translate(-10px, 0)" }}
            />
            <span className="text-[10px] font-mono font-bold text-forest-gold">{pitchBend === 0 ? "0" : pitchBend > 0 ? `+${pitchBend}` : pitchBend}</span>
          </div>

          {/* Modulation Wheel */}
          <div className="flex flex-col items-center justify-between h-40 bg-forest-cream/5 border border-forest-cream/10 rounded-xl p-2 w-10 relative">
            <span className="text-[9px] font-mono text-forest-cream/50 uppercase tracking-wider select-none">Mod</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={modulation}
              onChange={(e) => setModulation(parseFloat(e.target.value))}
              className="vertical-slider appearance-none bg-forest-gold/20 w-1.5 h-24 rounded-full accent-forest-gold cursor-ns-resize"
              style={{ transform: "rotate(270deg) translate(-10px, 0)" }}
            />
            <span className="text-[10px] font-mono font-bold text-forest-gold">{Math.round(modulation * 100)}%</span>
          </div>
        </div>

        {/* Right side: Elegant Piano Keyboard container */}
        <div className="flex-1 flex justify-start items-stretch h-56 relative border border-forest-cream/10 bg-forest-dark/80 rounded-xl p-1 overflow-x-auto min-w-0 select-none scrollbar-thin">
          
          {/* Render individual keys */}
          {keyArray.map((midiNum) => {
            const isBlack = isBlackKey(midiNum);
            const isPressed = pressedKeys.has(midiNum);
            const isHighlighted = activeKeysHighlight.includes(midiNum);
            const isCorrect = correctKeys.includes(midiNum);
            const isIncorrect = incorrectKeys.includes(midiNum);
            const finger = fingerOverlays[midiNum];

            // Setup color states
            let highlightClass = "";
            if (isCorrect) {
              highlightClass = "bg-emerald-400/95 hover:bg-emerald-400 shadow-lg ring-2 ring-emerald-300";
            } else if (isIncorrect) {
              highlightClass = "bg-red-400/95 hover:bg-red-400 shadow-lg ring-2 ring-red-300";
            } else if (isPressed) {
              highlightClass = isBlack ? "bg-forest-gold text-forest-dark shadow-xl" : "bg-forest-gold/30 shadow-inner border-t-4 border-forest-gold";
            } else if (isHighlighted) {
              highlightClass = "bg-forest-gold/20 border-b-4 border-forest-gold ring-1 ring-forest-gold/35";
            }

            // Keyboard key label (computer keys representation hint)
            const getComputerKeyLabel = (n: number): string => {
              const mapping: { [key: number]: string } = {
                60: "A", 61: "W", 62: "S", 63: "E", 64: "D",
                65: "F", 66: "T", 67: "G", 68: "Y", 69: "H",
                70: "U", 71: "J", 72: "K", 73: "O", 74: "L",
                75: "P", 76: ";"
              };
              return mapping[n] || "";
            };

            const keyLabel = getComputerKeyLabel(midiNum);

            if (isBlack) {
              return (
                <button
                  key={midiNum}
                  id={`key-black-${midiNum}`}
                  className={`relative w-7 h-32 bg-[#12160e] hover:bg-[#1a2014] border border-[#000000] rounded-b-md z-10 -mx-3.5 transition-all outline-none flex flex-col justify-end pb-3 items-center cursor-pointer ${highlightClass}`}
                  onMouseDown={() => triggerKeyPress(midiNum)}
                  onMouseUp={() => triggerKeyRelease(midiNum)}
                  onMouseLeave={() => triggerKeyRelease(midiNum)}
                  onTouchStart={(e) => { e.preventDefault(); triggerKeyPress(midiNum); }}
                  onTouchEnd={() => triggerKeyRelease(midiNum)}
                >
                  {/* Finger overlay badge */}
                  {finger && (
                    <div className="absolute top-2 w-4.5 h-4.5 rounded-full bg-forest-gold text-forest-dark font-black text-[9px] flex items-center justify-center border border-forest-cream/20 shadow animate-bounce">
                      {finger}
                    </div>
                  )}

                  {/* Computer key binding label */}
                  {keyLabel && <span className="text-[8px] font-mono text-forest-cream/40 font-bold mb-1">{keyLabel}</span>}
                  
                  {/* Small sharp indicator */}
                  <span className="text-[7px] font-mono text-forest-cream/50 scale-90">{getNoteName(midiNum).replace(/\d/, "")}</span>
                </button>
              );
            } else {
              return (
                <button
                  key={midiNum}
                  id={`key-white-${midiNum}`}
                  className={`flex-1 min-w-[34px] max-w-[48px] h-52 bg-gradient-to-b from-[#FFFDF9] to-[#F4F1EA] hover:from-[#FFFDF5] hover:to-[#E8E4DA] border-r border-b border-[#C6C0B4] rounded-b-xl transition-all outline-none flex flex-col justify-end pb-4 items-center shadow-sm relative cursor-pointer ${highlightClass}`}
                  onMouseDown={() => triggerKeyPress(midiNum)}
                  onMouseUp={() => triggerKeyRelease(midiNum)}
                  onMouseLeave={() => triggerKeyRelease(midiNum)}
                  onTouchStart={(e) => { e.preventDefault(); triggerKeyPress(midiNum); }}
                  onTouchEnd={() => triggerKeyRelease(midiNum)}
                >
                  {/* Split mode visual indicator */}
                  {splitMode && midiNum === startMidi + Math.floor((endMidi - startMidi) / 2) && (
                    <div className="absolute inset-y-0 left-0 w-0.5 bg-forest-gold opacity-60 pointer-events-none" />
                  )}

                  {/* Finger overlay badge */}
                  {finger && (
                    <div className="absolute top-4 w-5 h-5 rounded-full bg-forest-gold text-forest-dark font-black text-[10px] flex items-center justify-center border border-forest-cream/20 shadow animate-bounce">
                      {finger}
                    </div>
                  )}

                  {/* Computer key binding label */}
                  {keyLabel && <span className="text-[9px] font-mono text-forest-cream/40 font-bold mb-1.5">{keyLabel}</span>}

                  {/* Octave visual labels on C keys */}
                  <span className="text-[9px] font-mono text-forest-cream/70 font-bold uppercase tracking-tighter">
                    {getNoteName(midiNum)}
                  </span>
                </button>
              );
            }
          })}
        </div>
      </div>

      {/* Bottom info section */}
      <div className="flex flex-wrap justify-between items-center text-xs text-forest-cream/50 pt-1 font-mono">
        <div>
          <span>Tip: Use computer keys </span>
          <span className="bg-forest-cream/10 px-1.5 py-0.5 rounded text-forest-gold">A W S E D F T G Y H U J K</span>
          <span> to play C4 through C5</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Active mode: </span>
          <span className="text-forest-gold font-bold capitalize">
            {splitMode ? "Ambient/Lead Split" : instrument}
          </span>
        </div>
      </div>
    </div>
  );
}
