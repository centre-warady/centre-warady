import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Formations", href: "/formations" },
  { label: "Formateurs", href: "/formateurs" },
  { label: "Vie au centre", href: "/vie-au-centre" },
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

function ContactIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[#E8BD63]">
      {children}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-[5px] border-[#E8BD63] bg-[#073B2E] text-white">
      {/* Version desktop */}
      <div className="mx-auto hidden max-w-[1440px] px-8 pt-7 md:block lg:px-12">
        <div className="grid grid-cols-[1.15fr_0.9fr_1.1fr_0.65fr] gap-8 pb-6">
          {/* Logo et slogan */}
          <div className="flex flex-col items-start gap-2">
            <Link
              href="/"
              aria-label="Centre WARADY - Accueil"
              className="inline-flex"
            >
              <Image
                src="/logos/logo-warady.jpeg"
                alt="Centre WARADY"
                width={230}
                height={100}
                className="h-auto w-[180px] object-contain"
              />
            </Link>
            <p className="text-[11px] italic text-white/75">
              Former aujourd&apos;hui, réussir demain
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#E8BD63]">
              Liens rapides
            </h3>
            <nav
              aria-label="Liens rapides du pied de page"
              className="flex flex-col items-start gap-2 text-xs text-white/90"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#E8BD63]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Coordonnées */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#E8BD63]">Contact</h3>
            <div className="flex flex-col gap-2.5 text-xs text-white/90">
              <div className="flex items-start gap-2">
                <ContactIcon>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </ContactIcon>
                <span>Chagoua, 7e Arr., N&apos;Djamena, Tchad</span>
              </div>

              <a
                href="tel:+23566000000"
                className="flex items-center gap-2 transition-colors hover:text-[#E8BD63]"
              >
                <ContactIcon>
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.2 11.2 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.2 11.2 0 0 0 .56 3.5 1 1 0 0 1-.25 1l-2.2 2.3Z" />
                  </svg>
                </ContactIcon>
                +235 66 00 00 00
              </a>

              <a
                href="mailto:contact@warady.td"
                className="flex items-center gap-2 transition-colors hover:text-[#E8BD63]"
              >
                <ContactIcon>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </ContactIcon>
                contact@warady.td
              </a>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="mb-3 text-sm font-bold">Suivez-nous :</h3>
            <SocialIcons />
          </div>
        </div>

        {/* Barre inférieure desktop */}
        <div className="flex items-center justify-between gap-4 border-t border-white/30 py-3 text-[11px] text-white/80">
          <p>© 2026 Centre WARADY. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-[#E8BD63]"
            >
              Mentions légales
            </Link>
            <span className="text-white/40">|</span>
            <Link
              href="/politique-confidentialite"
              className="transition-colors hover:text-[#E8BD63]"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>

      {/* Version mobile */}
      <div className="md:hidden">
        {/* Bloc assistance */}
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#E8BD63]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-7 w-7"
              >
                <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
                <path d="M3 13h3v6H5a2 2 0 0 1-2-2v-4Zm18 0h-3v6h1a2 2 0 0 0 2-2v-4Z" />
                <path d="M18 19a6 6 0 0 1-6 3" />
              </svg>
            </span>
            <div>
              <h3 className="text-sm font-bold">Besoin dapos;aide ?</h3>
              <p className="mt-1 max-w-[190px] text-[11px] leading-relaxed text-white/80">
                Notre équipe est à votre écoute pour répondre à toutes vos
                questions.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#E8BD27] px-3 py-2 text-[11px] font-bold text-[#073B2E] shadow-md transition-colors hover:bg-[#F2CB55]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z" />
              <path d="M8 11h8" />
            </svg>
            Nous contacter
          </Link>
        </div>

        {/* Ligne logo et réseaux sociaux */}
        <div className="flex items-center justify-between border-t border-white/20 px-5 py-4">
          <Link href="/" aria-label="Centre WARADY - Accueil">
            <Image
              src="/logos/logo-warady.jpeg"
              alt="Centre WARADY"
              width={170}
              height={75}
              className="h-auto w-[125px] object-contain"
            />
          </Link>
          <SocialIcons />
        </div>

        {/* Informations légales mobile */}
        <div className="border-t border-white/20 px-4 py-3 text-center text-[10px] text-white/75">
          <p>© 2026 Centre WARADY. Tous droits réservés.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
            <Link href="/mentions-legales" className="hover:text-[#E8BD63]">
              Mentions légales
            </Link>
            <span aria-hidden="true">|</span>
            <Link
              href="/politique-confidentialite"
              className="hover:text-[#E8BD63]"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
