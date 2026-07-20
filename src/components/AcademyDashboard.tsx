import React, { useState } from "react";
import { CourseLevel, Lesson, UserProgress } from "../types";
import { LESSONS } from "../data/curriculum";
import { Trophy, Award, BookOpen, Activity, Flame, CheckCircle, Lock, Play, Clock, Sparkles } from "lucide-react";

interface AcademyDashboardProps {
  progress: UserProgress;
  onLaunchLesson: (lesson: Lesson) => void;
  onResetProgress?: () => void;
}

export default function AcademyDashboard({
  progress,
  onLaunchLesson,
  onResetProgress,
}: AcademyDashboardProps) {
  const [editingGoal, setEditingGoal] = useState(false);
  const [newGoalMinutes, setNewGoalMinutes] = useState(progress.dailyGoalMinutes);

  // Group lessons by CourseLevel
  const levelsList = Object.values(CourseLevel);

  // Find next uncompleted lesson to suggest
  const nextLesson = LESSONS.find((l) => !progress.completedLessons.includes(l.id)) || LESSONS[0];

  // Calculate percentage progress
  const completionPercent = Math.round(
    (progress.completedLessons.length / LESSONS.length) * 100
  );

  return (
    <div className="flex flex-col gap-6">
      
      {/* 1. Welcome Banner Card */}
      <div className="bg-gradient-to-r from-[#0d120a] via-[#1c2816] to-[#0d120a] p-6 md:p-8 rounded-3xl text-forest-cream shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-forest-gold/25">
        
        {/* Floating butterfly style sparkles in banner */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-forest-gold/10 rounded-full blur-3xl" />
        
        <div className="flex flex-col gap-2 z-10 max-w-xl">
          <div className="flex items-center gap-2 bg-forest-gold/15 border border-forest-gold/20 w-fit px-3 py-1 rounded-full text-xs font-mono tracking-wider font-extrabold uppercase text-forest-gold">
            <Sparkles className="w-3.5 h-3.5 text-forest-gold animate-pulse" />
            Autumn Forest Sanctuary Academy
          </div>
          <h2 className="text-3xl font-black font-serif tracking-tight text-forest-cream gold-text-glow">
            Welcome Back, Keyboard Musician!
          </h2>
          <p className="text-xs text-forest-cream/90 leading-relaxed">
            Your personal worship piano academy is ready offline. Continue practicing to build seamless transitions, ambient pads, and rich chord voicings.
          </p>
        </div>

        {/* Continue Learning Action Card */}
        <div className="bg-forest-dark/80 backdrop-blur-md p-4 rounded-2xl border border-forest-gold/20 w-full md:w-64 z-10 flex flex-col justify-between h-36">
          <div>
            <span className="text-[10px] font-mono text-forest-gold uppercase tracking-widest font-extrabold">Next Lesson Recommend</span>
            <h4 className="text-sm font-bold text-forest-cream mt-1 line-clamp-1">{nextLesson.title}</h4>
            <p className="text-[11px] text-forest-cream/70 line-clamp-2 mt-1">{nextLesson.description}</p>
          </div>

          <button
            id="btn-dash-launch-next"
            onClick={() => onLaunchLesson(nextLesson)}
            className="w-full py-1.5 bg-forest-gold hover:bg-amber-400 text-forest-dark font-black text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3 h-3 fill-forest-dark text-forest-dark" />
            <span>Start Practice</span>
          </button>
        </div>

      </div>

      {/* 2. Symmetrical Stats Dashboard Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* XP Level Box */}
        <div className="glass p-5 rounded-2xl flex items-center gap-4 shadow-xl border-forest-cream/10">
          <div className="p-3 bg-forest-gold/10 border border-forest-gold/20 rounded-xl text-forest-gold">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-forest-cream/60 uppercase tracking-widest block">Total XP Score</span>
            <div className="text-2xl font-black text-forest-cream mt-0.5">{progress.xp} XP</div>
            <span className="text-[10px] text-forest-gold font-mono">Academy Rank: Grade {progress.level}</span>
          </div>
        </div>

        {/* Practice Streaks */}
        <div className="glass p-5 rounded-2xl flex items-center gap-4 shadow-xl border-forest-cream/10">
          <div className="p-3 bg-forest-gold/10 border border-forest-gold/20 rounded-xl text-forest-gold">
            <Flame className="w-6 h-6 text-forest-gold animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-forest-cream/60 uppercase tracking-widest block">Practice Streak</span>
            <div className="text-2xl font-black text-forest-cream mt-0.5">{progress.streak} Days</div>
            <span className="text-[10px] text-forest-cream/55">Last played: {progress.lastPracticeDate || "Today"}</span>
          </div>
        </div>

        {/* Completed Lessons Percent */}
        <div className="glass p-5 rounded-2xl flex items-center gap-4 shadow-xl border-forest-cream/10">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-forest-cream/60 uppercase tracking-widest block">Lessons Progress</span>
            <div className="text-2xl font-black text-forest-cream mt-0.5">{completionPercent}%</div>
            <span className="text-[10px] text-emerald-400 font-mono">Completed: {progress.completedLessons.length} / {LESSONS.length}</span>
          </div>
        </div>

        {/* Practice Time Counter */}
        <div className="glass p-5 rounded-2xl flex items-center gap-4 shadow-xl border-forest-cream/10">
          <div className="p-3 bg-forest-gold/10 border border-forest-gold/20 rounded-xl text-forest-gold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-forest-cream/60 uppercase tracking-widest block">Practice Time</span>
            <div className="text-2xl font-black text-forest-cream mt-0.5">
              {Math.round(progress.totalPracticeSeconds / 60)} Mins
            </div>
            <div className="text-[10px] text-forest-cream/55 flex items-center gap-1.5 mt-0.5">
              <span>Goal: {progress.dailyGoalMinutes}m</span>
              <button
                id="btn-edit-goal"
                onClick={() => setEditingGoal(!editingGoal)}
                className="text-forest-gold hover:underline cursor-pointer"
              >
                (Change)
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Goal editor mini form */}
      {editingGoal && (
        <div className="p-4 glass rounded-2xl flex items-center gap-3 w-fit text-xs text-forest-cream font-mono border-forest-cream/10">
          <span>Set Daily Practice Goal (Minutes):</span>
          <input
            type="number"
            id="input-goal-minutes"
            value={newGoalMinutes}
            onChange={(e) => setNewGoalMinutes(parseInt(e.target.value) || 10)}
            className="w-16 bg-forest-dark/60 text-forest-cream rounded border border-forest-cream/15 px-2 py-0.5 outline-none text-center focus:border-forest-gold/40"
          />
          <button
            id="btn-save-goal"
            onClick={() => {
              progress.dailyGoalMinutes = newGoalMinutes;
              setEditingGoal(false);
            }}
            className="px-2.5 py-0.5 bg-forest-gold text-forest-dark font-extrabold rounded hover:bg-amber-400 transition cursor-pointer"
          >
            Save
          </button>
        </div>
      )}

      {/* 3. Comprehensive Locked Pathway - Curriculum Tree */}
      <div className="glass rounded-2xl p-6 flex flex-col gap-6 shadow-xl border-forest-cream/10">
        <div>
          <h3 className="text-lg font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <BookOpen className="w-5 h-5 text-forest-gold" />
            Your Academy Learning Path
          </h3>
          <p className="text-xs text-forest-cream/60 mt-0.5">
            Complete the lessons, ear tests, and technique assessments sequentially. Future levels unlock as your overall XP rank increases.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {levelsList.map((level, levelIdx) => {
            // Check if level is unlocked
            const xpMilestones = [0, 0, 150, 300, 500, 700, 900];
            const requiredXp = xpMilestones[levelIdx];
            const isUnlocked = progress.xp >= requiredXp;

            const levelLessons = LESSONS.filter((l) => l.level === level);

            return (
              <div
                key={level}
                className={`border rounded-2xl p-5 transition-all ${
                  isUnlocked
                    ? "bg-forest-dark/30 border-forest-cream/10 shadow-inner"
                    : "bg-forest-dark/60 border-forest-cream/5 opacity-55"
                }`}
              >
                {/* Level Title */}
                <div className="flex justify-between items-center border-b border-forest-cream/10 pb-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg border text-xs font-mono ${
                      isUnlocked ? "bg-forest-gold/10 text-forest-gold border-forest-gold/25" : "bg-forest-cream/5 text-forest-cream/30 border-forest-cream/10"
                    }`}>
                      LVL {levelIdx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-forest-cream">{level}</h4>
                      {!isUnlocked && <span className="text-[10px] text-forest-gold font-mono font-bold">Unlocks at {requiredXp} XP (Need {requiredXp - progress.xp} more)</span>}
                    </div>
                  </div>

                  {isUnlocked ? (
                    <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Unlocked
                    </span>
                  ) : (
                    <span className="text-xs text-forest-cream/40 font-mono flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> Locked
                    </span>
                  )}
                </div>

                {/* Level lessons list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {levelLessons.map((lesson) => {
                    const isCompleted = progress.completedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        id={`lesson-card-${lesson.id}`}
                        className={`p-4 rounded-xl border flex justify-between items-start transition-all ${
                          isCompleted
                            ? "bg-emerald-500/5 border-emerald-500/20"
                            : isUnlocked
                            ? "bg-forest-cream/5 border-forest-cream/15 hover:border-forest-gold/40 hover:bg-forest-cream/10 cursor-pointer"
                            : "bg-transparent border-forest-cream/5"
                        }`}
                      >
                        <div className="flex flex-col gap-1.5 max-w-[80%]">
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-forest-cream/10 text-forest-cream/80 font-mono uppercase tracking-wider border border-forest-cream/5">
                              {lesson.category}
                            </span>
                            <span className="text-[9px] text-forest-cream/60 font-mono">{lesson.durationMinutes} mins · {lesson.xpReward} XP</span>
                          </div>
                          
                          <h5 className="text-xs font-extrabold text-forest-cream">{lesson.title}</h5>
                          <p className="text-[11px] text-forest-cream/75 line-clamp-2 leading-relaxed">
                            {lesson.description}
                          </p>
                        </div>

                        {isUnlocked && (
                          <button
                            id={`btn-lesson-launch-${lesson.id}`}
                            onClick={() => onLaunchLesson(lesson)}
                            className={`p-2.5 rounded-xl transition cursor-pointer ${
                              isCompleted
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/20"
                                : "bg-forest-gold hover:bg-amber-400 text-forest-dark shadow"
                            }`}
                          >
                            {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Play className="w-4 h-4 fill-forest-dark text-forest-dark" />}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Achievement Badges and Certificate presentation showcase */}
      <div className="glass rounded-2xl p-6 flex flex-col gap-4 shadow-xl border-forest-cream/10">
        <div>
          <h3 className="text-lg font-bold text-forest-cream flex items-center gap-2 font-serif gold-text-glow">
            <Award className="w-5 h-5 text-forest-gold" />
            Academy Achievements & Medals
          </h3>
          <p className="text-xs text-forest-cream/60 mt-0.5">Your achievements and certifications earned are locked dynamically as you master elements.</p>
        </div>

        {/* Badges showcase Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition ${
            progress.completedLessons.length > 0 ? "bg-forest-gold/10 border-forest-gold/30" : "bg-forest-dark/40 border-forest-cream/5 opacity-50"
          }`}>
            <Flame className={`w-8 h-8 ${progress.completedLessons.length > 0 ? "text-forest-gold animate-pulse" : "text-forest-cream/35"}`} />
            <h5 className="text-xs font-extrabold text-forest-cream">First Step taken</h5>
            <span className="text-[9px] text-forest-cream/60">Complete your first lesson.</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition ${
            progress.xp >= 150 ? "bg-forest-gold/10 border-forest-gold/30" : "bg-forest-dark/40 border-forest-cream/5 opacity-50"
          }`}>
            <Trophy className={`w-8 h-8 ${progress.xp >= 150 ? "text-forest-gold animate-bounce" : "text-forest-cream/35"}`} />
            <h5 className="text-xs font-extrabold text-forest-cream">Rising Grade</h5>
            <span className="text-[9px] text-forest-cream/60">Achieve rank level 3 (150 XP).</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition ${
            progress.completedLessons.length >= 4 ? "bg-forest-gold/10 border-forest-gold/30" : "bg-forest-dark/40 border-forest-cream/5 opacity-50"
          }`}>
            <CheckCircle className={`w-8 h-8 ${progress.completedLessons.length >= 4 ? "text-emerald-400" : "text-forest-cream/35"}`} />
            <h5 className="text-xs font-extrabold text-forest-cream">Scale Master</h5>
            <span className="text-[9px] text-forest-cream/60">Pass 4 lessons with perfect grades.</span>
          </div>

          <div className={`p-4 rounded-xl border flex flex-col items-center text-center gap-2 transition ${
            progress.completedLessons.length === LESSONS.length ? "bg-emerald-500/10 border-emerald-500/30 animate-pulse" : "bg-forest-dark/40 border-forest-cream/5 opacity-50"
          }`}>
            <Award className={`w-8 h-8 ${progress.completedLessons.length === LESSONS.length ? "text-emerald-400" : "text-forest-cream/35"}`} />
            <h5 className="text-xs font-extrabold text-forest-cream">Worship Graduate</h5>
            <span className="text-[9px] text-forest-cream/60">Complete all lessons in curriculum.</span>
          </div>

        </div>

        {/* Certificate Section if completed any level */}
        {progress.xp >= 150 && (
          <div className="mt-4 p-5 bg-forest-gold/10 border border-forest-gold/30 rounded-2xl text-center flex flex-col items-center gap-3 relative overflow-hidden">
            <span className="text-[10px] font-mono text-forest-gold uppercase tracking-widest font-black">ACADEMY GRADUATION CERTIFICATE</span>
            
            <h4 className="text-lg font-black text-forest-cream font-serif tracking-tight gold-text-glow">
              Certificate of Worship Theory Advancement
            </h4>
            <p className="text-xs text-forest-cream/80 max-w-lg leading-relaxed">
              This digital certificate is awarded to the student for successfully reaching Grade 3 status and mastering fundamental scale theory and finger thumb-crossing mechanics completely offline.
            </p>

            <div className="text-[10px] text-forest-cream/50 font-mono">
              Verification ID: SECURE_OFFLINE_GRAD_150_XP
            </div>
          </div>
        )}

        {/* Reset progress button */}
        {onResetProgress && (
          <div className="flex justify-end pt-2 border-t border-forest-cream/10 mt-4">
            <button
              id="btn-dash-reset-all"
              onClick={() => {
                if (window.confirm("Are you sure you want to reset all your offline practice records, XP, and streaks? This is irreversible.")) {
                  onResetProgress();
                }
              }}
              className="px-3 py-1 bg-forest-cream/5 hover:bg-red-500/15 border border-forest-cream/10 text-[10px] text-forest-cream/50 hover:text-red-400 font-mono rounded cursor-pointer transition"
            >
              Reset Practice Records
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
