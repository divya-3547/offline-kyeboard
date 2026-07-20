let audioCtx: AudioContext | null = null;
let mainGainNode: GainNode | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    mainGainNode = audioCtx.createGain();
    mainGainNode.gain.value = 0.5; // default volume
    mainGainNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setVolume(volume: number) {
  const ctx = getAudioContext();
  if (mainGainNode) {
    mainGainNode.gain.setValueAtTime(volume, ctx.currentTime);
  }
}

// Map MIDI note to frequency
export function midiToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12);
}

// Standard musical notes arrays for naming
export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const NOTE_NAMES_FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export function getNoteName(midiNumber: number, useFlats = false): string {
  const octave = Math.floor(midiNumber / 12) - 1;
  const noteIndex = midiNumber % 12;
  const name = useFlats ? NOTE_NAMES_FLAT[noteIndex] : NOTE_NAMES[noteIndex];
  return `${name}${octave}`;
}

export interface PlayToneOptions {
  instrument: "Piano" | "Ambient Pad" | "Rhodes";
  sustain?: boolean;
  layerActive?: boolean;
  pitchBend?: number; // -1 to +1
}

// Play a synthesized musical tone using additive synthesis
export function playTone(midiNumber: number, durationSeconds = 1.5, options: PlayToneOptions) {
  try {
    const ctx = getAudioContext();
    const dest = mainGainNode || ctx.destination;
    
    // Apply pitch bend
    const semitoneShift = (options.pitchBend || 0) * 2; // up to 2 semitones
    const freq = midiToFreq(midiNumber + semitoneShift);

    // Create Oscillators for rich additive synthesis
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    gainNode.connect(dest);

    const now = ctx.currentTime;

    if (options.instrument === "Piano") {
      // Warm, physical-modeling style piano
      osc1.type = "sine";
      osc1.frequency.value = freq;

      // Add a higher harmonic for the "ping" attack
      osc2.type = "triangle";
      osc2.frequency.value = freq * 2;

      // Noise click transient
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = "triangle";
      clickOsc.frequency.value = 800;
      clickGain.gain.setValueAtTime(0.12, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      clickOsc.connect(clickGain);
      clickGain.connect(dest);
      clickOsc.start(now);
      clickOsc.stop(now + 0.06);

      // Volume envelope for piano decay
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.4, now + 0.01); // sharp attack
      
      const decayTime = options.sustain ? durationSeconds * 2.5 : durationSeconds;
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + decayTime);

      osc1.connect(gainNode);
      osc2.connect(gainNode);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + decayTime + 0.1);
      osc2.stop(now + decayTime + 0.1);

    } else if (options.instrument === "Rhodes") {
      // Classic tines Electric Piano
      osc1.type = "sine";
      osc1.frequency.value = freq;

      osc2.type = "sine";
      osc2.frequency.value = freq * 3; // strong 3rd harmonic tine

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.35, now + 0.02);
      
      const decayTime = options.sustain ? durationSeconds * 3 : durationSeconds * 1.2;
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + decayTime);

      osc1.connect(gainNode);
      osc2.connect(gainNode);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + decayTime + 0.1);
      osc2.stop(now + decayTime + 0.1);

    } else {
      // "Ambient Pad" with chorus detuning and long swelling attack
      osc1.type = "triangle";
      osc1.frequency.value = freq - 1.5; // slight detune

      osc2.type = "sine";
      osc2.frequency.value = freq + 1.5; // slight detune

      subOsc.type = "triangle";
      subOsc.frequency.value = freq / 2; // sub-bass octave below

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.25, now + 0.4); // slow majestic attack swell
      
      const decayTime = options.sustain ? durationSeconds * 3.5 : durationSeconds * 2;
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + decayTime);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      subOsc.connect(gainNode);

      osc1.start(now);
      osc2.start(now);
      subOsc.start(now);

      osc1.stop(now + decayTime + 0.2);
      osc2.stop(now + decayTime + 0.2);
      subOsc.stop(now + decayTime + 0.2);
    }

    // LAYER SOUNDS MODE: Add a secondary layer (felt piano + soft pad) if selected
    if (options.layerActive && options.instrument !== "Ambient Pad") {
      const layerOsc = ctx.createOscillator();
      const layerGain = ctx.createGain();
      layerOsc.type = "sine";
      layerOsc.frequency.value = freq;
      layerGain.connect(dest);

      layerGain.gain.setValueAtTime(0, now);
      layerGain.gain.linearRampToValueAtTime(0.12, now + 0.2); // swell slowly
      layerGain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds * 2);

      layerOsc.connect(layerGain);
      layerOsc.start(now);
      layerOsc.stop(now + durationSeconds * 2 + 0.2);
    }
  } catch (e) {
    console.warn("Web Audio play failed", e);
  }
}
