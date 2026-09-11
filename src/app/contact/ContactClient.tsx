"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, Send, Facebook, Linkedin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/ui/ContactModal";

export default function ContactClient() {
  const shouldReduceMotion = useReducedMotion();

  const fadeIn = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      };

  const slideLeft = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
      };

  const slideRight = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
      };

  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          {...fadeIn}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-h2 mb-6 text-primary">Contactez-nous</h1>
          <p className="text-xl text-light-textSecondary dark:text-dark-textSecondary max-w-2xl mx-auto">
            Décrivez votre projet. Réponse sous 48h ouvrées.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            {...slideLeft}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-light-surface dark:bg-dark-surfaceElevated p-8 rounded-3xl shadow-soft border border-light-border dark:border-dark-border">
              <h3 className="text-h3 mb-6">Nos Coordonnées</h3>

              <div className="space-y-6">
                <ContactModal />

                <div className="flex items-center gap-4 p-4 rounded-xl">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Contact</p>
                    <p className="font-semibold">Utilisez le formulaire ci-contre</p>
                  </div>
                </div>

                <a href="mailto:contact@rsincdigital.online" className="flex items-center gap-4 p-4 hover:bg-primary/5 rounded-xl transition-colors group">
                  <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Email</p>
                    <p className="font-semibold">contact@rsincdigital.online</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 hover:bg-primary/5 rounded-xl transition-colors group">
                  <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary">Adresse</p>
                    <p className="font-semibold">Port-Bouet Adjoufou, Abidjan</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-light-border dark:border-dark-border">
                <h4 className="font-semibold mb-4">Suivez-nous</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/share/17nr1gf1mJ/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-brand-facebook text-white rounded-full hover:opacity-90 transition-opacity shadow-lg hover:shadow-brand-facebook/30"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/assemien-ines-martial-d-n-douba-087482377/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-brand-linkedin text-white rounded-full hover:opacity-90 transition-opacity shadow-lg hover:shadow-brand-linkedin/30"
                  >
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            {...slideRight}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form className="bg-light-surface dark:bg-dark-surfaceElevated p-8 rounded-3xl shadow-soft border border-light-border dark:border-dark-border space-y-6">
              <h3 className="text-h3 mb-2">Envoyez un message</h3>
              <p className="text-light-textSecondary dark:text-dark-textSecondary mb-6">
                Réponse garantie sous 48h ouvrées, du lundi au samedi.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Nom complet</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Sujet</label>
                <select
                  id="subject"
                  className="w-full px-4 py-3 rounded-xl bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="devis">Demande de devis</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="support">Support technique</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Décrivez votre projet..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 group"
              >
                Envoyer le message
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
