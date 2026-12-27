import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../config/firebase'
import { sendWelcomeEmail, welcomeEmailKey } from '../services/n8nService'
import Hyperspeed from '../components/Hyperspeed'

// Map Firebase error codes → friendly messages
function friendlyError(code) {
  switch (code) {
    case 'auth/email-already-in-use':   return 'This email is already registered. Try logging in.'
    case 'auth/invalid-email':           return 'Please enter a valid email address.'
    case 'auth/weak-password':           return 'Password must be at least 6 characters.'
    case 'auth/user-not-found':          return 'No account found with this email.'
    case 'auth/wrong-password':          return 'Incorrect password. Please try again.'
    case 'auth/invalid-credential':      return 'Invalid email or password.'
    case 'auth/too-many-requests':       return 'Too many attempts. Please wait a moment and try again.'
    case 'auth/network-request-failed':  return 'Network error. Check your connection.'
    default:                             return 'Something went wrong. Please try again.'
  }
}

export default function LoginPage() {
  const navigate = useNavigate()

  const [mode, setMode]         = useState('login') // 'login' | 'signup'
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  // ── Hyperspeed config ────────────────────────────────────────────
  const hyperspeedOptions = useMemo(() => ({
    distortion: 'turbulentDistortion',
    length: 400,
    roadWidth: 10,
    islandWidth: 2,
    lanesPerRoad: 4,
    fov: 90,
    fovSpeedUp: 150,
    speedUp: 2,
    carLightsFade: 0.4,
    totalSideLightSticks: 20,
    lightPairsPerRoadWay: 40,
    shoulderLinesWidthPercentage: 0.05,
    brokenLinesWidthPercentage: 0.1,
    brokenLinesLengthPercentage: 0.5,
    lightStickWidth: [0.12, 0.5],
    lightStickHeight: [1.3, 1.7],
    movingAwaySpeed: [60, 80],
    movingCloserSpeed: [-120, -160],
    carLightsLength: [400 * 0.03, 400 * 0.2],
    carLightsRadius: [0.05, 0.14],
    carWidthPercentage: [0.3, 0.5],
    carShiftX: [-0.8, 0.8],
    carFloorSeparation: [0, 5],
    colors: {
      roadColor: 0xf0f0f0,
      islandColor: 0xf5f5f5,
      background: 0xffffff,
      shoulderLines: 0xdddddd,
      brokenLines: 0xdddddd,
      leftCars: [0xde3163, 0xf6a6b2, 0xc247ac],
      rightCars: [0x8b5cf6, 0xa78bfa, 0xc4b5fd],
      sticks: 0xf6a6b2,
    },
  }), [])

  // ── Switch mode ──────────────────────────────────────────────────
  function switchMode(newMode) {
    if (newMode === mode) return
    setMode(newMode)
    setError('')
    setName('')

    setEmail('')
    setPassword('')
    setShowPw(false)
  }

  // ── Submit ───────────────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const trimEmail = email.trim().toLowerCase()
    const trimPw    = password.trim()

    // ── SIGN UP ──────────────────────────────────────────────────
    if (mode === 'signup') {
      const trimName  = name.trim()

      if (!trimName)  return setError('Please enter your name.')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail))
        return setError('Please enter a valid email address.')
      if (trimPw.length < 6)
        return setError('Password must be at least 6 characters.')

      setLoading(true)
      try {
        await createUserWithEmailAndPassword(auth, trimEmail, trimPw)

        const userData = { name: trimName, email: trimEmail }
        localStorage.setItem('tara_user', JSON.stringify(userData))

        // Send welcome email via n8n (only remembered as sent if it succeeded)
        if (await sendWelcomeEmail(userData)) {
          localStorage.setItem(welcomeEmailKey(trimEmail), 'true')
        }

        navigate('/language')
      } catch (err) {
        setError(friendlyError(err.code))
      } finally {
        setLoading(false)
      }
      return
    }

    // ── LOGIN ────────────────────────────────────────────────────
    if (!trimEmail) return setError('Please enter your email address.')
    if (!trimPw)    return setError('Please enter your password.')

    setLoading(true)
    try {
      const cred = await signInWithEmailAndPassword(auth, trimEmail, trimPw)

      const saved = JSON.parse(localStorage.getItem('tara_user') || '{}')
      const userData = {
        ...saved,
        name: saved.name || 'User',
        email: cred.user.email,
        uid: cred.user.uid,
      }
      localStorage.setItem('tara_user', JSON.stringify(userData))

      // Send welcome email only once
      const alreadyWelcomed = localStorage.getItem(welcomeEmailKey(userData.email))
      if (!alreadyWelcomed && (await sendWelcomeEmail(userData))) {
        localStorage.setItem(welcomeEmailKey(userData.email), 'true')
      }

      navigate('/language')
    } catch (err) {
      setError(friendlyError(err.code))
    } finally {
      setLoading(false)
    }
  }

  // ── Shared input style helpers ───────────────────────────────────
  const inputStyle = {
    fontFamily: "'Manrope', sans-serif",
    color: 'var(--color-navy)',
    background: 'rgba(0,0,0,0.025)',
    border: '2px solid rgba(0,0,0,0.06)',
  }
  const focusIn  = (e) => {
    e.currentTarget.style.borderColor = 'var(--color-primary)'
    e.currentTarget.style.boxShadow   = '0 0 0 4px rgba(222,49,99,0.08)'
  }
  const focusOut = (e) => {
    e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'
    e.currentTarget.style.boxShadow   = 'none'
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 pt-20 pb-16 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 70% 70% at 70% 30%, rgba(222,49,99,0.08) 0%, transparent 60%),
          radial-gradient(ellipse 60% 60% at 20% 80%, rgba(246,166,178,0.1) 0%, transparent 55%),
          var(--color-bg)
        `,
      }}
    >
      {/* Hyperspeed background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <Hyperspeed effectOptions={hyperspeedOptions} />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="text-center mb-8 anim-1">
          <div
            className="inline-flex w-16 h-16 rounded-2xl items-center justify-center text-3xl mb-4 mx-auto"
            style={{ background: 'rgba(222,49,99,0.1)', boxShadow: '0 8px 32px rgba(222,49,99,0.12)' }}
          >
            ⭐
          </div>
          <h1
            className="text-3xl md:text-4xl mb-1"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, color: 'var(--color-navy)' }}
          >
            Welcome to{' '}
            <span style={{ color: 'var(--color-primary)', fontStyle: 'italic' }}>TARA</span>
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
            Transform · Aspire · Rise · Achieve
          </p>
        </div>

        {/* ── Card ────────────────────────────────────────────────── */}
        <div
          className="rounded-3xl p-8 mb-6"
          style={{
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(222,49,99,0.08)',
            boxShadow: '0 12px 48px rgba(0,0,0,0.06)',
            opacity: 0,
            animation: 'fadeSlideUp 0.6s 0.15s ease forwards',
          }}
        >
          {/* ── Mode Toggle ─────────────────────────────────────── */}
          <div className="flex rounded-xl p-1 mb-7 gap-1" style={{ background: 'rgba(0,0,0,0.04)' }}>
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{
                  fontFamily: "'Manrope', sans-serif",
                  background: mode === m ? 'white' : 'transparent',
                  color: mode === m ? 'var(--color-primary)' : 'var(--color-muted)',
                  boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {m === 'login' ? '🔑 Login' : '✨ Sign Up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* ── Name (signup only) ──────────────────────────── */}
            {mode === 'signup' && (
              <div className="mb-5" style={{ animation: 'fadeSlideUp 0.3s ease forwards' }}>
                <label htmlFor="f-name" className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                  style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
                  👤 Full Name
                </label>
                <input id="f-name" type="text" placeholder="Enter your full name"
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl text-base transition-all duration-200 outline-none"
                  style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
              </div>
            )}


            {/* ── Email ───────────────────────────────────────── */}
            <div className="mb-5">
              <label htmlFor="f-email" className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
                ✉️ Email Address
              </label>
              <input id="f-email" type="email" inputMode="email" autoComplete="email"
                placeholder="you@example.com"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl text-base transition-all duration-200 outline-none"
                style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
            </div>

            {/* ── Password ────────────────────────────────────── */}
            <div className="mb-6">
              <label htmlFor="f-password" className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
                🔒 Password
              </label>
              <div className="relative">
                <input id="f-password" type={showPw ? 'text' : 'password'}
                  placeholder={mode === 'signup' ? 'Min 6 characters' : 'Enter your password'}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 pr-12 py-3.5 rounded-xl text-base transition-all duration-200 outline-none"
                  style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-lg p-1 opacity-60 hover:opacity-100 transition-opacity"
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  {showPw ? '🙈' : '👁️'}
                </button>
              </div>
              {mode === 'signup' && (
                <p className="text-xs mt-1.5 ml-1"
                  style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
                  Must be at least 6 characters
                </p>
              )}
            </div>

            {/* ── Error ────────────────────────────────────────── */}
            {error && (
              <div className="text-sm text-center py-2.5 px-4 rounded-xl mb-5 font-medium"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  color: '#dc2626',
                  fontFamily: "'Manrope', sans-serif",
                  animation: 'fadeSlideUp 0.3s ease forwards',
                }}>
                ⚠️ {error}
              </div>
            )}

            {/* ── Submit ───────────────────────────────────────── */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:scale-[1.02]"
              style={{
                fontFamily: "'Manrope', sans-serif",
                background: 'var(--color-primary)',
                boxShadow: '0 6px 24px rgba(222,49,99,0.35)',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'wait' : 'pointer',
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.boxShadow = '0 8px 28px rgba(246,166,178,0.6)' }}
              onMouseLeave={(e) => { if (!loading) e.currentTarget.style.boxShadow = '0 6px 24px rgba(222,49,99,0.35)' }}
            >
              {loading
                ? '⏳ Please wait…'
                : mode === 'signup'
                  ? 'Create Account →'
                  : 'Start Learning →'}
            </button>
          </form>

          {/* ── Toggle prompt ─────────────────────────────────── */}
          <p className="text-center text-sm mt-5"
            style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}>
            {mode === 'login' ? (
              <>Don't have an account?{' '}
                <button type="button" onClick={() => switchMode('signup')}
                  style={{ color: 'var(--color-primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                  Sign Up
                </button>
              </>
            ) : (
              <>Already have an account?{' '}
                <button type="button" onClick={() => switchMode('login')}
                  style={{ color: 'var(--color-primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                  Login
                </button>
              </>
            )}
          </p>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs"
          style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif", opacity: 0, animation: 'fadeSlideUp 0.5s 0.35s ease forwards' }}>
          Secured by Firebase Authentication 🔐
        </p>
      </div>
    </div>
  )
}
