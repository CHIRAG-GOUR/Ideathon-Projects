import React, { useState } from 'react';
import { BookOpen, CheckCircle2, ArrowRight, Award, Sparkles, Filter } from 'lucide-react';
import { POCKETGROW_LESSONS } from '../../lib/curriculumData';
import { Lesson } from '../../types';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { LessonModal } from './LessonModal';
import { AgePathways } from './AgePathways';

export const LearningCenter: React.FC = () => {
  const { completedLessonIds } = usePocketGrowStore();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'basics' | 'budgeting' | 'habits' | 'advanced'>('all');

  const completedCount = completedLessonIds.length;
  const totalLessons = POCKETGROW_LESSONS.length;
  const progressPercent = Math.round((completedCount / totalLessons) * 100);

  const filteredLessons = POCKETGROW_LESSONS.filter(l => {
    if (categoryFilter === 'all') return true;
    return l.category === categoryFilter;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Banner Card */}
      <div className="card-base p-6 sm:p-8 bg-gradient-to-br from-white via-cream-light to-mint/30 border border-border-base flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-black">
            <BookOpen className="w-3.5 h-3.5 text-forest" />
            <span>Structured Financial Curriculum</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-text-main font-display">
            The PocketGrow Money Academy 📖
          </h2>
          <p className="text-xs sm:text-sm text-text-muted font-medium">
            10 interactive lessons covering saving basics, the 40-20-40 rule, needs vs wants, and simple interest.
          </p>
        </div>

        {/* Learning Progress Meter */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-border-base shadow-xs min-w-[220px] space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-text-main">
            <span>Your Mastery</span>
            <span className="text-forest">{completedCount} / {totalLessons} Lessons</span>
          </div>

          <div className="w-full h-3 rounded-full bg-cream-dark overflow-hidden p-0.5 border border-border-base">
            <div
              className="h-full rounded-full bg-forest transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p className="text-[11px] font-bold text-text-muted text-right">
            {progressPercent}% Completed 🎓
          </p>
        </div>
      </div>

      {/* Age Pathways Progression */}
      <AgePathways />

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-black text-text-main font-display">
          Curriculum Lessons
        </h3>

        <div className="inline-flex p-1 rounded-2xl bg-cream-dark/60 border border-border-base overflow-x-auto no-scrollbar">
          {(['all', 'basics', 'budgeting', 'habits', 'advanced'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black capitalize transition-all cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-white text-forest shadow-xs'
                  : 'text-text-muted hover:text-text-main'
              }`}
            >
              {cat === 'all' ? 'All (10)' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLessons.map((lesson) => {
          const isDone = completedLessonIds.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              onClick={() => setSelectedLesson(lesson)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between group ${
                isDone
                  ? 'bg-mint/20 border-mint-border hover:shadow-card-hover'
                  : 'bg-white border-border-base hover:border-forest/40 hover:shadow-card-hover'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="chip-tag bg-cream-dark text-text-main border border-border-base text-[10px] uppercase font-black">
                    {lesson.category}
                  </span>

                  {isDone ? (
                    <span className="chip-tag bg-forest text-white text-[10px]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-text-muted">
                      {lesson.reading_time}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-black text-text-main group-hover:text-forest transition-colors leading-snug">
                  {lesson.title}
                </h4>

                <p className="text-xs text-text-muted font-medium line-clamp-2 leading-relaxed">
                  {lesson.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border-base/70 mt-3 flex items-center justify-between text-xs font-black text-forest">
                <span>{isDone ? 'Review Lesson' : 'Start Lesson & Quiz'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Lesson Modal */}
      {selectedLesson && (
        <LessonModal
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
        />
      )}
    </div>
  );
};
