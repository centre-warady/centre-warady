"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Formations", href: "/formations", dropdown: true },
  { label: "Formateurs", href: "/formateurs" },
  { label: "Vie au centre", href: "/vie-au-centre", dropdown: true },
  { label: "Admissions", href: "/admissions" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m5 7 5 5 5-5" />
    </svg>
  );
}

function GraduationCapIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-4 text-white">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/waradys"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook du Centre WARADY"
        title="Facebook"
        className="transition-colors hover:text-[#F47927]"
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
        aria-label="Contacter WARADY sur WhatsApp"
        title="WhatsApp"
        className="transition-colors hover:text-[#F47927]"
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
        aria-label="Appeler le Centre WARADY"
        title="Téléphone"
        className="transition-colors hover:text-[#F47927]"
      >
        <PhoneIcon />
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="relative z-40 w-full">
      {/* Bandeau supérieur officiel */}
      <div className="hidden bg-[#582E23] text-white md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-2 text-xs lg:px-10">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <LocationIcon />
              Chagoua, N&apos;Djaména, Tchad
            </span>

            <a
              href="tel:+23566326442"
              className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
            >
              <PhoneIcon />
              +235 66 32 64 42
            </a>

            <a
              href="mailto:warady2020@gmail.com"
              className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
            >
              <MailIcon />
              warady2020@gmail.com
            </a>
          </div>

          <SocialIcons />
        </div>
      </div>

      {/* Navigation principale */}
      <div className="border-b border-[#F4F4F4] bg-white">
        <div className="mx-auto flex min-h-[96px] max-w-[1440px] items-center justify-between gap-4 px-5 py-3 lg:px-10">
          {/* Logo officiel */}
          <Link
            href="/"
            aria-label="Centre de Formation WARADY - Accueil"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/logos/logo-warady-second.svg"
              alt="WARADY - Centre de Formation"
              width={220}
              height={228}
              priority
              className="h-[32px] w-[65px] object-contain sm:h-[82px] sm:w-[130px]"
            />
          </Link>

          {/* Navigation ordinateur */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 lg:flex"
          >
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1 rounded-full px-3 py-3 text-[12px] font-semibold transition-colors ${
                    active
                      ? "bg-[#582E23] text-white"
                      : "text-[#582E23] hover:bg-[#F4F4F4] hover:text-[#DB691C]"
                  }`}
                >
                  {item.label}
                  {item.dropdown && <ChevronDownIcon />}
                </Link>
              );
            })}
          </nav>

          {/* Préinscription */}
          <Link
            href="/admissions"
            className="hidden shrink-0 items-center gap-2 rounded-full bg-[#DB691C] px-5 py-3 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#F47927] lg:flex"
          >
            <GraduationCapIcon />
            Préinscription
          </Link>

          {/* Menu téléphone et tablette */}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
