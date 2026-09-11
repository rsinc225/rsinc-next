import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import ContactModal from "@/components/ui/ContactModal";

const services = [
  { name: "Sites Premium", href: "/services" },
  { name: "Applications Multi-Plateformes", href: "/services" },
  { name: "Sécurité & Maintenance", href: "/services" },
  { name: "Optimisation SEO", href: "/services" },
  { name: "Automatisation & Bots", href: "/services" },
];

const legalInfos = [
  "N° Contribuable: 2400695Y",
  "RCCM: CI-ABJ-03-2024-B13-01933",
  "Forme juridique: SARL",
  "Régime fiscal: Réel normal",
  "Capital: 1 000 000 FCFA",
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/share/17nr1gf1mJ/", label: "Facebook" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/assemien-ines-martial-d-n-douba-087482377/", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-light-surfaceElevated dark:bg-dark-surface border-t border-light-border/10 dark:border-dark-border/30 pt-20 pb-32 md:pb-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <Logo size={40} />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-light-text dark:text-dark-text tracking-tight leading-none">
                  RSINC
                </span>
                <span className="text-[10px] font-semibold text-primary uppercase tracking-widest leading-none">
                  Digital
                </span>
              </div>
            </Link>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
              Sites, applications et intégrations Mobile Money. Depuis Abidjan, pour la Côte d&apos;Ivoire.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-full bg-light-background dark:bg-white/5 hover:bg-primary hover:text-white dark:hover:bg-primary transition-all text-light-textSecondary dark:text-dark-textSecondary"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-light-text dark:text-dark-text mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link 
                    href={service.href}
                    className="text-sm text-light-textSecondary dark:text-dark-textSecondary hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/50 group-hover:w-2 transition-all"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-light-text dark:text-dark-text mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <ContactModal />
              </li>
              <li>
                <a href="mailto:contact@rsincdigital.online" className="flex items-start gap-3 group">
                  <Mail size={18} className="text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary group-hover:text-primary transition-colors">
                    contact@rsincdigital.online
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-primary mt-0.5" />
                  <span className="text-sm text-light-textSecondary dark:text-dark-textSecondary">
                    Port-Bouet Adjoufou,<br />Abidjan, Côte d&apos;Ivoire
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-light-text dark:text-dark-text mb-6">
              Légal
            </h4>
            <ul className="space-y-2">
              {legalInfos.map((info) => (
                <li key={info} className="text-xs text-light-textSecondary dark:text-dark-textSecondary/60">
                  {info}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-light-border/10 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-light-textSecondary dark:text-dark-textSecondary/60">
            © {new Date().getFullYear()} Rehoboth Sther.Inc. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="text-xs text-light-textSecondary dark:text-dark-textSecondary/60 hover:text-primary transition-colors">
              Mentions Légales
            </Link>
            <Link href="/politique-confidentialite" className="text-xs text-light-textSecondary dark:text-dark-textSecondary/60 hover:text-primary transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
