import { useSeo } from '../lib/seo'
import { LinkButton } from '../components/ui/Button'

export default function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | RevXForge',
    description: 'The page you are looking for could not be found.',
    path: '/404',
    noindex: true,
  })

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-background py-24">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_20%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-24 left-[-8%] h-[380px] w-[460px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container-px relative mx-auto flex max-w-container flex-col items-start gap-6">
        <span className="reveal kicker text-primary">404</span>
        <h1 className="reveal font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl" style={{ animationDelay: '80ms' }}>
          This page isn't part of the revenue engine.
        </h1>
        <p className="reveal max-w-lg text-lg leading-relaxed text-foreground/70" style={{ animationDelay: '160ms' }}>
          The page you're looking for may have moved or no longer exists. Try the diagnostic, or head back home.
        </p>
        <div className="reveal mt-2 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
          <LinkButton to="/" variant="primary" size="lg">
            Back to Home
          </LinkButton>
          <LinkButton to="/diagnostic" variant="outline" size="lg">
            Run the Diagnostic
          </LinkButton>
        </div>
      </div>
    </section>
  )
}
