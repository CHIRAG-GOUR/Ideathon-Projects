import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, History } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, formatFriendlyDate } from '../../lib/utils';

export const RecentActivityList: React.FC = () => {
  const { transactions, goals } = usePocketGrowStore();
  const [filter, setFilter] = useState<'all' | 'deposit' | 'withdraw'>('all');

  const filtered = transactions.filter((tx) => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  return (
    <div className="card-base space-y-4">
      {/* Header with Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-black text-text-main font-display flex items-center gap-2">
            <span>Recent Activity Ledger</span>
            <span className="text-base">📜</span>
          </h3>
          <p className="text-[11px] font-semibold text-text-muted">
            All authentic deposits and withdrawals recorded in your vault
          </p>
        </div>

        {/* Filter Pills */}
        <div className="inline-flex p-1 rounded-xl bg-cream-dark/60 border border-border-base self-start sm:self-auto">
          {(['all', 'deposit', 'withdraw'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-black transition-all capitalize cursor-pointer ${
                filter === f
                  ? 'bg-forest text-white shadow-xs'
                  : 'text-text-muted hover:text-text-main'
              }`}
            >
              {f === 'all' ? 'All' : f === 'deposit' ? 'Saved (+)' : 'Withdrawn (-)'}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="py-6 text-center text-xs text-text-muted">
          No transactions found for this filter.
        </div>
      ) : (
        <div className="divide-y divide-border-base/70">
          {filtered.slice(0, 8).map((tx) => {
            const isDeposit = tx.type === 'deposit';
            const relatedGoal = goals.find((g) => g.id === tx.goal_id);

            return (
              <div
                key={tx.id}
                className="py-3 flex items-center justify-between gap-3 hover:bg-cream-light/60 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                      isDeposit
                        ? 'bg-mint text-forest border-mint-border'
                        : 'bg-red-50 text-status-error border-red-200'
                    }`}
                  >
                    {isDeposit ? (
                      <ArrowDownLeft className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-text-main truncate">
                      {tx.note || (isDeposit ? 'Savings contribution' : 'Withdrew savings')}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-text-muted font-medium mt-0.5">
                      <span>{formatFriendlyDate(tx.created_at)}</span>
                      {relatedGoal && (
                        <>
                          <span>•</span>
                          <span className="truncate text-forest font-bold">
                            {relatedGoal.emoji} {relatedGoal.title}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p
                    className={`text-xs sm:text-sm font-black tracking-tight ${
                      isDeposit ? 'text-forest' : 'text-status-error'
                    }`}
                  >
                    {isDeposit ? '+' : '-'} {formatRupee(tx.amount)}
                  </p>
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                      isDeposit ? 'bg-mint text-forest' : 'bg-red-50 text-status-error'
                    }`}
                  >
                    {isDeposit ? 'Added' : 'Taken'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
