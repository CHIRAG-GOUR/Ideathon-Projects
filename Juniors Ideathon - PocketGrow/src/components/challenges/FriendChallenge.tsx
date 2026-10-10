import React, { useState } from 'react';
import { Users, ShieldCheck, Share2, Copy, Check, Sparkles, AlertCircle } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';

export const FriendChallenge: React.FC = () => {
  const { friendChallenge, toggleFriendChallenge, showToast } = usePocketGrowStore();
  const [copied, setCopied] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(friendChallenge.code);
    setCopied(true);
    showToast('Code Copied! 📋', 'Share with your study buddy or friend.', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCodeInput.trim()) return;
    showToast('Joined Partner Quest! 🤝', `Connected with friend using code ${joinCodeInput.trim()}`, 'success');
    setJoinCodeInput('');
  };

  return (
    <div className="card-base p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-lavender text-purple-dark flex items-center justify-center text-xl">
            🤝
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-text-main font-display">
              Safe Friend Habit Challenge
            </h3>
            <p className="text-xs text-text-muted font-medium">
              Motivate each other without ever exposing your private rupee balances
            </p>
          </div>
        </div>

        <span className="chip-tag bg-forest/10 text-forest border border-forest/20 text-xs font-black">
          Privacy Protected 🔒
        </span>
      </div>

      {/* Strict Privacy & Safety Notice */}
      <div className="p-3 rounded-2xl bg-mint/40 border border-mint-border text-xs text-forest flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5 text-forest" />
        <span className="leading-relaxed">
          <strong>Youth Privacy Guarantee:</strong> Your actual account balance and personal transactions are 100% private. Only mission completion percentages are shown to your partner.
        </span>
      </div>

      {/* Active Challenge Card */}
      {friendChallenge.is_active ? (
        <div className="p-5 rounded-3xl bg-cream-light border border-border-base space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="chip-tag bg-purple text-white text-[10px] font-black uppercase">
                Active Quest
              </span>
              <h4 className="text-base font-black text-text-main mt-1">
                {friendChallenge.title}
              </h4>
              <p className="text-xs text-text-muted mt-0.5">
                {friendChallenge.target_description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-text-muted">Invite Code:</span>
              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1 rounded-xl bg-white border border-border-base font-mono text-xs font-black text-forest hover:bg-cream-dark transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>{friendChallenge.code}</span>
                {copied ? <Check className="w-3 h-3 text-forest" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          </div>

          {/* Progress Comparison (Percentage ONLY) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* My Progress */}
            <div className="p-3.5 rounded-2xl bg-white border border-border-base space-y-2">
              <div className="flex justify-between text-xs font-black">
                <span className="text-forest">Your Progress</span>
                <span className="text-forest">{friendChallenge.my_progress_percent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-cream-dark overflow-hidden">
                <div
                  className="h-full rounded-full bg-forest transition-all"
                  style={{ width: `${friendChallenge.my_progress_percent}%` }}
                />
              </div>
              <p className="text-[10px] text-text-muted font-bold">4 of 7 days completed</p>
            </div>

            {/* Friend Progress */}
            <div className="p-3.5 rounded-2xl bg-white border border-border-base space-y-2">
              <div className="flex justify-between text-xs font-black">
                <span className="text-purple-dark">{friendChallenge.partner_name}</span>
                <span className="text-purple-dark">{friendChallenge.partner_progress_percent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-cream-dark overflow-hidden">
                <div
                  className="h-full rounded-full bg-purple transition-all"
                  style={{ width: `${friendChallenge.partner_progress_percent}%` }}
                />
              </div>
              <p className="text-[10px] text-text-muted font-bold">5 of 7 days completed</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-3xl bg-cream-light border border-border-base text-center space-y-3">
          <p className="text-xs text-text-muted">No active partner challenge currently.</p>
          <button onClick={toggleFriendChallenge} className="btn-forest text-xs py-2 px-4">
            Start a New Partner Quest
          </button>
        </div>
      )}

      {/* Join with a Code Form */}
      <form onSubmit={handleJoin} className="flex items-center gap-2 pt-2 border-t border-border-base">
        <input
          type="text"
          placeholder="Enter a friend's quest invite code (e.g. GROW-789)"
          value={joinCodeInput}
          onChange={(e) => setJoinCodeInput(e.target.value)}
          className="flex-1 p-2.5 rounded-xl bg-cream-light border border-border-base text-xs font-bold text-text-main"
        />
        <button type="submit" className="btn-forest text-xs py-2.5 px-4">
          Connect Quest
        </button>
      </form>
    </div>
  );
};
