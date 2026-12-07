"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Home,
  ChefHat,
  Building2,
  Trophy,
  ArrowRight,
  Images,
  UtensilsCrossed,
  Briefcase,
  Sparkles,
  Users,
} from "lucide-react";

type GalleryFilter =
  | "all"
  | "ateliers"
  | "stages"
  | "evenements"
  | "vie-etudiante";

interface GalleryItem {
  id: number;
  title: string;
  category: Exclude<GalleryFilter, "all">;
  image: string;
}

// Les images générées à intégrer (ou hébergées localement dans votre dossier public/images/)
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1400&q=80", // Ou image globale du groupe
  ateliers: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80", // Cuisine active
  stages: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80", // Réception hôtelière
  evenements: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80", // Cérémonie
};

const DAILY_CARDS = [
  {
    id: "ateliers",
    title: "Ateliers pratiques",
    description:
      "Des séances pratiques en cuisine, pâtisserie et service en salle.",
    icon: ChefHat,
    href: "/formations",
    image: "/images/vie-ateliers-pratiques.jpg", // Image du milieu à gauche (atelier cuisine)
  },
  {
    id: "stages",
    title: "Stages professionnels",
    description:
      "Une immersion en entreprise pour une meilleure insertion.",
    icon: Building2,
    href: "/admissions",
    image: "/images/vie-stages-professionnels.jpg", // Image du milieu à droite (réception hôtelière)
  },
  {
    id: "evenements",
    title: "Événements et cérémonies",
    description:
      "Des activités enrichissantes tout au long de l'année.",
    icon: Trophy,
    href: "/actualites",
    image: "/images/vie-evenements-ceremonies.jpg", // Image en bas à gauche (remise de diplômes)
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Démonstration culinaire en cuisine d'application",
    category: "ateliers",
    image: "/images/galerie-atelier-1.jpg", // Image du milieu à gauche (cuisine active)
  },
  {
    id: 2,
    title: "Accueil et gestion hôtelière",
    category: "stages",
    image: "/images/galerie-stage-2.jpg", // Image du milieu à droite (accueil hôtel)
  },
  {
    id: 3,
    title: "Promotion des apprenants en tenue de service",
    category: "vie-etudiante",
    image: "/images/galerie-etudiants-3.jpg", // Image en bas à gauche (étudiants en costume noir et blanc)
  },
  {
    id: 4,
    title: "Cérémonie de remise d'attestations",
    category: "evenements",
    image: "/images/galerie-evenement-4.jpg", // Image en bas à gauche (remise de diplômes)
  },
  {
    id: 5,
    title: "Dressage d'assiette et arts de la table",
    category: "ateliers",
    image: "/images/galerie-atelier-5.jpg", // Image de droite en gros plan (dressage de l'assiette)
  },
];

export default function VieAuCentrePage() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");

  const filters: {
    key: GalleryFilter;
    label: string;
    icon: typeof Images;
  }[] = [
    { key: "all", label: "Tous", icon: Images },
    { key: "ateliers", label: "Ateliers", icon: UtensilsCrossed },
    { key: "stages", label: "Stages", icon: Briefcase },
    { key: "evenements", label: "Événements", icon: Sparkles },
    { key: "vie-etudiante", label: "Vie étudiante", icon: Users },
  ];

  const visibleGallery = useMemo(() => {
    const filtered =
      activeFilter === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeFilter);
    return filtered.slice(0, 5);
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-gray-800 antialiased">
      {/* ================= HERO VIE AU CENTRE ================= */}
      <section className="relative overflow-hidden bg-[#0B4F32]">
        {/* Image de fond sur toute la largeur */}
        <img
          src="/images/hospitality-teams.jpg"
          alt="Vie pratique et formation au Centre WARADY"
          className="absolute inset-0 h-full w-full object-cover object-right md:object-center"
        />

        {/* Dégradé vert foncé progressif de la gauche (opaque) vers la droite (transparent) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B4F32] via-[#0B4F32]/90 to-[#0B4F32]/20"
        />

        {/* Contenu texte à gauche */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-10 lg:py-16">
          <div className="max-w-xl">
            <nav
              aria-label="Fil d'Ariane"
              className="mb-3 flex items-center gap-1.5 text-xs font-medium text-white/90"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#F4C430] hover:underline"
              >
                <Home className="h-3.5 w-3.5 text-[#F4C430]" />
                <span>Accueil</span>
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/60" />
              <span className="font-semibold text-white">Vie au centre</span>
            </nav>

            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
              La vie au centre
              <br />
              <span className="text-[#F4C430]">WARADY</span>
            </h1>

            <p className="mt-3 max-w-md text-xs italic leading-relaxed text-white/95 sm:text-base">
              Apprendre, partager, progresser...
              <br />
              au cœur d&apos;un environnement dynamique
            </p>
          </div>
        </div>
      </section>

      {/* ================= NOTRE QUOTIDIEN ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-9 pb-6 md:px-8">
        <div className="mb-7 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0B4F32] sm:text-3xl">
            Notre quotidien
          </h2>
          <p className="mt-1 text-xs font-semibold text-gray-700 sm:text-sm">
            Une vie riche en apprentissages et en expériences
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-gray-600 sm:text-sm">
            Au Centre WARADY, les apprenants bénéficient d&apos;un cadre
            d&apos;apprentissage moderne, avec des ateliers bien équipés, un
            encadrement de qualité et une vie étudiante épanouissante.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DAILY_CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6DEC8] bg-[#F7F3E8] shadow-sm transition hover:shadow-md"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="aspect-[16/10] w-full object-cover object-top"
                />

                <div className="relative flex flex-1 flex-col items-center px-5 pt-7 pb-6 text-center">
                  <div className="-mt-12 mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F4C430] bg-[#0B4F32] text-white shadow-sm">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <h3 className="text-base font-extrabold text-[#0B4F32]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-700">
                    {card.description}
                  </p>

                  <div className="mt-4">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0B4F32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#083B25]"
                    >
                      En savoir plus
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= NOTRE GALERIE PHOTOS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 text-center">
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B4F32] sm:text-2xl">
              Notre galerie photos
            </h2>
            <p className="mt-1 text-xs text-gray-600 sm:text-sm">
              Découvrez en images notre environnement et nos activités
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {filters.map((f) => {
                const IconComponent = f.icon;
                const isActive = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-[#0B4F32] text-white"
                        : "border border-gray-200 bg-[#FAF9F6] text-gray-700 hover:border-[#0B4F32] hover:text-[#0B4F32]"
                    }`}
                  >
                    <IconComponent className="h-3.5 w-3.5" />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {visibleGallery.map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-lg border border-gray-100 bg-[#FAF9F6]"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="aspect-[4/3] w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-[11px] font-medium leading-tight text-white">
                    {photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BANNIÈRE APPEL À L'ACTION ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-2 pb-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-[#0B4F32] px-6 py-5 text-white shadow-sm md:flex-row md:px-8">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F4C430]/15 text-[#F4C430] sm:flex">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white sm:text-lg">
                Vivez une expérience unique avec WARADY !
              </h2>
              <p className="mt-0.5 text-xs text-white/90 sm:text-sm">
                Rejoignez notre communauté d&apos;apprenants passionnés.
              </p>
            </div>
          </div>

          <Link
            href="/formations"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F4C430] px-5 py-2.5 text-xs font-bold text-[#083B25] shadow-sm transition hover:bg-[#e5b522] sm:text-sm"
          >
            Découvrir nos formations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}