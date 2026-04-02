'use client'

import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center font-heading font-bold text-lg text-white">
                A
              </div>
              <span className="font-heading text-xl font-semibold">
                ABK Couverture
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Artisan couvreur à Roubaix, nous mettons notre savoir-faire au
              service de votre toiture depuis plus de 12 ans.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Réalisations', href: '#realisations' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:0614186298"
                className="flex items-center gap-3 text-gray-400 hover:text-accent transition-colors text-sm"
              >
                <Phone size={16} />
                06 14 18 62 98
              </a>
              <a
                href="mailto:abkcouverture@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-accent transition-colors text-sm"
              >
                <Mail size={16} />
                abkcouverture@gmail.com
              </a>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="flex-shrink-0" />
                22, rue Jacques Prévert, 59100 Roubaix
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            ABK Couverture — Tous droits réservés 2026
          </p>
          <a
            href="https://couvreurs-nord.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-accent text-xs transition-colors"
          >
            Site réalisé par couvreurs-nord.fr
          </a>
        </div>
      </div>
    </footer>
  )
}
