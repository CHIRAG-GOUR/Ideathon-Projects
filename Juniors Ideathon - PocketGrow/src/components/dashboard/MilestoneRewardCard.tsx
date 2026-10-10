import React from 'react';
import { Award, Trophy, CheckCircle2, Sparkles, Lock } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, calculateProgressPercentage } from '../../lib/utils';
import { GoldenPlantRewardSvg } from '../common/SvgIllustrations';

export const MilestoneRewardCard: React.FC = () => {
  const { totalSavings, milestone6000Unlocked, triggerCelebration } = usePocketGrowStore();

  const threshold = 6000;
  const remaining = Math.max(0, threshold - totalSavings);
  const percentage = calculateProgressPercentage(totalSavings, threshold);

  return (
    <div className={`card-base p-5 border transition-all ${
      milestone6000Unlocked
        ? 'bg-gradient-to-br from-yellow-soft/70 via-white to-mint/30 border-yellow/60 shadow-soft'
        : 'bg-white border-border-base'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-xs border ${
            milestone6000Unlocked
              ? 'bg-yellow border-yellow-dark/30 text-text-main'
              : 'bg-cream-dark/60 border-border-base text-text-muted'
          }`}>
            {milestone6000Unlocked ? '🏆' : '🔒'}
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-black text-text-main font-display">
                ₹6,000 Milestone Vault Reward
              </h3>
            </div>
            <p className="text-xs text-text-muted font-medium mt-0.5">
              Exceed ₹6,000 in total savings to earn the Golden Plant Trophy
            </p>
          </div>
        </div>

        {milestone6000Unlocked ? (
          <span className="chip-tag bg-forest text-white text-[10px]">
            <CheckCircle2 className="w-3 h-3" />
            <span>Unlocked!</span>
          </span>
        ) : (
          <span className="chip-tag bg-yellow-soft text-yellow-dark text-[10px]">
            {percentage}% Progress
          </span>
        )}
      </div>

      {/* Progress Bar & Amount Needed */}
      <div className="mt-4 space-y-2">
        <div className="w-full h-3 rounded-full bg-cream-dark overflow-hidden p-0.5 border border-border-base">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              milestone6000Unlocked ? 'bg-gradient-to-r from-yellow to-forest' : 'bg-forest'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-forest font-black">
            {formatRupee(totalSavings)} saved
          </span>
          <span className="text-text-muted">
            {milestone6000Unlocked ? (
              <span className="text-forest font-extrabold">Milestone Achieved! 🎉</span>
            ) : (
              <span>Save {formatRupee(remaining)} more to unlock</span>
            )}
          </span>
        </div>
      </div>

      {/* Unlocked Reward Preview & Trophy Button */}
      {milestone6000Unlocked && (
        <div className="mt-3 pt-3 border-t border-border-base flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black text-forest">
            <Sparkles className="w-4 h-4 text-yellow-dark" />
            <span>Golden Saver Honor & Certificate Ready</span>
          </div>

          <button
            onClick={triggerCelebration}
            className="btn-yellow text-xs py-1.5 px-3"
          >
            <span>Celebrate 🎊</span>
          </button>
        </div>
      )}
    </div>
  );
};
