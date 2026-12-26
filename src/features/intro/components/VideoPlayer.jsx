import { useRef, useEffect, useState, useCallback } from 'react';

/**
 * Plays a list of videos back-to-back, full viewport (object-fit: cover).
 * Calls `onComplete` once after the last video ends.
 */
export default function VideoPlayer({ videos, playing, onComplete, className = '' }) {
  const videoRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasCompletedRef = useRef(false);

  const handleEnded = useCallback(() => {
    if (currentIndex < videos.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete();
    }
  }, [currentIndex, videos.length, onComplete]);

  // Play / pause based on the `playing` prop
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.play().catch(() => {
        // Autoplay blocked — retry muted
        video.muted = true;
        video.play().catch(() => {});
      });
    } else {
      video.pause();
    }
  }, [playing, currentIndex]);

  // Reset when playback stops
  useEffect(() => {
    if (!playing) {
      setCurrentIndex(0);
      hasCompletedRef.current = false;
    }
  }, [playing]);

  // Keep the last video mounted for the render right after completion.
  // eslint-disable-next-line react-hooks/refs -- intentional: read synchronously during the completion render
  if (!playing && !hasCompletedRef.current) return null;

  return (
    <video
      ref={videoRef}
      key={videos[currentIndex]}
      src={videos[currentIndex]}
      muted
      playsInline
      onEnded={handleEnded}
      className={`fixed inset-0 w-full h-full object-cover ${className}`}
      style={{ zIndex: 2 }}
    />
  );
}
