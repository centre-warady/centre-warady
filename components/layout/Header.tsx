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
      className="h-4 w-4"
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
      className="h-4 w-4"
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
      className="h-4 w-4"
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
    <div className="flex items-center gap-3">
      <span aria-label="Facebook" title="Facebook">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
        </svg>
      </span>
      <span aria-label="YouTube" title="YouTube">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
        </svg>
      </span>
      <span aria-label="LinkedIn" title="LinkedIn">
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
      {/* Bandeau supérieur */}
      <div className="hidden bg-[#073B2E] text-white md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2 text-xs lg:px-10">
          <div className="flex items-center gap-7">
            <span className="flex items-center gap-2">
              <LocationIcon />
              Chagoua, 7e Arr., N&apos;Djamena, Tchad
            </span>

            <a
              href="tel:+23566000000"
              className="flex items-center gap-2 transition-colors hover:text-[#E8BD63]"
            >
              <PhoneIcon />
              +235 66 00 00 00
            </a>

            <a
              href="mailto:contact@warady.td"
              className="flex items-center gap-2 transition-colors hover:text-[#E8BD63]"
            >
              <MailIcon />
              contact@warady.td
            </a>
          </div>
          <SocialIcons />
        </div>
      </div>

      {/* Navigation principale */}
      <div className="border-b border-[#EDE9DF] bg-white">
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between gap-5 px-5 py-2 lg:px-10">
          {/* Logo officiel */}
          <Link
            href="/"
            aria-label="Centre de Formation WARADY - Accueil"
            className="shrink-0"
          >
            <Image
              src="/logos/logo-warady.jpeg"
              alt="WARADY - Centre de Formation"
              width={220}
              height={228}
              priority
              className="h-[68px] w-auto object-contain sm:h-[76px]"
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
                  className={`flex items-center gap-1 rounded-full px-3 py-3 text-[12px] font-bold transition-colors ${
                    active
                      ? "bg-[#073B2E] text-white"
                      : "text-[#172B23] hover:bg-[#073B2E] hover:text-white"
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
            className="hidden shrink-0 items-center gap-2 rounded-full bg-[#E8AD27] px-5 py-3 text-xs font-extrabold text-[#172B23] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#F2BD43] lg:flex"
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
