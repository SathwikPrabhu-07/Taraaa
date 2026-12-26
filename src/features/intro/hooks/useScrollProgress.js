import { useState, useEffect, useRef } from 'react';

/**
 * Scroll ranges (as a fraction of total page scroll) for each intro stage.
 * Stages: HERO → SEQ1 → SEQ2 → VIDEO → FINAL
 */
export const STAGE_BOUNDS = {
  HERO:  { start: 0.00, end: 0.05 },
  SEQ1:  { start: 0.05, end: 0.40 },
  SEQ2:  { start: 0.40, end: 0.70 },
  VIDEO: { start: 0.70, end: 0.85 },
  FINAL: { start: 0.85, end: 1.00 },
};

function getStageInfo(progress) {
  for (const [key, bounds] of Object.entries(STAGE_BOUNDS)) {
    if (progress >= bounds.start && progress < bounds.end) {
      const sp = (progress - bounds.start) / (bounds.end - bounds.start);
      return { stage: key, stageProgress: Math.min(1, Math.max(0, sp)) };
    }
  }
  return { stage: 'FINAL', stageProgress: 1 };
}

/**
 * Tracks window scroll and maps it to the current intro stage.
 * @returns {{ progress: number, stage: string, stageProgress: number }}
 */
export function useScrollProgress() {
  const [state, setState] = useState({
    progress: 0,
    stage: 'HERO',
    stageProgress: 0,
  });

  const rafId = useRef(0);

  useEffect(() => {
    function onScroll() {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 0) return;

        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
        const { stage, stageProgress } = getStageInfo(progress);
        setState({ progress, stage, stageProgress });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return state;
}
