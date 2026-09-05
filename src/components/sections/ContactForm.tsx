import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { CONTACT_REASONS } from '../../data/contact'
import { Button } from '../ui/Button'

const CONTACT_API_URL = `${import.meta.env.VITE_API_URL ?? ''}/api/contact`

export function ContactForm() {
  const uid = useId()
  const [reason, setReason] = useState(CONTACT_REASONS[0].value)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const company = String(form.get('company') || '').trim()
    const message = String(form.get('message') || '').trim()

    const nextErrors: Record<string, string> = {}
    if (!name) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email.'
    if (!message) nextErrors.message = 'Please add a short message.'

    setErrors(nextErrors)
    setSubmitError(null)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason, name, email, company, message }),
      })
      const data = await res.json().catch(() => null)

      if (!res.ok || !data?.success) {
        setSubmitError(data?.error || 'Something went wrong. Please try again.')
        return
      }

      setSubmitted(true)
    } catch {
      setSubmitError('Network error — please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 py-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-primary">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-xl font-bold text-foreground">Message noted</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Thanks — your message has been noted and will be routed to the appropriate owner.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor={`${uid}-reason`} className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Reason for contact
        </label>
        <select
          id={`${uid}-reason`}
          name="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full rounded-md border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
        >
          {CONTACT_REASONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            className="w-full rounded-md border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          />
          {errors.name && <p id={`${uid}-name-error`} className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Email
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            className="w-full rounded-md border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
          />
          {errors.email && <p id={`${uid}-email-error`} className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-company`} className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Company <span className="normal-case text-muted-foreground/70">(optional)</span>
        </label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          className="w-full rounded-md border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          className="w-full rounded-md border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
        />
        {errors.message && <p id={`${uid}-message-error`} className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-destructive">
          {submitError}
        </p>
      )}

      <Button type="submit" variant="primary" size="lg" className="self-start" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
