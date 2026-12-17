import { useState } from 'react'
import './Wishlist.css'

interface WishlistItem {
  id: string
  name: string
  description: string
}

interface WishlistProps {
  onBack: () => void
  onClose?: () => void
}

const wishlistItems: WishlistItem[] = [
  {
    id: '01',
    name: 'Secretlab TITAN Evo — Pure Black',
    description: 'For those long coding sessions. My back deserves premium treatment.',
  },
  {
    id: '02',
    name: 'IKEA BEKANT Desk — 160 × 80 cm',
    description: 'A proper workstation for building the next big thing.',
  },
  {
    id: '03',
    name: 'Apple iPhone 17 Pro Max',
    description: 'Because the birthday boy deserves a serious phone upgrade.',
  },
  {
    id: '04',
    name: 'Apple MacBook Pro 16-inch — Max Configuration',
    description: 'For faster development, serious multitasking and demanding engineering workloads.',
  },
  {
    id: '05',
    name: 'BMW X6 M Competition — Brooklyn Grey',
    description: 'A small birthday request. Nothing serious.',
  },
  {
    id: '06',
    name: 'Black Forest Birthday Cake',
    description: 'Every birthday needs a proper cake. Surely this one is achievable.',
  },
  {
    id: '07',
    name: 'US$1,000,000',
    description: 'Financial freedom package. No explanation required.',
  },
  {
    id: '08',
    name: 'Lifetime Happiness Package',
    description: 'Unlimited edition. No warranty required.',
  },
]

function Wishlist({ onBack, onClose }: WishlistProps) {
  const [selectedGift, setSelectedGift] = useState<string | null>(null)

  return (
    <section className="wishlist" aria-labelledby="wishlist-title">
      <div className="wishlist__ambient" aria-hidden="true">
        <span className="wishlist__light wishlist__light--one" />
        <span className="wishlist__light wishlist__light--two" />
      </div>

      <header className="wishlist__header">
        <p className="wishlist__eyebrow">OFFICIAL BIRTHDAY WISHLIST</p>
        <h1 id="wishlist-title">AMBROSE'S WISHLIST</h1>
        <p className="wishlist__intro">
          Since my age is classified, perhaps you can make my birthday wishes come true.
        </p>
        <span className="wishlist__classification">
          <span aria-hidden="true" />
          CLASSIFICATION: PUBLIC WISHLIST
        </span>
      </header>

      <ul className="wishlist__grid">
        {wishlistItems.map((item) => {
          const isSelected = selectedGift === item.id

          return (
            <li
              className={`wishlist__item${isSelected ? ' wishlist__item--selected' : ''}`}
              key={item.id}
            >
              <article className="wishlist__card">
                <div className="wishlist__card-top">
                  <span className="wishlist__number">{item.id}</span>
                  <span className="wishlist__card-type">BIRTHDAY REQUEST</span>
                </div>

                <span className="wishlist__artifact" aria-hidden="true">
                  <span />
                </span>

                <h2 className="wishlist__name">{item.name}</h2>
                <p className="wishlist__description">{item.description}</p>

                <button
                  className="wishlist__select"
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${isSelected ? 'Gift selected' : 'Select this gift'}: ${item.name}`}
                  onClick={() => setSelectedGift(item.id)}
                >
                  {isSelected ? 'GIFT SELECTED' : 'THIS IS MY GIFT'}
                </button>

                {isSelected && (
                  <p className="wishlist__confirmation" role="status" aria-live="polite">
                    Excellent choice. The birthday boy approves.
                  </p>
                )}
              </article>
            </li>
          )
        })}
      </ul>

      <footer className="wishlist__footer">
        <p className="wishlist__closing">NO PRESSURE. BUT THE BMW WOULD BE NICE.</p>
        <p className="wishlist__thanks">THANK YOU FOR BEING PART OF MY STORY.</p>

        <div className="wishlist__actions">
          <button
            className="wishlist__back"
            type="button"
            onClick={onBack}
          >
            BACK TO THE INVESTIGATION
          </button>
          {onClose && (
            <button
              className="wishlist__close"
              type="button"
              onClick={onClose}
            >
              CLOSE INVESTIGATION
            </button>
          )}
        </div>
      </footer>
    </section>
  )
}

export default Wishlist
