import { useEffect } from 'react';

export const useExitIntent = (onExitIntent) => {
  useEffect(() => {
    let triggered = false;

    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !triggered) {
        triggered = true;
        onExitIntent();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [onExitIntent]);
};
