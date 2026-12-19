import { useState, lazy, Suspense } from 'react'

import IntroScreen from './components/IntroScreen/IntroScreen'
import PageTransition from './components/PageTransition/PageTransition'
import './App.css'
import BirthdayCountdown from './components/BirthdayCountdown/BirthdayCountdown'
import HeroSection from './components/HeroSection/HeroSection'
const MemoryWall = lazy(() => import('./components/MemoryWall/MemoryWall'))
const MysteryBox = lazy(() => import('./components/MysteryBox/MysteryBox'))
const Guestbook = lazy(() => import('./components/Guestbook/Guestbook'))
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

  const handleEnter = () => {
    setIsTransitioning(true)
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
      {!hasEntered ? (
        <IntroScreen onEnter={handleEnter} />
      ) : (
        <Suspense fallback={<div className="birthday-loading" />}>
          <HeroSection />
          <MemoryWall />
          <MysteryBox />
          <Guestbook />
          <Finale />
          <AgeInvestigation />
          <BirthdayCountdown/>
        </Suspense>
      )}

      <PageTransition
        active={isTransitioning}
        onComplete={handleTransitionComplete}
      />
    </main>
  )
}

export default App