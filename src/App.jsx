import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageProvider'
import Navbar from './components/Navbar'
import Particles from './components/Particles'
import TaraWidget from './components/TaraWidget'

import IntroPage from './pages/IntroPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import LanguagePage from './pages/LanguagePage'
import ModulesPage from './pages/ModulesPage'
import LessonPage from './pages/LessonPage'
import QuizPage from './pages/QuizPage'
import ProgressPage from './pages/ProgressPage'
import ChatPage from './pages/ChatPage'
import NearbyPage from './pages/NearbyPage'

function AppShell() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const isIntro = pathname === '/'
  const isChat  = pathname === '/chat'
  const isLogin = pathname === '/login'

  // Intro and login are full-screen; chat has its own assistant UI, so no floating widget there.
  const showNavbar     = !isIntro && !isLogin
  const showParticles  = !isIntro && !isChat && !isLogin && pathname !== '/home'
  const showTaraWidget = !isIntro && !isChat && !isLogin

  return (
    <>
      {showNavbar && <Navbar />}
      {showParticles && (
        <Particles
          particleColors={['#000000']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      )}
      {showTaraWidget && <TaraWidget onOpenChat={() => navigate('/chat')} pathname={pathname} />}

      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/home" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/language" element={<LanguagePage />} />
        <Route path="/modules" element={<ModulesPage />} />
        <Route path="/lesson/:id" element={<LessonPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/nearby" element={<NearbyPage />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </BrowserRouter>
  )
}
