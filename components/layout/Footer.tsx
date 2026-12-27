import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Formations", href: "/formations" },
  { label: "Formateurs", href: "/formateurs" },
  { label: "Vie au centre", href: "/vie-au-centre" },
  { label: "Admissions", href: "/admissions" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/waradys"
        target="_blank"
        rel="noopener noreferrer"
        title="Facebook du Centre WARADY"
        aria-label="Visiter la page Facebook du Centre WARADY"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#582E23] transition-colors hover:bg-[#F47927] hover:text-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
        </svg>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/23566326442"
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp du Centre WARADY"
        aria-label="Contacter le Centre WARADY sur WhatsApp"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#582E23] transition-colors hover:bg-[#F47927] hover:text-white"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.5 3.5A11.8 11.8 0 0 0 3.1 19.2L1.5 22.5l3.5-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 20a9.5 9.5 0 0 1-4.8-1.3l-.3-.2-2.1 1 1-2-.2-.3A9.5 9.5 0 1 1 12 20Zm5.2-7.1c-.3-.2-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.2s-.7.9-.9 1.1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.3 3.9 2.5 1.1 2.5.7 3 .7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z" />
        </svg>
      </a>

      {/* Téléphone */}
      <a
        href="tel:+23591719798"
        title="Appeler le Centre WARADY"
        aria-label="Appeler le Centre WARADY au +235 91 71 97 98"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#582E23] transition-colors hover:bg-[#F47927] hover:text-white"
      >
        <PhoneIcon />
      </a>
    </div>
  );
}

function ContactIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[#F47927]">
      {children}
    </span>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.2 11.2 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.2 11.2 0 0 0 .56 3.5 1 1 0 0 1-.25 1l-2.2 2.3Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-[5px] border-[#DB691C] bg-[#582E23] text-white">
      {/* Version desktop */}
      <div className="mx-auto hidden max-w-[1440px] px-8 pt-8 md:block lg:px-12">
        <div className="grid grid-cols-[1.15fr_0.9fr_1.1fr_0.65fr] gap-8 pb-7">
          {/* Logo et slogan */}
          <div className="flex flex-col items-start gap-3">
            <Link
              href="/"
              aria-label="Centre WARADY - Accueil"
              className="inline-flex"
            >
              <Image
                src="/logos/logo-warady-second.svg"
                alt="Centre WARADY"
                width={230}
                height={100}
                className="h-auto w-[180px] object-contain rounded-3xl"
              />
            </Link>

            <p className="text-xs italic leading-relaxed text-white/80">
              Former aujourd&apos;hui,
              <br />
              réussir demain.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-[#F47927]">
              Liens rapides
            </h3>

            <nav
              aria-label="Liens rapides du pied de page"
              className="flex flex-col items-start gap-2.5 text-xs text-white/90"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#F47927]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Coordonnées officielles */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-[#F47927]">Contact</h3>

            <div className="flex flex-col gap-3 text-xs text-white/90">
              <div className="flex items-start gap-2">
                <ContactIcon>
                  <LocationIcon />
                </ContactIcon>

                <span>Chagoua, N&apos;Djaména, Tchad</span>
              </div>

              <a
                href="tel:+23566326442"
                className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
              >
                <ContactIcon>
                  <PhoneIcon />
                </ContactIcon>
                +235 66 32 64 42
              </a>

              <a
                href="tel:+23591719798"
                className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
              >
                <ContactIcon>
                  <PhoneIcon />
                </ContactIcon>
                +235 91 71 97 98
              </a>

              <a
                href="mailto:warady2020@gmail.com"
                className="flex items-center gap-2 break-all transition-colors hover:text-[#F47927]"
              >
                <ContactIcon>
                  <MailIcon />
                </ContactIcon>
                warady2020@gmail.com
              </a>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="mb-4 text-sm font-bold">Suivez-nous</h3>

            <SocialIcons />

            <p className="mt-3 text-[11px] text-white/65">
              Retrouvez nos actualités et nos activités.
            </p>
          </div>
        </div>
      </div>

      {/* Version mobile */}
      <div className="md:hidden">
        {/* Bloc assistance */}
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F47927]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
                <path d="M3 13h3v6H5a2 2 0 0 1-2-2v-4Zm18 0h-3v6h1a2 2 0 0 0 2-2v-4Z" />
                <path d="M18 19a6 6 0 0 1-6 3" />
              </svg>
            </span>

            <div>
              <h3 className="text-sm font-bold">Besoin d&apos;aide ?</h3>

              <p className="mt-1 max-w-[190px] text-[11px] leading-relaxed text-white/80">
                Notre équipe est à votre écoute pour répondre à toutes vos
                questions.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#DB691C] px-3 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#F47927]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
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
              src="/logos/logo-warady-second.svg"
              alt="Centre WARADY"
              width={160}
              height={65}
              className="h-auto w-[60px] object-contain rounded-xl"
            />
          </Link>

          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
