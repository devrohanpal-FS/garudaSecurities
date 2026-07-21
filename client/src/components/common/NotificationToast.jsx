import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const NotificationToast = () => {
  const { toastMessage } = useLeadModal();

  if (!toastMessage) return null;

  const isError = toastMessage.type === 'error';

  return (
    <div className="fixed top-24 right-4 z-50 animate-bounce">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border backdrop-blur-xl text-xs font-bold text-white font-heading ${
          isError ? 'bg-red-900/90 border-red-600' : 'bg-slate-900/95 border-emerald-500/50'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
        )}
        <span>{toastMessage.message}</span>
      </div>
    </div>
  );
};
