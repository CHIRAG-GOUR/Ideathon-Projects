import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertCircle, Sparkles, Calculator, ArrowRight, RotateCcw } from 'lucide-react';
import { INITIAL_NEEDS_WANTS_ITEMS } from '../../lib/curriculumData';
import { NeedsWantsItem } from '../../types';
import { formatRupee } from '../../lib/utils';
import { FriendlyPiggyBank } from '../common/SvgIllustrations';

export const NeedsVsWantsGame: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userGuess, setUserGuess] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [completedItems, setCompletedItems] = useState<string[]>([]);

  // Budget Check Mini-Tool state
  const [walletMoney, setWalletMoney] = useState('1000');
  const [plannedNeedsCost, setPlannedNeedsCost] = useState('450');
  const [desiredWantCost, setDesiredWantCost] = useState('300');

  const currentItem = INITIAL_NEEDS_WANTS_ITEMS[currentIndex];
  const isFinished = currentIndex >= INITIAL_NEEDS_WANTS_ITEMS.length;

  const handleGuess = (isNeedGuess: boolean) => {
    setUserGuess(isNeedGuess);
    const correct = isNeedGuess === currentItem.isNeed;
    if (correct && !completedItems.includes(currentItem.id)) {
      setScore(prev => prev + 1);
      setCompletedItems(prev => [...prev, currentItem.id]);
    }
  };

  const handleNext = () => {
    setUserGuess(null);
    setCurrentIndex(prev => prev + 1);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setUserGuess(null);
    setScore(0);
    setCompletedItems([]);
  };

  // Budget Check calculation
  const parsedWallet = parseFloat(walletMoney) || 0;
  const parsedNeedsCost = parseFloat(plannedNeedsCost) || 0;
  const parsedWantCost = parseFloat(desiredWantCost) || 0;
  const remainingAfterNeeds = parsedWallet - parsedNeedsCost;
  const canAffordWant = remainingAfterNeeds >= parsedWantCost;
  const remainingFinal = remainingAfterNeeds - parsedWantCost;

  return (
    <div className="space-y-8">
      {/* 3 Golden Questions Header */}
      <div className="card-base p-6 sm:p-8 bg-gradient-to-br from-white via-cream-light to-mint/30 border border-border-base space-y-4">
        <div className="space-y-1">
          <span className="chip-tag bg-mint text-forest border border-mint-border text-xs">
            Decision Framework
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-text-main font-display">
            The Money Superpower: Needs vs. Wants 🦸
          </h2>
          <p className="text-xs sm:text-sm text-text-muted font-medium">
            Before spending your hard-earned pocket money on anything, pause and ask the 3 Golden Questions:
          </p>
        </div>

        {/* The 3 Golden Questions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white border border-border-base shadow-xs space-y-1">
            <span className="text-xl">🤔</span>
            <h4 className="text-xs font-black text-text-main">1. Is it a Want or a Need?</h4>
            <p className="text-[11px] text-text-muted">Is it vital for health, study, and survival, or is it a fun bonus?</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-border-base shadow-xs space-y-1">
            <span className="text-xl">👥</span>
            <h4 className="text-xs font-black text-text-main">2. Am I Being Pressured?</h4>
            <p className="text-[11px] text-text-muted">Do I genuinely want this, or am I buying it just to impress friends?</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-border-base shadow-xs space-y-1">
            <span className="text-xl">👛</span>
            <h4 className="text-xs font-black text-text-main">3. Does it Fit My Budget?</h4>
            <p className="text-[11px] text-text-muted">Can I pay for this now without sacrificing essential needs and goals?</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Decision Flashcard Game (7 Cols) */}
        <div className="lg:col-span-7 card-base space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-text-main font-display">
                Needs vs Wants Detective Challenge
              </h3>
              <p className="text-xs text-text-muted">Classify each real item and learn the reason why</p>
            </div>
            <span className="chip-tag bg-forest text-white text-xs font-black">
              Score: {score} / {INITIAL_NEEDS_WANTS_ITEMS.length}
            </span>
          </div>

          {!isFinished ? (
            <div className="p-6 rounded-3xl bg-cream-light border border-border-base text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white mx-auto flex items-center justify-center text-3xl shadow-xs border border-border-base">
                {currentItem.emoji}
              </div>

              <div>
                <h4 className="text-lg font-black text-text-main">
                  {currentItem.name}
                </h4>
                <p className="text-xs font-bold text-forest mt-0.5">
                  Typical Cost: {formatRupee(currentItem.cost)}
                </p>
                <span className="inline-block mt-1 text-[10px] font-bold text-text-muted bg-white px-2.5 py-0.5 rounded-full border border-border-base">
                  Target Audience: {currentItem.ageAppropriate}
                </span>
              </div>

              {userGuess === null ? (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => handleGuess(true)}
                    className="flex-1 btn-forest py-3 text-xs"
                  >
                    <span>It's a NEED 🟢</span>
                  </button>

                  <button
                    onClick={() => handleGuess(false)}
                    className="flex-1 btn-purple py-3 text-xs"
                  >
                    <span>It's a WANT 🟣</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <div className={`p-4 rounded-2xl border text-xs font-medium text-left ${
                    userGuess === currentItem.isNeed
                      ? 'bg-mint border-mint-border text-forest'
                      : 'bg-red-50 border-red-200 text-status-error'
                  }`}>
                    <div className="flex items-center gap-1.5 font-black text-sm mb-1">
                      {userGuess === currentItem.isNeed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Spot on! It's a {currentItem.isNeed ? 'NEED' : 'WANT'}!</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-4 h-4" />
                          <span>Actually, this is classified as a {currentItem.isNeed ? 'NEED' : 'WANT'}!</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed">{currentItem.explanation}</p>
                  </div>

                  <button
                    onClick={handleNext}
                    className="btn-forest w-full py-2.5 text-xs"
                  >
                    <span>Next Item ({currentIndex + 1}/{INITIAL_NEEDS_WANTS_ITEMS.length})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-mint/30 border border-mint-border text-center space-y-3">
              <span className="text-4xl">🎉</span>
              <h4 className="text-xl font-black text-forest">Challenge Complete!</h4>
              <p className="text-xs text-text-muted">
                You scored {score} out of {INITIAL_NEEDS_WANTS_ITEMS.length}! You now have the Money Superpower.
              </p>
              <button onClick={handleRestart} className="btn-forest text-xs py-2 px-4">
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Play Again</span>
              </button>
            </div>
          )}
        </div>

        {/* Budget Check Tool (5 Cols) */}
        <div className="lg:col-span-5 card-base space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-forest" />
              <h3 className="text-base font-black text-text-main font-display">
                Quick Budget Check Tool
              </h3>
            </div>
            <p className="text-xs text-text-muted">Can I afford this want right now?</p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-text-main block mb-1">Available Pocket Money (₹):</label>
              <input
                type="number"
                value={walletMoney}
                onChange={(e) => setWalletMoney(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base font-bold text-text-main"
              />
            </div>

            <div>
              <label className="font-bold text-text-main block mb-1">Essential Needs to Pay (₹):</label>
              <input
                type="number"
                value={plannedNeedsCost}
                onChange={(e) => setPlannedNeedsCost(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base font-bold text-text-main"
              />
            </div>

            <div>
              <label className="font-bold text-text-main block mb-1">Desired Want Cost (₹):</label>
              <input
                type="number"
                value={desiredWantCost}
                onChange={(e) => setDesiredWantCost(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-cream-light border border-border-base font-bold text-text-main"
              />
            </div>
          </div>

          {/* Result Box */}
          <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
            canAffordWant ? 'bg-mint/40 border-mint-border text-forest' : 'bg-red-50 border-red-200 text-status-error'
          }`}>
            <p className="font-black text-sm">
              {canAffordWant ? '✅ Yes, You Can Afford It!' : '❌ Wait! Needs First!'}
            </p>
            <p className="text-[11px] leading-relaxed">
              After covering essentials ({formatRupee(parsedNeedsCost)}), you have {formatRupee(remainingAfterNeeds)} left.
              {canAffordWant ? (
                ` You can safely buy the want and still have ${formatRupee(remainingFinal)} buffer!`
              ) : (
                ` Buying this want would leave you in debt by ${formatRupee(Math.abs(remainingFinal))}!`
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
