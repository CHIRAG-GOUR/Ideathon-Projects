import React, { useState } from 'react';
import { PieChart, Save, Sparkles, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { formatRupee, calculate40_20_40 } from '../../lib/utils';
import { BudgetPieAllocation } from '../common/SvgIllustrations';

export const BudgetPlanner: React.FC = () => {
  const { budgetPlan, saveBudgetPlan } = usePocketGrowStore();
  const [incomeStr, setIncomeStr] = useState(budgetPlan.monthly_income.toString());
  const [plannedNeedsStr, setPlannedNeedsStr] = useState(budgetPlan.needs_amount.toString());
  const [plannedSavingsStr, setPlannedSavingsStr] = useState(budgetPlan.savings_amount.toString());
  const [plannedWantsStr, setPlannedWantsStr] = useState(budgetPlan.wants_amount.toString());
  const [notes, setNotes] = useState(budgetPlan.notes || '');

  const parsedIncome = parseFloat(incomeStr) || 0;
  const suggested = calculate40_20_40(parsedIncome);

  const parsedNeeds = parseFloat(plannedNeedsStr) || 0;
  const parsedSavings = parseFloat(plannedSavingsStr) || 0;
  const parsedWants = parseFloat(plannedWantsStr) || 0;
  const totalAllocated = parsedNeeds + parsedSavings + parsedWants;
  const isOverBudget = totalAllocated > parsedIncome;
  const remainingUnallocated = parsedIncome - totalAllocated;

  const handleApplySuggested = () => {
    setPlannedNeedsStr(suggested.needs.toString());
    setPlannedSavingsStr(suggested.savings.toString());
    setPlannedWantsStr(suggested.wants.toString());
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedIncome <= 0) return;
    saveBudgetPlan({
      monthly_income: parsedIncome,
      needs_amount: parsedNeeds,
      savings_amount: parsedSavings,
      wants_amount: parsedWants,
      notes,
      updated_at: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="card-base p-6 sm:p-8 bg-gradient-to-br from-white via-cream-light to-lavender/30 border border-border-base flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lavender text-purple-dark text-xs font-black">
            <PieChart className="w-3.5 h-3.5" />
            <span>Interactive Budget Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-text-main font-display">
            The 40–20–40 Pocket Rule 📊
          </h2>
          <p className="text-xs sm:text-sm text-text-muted font-medium">
            PocketGrow's signature framework for balanced youth budgeting. Pay yourself first, cover essentials, and enjoy guilt-free wants!
          </p>
        </div>

        <div className="flex-shrink-0">
          <BudgetPieAllocation size={160} />
        </div>
      </div>

      {/* Suggested 40-20-40 Calculator Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Calculator Inputs & Auto-Calculated Buckets */}
        <div className="lg:col-span-6 card-base space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-text-main font-display">
                1. Monthly Income / Allowance
              </h3>
              <p className="text-xs text-text-muted">Enter what you receive from pocket money or earnings</p>
            </div>
            <button
              onClick={handleApplySuggested}
              className="btn-purple text-xs py-1.5 px-3"
            >
              <span>Auto-Fill 40•20•40</span>
            </button>
          </div>

          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xl font-black text-forest">
              ₹
            </span>
            <input
              type="number"
              min="100"
              step="50"
              value={incomeStr}
              onChange={(e) => setIncomeStr(e.target.value)}
              className="w-full pl-9 pr-4 py-3 rounded-2xl bg-cream-light border border-border-base font-black text-2xl text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* Suggested Breakdown Cards */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-text-muted">
              Suggested 40–20–40 Allocation:
            </h4>

            {/* Bucket 1: Needs (40%) */}
            <div className="p-3.5 rounded-2xl bg-forest/5 border border-forest/20 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-forest" />
                  <span className="text-xs font-black text-text-main">40% Needs</span>
                </div>
                <p className="text-[11px] text-text-muted">Transport, school notebooks, basic meals</p>
              </div>
              <span className="text-sm font-black text-forest">{formatRupee(suggested.needs)}</span>
            </div>

            {/* Bucket 2: Savings (20%) */}
            <div className="p-3.5 rounded-2xl bg-mint/50 border border-mint-border flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-mint-dark" />
                  <span className="text-xs font-black text-text-main">20% Savings (Pay Yourself First!)</span>
                </div>
                <p className="text-[11px] text-text-muted">Bicycle goal, emergency reserve, future goals</p>
              </div>
              <span className="text-sm font-black text-forest">{formatRupee(suggested.savings)}</span>
            </div>

            {/* Bucket 3: Wants (40%) */}
            <div className="p-3.5 rounded-2xl bg-lavender/40 border border-lavender-border flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple" />
                  <span className="text-xs font-black text-text-main">40% Wants</span>
                </div>
                <p className="text-[11px] text-text-muted">Games, movie outings, hobbies, snacks</p>
              </div>
              <span className="text-sm font-black text-purple-dark">{formatRupee(suggested.wants)}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Custom Monthly Plan & Save */}
        <div className="lg:col-span-6 card-base space-y-5">
          <div>
            <h3 className="text-base font-black text-text-main font-display">
              2. Your Customized Monthly Budget Plan
            </h3>
            <p className="text-xs text-text-muted">Fine-tune the amounts to fit your exact personal situation</p>
          </div>

          <form onSubmit={handleSavePlan} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-text-main mb-1">
                Planned for Needs (₹):
              </label>
              <input
                type="number"
                min="0"
                value={plannedNeedsStr}
                onChange={(e) => setPlannedNeedsStr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-bold text-text-main"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-main mb-1">
                Planned for Savings (₹):
              </label>
              <input
                type="number"
                min="0"
                value={plannedSavingsStr}
                onChange={(e) => setPlannedSavingsStr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-bold text-text-main"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-main mb-1">
                Planned for Wants (₹):
              </label>
              <input
                type="number"
                min="0"
                value={plannedWantsStr}
                onChange={(e) => setPlannedWantsStr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-bold text-text-main"
              />
            </div>

            {/* Validation Feedback */}
            <div className={`p-3 rounded-2xl text-xs font-bold flex items-center justify-between border ${
              isOverBudget
                ? 'bg-red-50 border-red-200 text-status-error'
                : 'bg-mint/40 border-mint-border text-forest'
            }`}>
              <span>Total Allocated: {formatRupee(totalAllocated)} / {formatRupee(parsedIncome)}</span>
              <span>
                {isOverBudget ? `Over budget by ${formatRupee(totalAllocated - parsedIncome)}!` : `₹${remainingUnallocated} unallocated`}
              </span>
            </div>

            <button
              type="submit"
              disabled={isOverBudget || parsedIncome <= 0}
              className={`w-full btn-forest py-3 text-xs ${
                isOverBudget ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <Save className="w-4 h-4" />
              <span>Save & Activate Monthly Budget</span>
            </button>
          </form>

          {/* Educational Note */}
          <div className="p-3 rounded-2xl bg-cream-dark/50 border border-border-base text-[11px] text-text-muted leading-relaxed">
            <p className="font-bold text-text-main mb-1">The 2 Core PocketGrow Rules:</p>
            <p>1. <strong>Pay Yourself First:</strong> Move your 20% savings the day money arrives.</p>
            <p>2. <strong>Spend Wants Guilt-Free:</strong> You can spend your 40% wants freely because your future is already funded!</p>
          </div>
        </div>
      </div>
    </div>
  );
};
