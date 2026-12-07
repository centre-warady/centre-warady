import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Formations", href: "/formations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      <span
        title="Facebook"
        aria-label="Facebook"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073B2E] transition-colors hover:bg-[#E8BD63]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
        </svg>
      </span>

      <span
        title="YouTube"
        aria-label="YouTube"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073B2E] transition-colors hover:bg-[#E8BD63]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
        </svg>
      </span>

      <span
        title="LinkedIn"
        aria-label="LinkedIn"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073B2E] transition-colors hover:bg-[#E8BD63]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9.5V9Z" />
        </svg>
      </span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#073B2E] text-white">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Partie principale du Footer */}
        <div className="flex flex-col items-center justify-between gap-7 py-8 md:flex-row">
          {/* Logo officiel */}
          <Link
            href="/"
            aria-label="Centre de Formation WARADY - Accueil"
            className="shrink-0 rounded-lg bg-white p-2"
          >
            <Image
              src="/logos/logo-warady.jpeg"
              alt="WARADY - Centre de Formation"
              width={180}
              height={186}
              className="h-[100px] w-auto object-contain"
            />
          </Link>

          {/* Liens de navigation */}
          <nav
            aria-label="Navigation de pied de page"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            {footerLinks.map((item, index) => (
              <div key={item.href} className="flex items-center gap-3">
                <Link
                  href={item.href}
                  className="text-xs font-medium text-white/90 transition-colors hover:text-[#E8BD63]"
                >
                  {item.label}
                </Link>

                {index !== footerLinks.length - 1 && (
                  <span aria-hidden="true" className="text-white/40">
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>

          {/* Réseaux sociaux */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs font-semibold">Suivez-nous :</span>
            <SocialIcons />
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-white/25" />

        {/* Informations légales */}
        <div className="flex flex-col items-center justify-between gap-3 py-4 text-center text-[11px] text-white/80 md:flex-row">
          <p>© 2026 Centre WARADY. Tous droits réservés.</p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-[#E8BD63]"
            >
              Mentions légales
            </Link>

            <Link
              href="/politique-confidentialite"
              className="transition-colors hover:text-[#E8BD63]"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
