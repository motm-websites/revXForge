import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { useContactModal } from '../../contexts/ContactModalContext'
import { CONTACT_H1 } from '../../data/contact'
import { ContactForm } from './ContactForm'

export function ContactModal() {
  const { isOpen, closeContactModal } = useContactModal()
  const { pathname } = useLocation()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    closeContactModal()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeContactModal()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, closeContactModal])

  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 py-10 sm:p-6">
      <div
        className="animate-modal-backdrop fixed inset-0 bg-foreground/50 backdrop-blur-sm"
        onClick={closeContactModal}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="animate-modal-pop relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="kicker text-primary">Contact</span>
            <h2 id="contact-modal-title" className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
              {CONTACT_H1}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeContactModal}
            aria-label="Close contact form"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground/5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ContactForm />
      </div>
    </div>,
    document.body,
  )
}
