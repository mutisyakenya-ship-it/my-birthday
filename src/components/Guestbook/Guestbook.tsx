
import { useEffect, useState, type FormEvent } from 'react'
import './Guestbook.css'

import {
  submitBirthdayMessage,
  subscribeToBirthdayMessages,
} from '../../services/guestbookService'

import type { BirthdayMessage } from '../../types/guestbook'

function Guestbook() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<BirthdayMessage[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const unsubscribe = subscribeToBirthdayMessages(
      setMessages,
      (error:Error) => {
        console.error('Public Guest Firestore error:', error)
        setLoadError(`messages could not be loaded: ${error.message}`)
      }
    )

    return unsubscribe
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback('')

    if (!name.trim() || !message.trim()) {
      setFeedback('Please fill in both fields.')
      return
    }

    setIsSubmitting(true)

    try {
      await submitBirthdayMessage(name, message)
      setName('')
      setMessage('')
      setFeedback('Your message has been submitted for review. Thank you!')
    } catch {
      setFeedback('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="guestbook" id="guestbook">
      <div className="guestbook__container">
        <header className="guestbook__header">
          <span className="guestbook__eyebrow">A NOTE TO REMEMBER</span>

          <h2>
            Leave a little
            <span> birthday magic.</span>
          </h2>

          <p>
            Every birthday becomes more special because of the people
            who make it memorable. Leave a message for me.
          </p>
        </header>

        <form className="guestbook__form" onSubmit={handleSubmit}>
          <div className="guestbook__field">
            <label htmlFor="guest-name">Your name</label>
            <input
              id="guest-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="What should I call you?"
              maxLength={40}
              required
            />
          </div>

          <div className="guestbook__field">
            <label htmlFor="guest-message">Your birthday message</label>
            <textarea
              id="guest-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write something memorable..."
              maxLength={500}
              rows={5}
              required
            />
            <span className="guestbook__counter">
              {message.length}/500
            </span>
          </div>

          <button
            className="guestbook__submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send birthday message'}
          </button>

          {feedback && (
            <p className="guestbook__feedback" role="status">
              {feedback}
            </p>
          )}
        </form>

        <div className="guestbook__messages">
          <div className="guestbook__messages-heading">
            <span>THE WALL OF KIND WORDS</span>
            <h3>Messages from wonderful people</h3>
          </div>

          {loadError ? (
            <p className="guestbook__empty">{loadError}</p>
          ) : messages.length === 0 ? (
            <p className="guestbook__empty">
              No messages yet. Yours could be the first.
            </p>
          ) : (
            <div className="guestbook__grid">
             {messages.map((item) => {
  const submittedAt = item.createdAt?.toDate()

  return (
    <article className="guestbook__card" key={item.id}>
      <p>{item.message}</p>

      <span>{item.name}</span>

      {submittedAt && (
        <time
          className="guestbook__timestamp"
          dateTime={submittedAt.toISOString()}
        >
          {submittedAt.toLocaleString('en-KE', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </time>
      )}
    </article>
  )
})}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Guestbook
