import React, { useState, useEffect, useRef } from "react";
import Background from "./components/Background";
import VirtualKeyboard from "./components/VirtualKeyboard";
import AcademyDashboard from "./components/AcademyDashboard";
import FingeringAcademy from "./components/FingeringAcademy";
import ScaleAcademy from "./components/ScaleAcademy";
import ChordAcademy from "./components/ChordAcademy";
import MusicTheoryAcademy from "./components/MusicTheoryAcademy";
import RhythmAcademy from "./components/RhythmAcademy";
import EarTrainingAcademy from "./components/EarTrainingAcademy";
import SongLibrary from "./components/SongLibrary";
import AICoach from "./components/AICoach";

import { Lesson, UserProgress, QuizQuestion } from "./types";
import { LESSONS } from "./data/curriculum";

import {
  BookOpen,
  Music,
  Activity,
  Award,
  Flame,
  Sun,
  Moon,
  Volume2,
  Cpu,
  Tv,
  CheckCircle,
  HelpCircle,
  Menu,
  X,
  Trophy,
  Sliders,
  ChevronRight,
  Info
} from "lucide-react";

const LOCAL_STORAGE_KEY = "offline_keyboard_academy_progress";

const defaultProgress: UserProgress = {
  xp: 0,
  level: 1,
  completedLessons: [],
  masteredScales: [],
  masteredChords: [],
  masteredSongs: [],
  streak: 1,
  lastPracticeDate: new Date().toISOString().split("T")[0],
  totalPracticeSeconds: 300, // 5 minutes default
  badges: [],
  dailyGoalMinutes: 15,
  recordedMelodies: [],
};

type ActiveView =
  | "Dashboard"
  | "Fingering"
  | "Scales"
  | "Chords"
  | "Theory"
  | "Rhythm"
  | "Ear"
  | "Songs"
  | "Coach";

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("Dashboard");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [practiceMode, setPracticeMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // User State
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  // Active playing / lesson highlight values
  const [globalMidiHighlight, setGlobalMidiHighlight] = useState<number[]>([]);
  const [globalFingerOverlay, setGlobalFingerOverlay] = useState<{ [key: number]: number }>({});
  
  // Active Lesson screen modal state
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScorePercent, setQuizScorePercent] = useState<number | null>(null);

  // Practice session stopwatch
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const nextSecs = prev.totalPracticeSeconds + 5;
        const updated = { ...prev, totalPracticeSeconds: nextSecs };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Load state from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        
        // Check for streak recovery
        const today = new Date().toISOString().split("T")[0];
        let streak = parsed.streak || 1;
        if (parsed.lastPracticeDate && parsed.lastPracticeDate !== today) {
          const lastDate = new Date(parsed.lastPracticeDate);
          const diffTime = Math.abs(new Date(today).getTime() - lastDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            streak += 1;
          } else if (diffDays > 1) {
            streak = 1; // reset streak if gap exists
          }
        }

        setProgress({
          ...parsed,
          streak,
          lastPracticeDate: today,
        });
      }
    } catch (e) {
      console.warn("Could not load progress", e);
    }
  }, []);

  const saveProgress = (updated: UserProgress) => {
    setProgress(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  };

  const handleLessonCompleted = (lessonId: string, xpGained: number) => {
    if (progress.completedLessons.includes(lessonId)) return;

    const completed = [...progress.completedLessons, lessonId];
    const nextXp = progress.xp + xpGained;
    
    // Determine user level up
    const nextLevel = Math.floor(nextXp / 150) + 1;

    const updated: UserProgress = {
      ...progress,
      completedLessons: completed,
      xp: nextXp,
      level: nextLevel,
    };

    saveProgress(updated);
  };

  // Callback reward handlers from sub-academies
  const handleScaleMastery = (scaleName: string, xp: number) => {
    if (progress.masteredScales.includes(scaleName)) return;
    const mastered = [...progress.masteredScales, scaleName];
    const nextXp = progress.xp + xp;
    const nextLevel = Math.floor(nextXp / 150) + 1;

    saveProgress({
      ...progress,
      masteredScales: mastered,
      xp: nextXp,
      level: nextLevel,
    });
  };

  const handleChordMastery = (chordName: string, xp: number) => {
    if (progress.masteredChords.includes(chordName)) return;
    const mastered = [...progress.masteredChords, chordName];
    const nextXp = progress.xp + xp;
    const nextLevel = Math.floor(nextXp / 150) + 1;

    saveProgress({
      ...progress,
      masteredChords: mastered,
      xp: nextXp,
      level: nextLevel,
    });
  };

  const handleSongMastery = (songId: string, xp: number) => {
    if (progress.masteredSongs.includes(songId)) return;
    const mastered = [...progress.masteredSongs, songId];
    const nextXp = progress.xp + xp;
    const nextLevel = Math.floor(nextXp / 150) + 1;

    saveProgress({
      ...progress,
      masteredSongs: mastered,
      xp: nextXp,
      level: nextLevel,
    });
  };

  // Reset progress logic
  const handleResetProgress = () => {
    saveProgress(defaultProgress);
  };

  // Quiz evaluation
  const handleQuizSubmit = () => {
    if (!activeLesson || !activeLesson.quiz) return;
    
    let correctCount = 0;
    activeLesson.quiz.forEach((q, idx) => {
      if (selectedQuizAnswers[idx] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / activeLesson.quiz.length) * 100);
    setQuizScorePercent(percent);
    setQuizSubmitted(true);

    if (percent === 100) {
      handleLessonCompleted(activeLesson.id, activeLesson.xpReward);
    }
  };

  // Quick launch lessons from curriculum
  const handleLaunchLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setSelectedQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScorePercent(null);
    setPracticeMode(true); // Darken visual environment slightly to assist focus
    setSidebarOpen(false);

    // If lesson has keyboard prompt, load target highlights immediately
    if (lesson.interactiveGoal) {
      setGlobalMidiHighlight(lesson.interactiveGoal.targetNotes);
    } else {
      setGlobalMidiHighlight([]);
    }
  };

  // Side-panel items listing
  const sidebarItems: { view: ActiveView; label: string; icon: any }[] = [
    { view: "Dashboard", label: "Dashboard", icon: Trophy },
    { view: "Fingering", label: "Fingering Academy", icon: Activity },
    { view: "Scales", label: "Scales Academy", icon: Award },
    { view: "Chords", label: "Chords Academy", icon: BookOpen },
    { view: "Theory", label: "Music Theory", icon: HelpCircle },
    { view: "Rhythm", label: "Rhythm Academy", icon: Sliders },
    { view: "Ear", label: "Ear Training", icon: Volume2 },
    { view: "Songs", label: "Song Library", icon: Music },
    { view: "Coach", label: "AI Practice Coach", icon: Cpu },
  ];

  return (
    <div className={`min-h-screen text-forest-cream flex flex-col font-sans transition-all duration-1000 select-none`}>
      
      {/* Dynamic Animated autumn forest backdrop */}
      <Background theme={theme} practiceMode={practiceMode} />

      {/* Top Navigation Bar Header */}
      <header className="sticky top-0 z-40 glass px-6 py-4 flex justify-between items-center shadow-2xl transition-colors duration-1000">
        
        {/* Left Side branding */}
        <div className="flex items-center gap-3">
          <button
            id="btn-sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-forest-cream/5 border border-forest-cream/10 rounded-xl hover:bg-forest-cream/15 cursor-pointer lg:hidden"
          >
            <Menu className="w-5 h-5 text-forest-cream" />
          </button>
          
          <div className="flex flex-col">
            <h1 className="text-md font-black tracking-tight text-forest-cream font-serif flex items-center gap-1.5 uppercase gold-text-glow">
              <span className="text-forest-gold font-extrabold animate-pulse">🍂</span>
              Keyboard Academy
            </h1>
            <span className="text-[10px] font-mono text-forest-gold uppercase tracking-widest leading-none">Offline Edition</span>
          </div>
        </div>

        {/* Right Side utilities */}
        <div className="flex items-center gap-4">
          
          {/* Practice Mode indicator toggle */}
          <button
            id="btn-toggle-practice"
            onClick={() => setPracticeMode(!practiceMode)}
            className={`px-3 py-1 text-xs rounded-full border transition hidden sm:flex items-center gap-1.5 font-semibold ${
              practiceMode
                ? "bg-forest-gold/20 text-forest-gold border-forest-gold/40"
                : "bg-forest-cream/5 border-forest-cream/10 text-forest-cream/70 hover:border-forest-gold/30 hover:text-forest-gold"
            }`}
            title="Practice Mode: Dims animations and background movement for peak focus."
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{practiceMode ? "Focus Mode: ON" : "Focus Mode"}</span>
          </button>

          {/* Theme switcher */}
          <button
            id="btn-theme-switch"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 rounded-xl transition text-forest-cream"
            title="Switch golden lighting themes"
          >
            {theme === "light" ? <Sun className="w-4 h-4 text-forest-gold" /> : <Moon className="w-4 h-4 text-amber-200" />}
          </button>

          {/* XP Progress Badge */}
          <div className="flex items-center gap-2 bg-forest-dark/50 border border-forest-cream/10 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-forest-gold">
            <Flame className="w-4 h-4 text-forest-gold animate-pulse" />
            <span>{progress.xp} XP</span>
          </div>
        </div>
      </header>

      {/* Main workspace container */}
      <div className="flex-1 flex flex-col lg:flex-row relative">
        
        {/* Navigation Sidebar (Floating glassmorphic panels) */}
        <aside
          className={`absolute lg:relative top-0 bottom-0 left-0 w-64 glass border-y-0 border-l-0 border-r border-forest-cream/10 p-6 z-50 flex flex-col gap-6 transition-all duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="flex justify-between items-center lg:hidden">
            <span className="text-xs font-mono text-forest-cream/50 uppercase">Academy Directory</span>
            <button
              id="btn-sidebar-close"
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 bg-forest-cream/5 border border-forest-cream/10 rounded-lg"
            >
              <X className="w-4 h-4 text-forest-cream" />
            </button>
          </div>

          <div className="hidden lg:block border-b border-forest-cream/10 pb-4">
            <div className="text-xs font-mono text-forest-cream/60 uppercase tracking-widest font-semibold">Academy Modules</div>
            <p className="text-[10px] text-forest-cream/40 mt-0.5">Explore curriculum & sub-academies.</p>
          </div>

          {/* Navigation Links list */}
          <nav className="flex flex-col gap-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  id={`btn-nav-${item.view}`}
                  onClick={() => {
                    setActiveView(item.view);
                    setActiveLesson(null);
                    setPracticeMode(false);
                    setSidebarOpen(false);
                    setGlobalMidiHighlight([]);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all border text-left cursor-pointer ${
                    isActive
                      ? "bg-forest-gold border-forest-gold text-forest-dark font-extrabold shadow-lg scale-[1.02]"
                      : "bg-transparent border-transparent text-forest-cream/80 hover:bg-forest-cream/5 hover:border-forest-gold/30 hover:text-forest-gold"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic content area wrapper */}
        <main className="flex-1 p-6 md:p-8 flex flex-col gap-6 overflow-y-auto min-w-0 max-w-7xl mx-auto w-full">
          
          {/* Active lesson content popup screen overlay */}
          {activeLesson && (
            <div className="glass rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 relative animate-fade-in select-text">
              
              {/* Back to library/dashboard */}
              <div className="flex justify-between items-center border-b border-forest-cream/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-forest-gold/20 text-forest-gold px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest font-extrabold border border-forest-gold/20">
                    {activeLesson.category} Lesson
                  </span>
                  <span className="text-xs text-forest-cream/60 font-mono">Rewards: {activeLesson.xpReward} XP</span>
                </div>

                <button
                  id="btn-lesson-back"
                  onClick={() => {
                    setActiveLesson(null);
                    setPracticeMode(false);
                  }}
                  className="px-3 py-1 bg-forest-cream/5 hover:bg-forest-cream/10 border border-forest-cream/10 hover:border-forest-gold/40 text-forest-cream rounded-lg text-xs font-bold transition cursor-pointer"
                >
                  Back to Path
                </button>
              </div>

              {/* Lesson body markdown details */}
              <div className="prose prose-invert max-w-none text-xs text-forest-cream/90 leading-relaxed flex flex-col gap-4">
                <h3 className="text-xl font-black text-forest-cream font-serif tracking-tight gold-text-glow">
                  {activeLesson.title}
                </h3>
                <p className="whitespace-pre-wrap">{activeLesson.contentMarkdown}</p>
              </div>

              {/* Interactive prompt if any */}
              {activeLesson.interactiveGoal && (
                <div className="p-4 bg-forest-gold/5 border border-forest-gold/15 rounded-2xl text-xs flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-forest-gold uppercase tracking-widest font-extrabold">Interactive Keyboard Goal:</span>
                  <p className="text-forest-cream/95">{activeLesson.interactiveGoal.prompt}</p>
                </div>
              )}

              {/* Lesson Quiz Questions */}
              {activeLesson.quiz && activeLesson.quiz.length > 0 && (
                <div className="border-t border-forest-cream/10 pt-6 flex flex-col gap-6">
                  <div className="flex items-center gap-2 text-forest-gold font-sans font-bold text-sm">
                    <Info className="w-4 h-4 text-forest-gold" />
                    <span>Concept Check Mini-Quiz:</span>
                  </div>

                  {activeLesson.quiz.map((q, qIdx) => (
                    <div key={`quiz-q-${qIdx}`} className="bg-forest-dark/40 p-4 rounded-2xl border border-forest-cream/5 flex flex-col gap-3">
                      <h5 className="text-xs font-bold text-forest-cream">{qIdx + 1}. {q.question}</h5>
                      
                      <div className="flex flex-col gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = selectedQuizAnswers[qIdx] === optIdx;
                          return (
                            <button
                              key={`opt-${optIdx}`}
                              id={`btn-quiz-q${qIdx}-opt${optIdx}`}
                              onClick={() => {
                                if (quizSubmitted) return;
                                setSelectedQuizAnswers({
                                  ...selectedQuizAnswers,
                                  [qIdx]: optIdx,
                                });
                              }}
                              className={`py-2 px-4 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-forest-gold/20 border-forest-gold text-forest-gold font-bold gold-glow"
                                  : "bg-forest-cream/5 border-forest-cream/5 text-forest-cream/80 hover:bg-forest-cream/10 hover:border-forest-gold/30"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="text-[11px] leading-relaxed text-forest-cream/70 bg-forest-dark/60 p-2.5 rounded border border-forest-cream/5">
                          {selectedQuizAnswers[qIdx] === q.correctAnswerIndex ? (
                            <span className="text-emerald-400 font-bold">✓ Correct! </span>
                          ) : (
                            <span className="text-red-400 font-bold">✗ Incorrect. </span>
                          )}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Submit Quiz actions */}
                  {!quizSubmitted ? (
                    <button
                      id="btn-quiz-submit"
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(selectedQuizAnswers).length < activeLesson.quiz.length}
                      className="py-2.5 bg-forest-gold hover:bg-amber-400 text-forest-dark font-extrabold text-xs rounded-xl shadow transition cursor-pointer disabled:opacity-45"
                    >
                      Submit Answers
                    </button>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-forest-cream/60 font-mono">
                        Score: <span className="text-forest-gold font-bold">{quizScorePercent}%</span>
                      </span>

                      {quizScorePercent === 100 ? (
                        <div className="text-emerald-400 font-bold flex items-center gap-1 text-xs">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span>Lesson Completed! +{activeLesson.xpReward} XP awarded!</span>
                        </div>
                      ) : (
                        <button
                          id="btn-quiz-retry"
                          onClick={() => {
                            setSelectedQuizAnswers({});
                            setQuizSubmitted(false);
                            setQuizScorePercent(null);
                          }}
                          className="px-4 py-2 bg-forest-gold text-forest-dark text-xs font-bold rounded-xl cursor-pointer hover:bg-amber-400 transition"
                        >
                          Retry Quiz
                        </button>
                      )}
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* Core sub-academy components routing */}
          {!activeLesson && activeView === "Dashboard" && (
            <AcademyDashboard
              progress={progress}
              onLaunchLesson={handleLaunchLesson}
              onResetProgress={handleResetProgress}
            />
          )}

          {!activeLesson && activeView === "Fingering" && (
            <FingeringAcademy />
          )}

          {!activeLesson && activeView === "Scales" && (
            <ScaleAcademy
              onScaleMastered={handleScaleMastery}
              onKeyPress={(midi) => setGlobalMidiHighlight([midi])}
            />
          )}

          {!activeLesson && activeView === "Chords" && (
            <ChordAcademy
              onChordMastered={handleChordMastery}
              onKeyPress={(midi) => setGlobalMidiHighlight([midi])}
            />
          )}

          {!activeLesson && activeView === "Theory" && (
            <MusicTheoryAcademy
              onTheoryQuizPassed={(xp) => {
                const nextXp = progress.xp + xp;
                saveProgress({ ...progress, xp: nextXp, level: Math.floor(nextXp / 150) + 1 });
              }}
            />
          )}

          {!activeLesson && activeView === "Rhythm" && (
            <RhythmAcademy
              onRhythmSuccess={(xp) => {
                const nextXp = progress.xp + xp;
                saveProgress({ ...progress, xp: nextXp, level: Math.floor(nextXp / 150) + 1 });
              }}
            />
          )}

          {!activeLesson && activeView === "Ear" && (
            <EarTrainingAcademy
              onEarSuccess={(xp) => {
                const nextXp = progress.xp + xp;
                saveProgress({ ...progress, xp: nextXp, level: Math.floor(nextXp / 150) + 1 });
              }}
            />
          )}

          {!activeLesson && activeView === "Songs" && (
            <SongLibrary
              onSongCompleted={handleSongMastery}
              onKeyPress={(midi) => setGlobalMidiHighlight([midi])}
              togglePerformanceMode={(active) => setPracticeMode(active)}
            />
          )}

          {!activeLesson && activeView === "Coach" && (
            <AICoach />
          )}

          {/* DOCKED GLOBAL VIRTUAL KEYBOARD PLATFORM (Unified Workspace) */}
          <div className="mt-8 border-t border-white/10 pt-8">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4 select-none">
              <div>
                <h3 className="text-md font-bold text-amber-100 flex items-center gap-1.5 font-sans">
                  <span className="text-amber-400">🎹</span>
                  Academy Virtual Keyboard Workspace
                </h3>
                <p className="text-xs text-gray-400">
                  Plays fully synthesized piano, Rhodes, or pad layers offline on your device. Works with mouse, touch, keys, or real USB MIDI.
                </p>
              </div>
              <span className="text-[10px] font-mono text-gray-500 uppercase">Interactive Dock v3.5</span>
            </div>

            <VirtualKeyboard
              activeKeysHighlight={globalMidiHighlight}
              fingerOverlays={globalFingerOverlay}
            />
          </div>

        </main>
      </div>

      {/* Symmetrical simple responsive footer */}
      <footer className="bg-black/30 border-t border-white/10 py-6 text-center text-[11px] text-gray-500 tracking-wider font-mono select-none mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <span>🍂 Offline AI Keyboard Academy · Crafted Fully Client-First & PWA Compliant</span>
          <span>No internet required · 100% Secure & Privacy Respecting</span>
        </div>
      </footer>

    </div>
  );
}
