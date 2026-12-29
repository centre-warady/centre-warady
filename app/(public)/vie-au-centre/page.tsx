"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  ChefHat,
  ChevronRight,
  GraduationCap,
  Images,
  Sparkles,
  Users,
  Utensils,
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

const dailyCards = [
  {
    id: "ateliers",
    title: "Ateliers pratiques",
    description:
      "Découvrez les activités de cuisine, de pâtisserie et les exercices pratiques présentés en images.",
    icon: ChefHat,
    image: "/images/vie-ateliers-pratiques.webp",
    href: "/formations",
    linkLabel: "Nos formations",
  },
  {
    id: "stages",
    title: "Stages professionnels",
    description:
      "Explorez les images consacrées à la découverte des métiers de l'accueil et de l'hébergement.",
    icon: BriefcaseBusiness,
    image: "/images/vie-stages-professionnels.webp",
    href: "/formations",
    linkLabel: "Découvrir les métiers",
  },
  {
    id: "evenements",
    title: "Événements et cérémonies",
    description:
      "Revivez en images les moments de rencontre, de partage et de célébration présentés par le centre.",
    icon: GraduationCap,
    image: "/images/vie-evenements-ceremonies.webp",
    href: "/actualites",
    linkLabel: "Voir les actualités",
  },
];

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Atelier de cuisine",
    category: "ateliers",
    image: "/images/galerie-atelier-1.webp",
  },
  {
    id: 2,
    title: "Accueil et hébergement",
    category: "stages",
    image: "/images/galerie-stage-2.webp",
  },
  {
    id: 3,
    title: "Les apprenants",
    category: "vie-etudiante",
    image: "/images/galerie-etudiants-3.webp",
  },
  {
    id: 4,
    title: "Cérémonie et remise d'attestations",
    category: "evenements",
    image: "/images/galerie-evenement-4.webp",
  },
  {
    id: 5,
    title: "Dressage et arts de la table",
    category: "ateliers",
    image: "/images/galerie-atelier-5.webp",
  },
  {
    id: 6,
    title: "Dressage et arts de la table",
    category: "ateliers",
    image: "/images/galerie-atelier-6.webp",
  },
];

const filters: {
  key: GalleryFilter;
  label: string;
  icon: typeof Images;
}[] = [
  { key: "all", label: "Toutes les photos", icon: Images },
  { key: "ateliers", label: "Ateliers", icon: Utensils },
  { key: "stages", label: "Stages", icon: BriefcaseBusiness },
  { key: "evenements", label: "Événements", icon: Sparkles },
  { key: "vie-etudiante", label: "Vie étudiante", icon: Users },
];

export default function VieAuCentrePage() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");

  const visibleGallery =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <main className="min-h-screen bg-white text-[#1A1A1A]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#F29D38]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-32 -z-10 h-72 w-72 rounded-full bg-[#F47927]/5 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20 lg:gap-16 lg:px-10">

          {/* TEXTE HERO */}
          <div className="relative z-10">
            <nav
              aria-label="Fil d'Ariane"
              className="mb-7 flex items-center gap-2 text-sm text-gray-500"
            >
              <Link
                href="/"
                className="transition hover:text-[#DB691C]"
              >
                Accueil
              </Link>

              <ChevronRight className="h-4 w-4" />

              <span className="font-semibold text-[#582E23]">
                Vie au centre
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] bg-[#F4F4F4] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#582E23]">
              <Sparkles className="h-4 w-4 text-[#DB691C]" />
              Centre WARADY
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#582E23] sm:text-4xl lg:text-5xl">
              La vie au centre
              <span className="mt-2 block text-[#DB691C]">
                WARADY
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              Apprendre, pratiquer et partager. Découvrez en images les
              activités et les moments qui rythment la vie du Centre WARADY.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/formations"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-6 py-3 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(219,105,28,0.18)] transition hover:-translate-y-1 hover:bg-[#B4520F]"
              >
                Découvrir nos formations
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="#galerie"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#582E23] px-6 py-3 text-sm font-bold text-[#582E23] transition hover:bg-[#582E23] hover:text-white"
              >
                Voir la galerie
                <Images className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* IMAGE HERO */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[32px] bg-[radial-gradient(circle,#F29D3833_0%,transparent_70%)]"
            />

            <div className="relative overflow-hidden rounded-[28px] border border-[#EBE1DC] bg-[#F4F4F4] p-2 shadow-[0_16px_40px_rgba(88,46,35,0.14)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] sm:aspect-[5/4]">
                <Image
                  src="/images/hospitality-teams1.webp"
                  alt="Activités et environnement de formation au Centre WARADY"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition duration-500 hover:scale-105"
                />
              </div>
            </div>

            <div className="absolute -bottom-5 left-3 hidden items-center gap-3 rounded-2xl border border-[#EBE1DC] bg-white px-5 py-4 shadow-lg sm:flex sm:left-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F4F4] text-[#DB691C]">
                <BookOpen className="h-6 w-6" />
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#582E23]">
                  Apprendre et pratiquer
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Former aujourd&apos;hui, réussir demain
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* NOTRE QUOTIDIEN */}
      <section className="bg-[#F4F4F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-11 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DB691C]">
              Découvrir le centre
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#582E23] sm:text-3xl">
              Notre quotidien
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              À travers ces différentes rubriques, découvrez les domaines
              d&apos;apprentissage et les moments de vie présentés au Centre WARADY.
            </p>
          </div>

          {/* CARTES DU QUOTIDIEN */}
          <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {dailyCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.id}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(88,46,35,0.14)]"
                >

                  {/* IMAGE */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F4F4]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENU */}
                  <div className="flex flex-1 flex-col p-6">

                    <div className="-mt-11 mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#582E23] text-white shadow-md">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-lg font-extrabold text-[#582E23]">
                      {card.title}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                      {card.description}
                    </p>

                    <Link
                      href={card.href}
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#DB691C] transition hover:text-[#B4520F]"
                    >
                      {card.linkLabel}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* GALERIE PHOTOS */}
      <section id="galerie" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#DB691C]">
              En images
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#582E23] sm:text-3xl">
              Notre galerie photos
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Quelques images pour découvrir les activités, les apprenants et
              les différents moments présentés dans la vie du centre.
            </p>
          </div>

          {/* FILTRES */}
          <div className="mb-9 flex flex-wrap justify-center gap-2">
            {filters.map((filter) => {
              const Icon = filter.icon;
              const isActive = activeFilter === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    isActive
                      ? "border-[#582E23] bg-[#582E23] text-white"
                      : "border-[#EBE1DC] bg-white text-[#582E23] hover:border-[#DB691C] hover:text-[#DB691C]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* GRILLE DES PHOTOS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {visibleGallery.map((photo) => (
              <article
                key={photo.id}
                className="group relative overflow-hidden rounded-[20px] border border-[#EBE1DC] bg-[#F4F4F4] shadow-[0_8px_24px_rgba(88,46,35,0.08)]"
              >

                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F4F4]">

                  <Image
                    src={photo.image}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-5 opacity-100 transition duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                    <div className="flex items-center gap-2 text-white">
                      <Images className="h-4 w-4 shrink-0 text-[#F29D38]" />

                      <h3 className="text-sm font-bold">
                        {photo.title}
                      </h3>
                    </div>
                  </div>

                </div>
              </article>
            ))}

          </div>

          {visibleGallery.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">
              Aucune photo disponible dans cette catégorie.
            </p>
          )}

        </div>
      </section>

      {/* APPEL À L'ACTION */}
      <section className="bg-[#F4F4F4] px-5 py-14 sm:px-8 sm:py-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-[#582E23] px-6 py-10 text-white shadow-[0_8px_24px_rgba(88,46,35,0.12)] sm:px-10 md:py-12">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F29D38]/20 blur-3xl"
          />

          <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">

            <div>
              <div className="mb-3 flex items-center justify-center gap-2 text-[#F29D38] md:justify-start">
                <Users className="h-5 w-5" />

                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Rejoignez-nous
                </span>
              </div>

              <h2 className="text-xl font-extrabold sm:text-2xl">
                Construisez votre avenir avec WARADY.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
                Découvrez nos domaines de formation et faites le premier pas
                vers votre projet professionnel.
              </p>
            </div>

            <Link
              href="/formations"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#B4520F]"
            >
              Découvrir les formations
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}