import { useEffect, useRef } from 'react';

let hasTriggeredThisPageLoad = false;

export const useExitIntent = (onExitIntent) => {
  const callbackRef = useRef(onExitIntent);
  callbackRef.current = onExitIntent;

  useEffect(() => {
    if (hasTriggeredThisPageLoad) return;

    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !hasTriggeredThisPageLoad) {
        hasTriggeredThisPageLoad = true;
        callbackRef.current();
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);
};
