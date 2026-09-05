import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import { ContactModalProvider } from '../../contexts/ContactModalContext'
import { ContactModal } from '../sections/ContactModal'

export function Layout() {
  return (
    <ContactModalProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <ContactModal />
      </div>
    </ContactModalProvider>
  )
}
