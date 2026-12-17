
import './MemoryWall.css'

import memory01 from '../../assets/memory-03-premium.webp'
import memory02 from '../../assets/memory-02-premium (1).webp'

function MemoryWall() {
  return (
    <section className="memory-wall" id="memories">
      <div className="memory-wall__container">
        <div className="memory-wall__heading">
          <span className="memory-wall__eyebrow">A LITTLE TIME CAPSULE</span>

          <h2>
            Moments worth
            <span> keeping forever.</span>
          </h2>

          <p>
            Every little moment has a story. Here are two worth remembering.
          </p>
        </div>

        <div className="memory-wall__grid">
          <article className="memory-card">
            <div className="memory-card__visual">
              <img
                src={memory01}
                alt="A portrait wearing a formal suit"
                loading="lazy"
                decoding="async"
              />
              <span>01</span>
            </div>
            <div className="memory-card__caption">
              <h3>The beginning</h3>
              <p>Every great story starts somewhere.</p>
            </div>
          </article>

          <article className="memory-card memory-card--featured">
            <div className="memory-card__visual">
              <img
                src={memory02}
                alt="A happy moment holding a puppy"
                loading="lazy"
                decoding="async"
              />
              <span>02</span>
            </div>
            <div className="memory-card__caption">
              <h3>The little things</h3>
              <p>Some moments make life a little more beautiful.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default MemoryWall
