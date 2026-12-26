import { useState, useRef, useEffect, useCallback } from 'react';
import './TaraWidget.css';

// Initial on-screen position; afterwards the drag/animation loop writes left/top directly to the DOM.
const INITIAL_POSITION = { x: 20, y: 20 };

export default function TaraWidget({ onOpenChat, pathname }) {
  // --- UI state (OK to re-render) ---
  const [isMinimized, setIsMinimized] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // --- Drag state via REFS (no re-renders) ---
  const widgetRef = useRef(null);
  const headerRef = useRef(null);
  const recognitionRef = useRef(null);
  const onOpenChatRef = useRef(onOpenChat);

  const position = useRef({ ...INITIAL_POSITION });
  const target = useRef({ x: 20, y: 20 });
  const dragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const animFrameId = useRef(null);
  const wasDragged = useRef(false);
  const iconRef = useRef(null);
  const spinningRef = useRef(false);

  // --- Hill animation state ---
  const hillAnim = useRef({
    active: false,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    progress: 0,    // 0 → 1
    hillHeight: 180, // how high the arc goes (pixels upward)
    duration: 1200,  // ms
    startTime: 0,
    bouncePhase: false,
    bounceCount: 0,
  });
  const prevPathname = useRef(pathname);
  const wasMinimizedBeforeHill = useRef(false);

  // ─── HILL ARC: triggered on route change ───
  useEffect(() => {
    if (prevPathname.current !== pathname && pathname) {
      prevPathname.current = pathname;

      // Don't run during a drag
      if (dragging.current) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Start from current position
      const startX = position.current.x;
      const startY = position.current.y;

      // Pick a new landing spot (bottom-right area, with some randomness)
      const endX = vw - 80 - Math.random() * 120;
      const endY = vh - 120 - Math.random() * 60;

      // Auto-minimize so only the star flies
      wasMinimizedBeforeHill.current = isMinimized;
      if (!isMinimized) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once per route change to start the animation
        setIsMinimized(true);
      }

      hillAnim.current = {
        active: true,
        startX,
        startY,
        endX,
        endY,
        progress: 0,
        hillHeight: 150 + Math.random() * 100, // vary arc height 150–250px
        duration: 900 + Math.random() * 400,    // vary speed 900–1300ms
        startTime: performance.now(),
        bouncePhase: false,
        bounceCount: 0,
      };

      // Add CSS class for sparkle/glow/trail during animation
      widgetRef.current?.classList.add('tara-hill-animating');
    }
  }, [pathname, isMinimized]);

  // ─── SMOOTH ANIMATION LOOP (requestAnimationFrame) ───
  useEffect(() => {
    const animate = (now) => {
      const hill = hillAnim.current;

      if (hill.active) {
        // Time-based progress for consistent speed across frame rates
        const elapsed = now - hill.startTime;
        const t = Math.min(elapsed / hill.duration, 1);

        if (t >= 1 && !hill.bouncePhase) {
          // Start bounce phase
          hill.bouncePhase = true;
          hill.bounceCount = 0;
          hill.startTime = now;
          position.current.x = hill.endX;
          position.current.y = hill.endY;
        } else if (hill.bouncePhase) {
          // Mini bounces at landing (3 bounces, decreasing)
          const bounceElapsed = now - hill.startTime;
          const bounceDuration = 400;
          const bt = Math.min(bounceElapsed / bounceDuration, 1);

          // Damped bounce: sin curve with decreasing amplitude
          const amplitude = 20 * Math.pow(0.3, hill.bounceCount);
          const bounceY = -Math.abs(Math.sin(bt * Math.PI)) * amplitude;

          position.current.x = hill.endX;
          position.current.y = hill.endY + bounceY;
          target.current.x = hill.endX;
          target.current.y = hill.endY;

          if (bt >= 1) {
            hill.bounceCount++;
            hill.startTime = now;
            if (hill.bounceCount >= 3) {
              // Animation fully done
              hill.active = false;
              hill.bouncePhase = false;
              position.current.x = hill.endX;
              position.current.y = hill.endY;
              target.current.x = hill.endX;
              target.current.y = hill.endY;
              widgetRef.current?.classList.remove('tara-hill-animating');

              // Restore previous minimized state after landing
              if (!wasMinimizedBeforeHill.current) {
                // Small delay so the landing bounce settles
                setTimeout(() => setIsMinimized(false), 200);
              }
            }
          }

          if (widgetRef.current) {
            widgetRef.current.style.left = `${position.current.x}px`;
            widgetRef.current.style.top = `${position.current.y}px`;
            // Wobble rotation during bounce
            const wobble = Math.sin(bt * Math.PI * 2) * 15 * Math.pow(0.4, hill.bounceCount);
            widgetRef.current.style.setProperty(
              '--hill-rotation',
              `${wobble}deg`
            );
          }
        } else {
          // ─── Main arc phase ───
          // Ease function: smooth ease-in-out
          const ease = t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;

          // Linear interpolation for X
          const x = hill.startX + (hill.endX - hill.startX) * ease;

          // Parabolic arc for Y (hill shape: goes UP then comes back DOWN)
          // -4 * t * (t - 1) gives a parabola peaking at t=0.5 with value 1
          const arcOffset = -4 * t * (t - 1) * hill.hillHeight;
          const baseY = hill.startY + (hill.endY - hill.startY) * ease;
          const y = baseY - arcOffset; // subtract because Y-axis goes down

          position.current.x = x;
          position.current.y = y;
          target.current.x = x;
          target.current.y = y;

          if (widgetRef.current) {
            // Full 360° spin during the arc, plus extra flourish
            const rotation = Math.sin(t * Math.PI) * 360;
            // Scale pulse during peak of arc
            const scalePulse = 1 + Math.sin(t * Math.PI) * 0.2;
            widgetRef.current.style.left = `${x}px`;
            widgetRef.current.style.top = `${y}px`;
            widgetRef.current.style.setProperty(
              '--hill-rotation',
              `${rotation}deg`
            );
            widgetRef.current.style.setProperty(
              '--hill-scale',
              `${scalePulse}`
            );
          }
        }
      } else {
        // Normal drag easing
        position.current.x +=
          (target.current.x - position.current.x) * 0.18;
        position.current.y +=
          (target.current.y - position.current.y) * 0.18;

        if (widgetRef.current) {
          widgetRef.current.style.left = `${position.current.x}px`;
          widgetRef.current.style.top = `${position.current.y}px`;
          widgetRef.current.style.setProperty('--hill-rotation', '0deg');
          widgetRef.current.style.setProperty('--hill-scale', '1');
        }
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  // ─── MOUSE EVENTS ───
  const onPointerDown = useCallback((e) => {
    // Cancel hill animation if user grabs the widget
    if (hillAnim.current.active) {
      hillAnim.current.active = false;
      hillAnim.current.bouncePhase = false;
      widgetRef.current?.classList.remove('tara-hill-animating');
    }

    const isButton = e.target.closest(
      '.tara-btn-minimize, .tara-btn-primary, .tara-btn-voice, .tara-btn-chat, .tara-topics span'
    );
    if (!headerRef.current?.contains(e.target) || isButton) return;

    dragging.current = true;
    wasDragged.current = false;

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    dragOffset.current = {
      x: clientX - position.current.x,
      y: clientY - position.current.y,
    };
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!dragging.current) return;

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    target.current = {
      x: clientX - dragOffset.current.x,
      y: clientY - dragOffset.current.y,
    };

    wasDragged.current = true;

    if (e.touches) e.preventDefault();
  }, []);

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  // ─── ATTACH GLOBAL LISTENERS ───
  useEffect(() => {
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    window.addEventListener('touchmove', onPointerMove, { passive: false });
    window.addEventListener('touchend', onPointerUp);

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
    };
  }, [onPointerMove, onPointerUp]);

  // Keep the latest onOpenChat for the speech-recognition callback
  useEffect(() => {
    onOpenChatRef.current = onOpenChat;
  }, [onOpenChat]);

  // ─── WEB SPEECH API (voice input) ───
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-IN';

      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);

      recognitionRef.current.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript;
          }
        }
        if (transcript) onOpenChatRef.current?.(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
      };
    }
  }, []);

  const handleMicClick = () => {
    if (recognitionRef.current) {
      if (isListening) {
        recognitionRef.current.stop();
      } else {
        recognitionRef.current.start();
      }
    }
  };

  const toPlainText = (text) =>
    text
      .replace(/<[^>]+>/g, ' ')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/#+\s/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const speakGreeting = (
    text = 'Hello! I am TARA, your trusted guide. How can I help you today?'
  ) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const plainText = toPlainText(text);
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.15;

    const doSpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const femaleKeys = [
        'female','woman','girl','zira','hazel','heera','raveena',
        'veena','priya','aditi','samantha','victoria','ava','karen',
      ];
      const isFemale = (v) =>
        femaleKeys.some((k) => v.name.toLowerCase().includes(k));

      const matchingVoice = voices.find(
        (v) =>
          v.lang.startsWith(utterance.lang.substring(0, 2)) && isFemale(v)
      );
      if (matchingVoice) utterance.voice = matchingVoice;

      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        doSpeak();
      };
    } else {
      doSpeak();
    }
  };

  return (
    <div
      ref={widgetRef}
      className={`tara-widget ${isMinimized ? 'minimized' : 'expanded'}`}
      style={{
        left: `${INITIAL_POSITION.x}px`,
        top: `${INITIAL_POSITION.y}px`,
      }}
    >
      {/* HEADER — drag handle */}
      <div
        ref={headerRef}
        className="tara-widget-header"
        onMouseDown={onPointerDown}
        onTouchStart={onPointerDown}
      >
        {/* Tara Star Icon — full 720° spin on click, then open/close */}
        <div
          ref={iconRef}
          className="tara-avatar-icon"
          onClick={() => {
            if (wasDragged.current) return;
            if (spinningRef.current) return; // already spinning

            // 1. Start the dramatic spin
            spinningRef.current = true;
            iconRef.current?.classList.add('tara-spin-click');
            // Add a glow ring burst class to the widget itself
            widgetRef.current?.classList.add('tara-click-burst');

            // 2. After spin completes (1000ms), toggle the panel
            setTimeout(() => {
              iconRef.current?.classList.remove('tara-spin-click');
              widgetRef.current?.classList.remove('tara-click-burst');
              spinningRef.current = false;
              setIsMinimized((prev) => !prev);
            }, 1000);
          }}
          style={{ cursor: 'pointer' }}
        >
          <svg
            viewBox="0 0 100 100"
            width="80"
            height="80"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35"
              fill="#FFD700"
              stroke="#FFA500"
              strokeWidth="2"
            />
            <circle cx="40" cy="48" r="4.5" fill="#2d2d2d" />
            <circle cx="60" cy="48" r="4.5" fill="#2d2d2d" />
            <circle cx="41.5" cy="46.5" r="1.5" fill="white" />
            <circle cx="61.5" cy="46.5" r="1.5" fill="white" />
            <path
              d="M 39 59 Q 50 68 61 59"
              stroke="#2d2d2d"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Title + controls */}
        <div className="tara-widget-header-content">
          <div className="tara-widget-title">
            <span className="tara-name">TARA</span>
            <span className="tara-status">Click to chat</span>
          </div>
          <div className="tara-widget-controls">
            <button
              className={`tara-btn-minimize ${isMinimized ? 'active' : ''}`}
              onClick={() => setIsMinimized(!isMinimized)}
              title={isMinimized ? 'Open TARA' : 'Minimize'}
            >
              {isMinimized ? '▲' : '▼'}
            </button>
          </div>
        </div>
      </div>

      {/* EXPANDED CONTENT */}
      {!isMinimized && (
        <div className="tara-widget-content">
          <div className="tara-greeting-text">
            <p>
              Hi! 👋 I'm TARA, your trusted guide for digital skills &amp;
              business growth.
            </p>
            <p>How can I help you today?</p>
          </div>

          <div className="tara-widget-buttons">
            <button
              className="tara-btn-primary"
              onClick={() => {
                setIsMinimized(true);
                speakGreeting();
              }}
            >
              👋 Say Hello
            </button>

            <button
              className={`tara-btn-voice ${isListening ? 'active' : ''}`}
              onClick={handleMicClick}
              title={isListening ? 'Listening...' : 'Click to speak'}
            >
              {isListening ? '🎙️ Listening...' : '🎤 Speak'}
            </button>

            <button
              className="tara-btn-chat"
              onClick={() => {
                setIsMinimized(true);
                onOpenChat?.();
              }}
            >
              💬 Open Chat
            </button>
          </div>

          <div className="tara-quick-topics">
            <small>Quick Topics:</small>
            <div className="tara-topics">
              <span>💳 UPI</span>
              <span>🔒 Safety</span>
              <span>💼 Business</span>
              <span>💰 Money</span>
            </div>
          </div>
        </div>
      )}

      {/* MINIMIZED HINT */}
      {isMinimized && (
        <div
          className="tara-minimized-hint"
          onClick={() => {
            if (!wasDragged.current) setIsMinimized(false);
          }}
        >
          <span>Click to open TARA</span>
        </div>
      )}
    </div>
  );
}
