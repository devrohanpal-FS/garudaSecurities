import React from 'react';
import { useScroll } from '../../hooks/useScroll';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop = () => {
  const isScrolled = useScroll(300);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isScrolled) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-24 right-6 z-30 w-10 h-10 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white hover:border-brand-red flex items-center justify-center shadow-xl transition-all"
      title="Scroll to Top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
