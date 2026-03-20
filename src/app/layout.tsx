import type { Metadata } from 'next'
import './globals.css'
import Header from './components/layout/header'
import Footer from './components/layout/footer/Footer'
import ScrollToTop from './components/scroll-to-top'
import BookingPanel from './components/common/BookingPanel'
import { EnquiryModalProvider } from './context/EnquiryModalContext'
import AppShell from './components/preloader/AppShell'

export const metadata: Metadata = {
  title: {
    default: 'Navaro | Curated Travel for Solo Explorers',
    template: '%s | Navaro',
  },
  description: 'Premium curated travel experiences for solo travellers.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' style={{ scrollBehavior: 'auto' }}>
      <body>
        <EnquiryModalProvider>
          <AppShell>
            <Header />
            {children}
            <Footer />
            <ScrollToTop />
            <BookingPanel />
          </AppShell>
        </EnquiryModalProvider>
      </body>
    </html>
  )
}