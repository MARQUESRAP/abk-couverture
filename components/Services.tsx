'use client'

import { motion } from 'framer-motion'
import { Hammer, Home, Shield, Droplets, Thermometer, Bug } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Couverture neuve',
    description:
      'Installation complète de votre toiture avec des matériaux de qualité. Tuiles, ardoises ou zinc selon vos préférences et le style de votre habitation.',
  },
  {
    icon: Hammer,
    title: 'Rénovation de toiture',
    description:
      'Redonnez vie à votre toit. Remplacement des éléments usés, remise à neuf de l\'étanchéité et traitement préventif pour une toiture durable.',
  },
  {
    icon: Shield,
    title: 'Réparation & entretien',
    description:
      'Fuite, tuile cassée, infiltration ? Nous intervenons rapidement à Roubaix et dans toute la métropole pour sécuriser votre toiture.',
  },
  {
    icon: Droplets,
    title: 'Zinguerie & gouttières',
    description:
      'Pose et réparation de gouttières, chéneaux et descentes d\'eau. Une évacuation efficace pour protéger votre façade et vos fondations.',
  },
  {
    icon: Thermometer,
    title: 'Isolation de toiture',
    description:
      'Réduisez vos factures d\'énergie avec une isolation performante par l\'intérieur ou l\'extérieur. Confort thermique garanti été comme hiver.',
  },
  {
    icon: Bug,
    title: 'Traitement de charpente',
    description:
      'Diagnostic et traitement contre les insectes xylophages et les champignons. Préservez la solidité de votre charpente sur le long terme.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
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
            Ce que nous faisons
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Nos expertises
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-400 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon
                  size={28}
                  className="text-primary group-hover:text-white transition-colors duration-300"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold text-neutral-dark mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-[15px]">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
