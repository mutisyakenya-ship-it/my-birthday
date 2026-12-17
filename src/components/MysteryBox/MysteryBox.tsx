
import { useState } from 'react'
import './MysteryBox.css'

function MysteryBox() {
  const [isOpen, setIsOpen] = useState(false)

  const particles = Array.from({ length: 12 }, (_, index) => index)

  return (
    <section className="mystery-box" id="surprise" aria-labelledby="mystery-box-title">
      <div className="mystery-box__container">
        <span className="mystery-box__eyebrow">
          ONE LAST THING...
        </span>

        <h2 id="mystery-box-title">
          Every great story
          <span> deserves a little magic.</span>
        </h2>

        <p className="mystery-box__intro">
          Beyond these memories, something extraordinary awaits.
          Dare to discover it?
        </p>

        <div
          className={`mystery-box__scene ${isOpen ? 'is-open' : ''}`}
          id="mystery-box-scene"
          aria-hidden="true"
        >
          <div className="mystery-box__portal" />
          <div className="mystery-box__energy" />

          <div className="mystery-box__particles" aria-hidden="true">
            {particles.map((particle) => (
              <span key={particle} style={{ '--particle': particle } as React.CSSProperties} />
            ))}
          </div>

          <div className="mystery-box__gift">
            <div className="mystery-box__light" />

            <div className="mystery-box__lid">
              <span className="mystery-box__lid-ribbon" />
              <span className="mystery-box__lid-band" />
            </div>

            <div className="mystery-box__body">
              <span className="mystery-box__body-ribbon" />
              <span className="mystery-box__front-glow" />
              <span className="mystery-box__corner mystery-box__corner--left" />
              <span className="mystery-box__corner mystery-box__corner--right" />
              <span className="mystery-box__lock" />
            </div>
          </div>
        </div>

        {!isOpen ? (
          <button
            className="mystery-box__button"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls="mystery-box-scene"
          >
            Unlock the magic <span>→</span>
          </button>
        ) : (
          <article
            className="mystery-box__reveal"
            id="mystery-box-reveal"
            aria-labelledby="mystery-box-reveal-title"
            aria-live="polite"
          >
            <span className="mystery-box__reveal-label">
              A LITTLE NOTE FROM THE BIRTHDAY BOY
            </span>

            <h3 id="mystery-box-reveal-title">To everyone who made life beautiful...</h3>

            <p>
              Thank you for being part of my story. For the laughter,
              the memories, the unexpected moments and the little things
              that make life worth celebrating.
            </p>

            <p>
              Here's to new chapters, bigger dreams, unforgettable
              adventures and many more moments together.
            </p>

            <p className="mystery-box__signature">
              With appreciation, always.
            </p>

            <button
              className="mystery-box__replay"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-expanded={isOpen}
              aria-controls="mystery-box-scene"
            >
              Close the surprise
            </button>
          </article>
        )}
      </div>
    </section>
  )
}

export default MysteryBox
