"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Formations", href: "/formations" },
  { label: "Formateurs", href: "/formateurs" },
  { label: "Vie au centre", href: "/vie-au-centre" },
  { label: "Admissions", href: "/admissions" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7H20M4 12H20M4 17H20" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

function GraduationCapIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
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

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="relative lg:hidden">
      {/* Bouton d'ouverture et de fermeture */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="flex h-11 w-11 items-center justify-center rounded-lg text-[#073B2E] transition-colors hover:bg-[#F8F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* Navigation mobile et tablette */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="absolute right-0 top-full z-50 mt-3 w-[min(18rem,calc(100vw-2.5rem))] rounded-xl border border-[#E8E2D5] bg-white p-3 shadow-xl"
        >
          <ul className="flex flex-col">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#073B2E] text-white"
                        : "text-[#173F35] hover:bg-[#F8F5EC] hover:text-[#A77A25]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Bouton de préinscription */}
          <Link
            href="/admissions"
            onClick={() => setIsOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-4 py-3 text-sm font-bold text-[#172B23] transition-colors hover:bg-[#D8B66F]"
          >
            <GraduationCapIcon />
            Préinscription
          </Link>
        </nav>
      )}
    </div>
  );
}
