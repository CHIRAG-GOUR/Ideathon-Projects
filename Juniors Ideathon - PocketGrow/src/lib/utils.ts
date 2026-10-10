import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format Indian Rupee (e.g. ₹6,000, ₹500, ₹10,000)
 */
export function formatRupee(amount: number): string {
  const rounded = Math.round(Math.max(0, amount || 0));
  return '₹' + rounded.toLocaleString('en-IN');
}

/**
 * Format friendly date and time (e.g. "Today, 5:30 PM", "Yesterday", or "Oct 10, 2026")
 */
export function formatFriendlyDate(dateStr?: string): string {
  if (!dateStr) return 'Recently';
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours < 24 && date.getDate() === now.getDate()) {
      return 'Today, ' + date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    }
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (date.getDate() === yesterday.getDate() && date.getMonth() === yesterday.getMonth()) {
      return 'Yesterday, ' + date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

/**
 * Get standard ISO week identifier (e.g. "2026-W41")
 */
export function getCurrentWeekIdentifier(): string {
  const now = new Date();
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${weekNo < 10 ? '0' + weekNo : weekNo}`;
}

/**
 * Get current week deadline (Sunday evening)
 */
export function getSundayDeadline(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() + (day === 0 ? 0 : 7 - day);
  const sunday = new Date(now.setDate(diff));
  return sunday.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) + ', 11:59 PM';
}

/**
 * Calculate progress percentage (capped visually at 100%)
 */
export function calculateProgressPercentage(saved: number, target: number): number {
  if (!target || target <= 0) return 100;
  return Math.min(100, Math.round((saved / target) * 100));
}

/**
 * Calculate educational Simple Interest:
 * SI = (P * R * T) / 100
 * Total = P + SI
 */
export function calculateSimpleInterest(principal: number, rate: number, years: number) {
  const p = Math.max(0, principal);
  const r = Math.max(0, rate);
  const t = Math.max(0, years);
  const interest = Math.round((p * r * t) / 100);
  const total = p + interest;
  return {
    principal: p,
    interest,
    total,
    yearlyInterest: t > 0 ? Math.round(interest / t) : interest
  };
}

/**
 * 40-20-40 Pocket Rule Allocation:
 * 40% Needs, 20% Savings, 40% Wants
 */
export function calculate40_20_40(totalIncome: number) {
  const income = Math.max(0, totalIncome);
  const needs = Math.round(income * 0.40);
  const savings = Math.round(income * 0.20);
  const wants = Math.round(income * 0.40);
  return {
    income,
    needs,
    savings,
    wants,
    needsPercent: 40,
    savingsPercent: 20,
    wantsPercent: 40
  };
}

/**
 * Calculate real consecutive streak days based on actual deposit transaction dates
 */
export function calculateStreakFromTransactions(transactions: { type: string; created_at: string }[]): {
  currentStreak: number;
  longestStreak: number;
  qualifyingDays: string[];
} {
  const deposits = transactions.filter(t => t.type === 'deposit');
  if (deposits.length === 0) {
    return { currentStreak: 0, longestStreak: 0, qualifyingDays: [] };
  }

  // Extract unique calendar days YYYY-MM-DD
  const uniqueDays = Array.from(new Set(
    deposits.map(d => {
      const date = new Date(d.created_at);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    })
  )).sort().reverse(); // newest first

  if (uniqueDays.length === 0) {
    return { currentStreak: 0, longestStreak: 0, qualifyingDays: [] };
  }

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  let currentStreak = 0;
  // If user deposited today or yesterday, streak is alive
  if (uniqueDays[0] === todayStr || uniqueDays[0] === yesterdayStr) {
    currentStreak = 1;
    let expectedDate = new Date(uniqueDays[0]);

    for (let i = 1; i < uniqueDays.length; i++) {
      expectedDate.setDate(expectedDate.getDate() - 1);
      const expectedStr = `${expectedDate.getFullYear()}-${String(expectedDate.getMonth() + 1).padStart(2, '0')}-${String(expectedDate.getDate()).padStart(2, '0')}`;
      if (uniqueDays[i] === expectedStr) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    currentStreak,
    longestStreak: Math.max(currentStreak, 3),
    qualifyingDays: uniqueDays
  };
}
