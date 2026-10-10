import React, { useState } from 'react';
import { X, ShieldCheck, Lock, Unlock, AlertCircle, Key } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { SecurityShieldLock } from '../common/SvgIllustrations';

interface SecurityLockModalProps {
  onClose: () => void;
}

export const SecurityLockModal: React.FC<SecurityLockModalProps> = ({ onClose }) => {
  const { securityPin, setPin, isLockEnabled, showToast } = usePocketGrowStore();
  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSetPin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (pinInput.length !== 4 || !/^\d+$/.test(pinInput)) {
      setErrorMsg('PIN must be a 4-digit numeric code (e.g. 1234)');
      return;
    }

    if (pinInput !== confirmPinInput) {
      setErrorMsg('PINs do not match. Please re-enter.');
      return;
    }

    setPin(pinInput);
    onClose();
  };

  const handleDisablePin = () => {
    setPin(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-4xl p-6 sm:p-7 shadow-2xl border border-border-base space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border-base">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-forest/10 border border-forest/20 flex items-center justify-center text-forest">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-text-main font-display">
                Account Security & PIN Lock
              </h3>
              <p className="text-xs text-text-muted">Parental and youth withdrawal protection</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center py-1">
          <SecurityShieldLock size={100} className="mx-auto" />
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-status-error text-xs font-bold flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {isLockEnabled ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-mint/40 border border-mint-border text-center space-y-1">
              <span className="text-2xl">🔒</span>
              <p className="text-xs font-black text-forest">PIN Protection is Currently Active</p>
              <p className="text-[11px] text-text-muted">
                Your savings goals and withdrawals are guarded by a 4-digit secret PIN.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleDisablePin}
                className="flex-1 btn-outline py-2.5 text-xs text-status-error border-red-200 hover:bg-red-50"
              >
                <Unlock className="w-4 h-4" />
                <span>Disable PIN Lock</span>
              </button>
              <button
                onClick={onClose}
                className="btn-forest py-2.5 px-6 text-xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSetPin} className="space-y-4">
            <p className="text-xs text-text-muted font-medium">
              Create a 4-digit PIN to prevent accidental withdrawals and lock your savings targets.
            </p>

            <div>
              <label className="block text-xs font-bold text-text-main mb-1">
                Enter 4-Digit PIN:
              </label>
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                required
                className="w-full text-center tracking-[0.5em] text-xl font-black p-3 rounded-xl bg-cream-light border border-border-base focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-main mb-1">
                Confirm 4-Digit PIN:
              </label>
              <input
                type="password"
                maxLength={4}
                value={confirmPinInput}
                onChange={(e) => setConfirmPinInput(e.target.value)}
                placeholder="••••"
                required
                className="w-full text-center tracking-[0.5em] text-xl font-black p-3 rounded-xl bg-cream-light border border-border-base focus:outline-none focus:ring-2 focus:ring-forest"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button type="submit" className="flex-1 btn-forest py-3 text-xs">
                <Lock className="w-4 h-4" />
                <span>Set & Activate Security PIN</span>
              </button>
              <button type="button" onClick={onClose} className="btn-outline py-3 px-4 text-xs">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
