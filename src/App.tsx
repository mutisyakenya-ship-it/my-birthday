
import { useState, useRef, lazy, Suspense } from 'react'

import IntroScreen from './components/IntroScreen/IntroScreen'
import PageTransition from './components/PageTransition/PageTransition'
import './App.css'
import DeferredGuestbook from './components/Guestbook/DeferredGuestbook'
import BirthdayCountdown from './components/BirthdayCountdown/BirthdayCountdown'
import HeroSection from './components/HeroSection/HeroSection'

const MemoryWall = lazy(() => import('./components/MemoryWall/MemoryWall'))
const MysteryBox = lazy(() => import('./components/MysteryBox/MysteryBox'))
const Finale = lazy(() => import('./components/Finale/Finale'))

const AgeInvestigation = lazy(
  () => import('./components/AgeInvestigation/AgeInvestigation'),
)

const AdminDashboard = lazy(
  () => import('./components/AdminDashboard/AdminDashboard'),
)

function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)

const handleEnter = () => {
  setIsTransitioning(true)

  const audio = audioRef.current

  if (audio) {
    audio.src = '/audio/birthday-deep-house.mp3'
    audio.volume = 0.15

    window.setTimeout(() => {
      audio.play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false))
    }, 500)
  }
}
  const handleMusicToggle = () => {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      audio.play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false))
    } else {
      audio.pause()
      setIsMusicPlaying(false)
    }
  }

  const handleTransitionComplete = () => {
    setHasEntered(true)
    setIsTransitioning(false)
  }

  if (window.location.pathname === '/admin') {
    return (
      <Suspense fallback={<p>Loading private dashboard...</p>}>
        <AdminDashboard />
      </Suspense>
    )
  }

  return (
    <main className="birthday-app">
      <audio
        ref={audioRef}
        loop
        preload="none"
      />

      {!hasEntered ? (
        <IntroScreen onEnter={handleEnter} />
      ) : (
        <Suspense fallback={<div className="birthday-loading" />}>
          <HeroSection />
          <MemoryWall />
          <MysteryBox />
          <DeferredGuestbook />
          <Finale />
          <AgeInvestigation />
          <BirthdayCountdown />
        </Suspense>
      )}

      {hasEntered && (
        <button
          type="button"
          className="music-toggle"
          onClick={handleMusicToggle}
          aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
        >
          {isMusicPlaying ? 'PAUSE MUSIC' : 'PLAY MUSIC'}
        </button>
      )}

      <PageTransition
        active={isTransitioning}
        onComplete={handleTransitionComplete}
      />
    </main>
  )
}

export default App
