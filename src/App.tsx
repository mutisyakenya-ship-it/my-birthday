
import { useState } from 'react'
import IntroScreen from './components/IntroScreen/IntroScreen'
import './App.css'

function App() {
  const [hasEntered, setHasEntered] = useState(false)

  return (
    <main className="birthday-app">
      {!hasEntered ? (
        <IntroScreen onEnter={() => setHasEntered(true)} />
      ) : (
        <h1>You're not supposed to be here...</h1>
      )}
    </main>
  )
}

export default App
