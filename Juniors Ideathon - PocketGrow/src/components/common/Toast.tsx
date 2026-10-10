import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = usePocketGrowStore();

  if (!toast) return null;

  const isSuccess = toast.type === 'success';
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div
        className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 ${
          isSuccess
            ? 'bg-white border-mint-border text-forest shadow-forest/10'
            : isError
            ? 'bg-white border-red-200 text-status-error shadow-red-500/10'
            : 'bg-white border-border-base text-text-main shadow-slate-900/10'
        }`}
      >
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
            isSuccess ? 'bg-mint text-forest' : isError ? 'bg-red-50 text-status-error' : 'bg-cream-dark text-purple'
          }`}
        >
          {isSuccess && <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />}
          {isError && <AlertCircle className="w-5 h-5 stroke-[2.5]" />}
          {!isSuccess && !isError && <Info className="w-5 h-5 stroke-[2.5]" />}
        </div>

        <div className="flex-1 min-w-0 pt-0.5">
          <h4 className="text-xs font-black leading-tight text-text-main font-display">
            {toast.title}
          </h4>
          <p className="text-[11px] text-text-muted font-medium mt-0.5 leading-snug">
            {toast.message}
          </p>
        </div>

        <button
          onClick={dismissToast}
          className="p-1 rounded-lg text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
