import React, { useMemo, useState } from 'react';
import { COURSES } from '../../utils/academyData';
import { useApp } from '../../context/AppContext';
import { LessonModal } from './LessonModal';
import { Lesson } from '../../types';
import { 
  CheckCircle2, 
  Play, 
  Star, 
  ChevronRight,
  GraduationCap,
  Keyboard,
  ShieldAlert,
  Compass,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles
} from 'lucide-react';

type UnitTier = 'all' | 'foundations' | 'fluency' | 'mastery';

export const LearnView: React.FC = () => {
  const { 
    lessonProgress, 
    activeLesson, 
    setActiveLesson,
    updateSettings
  } = useApp();

  const [showGuide, setShowGuide] = useState(false);
  const [activeTier, setActiveTier] = useState<UnitTier>('all');

  // All lessons flat list
  const flatLessons = useMemo(() => {
    return COURSES.flatMap(c => c.lessons);
  }, []);

  // Compute lesson status: all 20 units & 80 lessons are open to practice anytime,
  // with the first uncompleted lesson highlighted as 'next'
  const lessonStateMap = useMemo(() => {
    const map: Record<string, 'completed' | 'next' | 'available'> = {};
    let foundNext = false;

    flatLessons.forEach((lesson) => {
      const isDone = !!lessonProgress[lesson.id]?.completed;
      if (isDone) {
        map[lesson.id] = 'completed';
      } else if (!foundNext) {
        map[lesson.id] = 'next';
        foundNext = true;
      } else {
        map[lesson.id] = 'available';
      }
    });

    return map;
  }, [flatLessons, lessonProgress]);

  // Filter courses by selected tier
  const filteredCourses = useMemo(() => {
    return COURSES.map((course, idx) => ({ course, unitNumber: idx + 1 })).filter(({ unitNumber }) => {
      if (activeTier === 'foundations') return unitNumber >= 1 && unitNumber <= 6;
      if (activeTier === 'fluency') return unitNumber >= 7 && unitNumber <= 13;
      if (activeTier === 'mastery') return unitNumber >= 14 && unitNumber <= 20;
      return true;
    });
  }, [activeTier]);

  // Overall academy progress
  const totalCompleted = useMemo(() => {
    return flatLessons.filter(l => lessonProgress[l.id]?.completed).length;
  }, [flatLessons, lessonProgress]);
  const progressPercent = Math.round((totalCompleted / flatLessons.length) * 100);

  // Next recommended lesson for quick resume button
  const nextRecommendedLesson = useMemo(() => {
    return flatLessons.find(l => !lessonProgress[l.id]?.completed) || flatLessons[0];
  }, [flatLessons, lessonProgress]);

  // Clicking any lesson launches the interactive popup modal directly over the Learn page
  const handleLaunchPractice = (lesson: Lesson) => {
    updateSettings({ showVirtualKeyboard: true });
    setActiveLesson(lesson);
  };

  // Helper to find next lesson
  const findNextLesson = (currentId: string): Lesson | null => {
    const idx = flatLessons.findIndex(l => l.id === currentId);
    if (idx !== -1 && idx < flatLessons.length - 1) {
      return flatLessons[idx + 1];
    }
    return null;
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-5 sm:py-10 px-3 sm:px-6 animate-in fade-in duration-200">
      
      {/* Header with Curriculum Stats & Quick Continue */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-6 mb-5 border-b border-zinc-800/80">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400 mb-1.5">
            <GraduationCap className="w-4 h-4 text-accent" />
            <span>{COURSES.length} Units · {flatLessons.length} Real-Word Lessons</span>
            <span aria-hidden="true" className="text-zinc-700">·</span>
            <span className="text-zinc-300 font-semibold">{totalCompleted} of {flatLessons.length} mastered</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
            Learn to Type
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
            20 structured units from home-row real words to full-speed sentences, numbers, symbols, and code. Click any lesson in any unit to start practicing immediately.
          </p>
        </div>

        {/* Progress Bar & Continue Next Lesson Button */}
        <div className="flex flex-col items-start sm:items-end gap-2.5 shrink-0">
          {nextRecommendedLesson && (
            <button
              onClick={() => handleLaunchPractice(nextRecommendedLesson)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-accent text-white hover:opacity-90 transition-all shadow-md cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Continue: {nextRecommendedLesson.title}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-36 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
              <div 
                className="h-full bg-accent rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-mono font-medium text-zinc-400 tabular-nums">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Collapsible Touch Typing Foundations & Finger Placement Guide */}
      <div className="mb-5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 overflow-hidden shadow-xs">
        <div 
          onClick={() => setShowGuide(!showGuide)}
          className="flex items-center justify-between p-3.5 sm:p-4 cursor-pointer hover:bg-zinc-800/40 transition-colors select-none"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-100">
                Touch Typing Foundations & Finger Placement Guide
              </h2>
              <p className="text-xs text-zinc-400">
                View home row hand mapping, posture, and muscle memory rules.
              </p>
            </div>
          </div>
          <button className="text-zinc-400 hover:text-zinc-200 p-1">
            {showGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {showGuide && (
          <div className="p-4 sm:p-5 pt-0 border-t border-zinc-800/80 space-y-4 text-xs text-zinc-300 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80">
                <div className="flex items-center gap-2 font-semibold text-accent mb-2">
                  <Compass className="w-4 h-4" />
                  <span>Left Hand Home Position</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 font-mono text-center text-xs">
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">A</span>
                    <span className="text-[10px] text-zinc-400">Pinky</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">S</span>
                    <span className="text-[10px] text-zinc-400">Ring</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">D</span>
                    <span className="text-[10px] text-zinc-400">Middle</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-accent/15 border border-accent/30">
                    <span className="block font-bold text-accent">F *</span>
                    <span className="text-[10px] text-accent/80">Index Bump</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-zinc-400 leading-relaxed">
                  Feel the tactile nub on <strong className="text-zinc-200">F</strong>. Left index also reaches inward to <strong className="text-zinc-200">G</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800/80">
                <div className="flex items-center gap-2 font-semibold text-emerald-400 mb-2">
                  <Compass className="w-4 h-4" />
                  <span>Right Hand Home Position</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 font-mono text-center text-xs">
                  <div className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30">
                    <span className="block font-bold text-emerald-400">J *</span>
                    <span className="text-[10px] text-emerald-400/80">Index Bump</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">K</span>
                    <span className="text-[10px] text-zinc-400">Middle</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">L</span>
                    <span className="text-[10px] text-zinc-400">Ring</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
                    <span className="block font-bold text-zinc-100">;</span>
                    <span className="text-[10px] text-zinc-400">Pinky</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-zinc-400 leading-relaxed">
                  Feel the bump on <strong className="text-zinc-200">J</strong>. Right index also reaches inward to <strong className="text-zinc-200">H</strong>.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-xs space-y-0.5">
                <p className="font-semibold text-amber-200">The Golden Rule of Touch Typing</p>
                <p className="text-amber-300/80">
                  Never look down at your keyboard. Practice with real words from Unit 01 onward so your brain learns whole-word finger patterns instead of isolated keys.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 20-Unit Curriculum Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 mb-7 p-1.5 rounded-2xl bg-zinc-900/90 border border-zinc-800/90">
        <button
          onClick={() => setActiveTier('all')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            activeTier === 'all'
              ? 'bg-zinc-800 text-white border border-zinc-700 font-semibold shadow-2xs'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-accent" />
          <span>All 20 Units (80 Lessons)</span>
        </button>
        <button
          onClick={() => setActiveTier('foundations')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            activeTier === 'foundations'
              ? 'bg-zinc-800 text-white border border-zinc-700 font-semibold shadow-2xs'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          Units 01–06 · Row Foundations
        </button>
        <button
          onClick={() => setActiveTier('fluency')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            activeTier === 'fluency'
              ? 'bg-zinc-800 text-white border border-zinc-700 font-semibold shadow-2xs'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          Units 07–13 · Word &amp; Sentence Fluency
        </button>
        <button
          onClick={() => setActiveTier('mastery')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            activeTier === 'mastery'
              ? 'bg-zinc-800 text-white border border-zinc-700 font-semibold shadow-2xs'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          Units 14–20 · Numbers, Code &amp; Mastery
        </button>
      </div>

      {/* Comprehensive 20-Unit Practice & Lesson List */}
      <div className="space-y-10">
        {filteredCourses.map(({ course, unitNumber }) => {
          const completedCount = course.lessons.filter(l => lessonProgress[l.id]?.completed).length;
          const isCourseFinished = completedCount === course.lessons.length && course.lessons.length > 0;

          return (
            <div key={course.id} className="space-y-3">
              
              {/* Unit Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2 border-b border-zinc-800">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-accent/15 border border-accent/30 text-xs font-mono font-bold text-accent">
                    UNIT {unitNumber < 10 ? `0${unitNumber}` : unitNumber}
                  </span>
                  <h2 className="text-lg sm:text-xl font-semibold text-zinc-100">
                    {course.title}
                  </h2>
                  <span className="text-xs text-zinc-400 hidden sm:inline">
                    · {course.subtitle}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono">
                  <span>{course.targetKeysSummary}</span>
                  <span className="text-zinc-600">·</span>
                  <span>{completedCount}/{course.lessons.length}</span>
                  {isCourseFinished && (
                    <span className="flex items-center gap-1 text-emerald-400 font-sans font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-zinc-400">
                {course.description}
              </p>

              {/* Lessons List with Real Word Preview */}
              <div className="divide-y divide-zinc-800/80 border border-zinc-800/80 rounded-2xl bg-zinc-900/40 overflow-hidden">
                {course.lessons.map((lesson, lessonIdx) => {
                  const state = lessonStateMap[lesson.id] || 'available';
                  const prog = lessonProgress[lesson.id];
                  const isCompleted = state === 'completed';
                  const isNext = state === 'next';

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => handleLaunchPractice(lesson)}
                      className={`group flex items-center justify-between py-3.5 px-3 sm:px-4 transition-colors touch-manipulation cursor-pointer ${
                        isNext
                          ? 'bg-accent/5 hover:bg-accent/10'
                          : 'hover:bg-zinc-900/90'
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 pr-4">
                        {/* State Indicator */}
                        <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 bg-zinc-900 border border-zinc-800">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Play className={`w-3.5 h-3.5 ${isNext ? 'text-accent fill-accent' : 'text-zinc-400 group-hover:text-accent'}`} />
                          )}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono text-zinc-500">
                              {unitNumber < 10 ? `0${unitNumber}` : unitNumber}.{lessonIdx + 1}
                            </span>
                            <h3 className="text-sm font-medium text-zinc-100 group-hover:text-accent transition-colors truncate">
                              {lesson.title}
                            </h3>
                            {isNext && (
                              <span className="px-2 py-0.5 rounded-full bg-accent/20 border border-accent/40 text-[10px] font-semibold text-accent">
                                Up Next
                              </span>
                            )}
                            {prog?.stars ? (
                              <div className="flex items-center gap-0.5 ml-1">
                                {[1, 2, 3].map(s => (
                                  <Star
                                    key={s}
                                    className={`w-2.5 h-2.5 ${
                                      s <= prog.stars ? 'text-amber-400 fill-amber-400' : 'text-zinc-700'
                                    }`}
                                  />
                                ))}
                              </div>
                            ) : null}
                          </div>

                          {/* Real Words Practice Preview */}
                          <p className="text-xs font-mono text-zinc-400 truncate max-w-xl">
                            <span className="text-zinc-500 font-sans mr-1.5">Words:</span>
                            {lesson.text}
                          </p>
                        </div>
                      </div>

                      {/* Performance / Main Modal Practice Action */}
                      <div className="flex items-center gap-3 shrink-0">
                        {isCompleted && prog && (
                          <div className="text-right text-xs tabular-nums text-zinc-400 hidden sm:block font-mono">
                            <span className="font-semibold text-zinc-200">{prog.bestWpm} WPM</span>
                            <span className="text-zinc-600 mx-1">·</span>
                            <span className="text-emerald-400">{prog.bestAccuracy}%</span>
                          </div>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLaunchPractice(lesson);
                          }}
                          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            isCompleted
                              ? 'text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700/70'
                              : isNext
                                ? 'bg-accent text-white hover:opacity-90 shadow-xs'
                                : 'text-zinc-200 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 border border-zinc-800'
                          }`}
                        >
                          <span>{isCompleted ? 'Retry' : 'Practice'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Main Lesson Modal Overlay */}
      {activeLesson && (
        <LessonModal
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
          onNextLesson={() => {
            const next = findNextLesson(activeLesson.id);
            if (next) {
              setActiveLesson(next);
            } else {
              setActiveLesson(null);
            }
          }}
        />
      )}
    </div>
  );
};
