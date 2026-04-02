'use client'

import { motion } from 'framer-motion'
import { Star, StarHalf, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Nathalie D.',
    city: 'Roubaix',
    rating: 5,
    work: 'Rénovation complète de toiture',
    text: 'Équipe très professionnelle et ponctuelle. Le chantier a été impeccable du début à la fin, aucune mauvaise surprise sur le devis. Je recommande les yeux fermés.',
  },
  {
    name: 'Karim B.',
    city: 'Wattrelos',
    rating: 5,
    work: 'Réparation de fuite urgente',
    text: 'Intervention rapide après un gros orage. Ils sont venus le lendemain de mon appel, le problème a été réglé en une demi-journée. Prix très correct.',
  },
  {
    name: 'Christine L.',
    city: 'Croix',
    rating: 4.5,
    work: 'Remplacement de gouttières',
    text: 'Bon travail dans l\'ensemble. Les gouttières sont bien posées et ça a changé la vie côté évacuation d\'eau. Seul petit bémol, un léger retard au démarrage du chantier.',
  },
  {
    name: 'Philippe M.',
    city: 'Hem',
    rating: 5,
    work: 'Isolation de combles',
    text: 'On a tout de suite senti la différence cet hiver. L\'isolation est excellente et l\'équipe a laissé le chantier propre. Très satisfait du résultat.',
  },
]

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const hasHalf = rating % 1 !== 0
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} size={16} className="fill-accent text-accent" />
      ))}
      {hasHalf && <StarHalf size={16} className="fill-accent text-accent" />}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="py-24 bg-white">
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
            Témoignages
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Ce que disent nos clients
          </h2>
          <div className="inline-flex items-center gap-2 mt-6 bg-primary-50 px-5 py-2.5 rounded-full">
            <Star size={18} className="fill-accent text-accent" />
            <span className="font-semibold text-primary-dark">4.9/5</span>
            <span className="text-gray-500 text-sm">
              — basé sur nos derniers avis
            </span>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <Quote
                size={32}
                className="text-primary-50 absolute top-6 right-6"
              />
              <StarRating rating={review.rating} />
              <p className="text-gray-700 mt-4 mb-6 leading-relaxed text-[15px]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-neutral-dark">
                    {review.name}
                  </p>
                  <p className="text-gray-400 text-sm">{review.city}</p>
                </div>
                <span className="text-xs bg-neutral-light text-gray-500 px-3 py-1 rounded-full">
                  {review.work}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
