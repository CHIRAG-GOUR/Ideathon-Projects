import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Shield, UserCheck, BookOpen } from 'lucide-react';

export const AgePathways: React.FC = () => {
  const [selectedAgeStage, setSelectedAgeStage] = useState<'7-12' | '13-17' | '18-25'>('7-12');

  const stages = [
    {
      id: '7-12',
      range: 'Ages 7–12',
      title: 'Little Savers: Foundations & Fun',
      tagline: 'Keep the cycle: needs vs wants, coin jars, and early goal-setting.',
      color: 'border-forest/30 bg-mint/30 text-forest',
      highlights: [
        'Recognize coins and currency notes in daily life',
        'Learn the difference between true Needs and fun Wants',
        'Use a physical coin jar or piggy bank for small weekly goals',
        'Earn pocket money through helping with household chores'
      ]
    },
    {
      id: '13-17',
      range: 'Ages 13–17',
      title: 'Teen Planners: The 40–20–40 Rule & Growth',
      tagline: 'Master budgeting splits, simple interest, and avoid impulse spending.',
      color: 'border-purple/30 bg-lavender/30 text-purple-dark',
      highlights: [
        'Apply the 40–20–40 Pocket Budget Rule to monthly pocket money',
        'Understand Simple Interest: how savings grow over years in a bank',
        'Build a mini emergency fund for bicycle or device repairs',
        'Resist peer spending pressure and ask the 3 Golden Questions'
      ]
    },
    {
      id: '18-25',
      range: 'Ages 18–25',
      title: 'Young Adults: Digital Independence & Security',
      tagline: 'Go digital and smart: emergency buffers, UPI security, and adult budgeting.',
      color: 'border-yellow/50 bg-yellow-soft/50 text-text-main',
      highlights: [
        'Manage digital banking, UPI payments, and guard secret PINs/OTPs',
        'Build an independent 3-month emergency fund for unexpected events',
        'Track recurring subscription costs and avoid lifestyle inflation',
        'Plan long-term milestones like further education or career tools'
      ]
    }
  ];

  return (
    <div className="card-base space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg sm:text-xl font-black text-text-main font-display">
              From Kids to Young Adults: The Money Pathway 🌱
            </h3>
            <span className="chip-tag bg-forest/10 text-forest font-bold">
              Ages 7–25
            </span>
          </div>
          <p className="text-xs text-text-muted font-medium mt-0.5">
            Age-appropriate money progression — explore each stage to grow lifelong wisdom
          </p>
        </div>

        {/* Stage Toggle Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-cream-dark/60 border border-border-base self-start sm:self-auto">
          {stages.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedAgeStage(st.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                selectedAgeStage === st.id
                  ? 'bg-white text-forest shadow-xs'
                  : 'text-text-muted hover:text-text-main'
              }`}
            >
              {st.range}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Stage Detail Showcase */}
      {stages.filter(s => s.id === selectedAgeStage).map((stage) => (
        <div key={stage.id} className={`p-5 sm:p-6 rounded-3xl border ${stage.color} space-y-4`}>
          <div>
            <span className="chip-tag bg-white text-text-main border border-border-base text-[11px] font-black uppercase mb-2">
              {stage.range} Focus
            </span>
            <h4 className="text-lg sm:text-xl font-black text-text-main font-display">
              {stage.title}
            </h4>
            <p className="text-xs font-semibold text-text-muted mt-1">
              {stage.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {stage.highlights.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-white/90 border border-border-base shadow-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-text-main leading-snug">{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
