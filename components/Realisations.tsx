'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const realisations = [
  {
    src: '/images/realisation-1.png',
    title: 'Réfection complète',
    description: 'Remplacement intégral de la couverture — Roubaix',
    alt: 'Réfection complète de toiture à Roubaix par ABK Couverture',
  },
  {
    src: '/images/realisation-2.png',
    title: 'Détail de finition',
    description: 'Pose d\'ardoises avec finitions soignées',
    alt: 'Détail de pose d\'ardoises par ABK Couverture',
  },
  {
    src: '/images/realisation-3.png',
    title: 'Rénovation & lucarnes',
    description: 'Rénovation avec reprise des lucarnes — Wattrelos',
    alt: 'Rénovation de toiture avec lucarnes à Wattrelos par ABK Couverture',
  },
]

export default function Realisations() {
  return (
    <section id="realisations" className="py-24 bg-neutral-light">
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
            Notre savoir-faire
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Nos réalisations
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Découvrez quelques-uns de nos derniers chantiers dans la métropole lilloise
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {realisations.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </div>
              </div>
              {/* Bottom gradient always visible */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent group-hover:opacity-0 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-6 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="font-heading text-lg font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
