import { useRef, useEffect, useCallback } from 'react';

/**
 * Draws one frame of a preloaded image sequence onto a full-viewport canvas,
 * scaled with "object-fit: cover" semantics.
 */
export default function FrameCanvas({ frames, frameIndex }) {
  const canvasRef = useRef(null);

  const drawFrame = useCallback((idx) => {
    const canvas = canvasRef.current;
    if (!canvas || frames.length === 0) return;

    const safeIdx = Math.max(0, Math.min(idx, frames.length - 1));
    const img = frames[safeIdx];
    if (!img || !img.complete || !img.naturalWidth) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // "cover" fit
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = w / h;
    let drawW, drawH, drawX, drawY;

    if (imgAspect > canvasAspect) {
      drawH = h;
      drawW = h * imgAspect;
      drawX = (w - drawW) / 2;
      drawY = 0;
    } else {
      drawW = w;
      drawH = w / imgAspect;
      drawX = 0;
      drawY = (h - drawH) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, [frames]);

  useEffect(() => {
    drawFrame(frameIndex);
  }, [frameIndex, drawFrame]);

  useEffect(() => {
    const onResize = () => drawFrame(frameIndex);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [frameIndex, drawFrame]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
      }}
    />
  );
}
