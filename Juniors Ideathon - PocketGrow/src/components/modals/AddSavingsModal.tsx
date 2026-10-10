import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Coins, AlertCircle, ShieldCheck } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { SavingsGoal } from '../../types';
import { formatRupee } from '../../lib/utils';

interface AddSavingsModalProps {
  initialGoal?: SavingsGoal | null;
  initialAmount?: number;
  initialMode?: 'deposit' | 'withdraw';
  onClose: () => void;
}

export const AddSavingsModal: React.FC<AddSavingsModalProps> = ({
  initialGoal,
  initialAmount,
  initialMode = 'deposit',
  onClose
}) => {
  const { goals, addSavings, withdrawSavings, isLockEnabled, securityPin } = usePocketGrowStore();
  const [mode, setMode] = useState<'deposit' | 'withdraw'>(initialMode);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(initialGoal?.id || (goals[0]?.id || ''));
  const [amountStr, setAmountStr] = useState<string>(initialAmount ? initialAmount.toString() : '100');
  const [note, setNote] = useState<string>('');
  const [pinInput, setPinInput] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (initialGoal) {
      setSelectedGoalId(initialGoal.id);
    } else if (goals.length > 0 && !selectedGoalId) {
      setSelectedGoalId(goals[0].id);
    }
  }, [initialGoal, goals, selectedGoalId]);

  useEffect(() => {
    if (initialAmount) {
      setAmountStr(initialAmount.toString());
    }
  }, [initialAmount]);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const quickPills = [20, 50, 100, 200, 500, 1000];
  const selectedGoal = goals.find((g) => g.id === selectedGoalId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const parsed = parseFloat(amountStr);
    if (isNaN(parsed) || parsed <= 0) {
      setErrorMessage('Please enter an amount greater than ₹0');
      return;
    }

    // If withdrawal and PIN lock is active, verify PIN
    if (mode === 'withdraw' && isLockEnabled) {
      if (pinInput !== securityPin) {
        setErrorMessage('Incorrect Security PIN. Please try again.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (mode === 'deposit') {
        const res = await addSavings(parsed, selectedGoalId, note);
        if (res.success) onClose();
        else if (res.error) setErrorMessage(res.error);
      } else {
        if (!selectedGoalId) {
          setErrorMessage('Please select a goal to withdraw from');
          setIsSubmitting(false);
          return;
        }
        const res = await withdrawSavings(parsed, selectedGoalId, note);
        if (res.success) onClose();
        else if (res.error) setErrorMessage(res.error);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Transaction failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-4xl p-6 sm:p-7 shadow-2xl border border-border-base max-h-[92vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-base">
          <div className="flex items-center gap-2.5">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl ${
              mode === 'deposit' ? 'bg-mint text-forest' : 'bg-red-50 text-status-error'
            }`}>
              {mode === 'deposit' ? '🪙' : '💸'}
            </div>
            <div>
              <h3 className="text-lg font-black text-text-main font-display">
                {mode === 'deposit' ? 'Record Savings' : 'Record Withdrawal'}
              </h3>
              <p className="text-xs text-text-muted">
                {mode === 'deposit' ? 'Save pocket money into your vault' : 'Take out money from a goal'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-cream-dark/60 border border-border-base">
          <button
            type="button"
            onClick={() => setMode('deposit')}
            className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              mode === 'deposit'
                ? 'bg-forest text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            + Add Savings (Deposit)
          </button>
          <button
            type="button"
            onClick={() => setMode('withdraw')}
            className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              mode === 'withdraw'
                ? 'bg-status-error text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            - Withdraw Money
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-status-error text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Goal Selector */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Select Goal Target:
            </label>
            <select
              value={selectedGoalId}
              onChange={(e) => setSelectedGoalId(e.target.value)}
              className="w-full p-3 rounded-2xl bg-cream-light border border-border-base text-xs font-bold text-text-main focus:outline-none focus:ring-2 focus:ring-forest cursor-pointer"
            >
              {goals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.emoji} {g.title} ({formatRupee(g.saved_amount)} / {formatRupee(g.target_amount)})
                </option>
              ))}
            </select>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Amount (₹):
            </label>
            <div className="relative">
              <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-2xl font-black ${
                mode === 'deposit' ? 'text-forest' : 'text-status-error'
              }`}>
                ₹
              </span>
              <input
                type="number"
                min="1"
                step="1"
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                placeholder="0"
                required
                className="w-full pl-9 pr-4 py-3 rounded-2xl bg-cream-light border border-border-base font-black text-2xl text-text-main focus:outline-none focus:ring-2 focus:ring-forest focus:bg-white"
              />
            </div>
          </div>

          {/* Quick Amount Pills */}
          <div>
            <span className="text-[11px] font-bold text-text-muted block mb-1.5">
              Quick Select Amounts:
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {quickPills.map((amt) => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => setAmountStr(amt.toString())}
                  className={`py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                    amountStr === amt.toString()
                      ? 'bg-forest text-white border-forest shadow-xs'
                      : 'bg-cream-light hover:bg-cream-dark border-border-base text-text-main'
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-bold text-text-main mb-1.5">
              Description / Reason (Optional):
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={mode === 'deposit' ? "e.g. Allowance, Chores, Birthday gift" : "e.g. Bought school stationery"}
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-medium text-text-main focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          {/* If withdrawal & PIN lock enabled, require PIN */}
          {mode === 'withdraw' && isLockEnabled && (
            <div className="p-3.5 rounded-2xl bg-yellow-soft/50 border border-yellow/40 space-y-2">
              <label className="block text-xs font-black text-text-main">
                Enter Security PIN to authorize withdrawal:
              </label>
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                required
                className="w-full text-center tracking-[0.5em] text-lg font-black p-2 rounded-xl bg-white border border-border-base"
              />
            </div>
          )}

          {/* Submit Actions */}
          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 py-3 text-xs sm:text-sm font-black rounded-2xl text-white transition-all cursor-pointer shadow-md ${
                mode === 'deposit'
                  ? 'bg-forest hover:bg-forest-dark shadow-forest/20'
                  : 'bg-status-error hover:bg-red-700 shadow-red-500/20'
              }`}
            >
              <span>{isSubmitting ? 'Saving...' : mode === 'deposit' ? 'Save into Goal 🪙' : 'Confirm Withdrawal 💸'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-outline py-3 px-5 text-xs font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
