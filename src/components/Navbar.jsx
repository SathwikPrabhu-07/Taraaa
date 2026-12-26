import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { uiTranslations } from '../data/uiTranslations'

export default function Navbar() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { language, setLanguage, SUPPORTED } = useLanguage()
  const t = uiTranslations[language] || uiTranslations.en
  const [menuOpen, setMenuOpen] = useState(false)

  const NAV_LINKS = [
    { label: t.navModules   || 'Modules',  path: '/modules'   },
    { label: t.navProgress  || 'Progress', path: '/progress'  },
    { label: '🗺️ Nearby',                  path: '/nearby'    },
    { label: '💬 Chat',                    path: '/chat'      },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav
      style={{ backgroundColor: 'var(--color-navy)' }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => navigate('/home')} className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            T
          </div>
          <span
            className="text-white text-xl tracking-wide"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 600 }}
          >
            TARA
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, path }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="text-sm transition-colors duration-200"
              style={{
                fontFamily: "'Manrope', sans-serif",
                color: isActive(path) ? 'var(--color-primary-light)' : 'rgba(255,255,255,0.65)',
                fontWeight: isActive(path) ? 700 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right side: Language selector + CTA + mobile burger */}
        <div className="flex items-center gap-3">
          {/* Language dropdown */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              background: 'rgba(255,255,255,0.12)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '8px',
              padding: '6px 10px',
              fontSize: '13px',
              fontFamily: "'Manrope', sans-serif",
              cursor: 'pointer',
              outline: 'none',
            }}
            title={t.language || 'Language'}
          >
            {Object.entries(SUPPORTED).map(([code, info]) => (
              <option key={code} value={code} style={{ color: '#333', background: 'white' }}>
                {info.flag}
              </option>
            ))}
          </select>

          {/* Start Learning CTA — desktop only */}
          <button
            onClick={() => navigate('/language')}
            className="hidden md:block px-5 py-2 rounded-xl text-white text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: 'var(--color-primary)',
              fontFamily: "'Manrope', sans-serif",
              boxShadow: '0 4px 14px rgba(222,49,99,0.4)',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(246,166,178,0.6)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 14px rgba(222,49,99,0.4)' }}
          >
            {t.navStartLearning || 'Start Learning'}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            {menuOpen ? (
              <span className="text-white text-xl leading-none">✕</span>
            ) : (
              <>
                <span style={{ display: 'block', width: 22, height: 2, background: 'white', borderRadius: 2 }} />
                <span style={{ display: 'block', width: 22, height: 2, background: 'white', borderRadius: 2 }} />
                <span style={{ display: 'block', width: 16, height: 2, background: 'white', borderRadius: 2 }} />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            background: 'var(--color-navy)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            padding: '12px 0 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
          }}
        >
          {NAV_LINKS.map(({ label, path }) => (
            <button
              key={path}
              onClick={() => { navigate(path); setMenuOpen(false); }}
              style={{
                fontFamily: "'Manrope', sans-serif",
                color: isActive(path) ? 'var(--color-primary-light)' : 'rgba(255,255,255,0.8)',
                fontWeight: isActive(path) ? 700 : 400,
                background: isActive(path) ? 'rgba(255,255,255,0.06)' : 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '12px 24px',
                fontSize: '0.9rem',
                width: '100%',
              }}
            >
              {label}
            </button>
          ))}
          <div style={{ padding: '8px 16px 0' }}>
            <button
              onClick={() => { navigate('/language'); setMenuOpen(false); }}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '12px',
                background: 'var(--color-primary)',
                color: 'white',
                fontFamily: "'Manrope', sans-serif",
                fontWeight: 600,
                fontSize: '0.85rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {t.navStartLearning || 'Start Learning'}
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
