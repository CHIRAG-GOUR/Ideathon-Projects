import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Target,
  PieChart,
  Trophy,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Award
} from 'lucide-react';
import { GrowingPlantJar, FriendlyPiggyBank, BudgetPieAllocation, GoldenPlantRewardSvg } from '../common/SvgIllustrations';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee } from '../../lib/utils';

interface LandingHeroProps {
  onOpenAddSavings: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onOpenAddSavings }) => {
  const { setActiveTab, totalSavings, activeGoalsCount, completedGoalsCount } = usePocketGrowStore();

  const benefits = [
    {
      title: '1. Save with a Goal',
      desc: 'Set concrete monthly and weekly targets like a bicycle, science kit, or gift.',
      icon: Target,
      color: 'bg-mint text-forest border-mint-border'
    },
    {
      title: '2. Plan Before Spending',
      desc: 'Master the 40–20–40 Pocket Rule: 40% Needs, 20% Savings, and 40% guilt-free Wants.',
      icon: PieChart,
      color: 'bg-lavender text-purple-dark border-lavender-border'
    },
    {
      title: '3. Learn by Doing',
      desc: '10 practical rupee-based lessons, Needs vs Wants flashcards, and simple interest calculations.',
      icon: Trophy,
      color: 'bg-yellow-soft text-yellow-dark border-yellow/40'
    },
    {
      title: '4. Watch Progress Grow',
      desc: 'Visual savings tracker, daily streaks, and the special ₹6,000 Golden Trophy reward.',
      icon: TrendingUp,
      color: 'bg-sky text-sky-dark border-sky-border'
    }
  ];

  return (
    <section className="space-y-12">
      {/* Hero Banner Grid */}
      <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-cream via-white to-mint/30 border border-border-base p-6 sm:p-10 lg:p-12 shadow-card">
        {/* Soft Background Decorative Circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-mint/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-lavender/40 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Subtitle & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-black">
              <Sparkles className="w-3.5 h-3.5 text-yellow-dark" />
              <span>Interactive Financial Literacy Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-text-main tracking-tight leading-[1.12] font-display">
              Grow Your Money.<br />
              <span className="text-forest">Grow Your Future.</span>
            </h1>

            <p className="text-sm sm:text-base text-text-muted font-medium max-w-xl leading-relaxed">
              Learn to save, spend wisely, and build smart money habits — one rupee at a time. Designed for young minds aged 7 to 25.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('learn')}
                className="btn-forest text-sm sm:text-base py-3.5 px-6"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                onClick={() => setActiveTab('savings')}
                className="btn-outline text-sm sm:text-base py-3.5 px-6"
              >
                <span>Explore Saving Tools</span>
              </button>
            </div>

            {/* Quick Live Stats Pill */}
            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs font-bold text-text-muted border-t border-border-base/70">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest" />
                <span>{formatRupee(totalSavings)} Recorded in Vault</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-purple" />
                <span>{activeGoalsCount} Active Goals ({completedGoalsCount} Reached)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-forest" />
                <span>Child-Safe & Private</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom 2D SVG Growing Plant Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative p-6 sm:p-8 rounded-3xl bg-white border border-border-base shadow-soft hover:shadow-card-hover transition-all">
              <GrowingPlantJar size={300} className="w-full h-auto drop-shadow-xs" />
              
              {/* Floating Highlight Chips */}
              <div className="absolute -bottom-3 -left-3 px-3.5 py-1.5 rounded-2xl bg-white border border-border-base shadow-md flex items-center gap-2">
                <span className="text-xl">🪙</span>
                <div>
                  <p className="text-[10px] font-bold text-text-muted">Core Message</p>
                  <p className="text-xs font-black text-forest">Every Rupee Counts!</p>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 px-3.5 py-1.5 rounded-2xl bg-yellow-soft border border-yellow/50 shadow-md flex items-center gap-1.5 text-text-main text-xs font-black">
                <span>🌱 Milestone ₹6K</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Pillars */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-8 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-black text-text-main tracking-tight font-display">
            The 4 Pillars of PocketGrow
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-text-muted">
            Simple, practical, and grounded in real everyday Indian youth finances
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="card-base flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs group-hover:scale-105 transition-transform ${b.color}`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <h3 className="text-base font-black text-text-main leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-xs text-text-muted font-medium leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Tool Teasers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Teaser 1: 40-20-40 Budget */}
        <div className="card-cream p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="chip-tag bg-lavender text-purple-dark border border-lavender-border">
              Interactive Planner
            </span>
            <h3 className="text-lg font-black text-text-main">
              The 40–20–40 Pocket Rule
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Calculate exact splits for your monthly allowance: 40% for Needs, 20% for Savings, and 40% for Wants.
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border-base">
            <BudgetPieAllocation size={90} className="w-20 h-20" />
            <button
              onClick={() => setActiveTab('budget')}
              className="btn-purple text-xs py-2 px-3.5"
            >
              <span>Try Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Teaser 2: Needs vs Wants */}
        <div className="card-cream p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="chip-tag bg-mint text-forest border border-mint-border">
              Decision Exercise
            </span>
            <h3 className="text-lg font-black text-text-main">
              Needs vs. Wants Detective
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Play interactive flashcards! Learn the 3 golden questions before tapping buy or spending your pocket money.
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border-base">
            <FriendlyPiggyBank size={90} className="w-20 h-20" />
            <button
              onClick={() => setActiveTab('learn')}
              className="btn-forest text-xs py-2 px-3.5"
            >
              <span>Play Challenge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Teaser 3: ₹6,000 Milestone */}
        <div className="card-cream p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="chip-tag bg-yellow-soft text-yellow-dark border border-yellow/40">
              Milestone Reward
            </span>
            <h3 className="text-lg font-black text-text-main">
              ₹6,000 Savings Reward
            </h3>
            <p className="text-xs text-text-muted leading-relaxed">
              Save over ₹6,000 across your goals to unlock the Golden Saver Trophy badge and certificate of discipline!
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border-base">
            <GoldenPlantRewardSvg size={90} className="w-20 h-20" />
            <button
              onClick={() => setActiveTab('savings')}
              className="btn-yellow text-xs py-2 px-3.5"
            >
              <span>Track Savings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
