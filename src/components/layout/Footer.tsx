import { Link } from 'react-router-dom'
import { FOOTER_NAV, SITE } from '../../data/site'
import { Logo } from './Logo'
import { useContactModal } from '../../contexts/ContactModalContext'

export function Footer() {
  const year = new Date().getFullYear()
  const { openContactModal } = useContactModal()
  return (
    <footer className="dark border-t border-border bg-background">
      <div className="container-px mx-auto max-w-container py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{SITE.tagline}</p>
            <p className="text-xs text-muted-foreground/70">Part of {SITE.parentOrg}</p>
          </div>
          {FOOTER_NAV.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.to}>
                    {link.to === '/contact' ? (
                      <button
                        type="button"
                        onClick={openContactModal}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link to={link.to} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground/80">© {year} {SITE.brand}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/methodology" className="text-xs text-muted-foreground/80 hover:text-foreground">Methodology</Link>
            <Link to="/editorial-standards" className="text-xs text-muted-foreground/80 hover:text-foreground">Editorial Standards</Link>
            <Link to="/sources" className="text-xs text-muted-foreground/80 hover:text-foreground">Sources</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
