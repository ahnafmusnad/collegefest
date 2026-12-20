import React, { useEffect, useRef } from 'react';


/**
 * THE DRAWN BLADE — reading progress, forged as a sword.
 *
 * A hairline of Valyrian steel is drawn along the bottom edge of the navbar
 * as the visitor travels down the page; its bright point marks how far they
 * have come. Purely decorative (aria-hidden) and compositor-only:
 * one rAF-throttled scroll handler writes a single CSS variable, and the
 * steel moves with `transform` — no React state, no re-render, no layout.
 */
export const ScrollBlade: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty('--blade', progress.toFixed(4));
      // Sheathed at the very top so the hero's navbar stays clean.
      el.classList.toggle('scroll-blade--drawn', progress > 0.004);
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="scroll-blade" aria-hidden="true">
      <span className="scroll-blade__steel">
        <span className="scroll-blade__point" />
      </span>
    </div>
  );
};


export default ScrollBlade;
