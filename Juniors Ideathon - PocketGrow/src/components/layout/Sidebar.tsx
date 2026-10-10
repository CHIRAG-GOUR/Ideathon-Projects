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
  Home,
  X,
  Sparkles,
  Award,
  ChevronRight
} from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, calculateProgressPercentage } from '../../lib/utils';
import { NavigationTab } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAddSavings: () => void;
  onOpenSecurity: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  onOpenAddSavings,
  onOpenSecurity
}) => {
  const {
    activeTab,
    setActiveTab,
    totalSavings,
    currentStreak,
    isLockEnabled,
    activeGoalsCount,
    milestone6000Unlocked
  } = usePocketGrowStore();

  const navLinks: {
    id: NavigationTab;
    label: string;
    subtitle: string;
    icon: any;
    badge?: number;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      subtitle: 'Overview & Toolkit',
      icon: Home
    },
    {
      id: 'learn',
      label: 'Learn',
      subtitle: '10 Lessons & Quizzes',
      icon: BookOpen
    },
    {
      id: 'savings',
      label: 'Savings Vault',
      subtitle: 'Goals & Real Tracker',
      icon: Target,
      badge: activeGoalsCount
    },
    {
      id: 'challenges',
      label: 'Challenges',
      subtitle: 'Missions & Streaks',
      icon: Trophy
    },
    {
      id: 'budget',
      label: 'Budget Planner',
      subtitle: '40–20–40 Rule & Calc',
      icon: PieChart
    }
  ];

  const threshold = 6000;
  const milestonePercent = calculateProgressPercentage(totalSavings, threshold);

  const handleNavClick = (tab: NavigationTab) => {
    setActiveTab(tab);
    onClose();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-border-base">
      {/* 1. Brand Logo Header */}
      <div className="p-5 sm:p-6 border-b border-border-base/80 flex items-center justify-between">
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="relative w-11 h-11 rounded-2xl bg-forest flex items-center justify-center text-white shadow-md shadow-forest/20 group-hover:scale-105 transition-transform flex-shrink-0">
            <Sprout className="w-6 h-6 text-mint" />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-yellow border-2 border-white flex items-center justify-center text-[10px] font-black text-text-main shadow-xs">
              ₹
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-text-main tracking-tight font-display">
                PocketGrow
              </span>
              <span className="chip-tag bg-mint text-forest border border-mint-border text-[9px] px-2 py-0.2">
                Ages 7–25
              </span>
            </div>
            <p className="text-[11px] font-bold text-text-muted">
              Save & Spend Wisely
            </p>
          </div>
        </button>

        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="lg:hidden p-2 rounded-xl text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 2. Scrollable Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 scrollbar-thin">
        {/* Vault Balance Card */}
        <div className="relative overflow-hidden rounded-3xl p-4 bg-gradient-to-br from-cream-light via-cream to-mint/30 border border-border-base shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-text-muted uppercase tracking-wider">
              Recorded Vault
            </span>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-yellow-soft border border-yellow/40 text-text-main font-extrabold text-[11px]">
              <Flame className="w-3.5 h-3.5 text-yellow-dark fill-yellow-dark" />
              <span>{currentStreak}d Streak</span>
            </div>
          </div>

          <div>
            <span className="text-2xl font-black text-forest font-display block leading-none">
              {formatRupee(totalSavings)}
            </span>
            <span className="text-[11px] text-text-muted font-semibold mt-1 block">
              Real recorded balance
            </span>
          </div>

          <button
            onClick={() => {
              onOpenAddSavings();
              onClose();
            }}
            className="w-full btn-forest text-xs py-2.5 rounded-2xl shadow-sm shadow-forest/15 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add Savings</span>
          </button>
        </div>

        {/* Navigation Section */}
        <div className="space-y-1">
          <span className="px-3 text-[10px] font-extrabold text-text-light uppercase tracking-wider block mb-2">
            Navigation Menu
          </span>

          <nav className="space-y-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;

              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all cursor-pointer group ${
                    isActive
                      ? 'bg-mint/60 border border-mint-border text-forest shadow-xs'
                      : 'text-text-main hover:bg-cream-dark/60 hover:text-text-main border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${
                        isActive
                          ? 'bg-forest text-white shadow-xs'
                          : 'bg-cream-dark/70 text-text-muted group-hover:text-forest group-hover:bg-mint/40'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-black truncate ${isActive ? 'text-forest' : 'text-text-main'}`}>
                          {link.label}
                        </span>
                        {typeof link.badge === 'number' && link.badge > 0 && (
                          <span
                            className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                              isActive
                                ? 'bg-forest text-white'
                                : 'bg-forest/10 text-forest'
                            }`}
                          >
                            {link.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-text-muted font-medium truncate block mt-0.5">
                        {link.subtitle}
                      </span>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive
                        ? 'text-forest translate-x-0.5'
                        : 'text-text-light opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Milestone Quick Mini Banner */}
        <div className="p-3.5 rounded-2xl bg-cream border border-border-base space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 font-black text-text-main text-[11px]">
              <Award className="w-3.5 h-3.5 text-yellow-dark" />
              <span>₹6,000 Milestone</span>
            </div>
            <span className="text-[10px] font-black text-yellow-dark">
              {milestonePercent}%
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-cream-dark overflow-hidden p-0.5 border border-border-base">
            <div
              className="h-full rounded-full bg-gradient-to-r from-yellow-dark to-forest transition-all duration-500"
              style={{ width: `${milestonePercent}%` }}
            />
          </div>

          <p className="text-[10px] text-text-muted font-semibold">
            {milestone6000Unlocked ? (
              <span className="text-forest font-black">🌟 Milestone Unlocked!</span>
            ) : (
              <span>₹{Math.max(0, threshold - totalSavings).toLocaleString('en-IN')} to unlock trophy</span>
            )}
          </p>
        </div>
      </div>

      {/* 3. Bottom Profile & Security Lock Footer */}
      <div className="p-4 border-t border-border-base bg-cream-light/40 space-y-2">
        <button
          onClick={() => {
            onOpenSecurity();
            onClose();
          }}
          className={`w-full p-2.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
            isLockEnabled
              ? 'bg-forest/10 border-forest/30 text-forest'
              : 'bg-white border-border-base text-text-muted hover:text-text-main hover:bg-cream-dark'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {isLockEnabled ? (
              <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0" />
            ) : (
              <Shield className="w-4 h-4 text-text-muted flex-shrink-0" />
            )}
            <div className="text-left">
              <span className="text-xs font-black block leading-tight">
                {isLockEnabled ? 'Security PIN Active' : 'Account Security Lock'}
              </span>
              <span className="text-[10px] text-text-muted font-medium">
                {isLockEnabled ? 'Protected with 4-digit PIN' : 'Tap to set safety PIN'}
              </span>
            </div>
          </div>
          <span className={`w-2 h-2 rounded-full ${isLockEnabled ? 'bg-forest' : 'bg-yellow-dark'}`} />
        </button>

        <div className="text-center pt-1">
          <span className="text-[10px] font-bold text-text-light">
            PocketGrow • Private & Safe for Youth
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block fixed top-0 bottom-0 left-0 w-72 z-30 shadow-xs">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop blur */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200"
          />

          {/* Drawer Content */}
          <div className="relative w-80 max-w-[85vw] h-full z-10 animate-in slide-in-from-left duration-200 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};