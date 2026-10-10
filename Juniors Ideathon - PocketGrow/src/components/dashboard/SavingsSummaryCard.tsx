import React from 'react';
import { Plus, TrendingUp, Sparkles, Target, Coins, ShieldCheck, Flame } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee } from '../../lib/utils';

interface SavingsSummaryCardProps {
  onOpenAddSavings: () => void;
  onQuickDeposit: (amount: number) => void;
}

export const SavingsSummaryCard: React.FC<SavingsSummaryCardProps> = ({
  onOpenAddSavings,
  onQuickDeposit
}) => {
  const { totalSavings, goals, currentStreak, milestone6000Unlocked, setActiveTab } = usePocketGrowStore();

  const totalTarget = goals.reduce((sum, g) => sum + (Number(g.target_amount) || 0), 0);
  const overallPercentage = totalTarget > 0 ? Math.min(100, Math.round((totalSavings / totalTarget) * 100)) : 0;
  const quickPills = [20, 50, 100, 200, 500];

  return (
    <div className="relative overflow-hidden rounded-4xl p-6 sm:p-8 bg-gradient-to-br from-forest via-forest to-forest-dark text-white shadow-xl shadow-forest/20 border border-forest-light/40">
      {/* Decorative Aura Shapes */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-mint/20 blur-2xl pointer-events-none" />
      <div className="absolute top-6 right-8 text-5xl opacity-20 select-none">
        🌱
      </div>

      <div className="relative z-10">
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-black text-white">
            <Sparkles className="w-3.5 h-3.5 text-yellow" />
            <span>Vault Savings Balance</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-mint bg-white/10 px-2.5 py-1 rounded-xl flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-yellow fill-yellow" />
              <span>{currentStreak} Day Streak</span>
            </span>

            {milestone6000Unlocked && (
              <span className="text-xs font-black text-text-main bg-yellow px-2.5 py-1 rounded-xl shadow-xs">
                ⭐ ₹6,000 Unlocked!
              </span>
            )}
          </div>
        </div>

        {/* Large Balance Number */}
        <div className="my-4 sm:my-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-xs font-display">
              {formatRupee(totalSavings)}
            </h2>
            <span className="text-xs sm:text-sm text-mint font-semibold flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-yellow" />
              <span>of {formatRupee(totalTarget)} goal targets ({overallPercentage}%)</span>
            </span>
          </div>
        </div>

        {/* Quick Deposit 1-Click Pills */}
        <div className="my-4 pt-3 border-t border-white/15">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-mint flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-yellow" />
              <span>Instant Pocket Money Deposit:</span>
            </span>
            <span className="text-[11px] text-white/70">Click pill to save directly</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {quickPills.map((amt) => (
              <button
                key={amt}
                onClick={() => onQuickDeposit(amt)}
                className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-forest font-black text-xs transition-all active:scale-95 border border-white/20 cursor-pointer shadow-xs"
              >
                +₹{amt}
              </button>
            ))}
          </div>
        </div>

        {/* Actions Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-white/15">
          <button
            onClick={onOpenAddSavings}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-sm text-forest bg-white hover:bg-cream active:scale-95 shadow-md shadow-black/10 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add Custom Savings</span>
          </button>

          <button
            onClick={() => setActiveTab('budget')}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-sm text-white bg-white/15 hover:bg-white/25 active:scale-95 backdrop-blur-md border border-white/25 transition-all cursor-pointer"
          >
            <span>Plan 40-20-40 Budget</span>
          </button>
        </div>
      </div>
    </div>
  );
};
