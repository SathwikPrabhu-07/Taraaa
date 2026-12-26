import { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../features/intro/components/Header';
import HeroOverlay from '../features/intro/components/HeroOverlay';
import FrameCanvas from '../features/intro/components/FrameCanvas';
import VideoPlayer from '../features/intro/components/VideoPlayer';
import FinalOverlay from '../features/intro/components/FinalOverlay';
import LoadingScreen from '../features/intro/components/LoadingScreen';
import AudioToggle from '../features/intro/components/AudioToggle';
import { useScrollProgress } from '../features/intro/hooks/useScrollProgress';
import { useFramePreloader } from '../features/intro/hooks/useFramePreloader';
import { useAudioEngine } from '../features/intro/hooks/useAudioEngine';
import '../features/intro/intro.css';

const FRAME_COUNT = 240;

const VIDEO_SOURCES = [
  '/intro/sequence-3.mp4',
  '/intro/sequence-4.mp4',
  '/intro/sequence-5.mp4',
];

export default function IntroPage() {
  const navigate = useNavigate();

  /* ---- Preload both frame sequences ---- */
  const seq1 = useFramePreloader('/intro/sequence-1', FRAME_COUNT, 30);
  const seq2 = useFramePreloader('/intro/sequence-2', FRAME_COUNT, 30);

  const totalLoadProgress = (seq1.progress + seq2.progress) / 2;
  const allLoaded = seq1.loaded && seq2.loaded;

  /* ---- Scroll tracking ---- */
  const { stage, stageProgress } = useScrollProgress();

  /* ---- Audio engine ---- */
  const { muted, toggleMute } = useAudioEngine(stage, allLoaded);

  /* ---- Video completion state ---- */
  const [videoComplete, setVideoComplete] = useState(false);
  const handleVideoComplete = useCallback(() => setVideoComplete(true), []);

  /* ---- Navigate to home ---- */
  const handleGetStarted = useCallback(() => {
    localStorage.setItem('tara_intro_seen', 'true');
    navigate('/home');
  }, [navigate]);

  /* ---- Compute frame indices ---- */
  const seq1FrameIndex = useMemo(() => {
    if (stage === 'HERO') return 0;
    if (stage === 'SEQ1') return Math.floor(stageProgress * (FRAME_COUNT - 1));
    return FRAME_COUNT - 1;
  }, [stage, stageProgress]);

  const seq2FrameIndex = useMemo(() => {
    if (stage === 'HERO' || stage === 'SEQ1') return 0;
    if (stage === 'SEQ2') return Math.floor(stageProgress * (FRAME_COUNT - 1));
    return FRAME_COUNT - 1;
  }, [stage, stageProgress]);

  /* ---- Hero text opacity ---- */
  const heroOpacity = useMemo(() => {
    if (stage === 'HERO') return 1;
    if (stage === 'SEQ1') return Math.max(0, 1 - stageProgress / 0.25);
    return 0;
  }, [stage, stageProgress]);

  /* ---- Stage visibility flags ---- */
  const showSeq1 = stage === 'HERO' || stage === 'SEQ1';
  const showSeq2 = stage === 'SEQ2';
  const showVideo = stage === 'VIDEO' || stage === 'FINAL';
  const showFinal = stage === 'FINAL';
  const showHeader = stage !== 'FINAL' && !videoComplete;

  return (
    <div className="intro-page">
      {/* Loading Screen */}
      <LoadingScreen progress={totalLoadProgress} visible={!allLoaded} />

      {/* Skip Button — always visible, top-right */}
      <button
        onClick={handleGetStarted}
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 200,
          padding: '8px 20px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          borderRadius: '9999px',
          color: 'white',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          letterSpacing: '0.05em',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        Skip →
      </button>

      {/* Scroll spacer */}
      <div
        style={{ height: '600vh', position: 'relative' }}
        aria-hidden="true"
      />

      {/* Fixed layers (only after loading) */}
      {allLoaded && (
        <>
          {/* Header */}
          <Header visible={showHeader} />

          {/* Sequence 1 canvas */}
          {showSeq1 && seq1.frames.length > 0 && (
            <FrameCanvas frames={seq1.frames} frameIndex={seq1FrameIndex} />
          )}

          {/* Sequence 2 canvas */}
          {showSeq2 && seq2.frames.length > 0 && (
            <FrameCanvas frames={seq2.frames} frameIndex={seq2FrameIndex} />
          )}

          {/* Video player */}
          <VideoPlayer
            videos={VIDEO_SOURCES}
            playing={showVideo && !videoComplete}
            onComplete={handleVideoComplete}
          />

          {/* Hero text overlay */}
          <HeroOverlay opacity={heroOpacity} />

          {/* Final overlay — with navigation */}
          {showFinal && (
            <div
              className="fixed inset-0 flex items-center justify-center"
              style={{ zIndex: 20 }}
            >
              <FinalOverlay visible={showFinal} />

              {/* "Get Started" CTA override — positioned over FinalOverlay's button */}
              <div
                style={{
                  position: 'fixed',
                  bottom: '12%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 30,
                }}
              >
                <button
                  onClick={handleGetStarted}
                  style={{
                    background: 'linear-gradient(135deg, #E11D48, #be123c)',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '18px',
                    padding: '16px 44px',
                    borderRadius: '9999px',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 20px 40px rgba(225, 29, 72, 0.35)',
                    transition: 'all 0.3s ease',
                    letterSpacing: '0.02em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 24px 48px rgba(225, 29, 72, 0.45)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(225, 29, 72, 0.35)';
                  }}
                >
                  Get Started ✨
                </button>
              </div>
            </div>
          )}

          {/* Audio mute toggle */}
          <AudioToggle muted={muted} onToggle={toggleMute} visible={!showFinal} />
        </>
      )}
    </div>
  );
}
