
import { useEffect, useState, type FormEvent } from 'react'
import type { User } from 'firebase/auth'
import './AdminDashboard.css'
import {
  adminLogin,
  adminLogout,
  observeAdminAuth,
} from '../../services/adminAuthService'

import {
  subscribeToAllMessages,
  approveBirthdayMessage,
  deleteBirthdayMessage,
} from '../../services/guestbookService'

import type { BirthdayMessage } from '../../types/guestbook'

const ADMIN_UID = import.meta.env.VITE_FIREBASE_ADMIN_UID

function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [messages, setMessages] = useState<BirthdayMessage[]>([])
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const unsubscribe = observeAdminAuth((currentUser) => {
      if (currentUser && currentUser.uid !== ADMIN_UID) {
        void adminLogout()
        setUser(null)
        setError('This account is not authorized to access the dashboard.')
        setIsLoading(false)
        return
      }

      setUser(currentUser)
      setIsLoading(false)
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    if (!user || user.uid !== ADMIN_UID) {
      setMessages([])
      return
    }

    return subscribeToAllMessages(
      setMessages,
      () => setError('Could not load messages. Please try again.'),
    )
  }, [user])

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const credential = await adminLogin(email.trim(), password)

      if (credential.user.uid !== ADMIN_UID) {
        await adminLogout()
        setError('This account is not authorized to access the dashboard.')
      }

      setPassword('')
    } catch {
      setError('Login failed. Check your email and password.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = async () => {
    await adminLogout()
    setMessages([])
  }

  const handleApprove = async (id: string) => {
    try {
      await approveBirthdayMessage(id)
    } catch {
      setError('Could not approve this message.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return
    }

    try {
      await deleteBirthdayMessage(id)
    } catch {
      setError('Could not delete this message.')
    }
  }

  if (isLoading) {
    return <section className="admin-dashboard">Loading dashboard...</section>
  }

  if (!user) {
    return (
      <section className="admin-dashboard">
        <div className="admin-dashboard__login">
          <span>PRIVATE ACCESS</span>
          <h1>Admin sign in</h1>
          <p>Sign in to manage birthday messages.</p>

          <form onSubmit={handleLogin}>
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          {error && <p role="alert">{error}</p>}
        </div>
      </section>
    )
  }

  const pendingMessages = messages.filter(
    (item) => item.status === 'pending',
  )

  const approvedMessages = messages.filter(
    (item) => item.status === 'approved',
  )

  return (
    <section className="admin-dashboard">
      <header className="admin-dashboard__header">
        <div>
          <span>PRIVATE ADMINISTRATION</span>
          <h1>Birthday Guestbook</h1>
          <p>Review and manage visitor messages.</p>
        </div>

        <button type="button" onClick={handleLogout}>
          Sign out
        </button>
      </header>

      {error && <p role="alert">{error}</p>}

      <div className="admin-dashboard__stats">
        <div>
          <strong>{messages.length}</strong>
          <span>Total messages</span>
        </div>
        <div>
          <strong>{pendingMessages.length}</strong>
          <span>Awaiting approval</span>
        </div>
        <div>
          <strong>{approvedMessages.length}</strong>
          <span>Published</span>
        </div>
      </div>

      <div className="admin-dashboard__section">
        <h2>Pending messages</h2>

        {pendingMessages.length === 0 ? (
          <p>No messages waiting for approval.</p>
        ) : (
          pendingMessages.map((item) => (
            <article className="admin-dashboard__message" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.message}</p>

              <div>
                <button type="button" onClick={() => handleApprove(item.id)}>
                  Approve
                </button>
                <button type="button" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="admin-dashboard__section">
        <h2>Published messages</h2>

        {approvedMessages.map((item) => (
          <article className="admin-dashboard__message" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.message}</p>
            <button type="button" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AdminDashboard
