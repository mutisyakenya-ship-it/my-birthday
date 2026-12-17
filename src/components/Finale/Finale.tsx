import './Finale.css'

function Finale() {
  return (
    <section className="finale" aria-labelledby="finale-title">
      <div className="finale__stars" aria-hidden="true">
        <span className="finale__star finale__star--one" />
        <span className="finale__star finale__star--two" />
        <span className="finale__star finale__star--three" />
        <span className="finale__star finale__star--four" />
        <span className="finale__star finale__star--five" />
        <span className="finale__star finale__star--six" />
        <span className="finale__star finale__star--seven" />
        <span className="finale__star finale__star--eight" />
      </div>

      <div className="finale__content">
        <p className="finale__eyebrow">UNTIL THE NEXT CHAPTER</p>

        <h2 className="finale__title" id="finale-title">
          The best is <span>yet to come.</span>
        </h2>

        <p className="finale__message">
          Every memory tells a story. Every moment brings a new beginning.
          Thank you for being part of this one.
        </p>

        <div className="finale__celestial" aria-hidden="true">
          <span className="finale__ring finale__ring--outer" />
          <span className="finale__ring finale__ring--middle" />
          <span className="finale__ring finale__ring--inner" />
          <span className="finale__orbit finale__orbit--one" />
          <span className="finale__orbit finale__orbit--two" />
          <span className="finale__core" />
        </div>

        <p className="finale__closing">
          Here's to more life, more laughter and unforgettable adventures.
        </p>

        <a className="finale__button" href="#memories">
          Relive the moments
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <footer className="finale__footer">
        MADE TO MAKE THIS MOMENT LAST
      </footer>
    </section>
  )
}

export default Finale