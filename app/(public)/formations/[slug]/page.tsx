import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  ChefHat,
  ConciergeBell,
  GraduationCap,
  Home,
  Target,
  Utensils,
} from "lucide-react";
import { Suspense } from "react";
import { Phone } from "lucide-react";

const formations = [
  {
    slug: "cuisine-patisserie",
    title: "Cuisine & Pâtisserie",
    subtitle: "L'art de cuisiner, créer et présenter",
    description:
      "Développez vos compétences dans les métiers de la cuisine, de la préparation culinaire et de la pâtisserie grâce à une formation axée sur la pratique professionnelle.",

    image: "/images/optimized/food-cuisine-patisserie.webp",
    alt: "Formation professionnelle en cuisine et pâtisserie",
    icon: ChefHat,

    heroImage: "/images/optimized/cuisine-patisserie.webp",

    duration: "8 mois",
    fees: "85 000 FCFA",
    schedule: "Du lundi au vendredi",
    internship: "Stage pratique chaque week-end",
    admission: ["CEP", "BEPC", "BAC"],

    presentation:
      "La filière Cuisine & Pâtisserie forme les apprenants aux techniques de préparation culinaire, à la réalisation de pâtisseries et à l'organisation professionnelle du travail en cuisine. Elle développe le savoir-faire, la créativité, la rigueur et le respect des règles d'hygiène et de sécurité alimentaire.",

    specificModules: [
      "Techniques culinaires de base et avancées",
      "Pâtisserie de base",
      "Cuisine africaine et internationale",
      "Connaissance des produits alimentaires : viandes, poissons, légumes, fruits, etc.",
      "Technologie culinaire : cuissons, ustensiles et méthodes",
      "Dressage et présentation des plats",
      "Gestion des approvisionnements et des stocks",
      "Travaux pratiques et organisation du travail en cuisine : mise en place et poste de travail",
    ],

    transversalModules: [
      "Hygiène et sécurité alimentaire (HACCP)",
      "Nutrition et diététique de base",
      "Gestion des matières premières appliquée à la restauration",
      "Anglais professionnel",
      "E-réputation",
      "Habillement et tenue vestimentaire",
      "Stage en entreprise",
    ],

    opportunities: [
      "Cuisinier",
      "Commis de cuisine",
      "Pâtissier",
      "Aide-pâtissier",
      "Employé de restauration",
    ],
  },

  {
    slug: "reception-hebergement",
    title: "Réception & Hébergement",
    subtitle: "L'accueil et le service au cœur de l'hôtellerie",
    description:
      "Apprenez les techniques d'accueil, de réception et de gestion des services d'hébergement dans le secteur hôtelier.",

    image: "/images/optimized/reception-hebergement.webp",
    alt: "Formation professionnelle en réception et hébergement",
    icon: ConciergeBell,

    heroImage: "/images/optimized/hero-reception-hebergement.webp",

    duration: "6 mois",
    fees: "75 000 FCFA",
    schedule: "Du lundi au vendredi",
    internship: "Stage pratique chaque week-end",
    admission: ["CEP", "BEPC", "BAC"],

    presentation:
      "La filière Réception & Hébergement prépare les apprenants aux métiers de l'accueil et des services hôteliers. Elle met l'accent sur la qualité de l'accueil, la communication professionnelle, la gestion des réservations et l'organisation des opérations de réception.",

    specificModules: [
      "Techniques d'accueil physique et téléphonique",
      "Gestion des réservations individuelles et de groupes",
      "Check-in et Check-out",
      "Gestion des réclamations et relation client",
      "Connaissance de l'environnement touristique local",
    ],

    transversalModules: [
      "Langues vivantes étrangères : anglais et langue optionnelle",
      "Communication professionnelle et interculturelle",
      "Techniques de vente",
      "Notions de comptabilité de réception : facturation et caisse",
      "Hygiène, sécurité et confidentialité",
      "E-réputation",
      "Habillement et tenue vestimentaire",
      "Stage en entreprise",
    ],

    opportunities: [
      "Agent d'accueil",
      "Réceptionniste",
      "Employé d'hébergement",
      "Personnel de service hôtelier",
      "Assistant dans un établissement hôtelier",
    ],
  },

  {
    slug: "restaurant-bar",
    title: "Restaurant-Bar",
    subtitle: "Le service, l'accueil et l'expérience client",
    description:
      "Maîtrisez les techniques de service en salle, l'accueil des clients et les activités liées à la restauration et au bar.",

    image: "/images/optimized/restaurant-bar.webp",
    alt: "Formation professionnelle en restaurant et bar",
    icon: Utensils,

    heroImage: "/images/optimized/hero-bar-restauration.webp",

    duration: "3 mois",
    fees: "75 000 FCFA",
    schedule: "Du lundi au vendredi",
    internship: "Stage pratique chaque week-end",
    admission: ["CEP", "BEPC", "BAC"],

    presentation:
      "La filière Restaurant-Bar prépare les apprenants aux métiers du service en restauration et des activités de bar. Elle développe les compétences liées à l'accueil, aux techniques de service, à la connaissance des mets et boissons, ainsi qu'à la relation client.",

    specificModules: [
      "Techniques de service en salle",
      "Art de la table et décoration",
      "Prise de commande et accueil client",
      "Connaissance des mets et des boissons",
      "Service des boissons",
      "Techniques de bar et mixologie de base",
      "Organisation du service",
      "Gestion des encaissements",
    ],

    transversalModules: [
      "Hygiène et sécurité en salle et au bar",
      "Anglais obligatoire",
      "Communication et relation client",
      "Techniques de vente et fidélisation",
      "Habillement et tenue vestimentaire",
      "E-réputation",
      "Stage en entreprise",
    ],

    opportunities: [
      "Serveur en restaurant",
      "Commis de salle",
      "Employé de bar",
      "Agent de service en restauration",
      "Personnel d'accueil et de service",
    ],
  },
];

type FormationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return formations.map((formation) => ({
    slug: formation.slug,
  }));
}

export async function generateMetadata({
  params,
}: FormationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const formation = formations.find((item) => item.slug === slug);

  return {
    title: formation
      ? `${formation.title} | Centre WARADY`
      : "Formation | Centre WARADY",
    description: formation?.description,
  };
}

const formationHeroImages: Record<string, string> = {
  "restaurant-bar": "/images/optimized/hero-bar-restauration.webp",
  "cuisine-patisserie": "/images/optimized/cuisine-patisserie.webp",
  "reception-hebergement": "/images/optimized/hero-reception-hebergement.webp",
};

function FormationDetailContent({
  formation,
}: {
  formation: (typeof formations)[number];
}) {
  if (!formation) {
    notFound();
  }

  const Icon = formation.icon;

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#582E23] px-5 py-8 text-white sm:px-8 sm:py-12 lg:px-0 lg:py-0">
        {/* IMAGE À DROITE : OCCUPE TOUTE LA HAUTEUR DU HERO */}
        <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:block">
          <Image
            src={formationHeroImages[formation.slug]}
            alt={formation.title}
            fill
            priority
            sizes="50vw"
            className="object-cover object-[center_35%]"
          />
        </div>

        {/* DÉGRADÉ DE TRANSITION */}
        {formation.slug === "restaurant-bar" && (
          <div className="absolute right-0 top-0 hidden h-full w-1/2 bg-gradient-to-r from-[#582E23]/30 via-transparent to-transparent lg:block" />
        )}

        {/* CONTENU */}
        <div className="relative mx-auto max-w-7xl">
          {/* BREADCRUMB */}
          <nav className="mb-8 pt-2 flex flex-wrap items-center gap-2 text-xs text-white/70 sm:text-sm">
            <Link
              href="/"
              className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
            >
              <Home size={15} />
              Accueil
            </Link>

            <span>/</span>

            <Link
              href="/formations"
              className="transition-colors hover:text-[#F47927]"
            >
              Formations
            </Link>

            <span>/</span>

            <span className="text-[#F47927]">{formation.title}</span>
          </nav>

          {/* TEXTE À GAUCHE */}
          <div className="max-w-3xl py-4 lg:w-1/2 lg:py-12 lg:pr-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DB691C] text-white">
              <Icon size={30} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47927] sm:text-sm">
              Centre de formation WARADY
            </span>

            <h1 className="mt-4 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {formation.title}
            </h1>

            <p className="mt-5 text-lg font-medium text-white/90 sm:text-xl">
              {formation.subtitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              {formation.description}
            </p>

            <Link
              href="/admissions"
              className="mt-8 inline-flex h-[52px] items-center gap-3 rounded-full bg-[#DB691C] px-7 text-sm font-bold text-white transition-colors hover:bg-[#F47927] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Demander une inscription
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* IMAGE MOBILE */}
        <div className="relative mx-auto mt-2 h-[290px] max-w-7xl overflow-hidden rounded-xl lg:hidden">
          <Image
            src={formationHeroImages[formation.slug]}
            alt={formation.title}
            fill
            sizes="100vw"
            className="object-cover object-[center_25%]"
          />
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-[280px] overflow-hidden rounded-3xl sm:h-[400px] lg:h-[450px]">
            <Image
              src={formation.image}
              alt={formation.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C] sm:text-sm">
              Découvrir notre filière
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#582E23] sm:text-4xl">
              Présentation de la formation
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#DB691C]" />

            <p className="mt-6 text-sm leading-7 text-[#666666] sm:text-base sm:leading-8">
              {formation.presentation}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-[#F4F4F4] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#582E23] text-white">
                <Target size={22} />
              </div>

              <div>
                <h3 className="font-bold text-[#582E23]">Notre objectif</h3>
                <p className="mt-2 text-sm leading-6 text-[#666666]">
                  Accompagner les apprenants dans le développement de
                  compétences pratiques et professionnelles adaptées aux métiers
                  de leur filière.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMME DE FORMATION */}
      <section className="bg-[#F4F4F4] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* TITRE */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#582E23] text-white">
              <BookOpen size={28} />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-[#582E23] sm:text-4xl">
              Notre programme de formation
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#666666] sm:text-base">
              Découvrez les différents enseignements et compétences abordés tout
              au long de cette formation professionnelle.
            </p>
          </div>

          {/* MODULES SPÉCIFIQUES */}
          <div className="mt-12">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C]">
                Enseignements techniques
              </span>

              <h3 className="mt-2 text-xl font-extrabold text-[#582E23] sm:text-2xl">
                Modules spécifiques
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#666666]">
                Les enseignements directement liés aux métiers de cette filière.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {formation.specificModules.map((module, index) => (
                <div
                  key={module}
                  className="flex items-start gap-4 rounded-2xl border border-[#582E23]/10 bg-white p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#582E23] text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="text-sm font-semibold leading-6 text-[#582E23]">
                    {module}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* MODULES TRANSVERSAUX */}
          <div className="mt-14">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C]">
                Enseignements complémentaires
              </span>

              <h3 className="mt-2 text-xl font-extrabold text-[#582E23] sm:text-2xl">
                Modules transversaux
              </h3>

              <p className="mt-2 text-sm leading-7 text-[#666666]">
                Des enseignements complémentaires pour renforcer les compétences
                professionnelles et relationnelles des apprenants.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {formation.transversalModules.map((module, index) => (
                <div
                  key={module}
                  className="flex items-start gap-4 rounded-2xl border border-[#582E23]/10 bg-white p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DB691C] text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="text-sm font-semibold leading-6 text-[#582E23]">
                    {module}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMMERSION PROFESSIONNELLE */}
      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* INTRODUCTION */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#582E23] text-white">
              <BriefcaseBusiness size={28} />
            </div>

            <span className="mt-5 block text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C]">
              Apprendre en situation réelle
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#582E23] sm:text-4xl">
              Une formation tournée vers la pratique
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#666666] sm:text-base">
              Au Centre WARADY, l&apos;apprentissage ne se limite pas aux cours.
              Les apprenants développent leurs compétences à travers des
              activités pratiques et une immersion en milieu professionnel.
            </p>
          </div>

          {/* ORGANISATION DE LA FORMATION */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-[#F4F4F4] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#582E23] text-white">
                <CalendarDays size={25} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-[#582E23]">
                Cours en semaine
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#666666]">
                Les enseignements sont organisés du lundi au vendredi. Les
                apprenants acquièrent progressivement les connaissances et les
                techniques propres à leur filière.
              </p>

              <div className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#582E23]">
                Du lundi au vendredi
              </div>
            </div>

            <div className="rounded-3xl bg-[#582E23] p-7 text-white sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DB691C] text-white">
                <BriefcaseBusiness size={25} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold">
                Stage pratique chaque week-end
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Les apprenants participent à des stages pratiques chaque
                week-end afin de découvrir les réalités du métier et de mettre
                en application les connaissances acquises.
              </p>

              <div className="mt-6 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-[#F47927]">
                Immersion en entreprise
              </div>
            </div>
          </div>

          {/* ENGAGEMENTS */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DB691C]/10 text-[#DB691C]">
                <BookOpen size={23} />
              </div>
              <h3 className="mt-4 font-extrabold text-[#582E23]">
                Formation 100 % pratique
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Un apprentissage orienté vers la mise en pratique des
                connaissances.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DB691C]/10 text-[#DB691C]">
                <GraduationCap size={23} />
              </div>
              <h3 className="mt-4 font-extrabold text-[#582E23]">
                Encadrement professionnel
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Un accompagnement dans le développement des compétences
                professionnelles.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DB691C]/10 text-[#DB691C]">
                <BriefcaseBusiness size={23} />
              </div>
              <h3 className="mt-4 font-extrabold text-[#582E23]">
                Immersion réelle en entreprise
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Une découverte concrète des environnements professionnels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEBOUCHES PROFESSIONNELS */}
      <section className="bg-[#F4F4F4] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* INTRODUCTION */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C] sm:text-sm">
                Perspectives professionnelles
              </span>

              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#582E23] sm:text-4xl">
                Préparez votre avenir professionnel
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#DB691C]" />

              <p className="mt-5 text-sm leading-7 text-[#666666] sm:text-base sm:leading-8">
                Grâce aux connaissances et aux compétences développées pendant
                votre formation, vous pourrez envisager différentes possibilités
                professionnelles dans votre domaine de spécialité.
              </p>

              <div className="mt-7 rounded-2xl bg-white p-5">
                <div className="flex items-center gap-3">
                  <GraduationCap size={25} className="text-[#DB691C]" />
                  <h3 className="font-bold text-[#582E23]">
                    Votre formation, votre avenir
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#666666]">
                  Développez votre savoir-faire et préparez-vous aux réalités du
                  monde professionnel.
                </p>
              </div>
            </div>

            {/* LISTE DES DÉBOUCHÉS */}
            <div>
              <h3 className="mb-5 text-lg font-extrabold text-[#582E23] sm:text-xl">
                Quelques métiers accessibles selon votre parcours
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {formation.opportunities.map((job, index) => (
                  <div
                    key={job}
                    className="group flex items-center gap-4 rounded-2xl border border-[#582E23]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#DB691C]/40"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#582E23] text-white transition-colors duration-300 group-hover:bg-[#DB691C]">
                      <BriefcaseBusiness size={21} />
                    </div>

                    <div>
                      <span className="text-xs font-bold text-[#DB691C]">
                        MÉTIER {String(index + 1).padStart(2, "0")}
                      </span>

                      <p className="mt-1 text-sm font-bold leading-5 text-[#582E23]">
                        {job}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#582E23] px-5 py-14 text-center text-white sm:px-8 sm:py-20">
        {/* Décoration */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#F47927]/20" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[#F47927]/20" />

        <div className="relative mx-auto max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47927] sm:text-sm">
            Construisez votre avenir
          </span>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
            Prêt à vous lancer dans la formation{" "}
            <span className="text-[#F47927]">{formation.title}</span> ?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
            Rejoignez le Centre WARADY et développez les compétences nécessaires
            pour construire votre avenir professionnel. Notre équipe est
            disponible pour répondre à vos questions et vous accompagner dans
            vos démarches.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/admissions"
              className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full bg-[#DB691C] px-7 text-sm font-bold text-white transition-colors hover:bg-[#F47927] sm:w-auto"
            >
              Découvrir les admissions
              <ArrowRight size={18} />
            </Link>

            <a
              href="/contact"
              className="inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-full border border-white/30 px-7 text-sm font-bold text-white transition-colors hover:border-[#F47927] hover:bg-white/10 sm:w-auto"
            >
              <Phone size={18} />
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* RETOUR */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <Link
          href="/formations"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#582E23] transition-colors hover:text-[#DB691C]"
        >
          <ArrowLeft size={18} />
          Retour à toutes les formations
        </Link>
      </div>
    </main>
  );
}

async function FormationPageContent({ params }: FormationPageProps) {
  const { slug } = await params;

  const formation = formations.find((item) => item.slug === slug);

  if (!formation) {
    notFound();
  }

  return <FormationDetailContent formation={formation} />;
}

export default function FormationDetailPage({ params }: FormationPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[400px] bg-white" />}>
      <FormationPageContent params={params} />
    </Suspense>
  );
}
