'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-white">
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
            Parlons de votre projet
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-neutral-dark mt-3">
            Demandez votre devis gratuit
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full text-center p-12 bg-primary-50 rounded-2xl"
              >
                <CheckCircle2 size={56} className="text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold text-primary-dark mb-2">
                  Merci pour votre demande !
                </h3>
                <p className="text-gray-600">
                  Nous vous recontactons sous 24h.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Nom complet
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none transition-all text-neutral-dark"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none transition-all text-neutral-dark"
                      placeholder="06 00 00 00 00"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none transition-all text-neutral-dark"
                      placeholder="jean@exemple.fr"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Votre projet
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent/30 focus:border-accent outline-none transition-all resize-none text-neutral-dark"
                    placeholder="Décrivez votre besoin : type de travaux, surface, urgence..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
                >
                  <Send size={20} />
                  Envoyer ma demande
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-neutral-light rounded-2xl p-8 space-y-6">
              <h3 className="font-heading text-xl font-semibold text-neutral-dark">
                Nos coordonnées
              </h3>
              <div className="space-y-5">
                <a
                  href="tel:0614186298"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone
                      size={20}
                      className="text-primary group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Téléphone</p>
                    <p className="font-semibold text-neutral-dark group-hover:text-primary transition-colors">
                      06 14 18 62 98
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:abkcouverture@gmail.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail
                      size={20}
                      className="text-primary group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-neutral-dark group-hover:text-primary transition-colors">
                      abkcouverture@gmail.com
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Adresse</p>
                    <p className="font-semibold text-neutral-dark">
                      22, rue Jacques Prévert
                    </p>
                    <p className="text-gray-600">59100 Roubaix</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Horaires</p>
                    <p className="font-semibold text-neutral-dark">
                      Lun – Ven : 7h – 19h
                    </p>
                    <p className="text-gray-600">Sam : 8h – 12h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Urgent CTA */}
            <div className="bg-primary rounded-2xl p-8 text-white text-center">
              <h3 className="font-heading text-xl font-semibold mb-2">
                Besoin urgent ?
              </h3>
              <p className="text-white/70 mb-5 text-sm">
                Fuite, dégât des eaux, tuile envolée… Appelez-nous directement.
              </p>
              <a
                href="tel:0614186298"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg"
              >
                <Phone size={20} />
                06 14 18 62 98
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
