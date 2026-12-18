
import { useState } from 'react'
import IntroScreen from './components/IntroScreen/IntroScreen'
import HeroSection from './components/HeroSection/HeroSection'
import PageTransition from './components/PageTransition/PageTransition'
import MemoryWall from './components/MemoryWall/MemoryWall'
import MysteryBox from './components/MysteryBox/MysteryBox'
import Finale from './components/Finale/Finale'
import AgeInvestigation from './components/AgeInvestigation/AgeInvestigation'
import BirthdayCountdown from './components/BirthdayCountdown/BirthdayCountdown'
import './App.css'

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

  return (
    <main className="birthday-app">
      {!hasEntered ? (
        <IntroScreen onEnter={handleEnter} />
      ) : (
        <>
          <HeroSection />
          <MemoryWall />
          <MysteryBox />
          <Finale />
          <AgeInvestigation />
          <BirthdayCountdown/>
          
        </>
      )}

      <PageTransition
        active={isTransitioning}
        onComplete={handleTransitionComplete}
      />
    </main>
  )
}

export default App
