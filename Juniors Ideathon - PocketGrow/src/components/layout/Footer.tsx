import React from 'react';
import { Sprout, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';

export const Footer: React.FC = () => {
  const { setActiveTab } = usePocketGrowStore();

  return (
    <footer className="mt-16 bg-white border-t border-border-base py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-border-base">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-forest flex items-center justify-center text-white">
                <Sprout className="w-5 h-5 text-mint" />
              </div>
              <span className="text-xl font-black text-text-main font-display">PocketGrow</span>
            </div>
            <p className="text-xs text-text-muted max-w-md leading-relaxed">
              Empowering children, teenagers, and young adults (ages 7–25) with practical financial literacy, goal-setting discipline, and mindful spending habits.
            </p>
            <div className="inline-flex items-center gap-2 p-2.5 rounded-xl bg-cream-dark/60 text-[11px] font-bold text-forest">
              <Sparkles className="w-3.5 h-3.5 text-yellow-dark" />
              <span>Core Message: Every rupee saved is a step closer to your goal.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-text-main mb-3">
              Explore Tools
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-text-muted">
              <li>
                <button onClick={() => setActiveTab('learn')} className="hover:text-forest transition-colors cursor-pointer">
                  10-Step Money Curriculum
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('budget')} className="hover:text-forest transition-colors cursor-pointer">
                  40–20–40 Pocket Budget Planner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('savings')} className="hover:text-forest transition-colors cursor-pointer">
                  Monthly & Weekly Savings Goals
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('challenges')} className="hover:text-forest transition-colors cursor-pointer">
                  Missions & Daily Streaks
                </button>
              </li>
            </ul>
          </div>

          {/* Educational & Safety Disclaimer */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-text-main mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-forest" />
              <span>Safety & Disclaimer</span>
            </h4>
            <p className="text-[11px] text-text-muted leading-relaxed">
              PocketGrow is an educational habit-building and financial literacy simulation tool. It does not hold, transfer, or process real banking deposits. All entries are educational logs to learn budgeting responsibility.
            </p>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-semibold text-text-muted gap-2">
          <p>© 2026 PocketGrow — Financial Literacy for Youth. Designed for Juniors Ideathon.</p>
          <p className="flex items-center gap-1">
            <span>Built with care for young savers</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
