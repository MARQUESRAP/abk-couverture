'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const villes = [
  'Roubaix',
  'Tourcoing',
  'Lille',
  'Wattrelos',
  'Croix',
  'Hem',
  'Wasquehal',
  'Villeneuve-d\'Ascq',
  'Marcq-en-Barœul',
  'Lannoy',
  'Leers',
  'Lys-lez-Lannoy',
  'Mouvaux',
  'Bondues',
  'Forest-sur-Marque',
]

export default function ZoneIntervention() {
  return (
    <section className="py-24 bg-neutral-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Proximité
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Notre zone d&apos;intervention
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Nous intervenons à Roubaix et dans toute la métropole lilloise
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-[480px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d80867.7!2d3.1!3d50.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c32f5e5b8e614d%3A0x40af13e8163c1290!2sRoubaix!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zone d'intervention ABK Couverture — Roubaix et métropole lilloise"
            />
          </motion.div>

          {/* Cities */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {villes.map((ville, index) => (
                <motion.div
                  key={ville}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow-sm"
                >
                  <MapPin size={14} className="text-accent flex-shrink-0" />
                  <span className="text-sm text-neutral-dark font-medium">
                    {ville}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-primary-50 rounded-2xl border border-primary/10">
              <p className="text-primary-dark text-sm leading-relaxed">
                <strong>Rayon d&apos;intervention : environ 30 km</strong> autour de
                Roubaix. Votre commune n&apos;est pas listée ? Contactez-nous, nous
                intervenons probablement chez vous.
              </p>
              <a
                href="#contact"
                className="inline-block mt-3 text-accent font-semibold text-sm hover:underline"
              >
                Nous contacter →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
