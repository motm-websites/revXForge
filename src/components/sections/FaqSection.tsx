import { useState } from 'react'
import type { FaqItem } from '../../data/types'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

export function FaqSection({ faqs, title = 'Frequently Asked Questions' }: { faqs: FaqItem[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  if (!faqs.length) return null

  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="container-px mx-auto max-w-container">
        <div className="mb-10">
          <SectionHeading eyebrow="FAQ" title={title} />
        </div>
        <Reveal className="mx-auto flex max-w-3xl flex-col divide-y divide-border rounded-xl border border-border bg-card shadow-sm">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={faq.question}>
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-foreground/[0.02]"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-display text-sm font-semibold text-foreground sm:text-base">{faq.question}</span>
                  <svg
                    width="14" height="14" viewBox="0 0 12 12" fill="none"
                    className={`shrink-0 text-primary transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                  >
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
                <div
                  className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="min-h-0">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">{faq.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
