import { Link } from 'react-router-dom'
import type { CtaLink } from '../../data/types'
import { Reveal } from '../ui/Reveal'
import { useContactModal } from '../../contexts/ContactModalContext'

const pillClass =
  'group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-sm'

export function RelatedLinks({ links }: { links: CtaLink[] }) {
  const { openContactModal } = useContactModal()
  if (!links.length) return null
  return (
    <section className="border-b border-border bg-background py-14">
      <div className="container-px mx-auto max-w-container">
        <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Continue exploring
        </p>
        <Reveal className="flex flex-wrap gap-3">
          {links.map((link) =>
            link.to === '/contact' ? (
              <button key={link.to} type="button" onClick={openContactModal} className={pillClass}>
                {link.label}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M2 6h8m0 0L6 2m4 4L6 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ) : (
              <Link key={link.to} to={link.to} className={pillClass}>
                {link.label}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M2 6h8m0 0L6 2m4 4L6 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ),
          )}
        </Reveal>
      </div>
    </section>
  )
}
