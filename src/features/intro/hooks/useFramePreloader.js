import { useState, useEffect, useRef } from 'react';

const pad = (n) => n.toString().padStart(3, '0');

/**
 * Preloads a numbered JPEG frame sequence (`ezgif-frame-001.jpg` …) in chunks.
 *
 * @param {string} basePath   Public folder containing the frames
 * @param {number} frameCount Number of frames in the sequence
 * @param {number} chunkSize  How many frames to request in parallel
 * @returns {{ frames: HTMLImageElement[], loaded: boolean, progress: number }}
 */
export function useFramePreloader(basePath, frameCount, chunkSize = 30) {
  const [result, setResult] = useState({
    frames: [],
    loaded: false,
    progress: 0,
  });
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const allFrames = new Array(frameCount);
    let completed = 0;

    function loadSingleFrame(index) {
      return new Promise((resolve) => {
        const img = new Image();
        const done = () => {
          // Store the image even on error so the array is never sparse
          allFrames[index] = img;
          completed++;
          setResult(prev => ({ ...prev, progress: completed / frameCount }));
          resolve();
        };
        img.onload = done;
        img.onerror = done;
        img.src = `${basePath}/ezgif-frame-${pad(index + 1)}.jpg`;
      });
    }

    async function loadAll() {
      for (let start = 0; start < frameCount; start += chunkSize) {
        const end = Math.min(start + chunkSize, frameCount);
        const batch = [];
        for (let i = start; i < end; i++) {
          batch.push(loadSingleFrame(i));
        }
        await Promise.all(batch);
      }
      setResult({ frames: [...allFrames], loaded: true, progress: 1 });
    }

    loadAll();
  }, [basePath, frameCount, chunkSize]);

  return result;
}
