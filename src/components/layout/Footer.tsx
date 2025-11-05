import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  about: [
    { href: '/over-ons', label: 'Over Choconnect' },
    { href: '/ons-proces', label: 'Ons Proces' },
    { href: '/duurzaamheid', label: 'Duurzaamheid' },
    { href: '/kwaliteit', label: 'Kwaliteit' },
  ],
  links: [
    { href: '/zakelijk', label: 'Voor Bedrijven' },
    { href: '/producten', label: 'Producten' },
    { href: '/personalisatie', label: 'Personalisatie' },
    { href: '/voorbeelden', label: 'Voorbeelden' },
  ],
  legal: [
    { href: '/algemene-voorwaarden', label: 'Algemene Voorwaarden' },
    { href: '/privacy', label: 'Privacy' },
  ],
}

const socialLinks = [
  { href: 'https://facebook.com', label: 'Facebook', icon: Facebook },
  { href: 'https://instagram.com', label: 'Instagram', icon: Instagram },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: Linkedin },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Over Choconnect</h3>
            <p className="text-sm mb-4">
              Premium gepersonaliseerde chocolade geschenken voor bedrijven.
              Waardering geproefd.
            </p>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-amber-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigatie</h3>
            <ul className="space-y-2">
              {footerLinks.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-amber-500 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">Juridisch</h4>
              <ul className="space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-amber-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@choconnect.nl"
                  className="text-sm hover:text-amber-500 transition-colors"
                >
                  info@choconnect.nl
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+31201234567"
                  className="text-sm hover:text-amber-500 transition-colors"
                >
                  +31 (0)20 123 4567
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <address className="text-sm not-italic">
                  Amsterdam, Nederland
                </address>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Volg Ons</h3>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="text-gray-400 hover:text-amber-500 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                )
              })}
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">Nieuwsbrief</h4>
              <p className="text-sm mb-3">
                Ontvang inspiratie en speciale aanbiedingen
              </p>
              <Link
                href="/nieuwsbrief"
                className="inline-block text-sm text-amber-500 hover:text-amber-400 font-medium transition-colors"
              >
                Aanmelden →
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-center text-sm">
            © {currentYear} Choconnect. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  )
}
