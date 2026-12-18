
import { BirthdayCountdownTimer } from '../BirthdayCountdown/BirthdayCountdown'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="birthday-hero">
      <div className="birthday-hero__content">
        <span className="birthday-hero__eyebrow">
          <span className="birthday-hero__dot" />
          CLASSIFIED ANNOUNCEMENT
        </span>

        <h1>
          PLOT TWIST<span>...</span>
          <br />
          IT'S MY <span className="birthday-hero__highlight">
            BIRTHDAY!
          </span>
        </h1>

        <p className="birthday-hero__description">
          You thought this was just another day?
          <br />
          Think again. Something extraordinary is happening.
        </p>

        <div className="birthday-hero__countdown-heading">
          <span>THE COUNTDOWN IS ON</span>
        </div>

        <BirthdayCountdownTimer />

        <div className="birthday-hero__details">
          <span>AGE: CLASSIFIED</span>
          <span>STATUS: LEGENDARY</span>
          <span>VIBE: UNMATCHED</span>
        </div>

        <div className="birthday-hero__scroll">
          <span>THE CHAOS CONTINUES BELOW</span>
          <span aria-hidden="true">↓</span>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
