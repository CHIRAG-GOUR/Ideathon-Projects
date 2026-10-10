import React, { useState } from 'react';
import { Plus, Target, CheckCircle2, MoreVertical, Edit3, Trash2, Archive, Sparkles, Minus } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { SavingsGoal } from '../../types';
import { formatRupee, calculateProgressPercentage } from '../../lib/utils';

interface MonthlyGoalsWidgetProps {
  onOpenCreateGoal: () => void;
  onOpenAddSavingsForGoal: (goal: SavingsGoal) => void;
  onOpenWithdrawForGoal: (goal: SavingsGoal) => void;
  onOpenEditGoal: (goal: SavingsGoal) => void;
}

export const MonthlyGoalsWidget: React.FC<MonthlyGoalsWidgetProps> = ({
  onOpenCreateGoal,
  onOpenAddSavingsForGoal,
  onOpenWithdrawForGoal,
  onOpenEditGoal
}) => {
  const { goals } = usePocketGrowStore();
  const [goalNote, setGoalNote] = useState('Goal for this month: Keep saving ₹150 every weekend for the bicycle!');

  return (
    <div className="card-base space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-text-main font-display">
              Monthly Saving Goals 🎯
            </h3>
            <span className="chip-tag bg-forest/10 text-forest font-black">
              {goals.length} Active
            </span>
          </div>
          <p className="text-xs text-text-muted font-semibold mt-0.5">
            Turn your big dreams into structured monthly targets
          </p>
        </div>

        <button
          onClick={onOpenCreateGoal}
          className="btn-forest text-xs py-2 px-3.5"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+ New Goal</span>
        </button>
      </div>

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <div className="py-8 text-center text-xs text-text-muted border-2 border-dashed border-border-base rounded-2xl p-6">
          No goals created yet. Set your first dream goal!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal) => {
            const saved = Number(goal.saved_amount) || 0;
            const target = Number(goal.target_amount) || 1;
            const percentage = calculateProgressPercentage(saved, target);
            const isCompleted = saved >= target;
            const remaining = Math.max(0, target - saved);

            return (
              <div
                key={goal.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                  isCompleted
                    ? 'bg-mint/30 border-mint-border shadow-xs'
                    : 'bg-white border-border-base hover:border-forest/40'
                }`}
              >
                <div>
                  {/* Top Row: Emoji + Title + Status */}
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-cream-dark/60 flex items-center justify-center text-xl flex-shrink-0">
                        {goal.emoji || '🎯'}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-black text-text-main truncate leading-tight">
                          {goal.title}
                        </h4>
                        <p className="text-[11px] text-text-muted font-bold mt-0.5">
                          Target: {formatRupee(target)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {isCompleted ? (
                        <span className="chip-tag bg-forest text-white text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Reached!</span>
                        </span>
                      ) : (
                        <span className="chip-tag bg-yellow-soft text-yellow-dark font-extrabold text-[10px]">
                          {percentage}%
                        </span>
                      )}

                      <button
                        onClick={() => onOpenEditGoal(goal)}
                        className="p-1 rounded-lg text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
                        title="Edit goal"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar (capped visually at 100%) */}
                  <div className="space-y-1 my-3">
                    <div className="w-full h-2.5 rounded-full bg-cream-dark overflow-hidden p-0.5 border border-border-base">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isCompleted ? 'bg-forest' : 'bg-gradient-to-r from-yellow-dark to-forest'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    {/* Stats Numbers */}
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-forest font-black">
                        {formatRupee(saved)} saved
                      </span>
                      <span className="text-text-muted">
                        {isCompleted ? (
                          <span className="text-forest font-extrabold">+₹{(saved - target).toLocaleString('en-IN')} extra saved! 🌟</span>
                        ) : (
                          <span>{formatRupee(remaining)} remaining</span>
                        )}
                      </span>
                    </div>
                  </div>

                  {goal.notes && (
                    <p className="text-[11px] text-text-muted italic line-clamp-1 mb-2">
                      "{goal.notes}"
                    </p>
                  )}
                </div>

                {/* Bottom Card Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-border-base/70 mt-1">
                  <button
                    onClick={() => onOpenAddSavingsForGoal(goal)}
                    className="flex-1 btn-mint text-xs py-1.5"
                  >
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                    <span>Save In</span>
                  </button>

                  <button
                    onClick={() => onOpenWithdrawForGoal(goal)}
                    disabled={saved <= 0}
                    className={`btn-outline text-xs py-1.5 px-3 ${
                      saved <= 0 ? 'opacity-40 cursor-not-allowed' : ''
                    }`}
                    title={saved <= 0 ? "No balance in goal" : "Withdraw savings"}
                  >
                    <Minus className="w-3 h-3 stroke-[2.5]" />
                    <span>Take Out</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Digital Goal Notepad Planning Area */}
      <div className="p-4 rounded-2xl bg-cream border border-border-base space-y-2">
        <div className="flex items-center gap-2 text-xs font-black text-text-main">
          <Sparkles className="w-3.5 h-3.5 text-yellow-dark" />
          <span>Monthly Saver Notepad & Intention</span>
        </div>
        <textarea
          value={goalNote}
          onChange={(e) => setGoalNote(e.target.value)}
          rows={2}
          placeholder="Write your plan or motivation for this month..."
          className="w-full p-2.5 rounded-xl bg-white border border-border-base text-xs font-medium text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
        />
      </div>
    </div>
  );
};
