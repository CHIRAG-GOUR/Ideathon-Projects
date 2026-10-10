import React from 'react';
import { FriendlyPiggyBank, BankBuildingSvg } from '../common/SvgIllustrations';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export const PiggyVsBankCard: React.FC = () => {
  return (
    <div className="card-base space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-1">
        <span className="chip-tag bg-mint text-forest border border-mint-border text-xs">
          Money Knowledge
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-text-main font-display">
          Piggy Bank vs. Savings Account 🏦
        </h3>
        <p className="text-xs text-text-muted">
          Both tools play vital roles on your journey from junior saver to financially independent adult
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Piggy Bank Card */}
        <div className="p-6 rounded-3xl bg-cream-light border border-border-base flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="chip-tag bg-peach text-peach-dark border border-peach-border text-[11px] font-black">
                Physical Cash
              </span>
              <span className="text-xs font-bold text-text-muted">Ages 7+</span>
            </div>

            <div className="h-32 flex items-center justify-center">
              <FriendlyPiggyBank size={140} />
            </div>

            <h4 className="text-lg font-black text-text-main">
              The Home Piggy Bank 🐖
            </h4>

            <ul className="space-y-2 text-xs text-text-muted font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span><strong>Builds Daily Habit:</strong> Dropping ₹10 or ₹20 coins feels tangible and exciting.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span><strong>Instant Visual Progress:</strong> You physically hear the jar get heavier as you save.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span><strong>Easy Access:</strong> Convenient for emergency school stationery or small neighborhood buys.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Savings Account Card */}
        <div className="p-6 rounded-3xl bg-cream-light border border-border-base flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="chip-tag bg-lavender text-purple-dark border border-lavender-border text-[11px] font-black">
                Institutional Security
              </span>
              <span className="text-xs font-bold text-text-muted">Teens & Adults</span>
            </div>

            <div className="h-32 flex items-center justify-center">
              <BankBuildingSvg size={140} />
            </div>

            <h4 className="text-lg font-black text-text-main">
              The Formal Savings Account 🏛️
            </h4>

            <ul className="space-y-2 text-xs text-text-muted font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple flex-shrink-0 mt-0.5" />
                <span><strong>Additional Security:</strong> Protected against accidental loss, fire, or home theft.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple flex-shrink-0 mt-0.5" />
                <span><strong>Earns Interest:</strong> Your principal grows over time with regulated bank interest rates.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple flex-shrink-0 mt-0.5" />
                <span><strong>Structured Management:</strong> Enables debit cards, UPI, and verified statements for teens.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
