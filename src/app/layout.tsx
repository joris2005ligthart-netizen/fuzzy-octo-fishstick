import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ThemeProvider } from '@/components/providers/theme-provider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Choconnect - Premium Chocolade Geschenken voor Bedrijven',
  description:
    'Gepersonaliseerde premium chocolade geschenken voor bedrijven. Waardering geproefd.',
  keywords: [
    'chocolade geschenken',
    'bedrijfsgeschenken',
    'gepersonaliseerde chocolade',
    'B2B chocolade',
    'relatiegeschenken',
  ],
  authors: [{ name: 'Choconnect' }],
  openGraph: {
    title: 'Choconnect - Premium Chocolade Geschenken',
    description: 'Gepersonaliseerde premium chocolade geschenken voor bedrijven',
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Choconnect',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider initialTheme="default">
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
