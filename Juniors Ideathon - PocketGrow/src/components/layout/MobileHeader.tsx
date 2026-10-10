import React from 'react';
import { Menu, Sprout, Plus, Flame, Shield, ShieldCheck } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee } from '../../lib/utils';

interface MobileHeaderProps {
  onToggleSidebar: () => void;
  onOpenAddSavings: () => void;
  onOpenSecurity: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  onToggleSidebar,
  onOpenAddSavings,
  onOpenSecurity
}) => {
  const { totalSavings, currentStreak, isLockEnabled, setActiveTab } = usePocketGrowStore();

  return (
    <header className="lg:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-border-base px-4 py-3 flex items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2.5">
        {/* Hamburger Drawer Toggle */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-text-main hover:bg-cream-dark transition-colors cursor-pointer border border-border-base"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 cursor-pointer text-left"
        >
          <div className="relative w-8 h-8 rounded-xl bg-forest flex items-center justify-center text-white shadow-xs">
            <Sprout className="w-4 h-4 text-mint" />
          </div>
          <span className="text-lg font-black text-text-main font-display">
            PocketGrow
          </span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        {/* Streak tag */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-yellow-soft border border-yellow/40 text-text-main font-black text-[11px]">
          <Flame className="w-3.5 h-3.5 text-yellow-dark fill-yellow-dark" />
          <span>{currentStreak}d</span>
        </div>

        {/* Vault balance chip */}
        <div className="px-2.5 py-1 rounded-xl bg-mint/50 border border-mint-border text-forest font-black text-xs">
          {formatRupee(totalSavings)}
        </div>

        {/* Quick Add Button */}
        <button
          onClick={onOpenAddSavings}
          className="btn-forest text-xs py-1.5 px-3 rounded-xl"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+ Save</span>
        </button>
      </div>
    </header>
  );
};