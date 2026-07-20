import React, { useState } from "react";
import { MessageSquare, Cpu, CheckCircle, HelpCircle, ArrowRight, Sparkles, Send } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
}

export default function AICoach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am your Offline AI Keyboard Coach. I don't need any Internet connection to help you master the piano. Ask me anything about chords, scales, fingerings, or worship layering techniques!",
    },
  ]);
  const [inputVal, setInputVal] = useState("");

  // Analysis simulator states
  const [analysisActive, setAnalysisActive] = useState(false);
  const [analysisReport, setAnalysisReport] = useState<{
    timing: string;
    wrongNotes: string;
    postureTip: string;
    grade: string;
  } | null>(null);

  // Local knowledge base questions & answers mapping
  const localKnowledgeBase = [
    {
      keywords: ["posture", "sit", "hand", "wrist", "chair", "position"],
      answer: "### Proper Posture Checklist:\n- **Sitting Tall**: Keep your back straight, shoulders dropped and loose. Avoid slouching.\n- **Rounded Hands**: Shape your fingers like you are holding a small bubble or tennis ball in each palm.\n- **Wrist Alignment**: Keep wrists level with the keyboard. Let them act as natural shock absorbers to prevent strain."
    },
    {
      keywords: ["chord", "chords", "triad", "build", "formula"],
      answer: "### How Chords are Built:\n- **Major Triad**: 1st, 3rd, and 5th notes of the major scale (1 - 3 - 5 formula). e.g., C Major: C - E - G.\n- **Minor Triad**: Lower the third of a major triad by a half step (1 - b3 - 5 formula). e.g., C minor: C - Eb - G.\n- **Suspended (Sus4)**: Replace the 3rd with the 4th scale degree. e.g., Csus4: C - F - G."
    },
    {
      keywords: ["scale", "scales", "fingering", "major", "minor"],
      answer: "### Scale and Fingering Basics:\n- **C Major**: C-D-E-F-G-A-B-C (all white keys). Symmetrical fingering: RH: 1-2-3-1-2-3-4-5, LH: 5-4-3-2-1-3-2-1.\n- **Thumb Under**: Cross your thumb under fingers 2 or 3 to move up the keyboard smoothly.\n- **Finger Over**: Cross fingers 3 or 4 over your thumb when playing descending lines."
    },
    {
      keywords: ["worship", "pad", "layer", "ambient", "atmosphere"],
      answer: "### Ambient Worship Pad Techniques:\n- **Sonic Glue**: Ambient pads are warm synthesizer layers with long release. They hold the background chord structure under the band.\n- **Left-Hand Drone**: Play simple low-register root and fifth octaves sustained with a pedal, while your right hand plays light chord voicings.\n- **Swells**: Use a volume pedal or modulation wheel to swell pad volume during dramatic choruses."
    },
    {
      keywords: ["slash", "bass", "slash chord", "split"],
      answer: "### Decoding Slash Chords:\n- Written as **[Chord] / [Bass Note]** (e.g., G/B).\n- **Right Hand**: Plays the G Major triad (G-B-D).\n- **Left Hand**: Plays the single bass note B (after the slash).\n- **Why?**: Creates beautiful step-wise descending bass lines (e.g. C -> G/B -> Am)."
    }
  ];

  const handleSendMessage = () => {
    if (!inputVal.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: inputVal,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");

    // Simulate local intelligent responder
    setTimeout(() => {
      const query = inputVal.toLowerCase();
      let matchedAnswer = "";

      // Look up in knowledge base
      for (const entry of localKnowledgeBase) {
        const hasKeyword = entry.keywords.some((kw) => query.includes(kw));
        if (hasKeyword) {
          matchedAnswer = entry.answer;
          break;
        }
      }

      if (!matchedAnswer) {
        matchedAnswer = "I understand! That's a great question. Since I am operating completely offline, I specialize in posture guides, chord constructions (major, minor, sus, slash), fingering crossings, and worship pads. Try asking: **'How do I sit correctly?'**, **'What is a slash chord?'**, or **'Tell me about worship pad layering'**.";
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: matchedAnswer,
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  const simulateMIDIAnalysis = () => {
    setAnalysisActive(true);
    setAnalysisReport(null);

    setTimeout(() => {
      setAnalysisActive(false);
      setAnalysisReport({
        timing: "✅ Great Tempo lock! Overall rhythmic deviation is less than 32ms (Professional standard).",
        wrongNotes: "⚠️ Minor slip-up detected: Pressed Eb instead of E natural at beat 3 during your C Major scale crossover.",
        postureTip: "🌸 Instructor Suggestion: Your fingers are laying a bit flat during thumb crossings. Keep wrists slightly higher and curve your fingers as if holding a bubble.",
        grade: "A- (Excellent Progress)"
      });
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Title Header */}
      <div className="flex justify-between items-center glass p-6 rounded-2xl border border-forest-cream/10 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Cpu className="w-6 h-6 text-forest-gold" />
            Offline AI Keyboard Coach
          </h2>
          <p className="text-forest-cream/80 text-xs mt-1">
            Your personal AI music teacher, operating 100% on-device. Analyze your posture, evaluate MIDI timings, and get answered instantly.
          </p>
        </div>
        <div className="hidden sm:flex bg-forest-gold/15 text-forest-gold border border-forest-gold/25 px-3.5 py-1.5 rounded-xl text-xs font-mono">
          Intelligence: On-Device Local Engine
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Local Intelligence Chatbot */}
        <div className="lg:col-span-7 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col h-[500px] justify-between relative">
          
          <div className="flex items-center gap-2 border-b border-forest-cream/10 pb-3 mb-3">
            <MessageSquare className="w-5 h-5 text-forest-gold" />
            <h3 className="text-sm font-bold text-forest-cream uppercase tracking-wide font-serif gold-text-glow">Theory Knowledge Chatbot</h3>
          </div>

          {/* Messages Scrollbox */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-2 scrollbar-thin select-text">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col max-w-[85%] ${
                  m.sender === "user" ? "self-end items-end" : "self-start items-start"
                }`}
              >
                <span className="text-[9px] font-mono text-forest-cream/40 mb-0.5">
                  {m.sender === "user" ? "You" : "AI Coach"}
                </span>
                
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                    m.sender === "user"
                      ? "bg-forest-gold text-forest-dark rounded-tr-none shadow-md font-medium"
                      : "bg-forest-dark/40 text-forest-cream/90 border border-forest-cream/5 rounded-tl-none"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick recommendations suggestions helper */}
          <div className="flex flex-wrap gap-1.5 my-3">
            <button
              id="btn-coach-suggest-sit"
              onClick={() => setInputVal("How should I sit and position my hands?")}
              className="px-2 py-1 bg-forest-cream/5 hover:bg-forest-cream/10 rounded border border-forest-cream/10 text-[10px] text-forest-cream/80 hover:text-forest-gold cursor-pointer transition font-mono"
            >
              "How to sit correctly?"
            </button>
            <button
              id="btn-coach-suggest-chord"
              onClick={() => setInputVal("How are major and minor chords built?")}
              className="px-2 py-1 bg-forest-cream/5 hover:bg-forest-cream/10 rounded border border-forest-cream/10 text-[10px] text-forest-cream/80 hover:text-forest-gold cursor-pointer transition font-mono"
            >
              "How to build chords?"
            </button>
            <button
              id="btn-coach-suggest-pads"
              onClick={() => setInputVal("Tell me about ambient worship pad techniques")}
              className="px-2 py-1 bg-forest-cream/5 hover:bg-forest-cream/10 rounded border border-forest-cream/10 text-[10px] text-forest-cream/80 hover:text-forest-gold cursor-pointer transition font-mono"
            >
              "Worship Pad secrets"
            </button>
          </div>

          {/* Text Input area */}
          <div className="flex gap-2 border-t border-forest-cream/10 pt-3">
            <input
              type="text"
              id="coach-chat-input"
              placeholder="Ask the AI Coach... (e.g., 'What is a slash chord?')"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(); }}
              className="flex-1 bg-forest-dark/40 text-forest-cream rounded-xl border border-forest-cream/10 px-4 py-2 text-xs outline-none focus:border-forest-gold"
            />
            <button
              id="btn-coach-send"
              onClick={handleSendMessage}
              className="p-2.5 bg-forest-gold hover:bg-amber-400 text-forest-dark rounded-xl transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Right Side: Keyboard technique analyser */}
        <div className="lg:col-span-5 glass border border-forest-cream/10 rounded-2xl p-6 shadow-xl flex flex-col gap-5 justify-between">
          
          <div className="flex flex-col gap-2">
            <h3 className="text-md font-bold text-forest-cream flex items-center gap-1.5 font-serif gold-text-glow">
              <Sparkles className="w-4 h-4 text-forest-gold" />
              Live Keyboard Practice Analyzer
            </h3>
            
            <p className="text-xs text-forest-cream/80 leading-relaxed">
              Plug in your MIDI keyboard or play on computer keys. Click analyze to trigger the on-device AI practice auditor. It checks key accuracy, tempo alignment, and posture.
            </p>
          </div>

          <div className="bg-forest-dark/40 p-4 border border-forest-cream/5 rounded-xl flex flex-col justify-center items-center py-6 gap-3 min-h-48 relative shadow-inner">
            
            {analysisActive && (
              <div className="absolute inset-0 bg-forest-dark/60 rounded-xl flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-full border-2 border-forest-gold border-t-transparent animate-spin" />
                <span className="text-xs text-forest-gold font-mono animate-pulse">Auditing key timing buffers...</span>
              </div>
            )}

            {!analysisReport ? (
              <div className="text-center flex flex-col items-center gap-2">
                <HelpCircle className="w-8 h-8 text-forest-cream/30" />
                <span className="text-xs text-forest-cream/40">No recent analyzer logs. Click below to simulate.</span>
              </div>
            ) : (
              <div className="w-full flex flex-col gap-3 text-[11px] leading-relaxed">
                
                <div className="flex justify-between items-center bg-forest-gold/10 p-2.5 rounded border border-forest-gold/25 font-bold">
                  <span className="text-forest-gold/80 font-mono">EVALUATION GRADE:</span>
                  <span className="text-forest-gold font-mono text-xs">{analysisReport.grade}</span>
                </div>

                <div className="flex items-start gap-2 text-forest-cream/80">
                  <ArrowRight className="w-3.5 h-3.5 text-forest-gold shrink-0 mt-0.5" />
                  <span>{analysisReport.timing}</span>
                </div>

                <div className="flex items-start gap-2 text-forest-cream/80">
                  <ArrowRight className="w-3.5 h-3.5 text-forest-gold shrink-0 mt-0.5" />
                  <span>{analysisReport.wrongNotes}</span>
                </div>

                <div className="flex items-start gap-2 text-forest-cream/80">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{analysisReport.postureTip}</span>
                </div>

              </div>
            )}

          </div>

          <button
            id="btn-coach-analyze"
            onClick={simulateMIDIAnalysis}
            className="w-full py-2.5 bg-forest-gold hover:bg-amber-400 text-forest-dark font-black text-xs rounded-xl shadow transition cursor-pointer"
          >
            Analyze Last Practice Session
          </button>

        </div>

      </div>

    </div>
  );
}
