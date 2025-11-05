'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigationLinks = [
  { href: '/zakelijk', label: 'Zakelijk' },
  { href: '/producten', label: 'Producten' },
  { href: '/over-ons', label: 'Over Ons' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-chocolate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-xl font-bold text-chocolate-800 hover:text-chocolate-900 transition-colors"
        >
          <span className="text-gradient">Choconnect</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-chocolate-700 hover:text-chocolate-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* CTA Button */}
          <Link
            href="/offerte"
            className="inline-flex items-center justify-center rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 transition-colors"
          >
            Offerte Aanvragen
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden rounded-md p-2 text-chocolate-700 hover:bg-chocolate-100 hover:text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={cn(
          'md:hidden transition-all duration-300 ease-in-out overflow-hidden',
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="border-t border-chocolate-200 bg-white px-4 pb-4 pt-2 space-y-1">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-md px-3 py-2 text-base font-medium text-chocolate-700 hover:bg-chocolate-100 hover:text-chocolate-900 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/offerte"
            className="mt-2 block w-full rounded-lg bg-amber-600 px-3 py-2 text-center text-base font-semibold text-white hover:bg-amber-700 transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Offerte Aanvragen
          </Link>
        </div>
      </div>
    </header>
  )
}
