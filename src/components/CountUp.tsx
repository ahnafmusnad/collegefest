import React, { useEffect, useRef, useState } from 'react';
import { watchVisibility } from '../lib/visibility';

interface CountUpProps {
  end: number;
  duration?: number;
  delay?: number;
  format?: (value: number) => string;
  className?: string;
  startOnView?: boolean;
}

export const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 1800,
  delay = 0,
  format,
  className = '',
  startOnView = true
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [target] = useState(end);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const el = ref.current;
    if (!el) return;

    const start = () => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime - delay;
        const progress = Math.min(Math.max(elapsed / duration, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setValue(Math.round(eased * target));
        if (progress < 1) rafId = requestAnimationFrame(tick);
        else setSettled(true);
      };
      rafId = requestAnimationFrame(tick);
    };

    if (!startOnView) {
      timeoutId = setTimeout(start, delay);
      return () => {
        if (timeoutId) clearTimeout(timeoutId);
        cancelAnimationFrame(rafId);
      };
    }

    // Count up when the number scrolls into view. `watchVisibility` also
    // covers WebViews without a working IntersectionObserver, where the old
    // code left the counter stuck on 0.
    const stopWatching = watchVisibility(el, { threshold: 0.4 }, start);
    return () => {
      stopWatching();
      cancelAnimationFrame(rafId);
    };
  }, [target, duration, delay, startOnView]);

  const display = settled ? end : value;

  return (
    <span ref={ref} className={className}>
      {format ? format(display) : display}
    </span>
  );
};
