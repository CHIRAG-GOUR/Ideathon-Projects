import React from 'react';
import {
  Sprout,
  Plus,
  Flame,
  Shield,
  ShieldCheck,
  BookOpen,
  Target,
  Trophy,
  PieChart,
  Home
} from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee } from '../../lib/utils';
import { NavigationTab } from '../../types';

interface HeaderProps {
  onOpenAddSavings: () => void;
  onOpenSecurity: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAddSavings, onOpenSecurity }) => {
  const {
    activeTab,
    setActiveTab,
    totalSavings,
    currentStreak,
    isLockEnabled,
    activeGoalsCount
  } = usePocketGrowStore();

  const navLinks: { id: NavigationTab; label: string; icon: any; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'savings', label: 'Savings', icon: Target, badge: activeGoalsCount },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'budget', label: 'Budget Planner', icon: PieChart },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border-base px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer text-left group"
        >
          <div className="relative w-11 h-11 rounded-2xl bg-forest flex items-center justify-center text-white shadow-md shadow-forest/20 group-hover:scale-105 transition-transform">
            <Sprout className="w-6 h-6 text-mint" />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-yellow border-2 border-white flex items-center justify-center text-[10px] font-black text-text-main shadow-xs">
              ₹
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-text-main tracking-tight font-display">
                PocketGrow
              </span>
              <span className="hidden sm:inline-flex chip-tag bg-mint text-forest border border-mint-border text-[10px]">
                Ages 7–25
              </span>
            </div>
            <p className="text-[11px] font-semibold text-text-muted hidden md:block">
              Learn to Save & Spend Wisely
            </p>
          </div>
        </button>

        {/* Center Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-cream-dark/60 p-1.5 rounded-2xl border border-border-base">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-forest shadow-xs border border-border-base'
                    : 'text-text-muted hover:text-text-main hover:bg-white/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-forest' : 'text-text-muted'}`} />
                <span>{link.label}</span>
                {typeof link.badge === 'number' && link.badge > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                      isActive ? 'bg-mint text-forest' : 'bg-cream-dark text-text-muted'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Saving Streak Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-soft border border-yellow/40 text-text-main font-extrabold text-xs">
            <Flame className="w-4 h-4 text-yellow-dark fill-yellow-dark" />
            <span>{currentStreak} Day Streak</span>
          </div>

          {/* Current Recorded Savings Balance */}
          <div className="hidden sm:flex flex-col text-right pr-1">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Total Saved</span>
            <span className="text-sm font-black text-forest leading-none">{formatRupee(totalSavings)}</span>
          </div>

          {/* Account Safety / PIN Lock button */}
          <button
            onClick={onOpenSecurity}
            title={isLockEnabled ? "Security PIN Active" : "Setup Security PIN"}
            className={`p-2 rounded-xl text-xs font-bold transition-colors border ${
              isLockEnabled
                ? 'bg-forest/10 border-forest/30 text-forest'
                : 'bg-white border-border-base text-text-muted hover:text-text-main'
            }`}
          >
            {isLockEnabled ? <ShieldCheck className="w-4 h-4 text-forest" /> : <Shield className="w-4 h-4" />}
          </button>

          {/* Main Action: + Add Savings */}
          <button
            onClick={onOpenAddSavings}
            className="btn-forest text-xs sm:text-sm py-2 sm:py-2.5 px-3.5 sm:px-4"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden sm:inline">+ Add Savings</span>
            <span className="sm:hidden">+ Save</span>
          </button>
        </div>
      </div>
    </header>
  );
};
