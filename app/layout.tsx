import type { Metadata } from 'next'
import { Playfair_Display, Manrope } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ABK Couverture — Couvreur à Roubaix | Devis Gratuit',
  description:
    'Couvreur professionnel à Roubaix et dans la métropole lilloise. Toiture neuve, rénovation, réparation, zinguerie. Devis gratuit sous 24h. Artisan certifié, garantie décennale.',
  keywords: [
    'couvreur roubaix',
    'couvreur lille',
    'toiture roubaix',
    'rénovation toiture nord',
    'ABK Couverture',
    'couvreur métropole lilloise',
    'réparation toiture',
    'zinguerie roubaix',
  ],
  openGraph: {
    title: 'ABK Couverture — Couvreur à Roubaix | Devis Gratuit',
    description:
      'Couvreur professionnel à Roubaix et dans la métropole lilloise. Toiture neuve, rénovation, réparation. Devis gratuit sous 24h.',
    locale: 'fr_FR',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': '#ABKCouverture',
  name: 'ABK Couverture',
  description:
    'Couvreur professionnel à Roubaix. Toiture neuve, rénovation, réparation, zinguerie et isolation.',
  telephone: '+33614186298',
  email: 'abkcouverture@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '22, rue Jacques Prévert',
    addressLocality: 'Roubaix',
    postalCode: '59100',
    addressCountry: 'FR',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 50.6942,
      longitude: 3.1746,
    },
    geoRadius: '30000',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '08:00',
      closes: '12:00',
    },
  ],
  priceRange: '€€',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
