import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">Page introuvable</h1>
        <p className="mt-4 text-lg text-light-textSecondary dark:text-dark-textSecondary">
          Le lien est invalide ou la page a été déplacée.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-4 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
          >
            Retour Accueil
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-2xl bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border text-light-text dark:text-dark-text font-semibold transition-all hover:border-primary/40 hover:shadow-soft-hover"
          >
            Parler à un Développeur
          </Link>
        </div>
      </div>
    </main>
  );
}
