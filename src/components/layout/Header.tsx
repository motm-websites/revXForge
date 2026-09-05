import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HEADER_NAV } from '../../data/site'
import { LinkButton } from '../ui/Button'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenGroup(null)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full lg:p-4">
      <div
        className={`mx-auto max-w-container border-b border-border bg-background/95 backdrop-blur-md transition-shadow duration-300 lg:rounded-full lg:border lg:border-border/70 lg:border-b-border/70 ${
          scrolled ? 'shadow-[0_4px_20px_-8px_rgba(15,15,15,0.12)] lg:shadow-lg' : 'lg:shadow-[0_2px_16px_-4px_rgba(15,15,15,0.08)]'
        }`}
      >
        <div className="container-px mx-auto flex h-16 max-w-container items-center gap-3 sm:h-[72px] lg:h-20 lg:gap-3 lg:px-5">
          {/* Branding cluster: MOTM Technologies logo + RevXForge + parent-brand attribution */}
          <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <Link to="/" className="inline-flex shrink-0 items-center" aria-label="MOTM Technologies">
              <img
                src="/images/motm-logo.png"
                alt="MOTM Technologies"
                className="h-9 w-auto max-w-[110px] sm:h-10 sm:max-w-none lg:h-11"
              />
            </Link>

            <Link
              to="/"
              className="shrink-0 whitespace-nowrap font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-foreground/80 sm:text-xl"
              aria-label="RevXForge home"
            >
              Rev<span className="text-primary">X</span>Forge
            </Link>

            <span className="hidden h-6 w-px shrink-0 bg-border xl:block" aria-hidden="true" />

            <p className="hidden min-w-0 whitespace-nowrap text-sm text-muted-foreground xl:block">
              A brand under{' '}
              <a
                href="https://www.motm.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground/80 underline-offset-2 transition-colors duration-200 hover:text-primary hover:underline"
              >
                MOTM Technologies
              </a>
            </p>
          </div>

          <span className="hidden h-6 w-px shrink-0 bg-border lg:block" aria-hidden="true" />

          <nav className="hidden shrink-0 items-center gap-1 lg:flex" aria-label="Primary">
            {HEADER_NAV.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to as string}
                    className={({ isActive }) =>
                      `rounded-md px-4 py-2 font-display text-sm font-medium transition-colors ${
                        isActive ? 'text-primary' : 'text-foreground/80 hover:text-foreground'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              }
              return (
                <div key={item.label} className="group relative">
                  <button
                    className="flex items-center gap-1 rounded-md px-4 py-2 font-display text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
                    aria-haspopup="true"
                  >
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="mt-px transition-transform duration-200 group-hover:rotate-180">
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="invisible absolute left-0 top-full w-80 translate-y-2 rounded-xl border border-border bg-card p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="flex flex-col gap-0.5 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-foreground/5"
                      >
                        <span className="font-display text-sm font-semibold text-foreground">{child.label}</span>
                        <span className="text-xs leading-snug text-muted-foreground">{child.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:ml-auto lg:flex">
            <LinkButton to="/diagnostic" variant="primary" size="md" className="rounded-full">
              Run the Diagnostic
            </LinkButton>
          </div>

          <button
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground/5 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <div className="container-px mx-auto max-w-container py-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {HEADER_NAV.map((item) => {
                  if (!item.children) {
                    return (
                      <Link
                        key={item.label}
                        to={item.to as string}
                        className="rounded-md px-3 py-3 font-display text-base font-medium text-foreground/85"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )
                  }
                  const isOpen = openGroup === item.label
                  return (
                    <div key={item.label} className="border-b border-border last:border-0">
                      <button
                        className="flex w-full items-center justify-between rounded-md px-3 py-3 font-display text-base font-medium text-foreground/85"
                        onClick={() => setOpenGroup(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                      >
                        {item.label}
                        <svg
                          width="12" height="12" viewBox="0 0 12 12" fill="none"
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        >
                          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="flex flex-col gap-1 pb-3 pl-3">
                          {item.children.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className="rounded-md px-3 py-2 text-sm text-muted-foreground"
                              onClick={() => setMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </nav>
              <div className="mt-4">
                <LinkButton to="/diagnostic" variant="primary" size="md" className="w-full">
                  Run the Diagnostic
                </LinkButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
