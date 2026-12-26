import { useRef, useEffect, useCallback, useState } from 'react';

/* ── Volume targets per stage ── */
const STAGE_VOLUMES = {
  HERO:  0.30,
  SEQ1:  0.28,
  SEQ2:  0.32,
  VIDEO: 0.45,
  FINAL: 0.55,
};

const FADE_STEP        = 0.01; // volume change per tick
const FADE_INTERVAL    = 25;   // ms between ticks
const SFX_VOLUME       = 0.35;
const FADEOUT_DURATION = 2500; // ms for final fadeout

const AUDIO = {
  background: '/audio/main.mp3',
  scan:       '/audio/scan.mp3',
  success:    '/audio/success.mp3',
};

/**
 * Manages background music with stage-based volume curves,
 * plus one-shot SFX for the scan & success moments.
 *
 * Audio is unlocked on the first click/touch/keydown (browser autoplay policy).
 *
 * @param {string}  stage     Current intro stage
 * @param {boolean} allLoaded Whether all intro assets have loaded
 * @returns {{ muted: boolean, toggleMute: () => void, audioReady: boolean }}
 */
export function useAudioEngine(stage, allLoaded) {
  const bgRef       = useRef(null);
  const scanRef     = useRef(null);
  const successRef  = useRef(null);
  const fadeTimer   = useRef(null);
  const targetVol   = useRef(0.30);
  const prevStage   = useRef('HERO');
  const fadeoutDone = useRef(false);

  const [audioReady, setAudioReady] = useState(false);
  const [muted, setMuted]           = useState(false);

  /* ── Create audio elements once ── */
  useEffect(() => {
    const bg = new Audio(AUDIO.background);
    bg.loop    = true;
    bg.volume  = 0;
    bg.preload = 'auto';
    bgRef.current = bg;

    const scan = new Audio(AUDIO.scan);
    scan.preload = 'auto';
    scan.volume  = SFX_VOLUME;
    scanRef.current = scan;

    const success = new Audio(AUDIO.success);
    success.preload = 'auto';
    success.volume  = SFX_VOLUME;
    successRef.current = success;

    return () => {
      bg.pause(); bg.src = '';
      scan.src = '';
      success.src = '';
      if (fadeTimer.current) clearInterval(fadeTimer.current);
    };
  }, []);

  /* ── Smooth volume fade ── */
  const fadeTo = useCallback((target, duration) => {
    const bg = bgRef.current;
    if (!bg || muted) return;

    targetVol.current = target;
    if (fadeTimer.current) clearInterval(fadeTimer.current);

    const step = duration
      ? Math.abs(bg.volume - target) / (duration / FADE_INTERVAL)
      : FADE_STEP;

    fadeTimer.current = setInterval(() => {
      if (!bgRef.current) return;
      const diff = targetVol.current - bgRef.current.volume;
      if (Math.abs(diff) < step + 0.001) {
        bgRef.current.volume = Math.max(0, targetVol.current);
        if (fadeTimer.current) clearInterval(fadeTimer.current);
        return;
      }
      bgRef.current.volume = Math.max(0, Math.min(1,
        bgRef.current.volume + (diff > 0 ? step : -step)
      ));
    }, FADE_INTERVAL);
  }, [muted]);

  /* ── Unlock audio on first interaction (browser autoplay policy) ── */
  useEffect(() => {
    if (!allLoaded || audioReady) return;

    function unlockAudio() {
      const bg = bgRef.current;
      if (!bg) return;

      // Start silent, then fade in
      bg.volume = 0;
      bg.play()
        ?.then(() => {
          setAudioReady(true);
          fadeTo(STAGE_VOLUMES[prevStage.current]);
        })
        .catch(() => {
          // Blocked by the browser — retry on the next interaction
        });
    }

    const events = ['click', 'touchstart', 'keydown'];
    events.forEach(e => window.addEventListener(e, unlockAudio, { passive: true }));

    return () => {
      events.forEach(e => window.removeEventListener(e, unlockAudio));
    };
  }, [allLoaded, audioReady, fadeTo]);

  /* ── Mute toggle ── */
  const toggleMute = useCallback(() => {
    setMuted(prev => {
      const next = !prev;
      const bg = bgRef.current;
      if (bg) {
        if (next) {
          bg.volume = 0;
          if (fadeTimer.current) clearInterval(fadeTimer.current);
        } else {
          fadeTo(STAGE_VOLUMES[prevStage.current]);
        }
      }
      return next;
    });
  }, [fadeTo]);

  /* ── React to stage changes ── */
  useEffect(() => {
    if (!audioReady || muted) return;

    const vol = STAGE_VOLUMES[stage];

    // At FINAL: boost briefly, then fade out
    if (stage === 'FINAL' && !fadeoutDone.current) {
      fadeoutDone.current = true;
      fadeTo(vol);
      setTimeout(() => fadeTo(0, FADEOUT_DURATION), 1500);
    } else if (stage !== 'FINAL') {
      fadeoutDone.current = false;
      fadeTo(vol);
    }

    // Scan sound when entering the video stage
    if (stage === 'VIDEO' && prevStage.current !== 'VIDEO') {
      const scan = scanRef.current;
      if (scan) {
        scan.volume = SFX_VOLUME;
        scan.currentTime = 0;
        scan.play().catch(() => {});
      }
    }

    // Success chime on the final screen
    if (stage === 'FINAL' && prevStage.current !== 'FINAL') {
      const success = successRef.current;
      if (success) {
        success.volume = SFX_VOLUME;
        success.currentTime = 0;
        success.play().catch(() => {});
      }
    }

    prevStage.current = stage;
  }, [stage, audioReady, muted, fadeTo]);

  /* ── When scrolling back from FINAL, resume music ── */
  useEffect(() => {
    if (!audioReady || muted) return;
    if (stage !== 'FINAL' && fadeoutDone.current) {
      fadeoutDone.current = false;
      fadeTo(STAGE_VOLUMES[stage]);
    }
  }, [stage, audioReady, muted, fadeTo]);

  return { muted, toggleMute, audioReady };
}
