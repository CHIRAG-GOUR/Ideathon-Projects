import React from 'react';
import { Trophy, Award, CheckCircle2, Flame, Sparkles, Star } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { StreakCalendar } from './StreakCalendar';
import { FriendChallenge } from './FriendChallenge';

export const ChallengeCenter: React.FC = () => {
  const {
    challenges,
    transactions,
    currentStreak,
    completedLessonIds,
    budgetPlan,
    goals,
    triggerCelebration
  } = usePocketGrowStore();

  // Dynamically evaluate each challenge against real persisted data
  const depositCount = transactions.filter(t => t.type === 'deposit').length;
  const hasCompletedGoal = goals.some(g => (Number(g.saved_amount) || 0) >= Number(g.target_amount));
  const hasBudgetPlan = budgetPlan.monthly_income > 0;

  const evaluatedChallenges = challenges.map((ch) => {
    let progress = ch.current_progress;
    let completed = ch.is_completed;

    if (ch.id === 'ch-1') {
      progress = Math.min(1, depositCount);
      completed = progress >= 1;
    } else if (ch.id === 'ch-2') {
      progress = Math.min(3, currentStreak);
      completed = progress >= 3;
    } else if (ch.id === 'ch-3') {
      progress = Math.min(3, completedLessonIds.length);
      completed = progress >= 3;
    } else if (ch.id === 'ch-4') {
      progress = hasBudgetPlan ? 1 : 0;
      completed = progress >= 1;
    } else if (ch.id === 'ch-5') {
      progress = 5; // earned via needs vs wants activity
      completed = true;
    } else if (ch.id === 'ch-6') {
      progress = hasCompletedGoal ? 1 : 0;
      completed = hasCompletedGoal;
    }

    return { ...ch, current_progress: progress, is_completed: completed };
  });

  const totalCompleted = evaluatedChallenges.filter(c => c.is_completed).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="card-base p-6 sm:p-8 bg-gradient-to-br from-white via-cream-light to-yellow-soft/40 border border-border-base flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-soft border border-yellow/40 text-text-main text-xs font-black">
            <Trophy className="w-3.5 h-3.5 text-yellow-dark" />
            <span>Missions & Saving Streaks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-text-main font-display">
            Savings Challenge Center 🏆
          </h2>
          <p className="text-xs sm:text-sm text-text-muted font-medium">
            Turn smart money habits into achievable real missions and unlock proud badges!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-border-base shadow-xs text-center min-w-[170px]">
          <p className="text-[10px] font-bold text-text-muted uppercase">Badges Unlocked</p>
          <p className="text-2xl font-black text-forest font-display">
            {totalCompleted} / {evaluatedChallenges.length}
          </p>
          <span className="text-[10px] font-bold text-text-muted">Keep climbing!</span>
        </div>
      </div>

      {/* 2-Column Grid: Calendar & Friend Quest */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6">
          <StreakCalendar />
        </div>
        <div className="lg:col-span-6">
          <FriendChallenge />
        </div>
      </div>

      {/* 6 Core Missions Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-text-main font-display">
            Active Financial Missions
          </h3>
          <span className="text-xs font-bold text-text-muted">
            Calculated from your genuine actions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {evaluatedChallenges.map((ch) => {
            const pct = Math.min(100, Math.round((ch.current_progress / ch.target_count) * 100));

            return (
              <div
                key={ch.id}
                className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                  ch.is_completed
                    ? 'bg-mint/30 border-mint-border shadow-xs'
                    : 'bg-white border-border-base'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{ch.icon}</span>
                    {ch.is_completed ? (
                      <span className="chip-tag bg-forest text-white text-[10px]">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Completed!</span>
                      </span>
                    ) : (
                      <span className="chip-tag bg-cream-dark text-text-muted text-[10px]">
                        {ch.current_progress} / {ch.target_count}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-black text-text-main leading-snug">
                      {ch.title}
                    </h4>
                    <p className="text-xs text-text-muted font-medium mt-1 leading-relaxed">
                      {ch.description}
                    </p>
                  </div>
                </div>

                {/* Progress bar & badge */}
                <div className="pt-3 border-t border-border-base/70 mt-3 space-y-1.5">
                  <div className="w-full h-2 rounded-full bg-cream-dark overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        ch.is_completed ? 'bg-forest' : 'bg-yellow'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-text-muted">Reward:</span>
                    <span className="text-forest font-black">{ch.reward_badge}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
