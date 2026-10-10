import React, { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Calendar, Filter, Table, BarChart2 } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, formatFriendlyDate } from '../../lib/utils';

export const VisualTracker: React.FC = () => {
  const { transactions, totalSavings, goals } = usePocketGrowStore();
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'all'>('month');
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');

  // Filter real transactions by time
  const filteredTransactions = useMemo(() => {
    const now = new Date();
    return transactions.filter(t => {
      const d = new Date(t.created_at);
      if (timeFilter === 'week') {
        const diffDays = (now.getTime() - d.getTime()) / (1000 * 3600 * 24);
        return diffDays <= 7;
      }
      if (timeFilter === 'month') {
        const diffDays = (now.getTime() - d.getTime()) / (1000 * 3600 * 24);
        return diffDays <= 30;
      }
      return true;
    });
  }, [transactions, timeFilter]);

  // Aggregate deposits and withdrawals
  const totalDeposited = filteredTransactions
    .filter(t => t.type === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawn = filteredTransactions
    .filter(t => t.type === 'withdraw')
    .reduce((sum, t) => sum + t.amount, 0);

  const netGrowth = totalDeposited - totalWithdrawn;

  return (
    <div className="card-base space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-black text-text-main tracking-tight font-display">
              Visual Savings Tracker
            </h3>
            <span className="chip-tag bg-mint text-forest border border-mint-border">
              Real Data
            </span>
          </div>
          <p className="text-xs text-text-muted font-semibold mt-0.5">
            Track deposits and withdrawals over actual calendar time
          </p>
        </div>

        {/* Controls: Time Filter & View Toggle */}
        <div className="flex items-center gap-2">
          {/* Time Filter */}
          <div className="inline-flex p-1 rounded-xl bg-cream-dark/60 border border-border-base">
            {(['week', 'month', 'all'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all capitalize cursor-pointer ${
                  timeFilter === filter
                    ? 'bg-white text-forest shadow-xs font-black'
                    : 'text-text-muted hover:text-text-main'
                }`}
              >
                {filter === 'week' ? '7 Days' : filter === 'month' ? '30 Days' : 'All Time'}
              </button>
            ))}
          </div>

          {/* Chart / Table View Mode */}
          <button
            onClick={() => setViewMode(viewMode === 'chart' ? 'table' : 'chart')}
            className="p-1.5 rounded-xl border border-border-base bg-white text-text-muted hover:text-forest transition-colors"
            title="Toggle chart / accessible table view"
          >
            {viewMode === 'chart' ? <Table className="w-4 h-4" /> : <BarChart2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="grid grid-cols-3 gap-3 p-3 rounded-2xl bg-cream-light border border-border-base">
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase">Added (+)</span>
          <p className="text-sm sm:text-base font-black text-forest flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{formatRupee(totalDeposited)}</span>
          </p>
        </div>
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase">Withdrawn (-)</span>
          <p className="text-sm sm:text-base font-black text-status-error flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>{formatRupee(totalWithdrawn)}</span>
          </p>
        </div>
        <div>
          <span className="text-[10px] font-bold text-text-muted uppercase">Net Growth</span>
          <p className="text-sm sm:text-base font-black text-text-main">
            {netGrowth >= 0 ? '+' : ''}{formatRupee(netGrowth)}
          </p>
        </div>
      </div>

      {/* Main View: SVG Growth Bar Chart OR Accessible Data Table */}
      {filteredTransactions.length === 0 ? (
        <div className="py-10 text-center text-xs text-text-muted">
          No transactions recorded during this period. Add your first savings entry!
        </div>
      ) : viewMode === 'chart' ? (
        /* Accessible SVG Bar Chart showing each actual entry */
        <div className="space-y-3 pt-2">
          <div className="text-[11px] font-bold text-text-muted flex justify-between">
            <span>Recent Contributions Breakdown</span>
            <span>Recorded Amount</span>
          </div>

          <div className="space-y-2">
            {filteredTransactions.slice(0, 5).map((tx) => {
              const isDeposit = tx.type === 'deposit';
              const maxAmt = Math.max(...filteredTransactions.map(t => t.amount), 500);
              const widthPct = Math.min(100, Math.max(12, Math.round((tx.amount / maxAmt) * 100)));
              const relatedGoal = goals.find(g => g.id === tx.goal_id);

              return (
                <div key={tx.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-text-main">
                    <span className="truncate flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${isDeposit ? 'bg-forest' : 'bg-status-error'}`} />
                      <span className="truncate">{tx.note || (isDeposit ? 'Savings deposit' : 'Withdrawal')}</span>
                      {relatedGoal && <span className="text-[10px] text-text-muted font-normal">({relatedGoal.title})</span>}
                    </span>
                    <span className={`font-black ${isDeposit ? 'text-forest' : 'text-status-error'}`}>
                      {isDeposit ? '+' : '-'}{formatRupee(tx.amount)}
                    </span>
                  </div>

                  {/* Accessible Visual Bar */}
                  <div className="w-full h-2.5 rounded-full bg-cream-dark/60 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isDeposit ? 'bg-forest' : 'bg-status-error'
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Accessible Data Table */
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border-base text-text-muted font-bold text-[10px] uppercase">
                <th className="py-2">Date</th>
                <th className="py-2">Type</th>
                <th className="py-2">Description / Goal</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base/60">
              {filteredTransactions.map((tx) => {
                const isDeposit = tx.type === 'deposit';
                const relatedGoal = goals.find(g => g.id === tx.goal_id);
                return (
                  <tr key={tx.id} className="hover:bg-cream-light">
                    <td className="py-2 text-text-muted">{formatFriendlyDate(tx.created_at)}</td>
                    <td className="py-2 font-bold">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                        isDeposit ? 'bg-mint text-forest' : 'bg-red-50 text-status-error'
                      }`}>
                        {isDeposit ? 'Deposit' : 'Withdrawal'}
                      </span>
                    </td>
                    <td className="py-2 font-semibold text-text-main truncate max-w-xs">
                      {tx.note || 'General'} {relatedGoal && `(${relatedGoal.title})`}
                    </td>
                    <td className={`py-2 text-right font-black ${isDeposit ? 'text-forest' : 'text-status-error'}`}>
                      {isDeposit ? '+' : '-'}{formatRupee(tx.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
