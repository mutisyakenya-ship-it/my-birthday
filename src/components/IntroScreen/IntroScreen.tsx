
import './IntroScreen.css'

interface IntroScreenProps {
  onEnter: () => void
}

function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <section className="intro-screen">
      <div className="intro-screen__glow" />

      <div className="intro-screen__content">
        <span className="intro-screen__status">
          UNKNOWN TRANSMISSION
        </span>

        <h1> 
          THIS WASN'T SUPPOSED
          <br />
          TO BE FOUND<span>...</span>
        </h1>

        <p>
          Some things are better left undiscovered.
          <br />
          But you're already here.
        </p>

        <button
          className="intro-screen__button"
          onClick={onEnter}
          type="button"
        >
          ENTER THE UNKNOWN <span aria-hidden="true">→</span>
        </button>

        <span className="intro-screen__access">
          ACCESS LEVEL: RESTRICTED
        </span>
      </div>
    </section>
  )
}

export default IntroScreen
