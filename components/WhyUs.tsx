'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, BadgeCheck, MapPin, ShieldCheck } from 'lucide-react'

const advantages = [
  {
    icon: Clock,
    title: 'Devis gratuit sous 24h',
    description: 'Réponse rapide et devis détaillé sans engagement',
  },
  {
    icon: BadgeCheck,
    title: 'Artisan certifié & assuré',
    description: 'Qualifications professionnelles et assurance décennale',
  },
  {
    icon: MapPin,
    title: 'Intervention métropole lilloise',
    description: 'Roubaix, Lille, Tourcoing et toutes les communes alentour',
  },
  {
    icon: ShieldCheck,
    title: 'Garantie décennale',
    description: 'Vos travaux couverts pendant 10 ans en toute sérénité',
  },
]

const stats = [
  { value: 250, suffix: '', label: 'toitures réalisées' },
  { value: 12, suffix: '', label: "ans d'expérience" },
  { value: 100, suffix: '%', label: 'clients satisfaits' },
]

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number
  suffix: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref}>
      +{count}
      {suffix}
    </span>
  )
}

export default function WhyUs() {
  return (
    <section className="py-24 bg-primary-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">
            Nos engagements
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Pourquoi choisir ABK Couverture ?
          </h2>
        </motion.div>

        {/* Advantages */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {advantages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <item.icon size={30} className="text-accent" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-accent mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/70 text-sm md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
