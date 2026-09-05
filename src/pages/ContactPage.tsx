import { useSeo } from '../lib/seo'
import { CONTACT_META, CONTACT_H1, CONTACT_HERO, CONTACT_INTRO, CONTACT_REASONS, CONTACT_FAQS } from '../data/contact'
import { FaqSection } from '../components/sections/FaqSection'
import { ContactForm } from '../components/sections/ContactForm'
import { Reveal } from '../components/ui/Reveal'

export default function ContactPage() {
  useSeo({
    title: CONTACT_META.metaTitle,
    description: CONTACT_META.metaDescription,
    path: '/contact',
    faqs: CONTACT_FAQS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  })

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-24">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-24 right-[-8%] h-[380px] w-[460px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="container-px relative mx-auto max-w-container">
          <span className="reveal kicker text-primary">Contact</span>
          <h1
            className="reveal mt-5 max-w-2xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl"
            style={{ animationDelay: '80ms' }}
          >
            {CONTACT_H1}
          </h1>
          <p className="reveal mt-5 max-w-xl text-lg leading-relaxed text-foreground/70" style={{ animationDelay: '160ms' }}>
            {CONTACT_HERO}
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto grid max-w-container gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-6">
            <p className="text-sm leading-relaxed text-foreground/80">{CONTACT_INTRO}</p>
            <div className="flex flex-col gap-3">
              {CONTACT_REASONS.map((r) => (
                <div
                  key={r.value}
                  className="rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <p className="font-display text-sm font-semibold text-foreground">{r.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{r.description}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={CONTACT_FAQS} />
    </>
  )
}
