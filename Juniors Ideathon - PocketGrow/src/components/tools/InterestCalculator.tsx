import React, { useState } from 'react';
import { Calculator, TrendingUp, Sparkles, AlertCircle, Info } from 'lucide-react';
import { formatRupee, calculateSimpleInterest } from '../../lib/utils';

export const InterestCalculator: React.FC = () => {
  const [principalStr, setPrincipalStr] = useState('5000');
  const [rateStr, setRateStr] = useState('6.5');
  const [yearsStr, setYearsStr] = useState('3');

  const p = parseFloat(principalStr) || 0;
  const r = parseFloat(rateStr) || 0;
  const y = parseFloat(yearsStr) || 0;

  const result = calculateSimpleInterest(p, r, y);
  const principalPercent = result.total > 0 ? Math.round((p / result.total) * 100) : 100;
  const interestPercent = 100 - principalPercent;

  return (
    <div className="card-base space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-base">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-forest" />
            <h3 className="text-lg sm:text-xl font-black text-text-main font-display">
              Simple Interest Calculator for Teens 📈
            </h3>
          </div>
          <p className="text-xs text-text-muted font-medium mt-0.5">
            Formula: Simple Interest = (Principal × Rate × Years) ÷ 100
          </p>
        </div>

        <span className="chip-tag bg-sky text-sky-dark border border-sky-border text-[11px] font-bold">
          Educational Simulation
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-text-main mb-1">
              <span>Initial Savings Principal (₹):</span>
              <span className="text-forest font-black">{formatRupee(p)}</span>
            </div>
            <input
              type="number"
              min="500"
              max="100000"
              step="500"
              value={principalStr}
              onChange={(e) => setPrincipalStr(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-sm font-bold text-text-main"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-text-main mb-1">
              <span>Illustrative Annual Rate (%):</span>
              <span className="text-purple-dark font-black">{r}% per year</span>
            </div>
            <input
              type="number"
              min="1"
              max="15"
              step="0.5"
              value={rateStr}
              onChange={(e) => setRateStr(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base text-sm font-bold text-text-main"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-text-main mb-1">
              <span>Duration in Years:</span>
              <span className="text-text-main font-black">{y} Year{y > 1 ? 's' : ''}</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={yearsStr}
              onChange={(e) => setYearsStr(e.target.value)}
              className="w-full accent-forest cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-text-muted font-bold mt-1">
              <span>1 Year</span>
              <span>3 Years</span>
              <span>5 Years</span>
              <span>10 Years</span>
            </div>
          </div>
        </div>

        {/* Calculated Results */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-cream-light border border-border-base space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border-base">
            <div>
              <p className="text-[11px] font-bold text-text-muted uppercase">Total Future Value</p>
              <h4 className="text-2xl sm:text-3xl font-black text-forest font-display">
                {formatRupee(result.total)}
              </h4>
            </div>
            <span className="chip-tag bg-mint text-forest border border-mint-border text-xs">
              +{formatRupee(result.interest)} Growth
            </span>
          </div>

          {/* Visual Bar Comparison */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-text-muted">Principal vs Free Interest Growth:</span>
            <div className="w-full h-4 rounded-full bg-cream-dark flex overflow-hidden p-0.5 border border-border-base">
              <div
                className="h-full bg-forest rounded-l-full transition-all duration-500"
                style={{ width: `${principalPercent}%` }}
                title={`Principal: ${principalPercent}%`}
              />
              <div
                className="h-full bg-yellow-dark rounded-r-full transition-all duration-500"
                style={{ width: `${interestPercent}%` }}
                title={`Interest: ${interestPercent}%`}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold pt-0.5">
              <span className="text-forest">■ Principal: {formatRupee(p)}</span>
              <span className="text-yellow-dark">■ Interest Earned: {formatRupee(result.interest)}</span>
            </div>
          </div>

          {/* Educational Disclaimer */}
          <div className="p-2.5 rounded-xl bg-white border border-border-base text-[10px] text-text-muted flex items-start gap-2">
            <Info className="w-3.5 h-3.5 flex-shrink-0 text-text-muted mt-0.5" />
            <span>
              This calculator is an educational model to explain the mathematical principle of simple interest. Rates vary across institutions.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
