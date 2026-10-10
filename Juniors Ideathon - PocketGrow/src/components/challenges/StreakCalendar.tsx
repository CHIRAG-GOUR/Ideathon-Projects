import React from 'react';
import { Flame, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';

export const StreakCalendar: React.FC = () => {
  const { currentStreak, longestStreak, qualifyingDays } = usePocketGrowStore();

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  // Create last 7 days view
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const isQualifying = qualifyingDays.includes(dateStr);
    const dayLabel = daysOfWeek[d.getDay()];
    const dateNum = d.getDate();
    return { dateStr, isQualifying, dayLabel, dateNum, isToday: i === 6 };
  });

  return (
    <div className="card-base p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-yellow-soft border border-yellow/40 flex items-center justify-center text-yellow-dark text-xl">
            🔥
          </div>
          <div>
            <h3 className="text-base font-black text-text-main font-display">
              Saving Streak Calendar
            </h3>
            <p className="text-[11px] font-semibold text-text-muted">
              Qualifying days count when you record real savings!
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xl font-black text-forest font-display">
            {currentStreak} Days
          </span>
          <p className="text-[10px] font-bold text-text-muted">
            Longest: {longestStreak} Days
          </p>
        </div>
      </div>

      {/* 7-Day Calendar Strip */}
      <div className="grid grid-cols-7 gap-2 p-3 rounded-2xl bg-cream-light border border-border-base">
        {last7Days.map((item) => (
          <div key={item.dateStr} className="flex flex-col items-center gap-1.5 text-center">
            <span className="text-[10px] font-bold text-text-muted">{item.dayLabel}</span>
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-black transition-all ${
                item.isQualifying
                  ? 'bg-forest text-white shadow-xs'
                  : item.isToday
                  ? 'bg-white border-2 border-forest text-forest'
                  : 'bg-cream-dark/50 text-text-muted border border-border-base'
              }`}
            >
              {item.isQualifying ? '✓' : item.dateNum}
            </div>
            {item.isToday && (
              <span className="text-[9px] font-black text-forest uppercase">Today</span>
            )}
          </div>
        ))}
      </div>

      {/* Friendly Motivation Message */}
      <div className="p-3 rounded-xl bg-mint/40 border border-mint-border text-xs text-forest font-semibold flex items-center gap-2">
        <Sparkles className="w-4 h-4 flex-shrink-0 text-yellow-dark" />
        <span>
          {currentStreak > 0
            ? `Awesome! You have kept the saving habit alive for ${currentStreak} consecutive days!`
            : "Record your first coin deposit today to ignite your saving streak!"}
        </span>
      </div>
    </div>
  );
};
