import { useState } from 'react'
import { content } from '../content'

const STORAGE_KEY = 'naranhi-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(stored)
      ? stored.filter((email) => typeof email === 'string')
      : []
  } catch {
    return []
  }
}

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readEmails)
  const [message, setMessage] = useState('')
  const [hasError, setHasError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      setHasError(true)
      return
    }

    const nextEmails = emails.includes(normalizedEmail)
      ? emails
      : [...emails, normalizedEmail]

    if (nextEmails !== emails) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      } catch {
        setMessage(content.waitlist.done)
        setHasError(false)
        setEmail('')
        return
      }
    }

    setEmails(nextEmails)
    setMessage(content.waitlist.done)
    setHasError(false)
    setEmail('')
  }

  return (
    <section className="waitlist" id={content.waitlist.id}>
      <div className="waitlist-inner">
        <h2>{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.waitlist.inputLabel}</label>
          <div className="waitlist-fields">
            <input
              id="waitlist-email"
              name="email"
              type="email"
              value={email}
              placeholder={content.waitlist.inputLabel}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={hasError}
              aria-describedby="waitlist-message"
            />
            <button type="submit">{content.waitlist.buttonLabel}</button>
          </div>
          <p
            className={`waitlist-message${hasError ? ' is-error' : ''}`}
            id="waitlist-message"
            aria-live="polite"
          >
            {message}
          </p>
        </form>
        <p className="waitlist-count">
          {content.waitlist.countPrefix} {emails.length}{content.waitlist.countSuffix}
        </p>
      </div>
    </section>
  )
}
