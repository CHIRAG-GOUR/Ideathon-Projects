import React, { useState } from 'react';
import { Calendar, CheckCircle2, TrendingUp, Edit2, Check } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, calculateProgressPercentage } from '../../lib/utils';

export const WeeklyGoalsWidget: React.FC = () => {
  const { weeklyGoal, updateWeeklyTarget } = usePocketGrowStore();
  const [isEditing, setIsEditing] = useState(false);
  const [newTargetStr, setNewTargetStr] = useState(weeklyGoal.target_amount.toString());

  const saved = weeklyGoal.saved_amount;
  const target = weeklyGoal.target_amount;
  const percentage = calculateProgressPercentage(saved, target);
  const remaining = Math.max(0, target - saved);
  const isReached = saved >= target;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(newTargetStr, 10);
    if (!isNaN(parsed) && parsed > 0) {
      updateWeeklyTarget(parsed);
      setIsEditing(false);
    }
  };

  return (
    <div className="card-base space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-forest/10 flex items-center justify-center text-forest">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-black text-text-main font-display">
              Weekly Saving Goal 📅
            </h3>
            <p className="text-[11px] font-semibold text-text-muted">
              Small weekly contributions add up fast!
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-xs font-bold text-forest hover:underline cursor-pointer flex items-center gap-1"
        >
          <Edit2 className="w-3 h-3" />
          <span>{isEditing ? 'Cancel' : 'Edit Target'}</span>
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="p-3 rounded-2xl bg-cream-dark/60 border border-border-base flex items-center gap-2">
          <input
            type="number"
            min="50"
            step="50"
            value={newTargetStr}
            onChange={(e) => setNewTargetStr(e.target.value)}
            className="w-28 px-3 py-1.5 rounded-xl bg-white border border-border-base text-xs font-black text-text-main"
          />
          <button type="submit" className="btn-forest text-xs py-1.5 px-3">
            <Check className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
        </form>
      ) : null}

      {/* Progress Bar & Summary */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-forest font-black">
            {formatRupee(saved)} saved this week
          </span>
          <span className="text-text-muted">
            Target: {formatRupee(target)} ({percentage}%)
          </span>
        </div>

        <div className="w-full h-3 rounded-full bg-cream-dark overflow-hidden p-0.5 border border-border-base">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isReached ? 'bg-forest' : 'bg-gradient-to-r from-yellow to-forest'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-text-muted font-semibold pt-1">
          <span>{isReached ? 'Weekly target accomplished! 🎉' : `${formatRupee(remaining)} remaining`}</span>
          <span className="text-forest font-bold">Deadline: {weeklyGoal.deadline}</span>
        </div>
      </div>
    </div>
  );
};
