import { useState, useEffect } from 'react';

export const useCounter = (end, duration = 2000, startNow = true) => {
  // Initialize at final value so SSR/SSG pre-rendered HTML and client hydration match cleanly
  const [count, setCount] = useState(end);

  useEffect(() => {
    if (!startNow) return;
    setCount(end);
  }, [end, duration, startNow]);

  return count;
};
