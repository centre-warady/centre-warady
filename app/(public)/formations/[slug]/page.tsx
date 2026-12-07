import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";

const formations = [
  {
    slug: "cuisine-patisserie",
    title: "Cuisine & Pâtisserie",
    description:
      "Développez vos compétences dans les métiers de la cuisine, de la préparation des plats et de la pâtisserie.",
    image: "/images/cuisine-patisserie.jpeg",
    alt: "Formation en cuisine et pâtisserie",
  },
  {
    slug: "reception-hebergement",
    title: "Réception & Hébergement",
    description:
      "Apprenez les techniques d'accueil, de réception et de gestion des services d'hébergement.",
    image: "/images/reception-hebergement.jpeg",
    alt: "Formation en réception et hébergement",
  },
  {
    slug: "restaurant-bar",
    title: "Restaurant-Bar",
    description:
      "Maîtrisez les techniques de service, l'accueil des clients et les activités liées à la restauration et au bar.",
    image: "/images/restaurant-bar.jpg",
    alt: "Formation en restaurant et bar",
  },
  {
    slug: "tourisme",
    title: "Tourisme",
    description:
      "Découvrez les métiers du tourisme, de l'accompagnement et de la valorisation des destinations.",
    image: "/images/tourisme.jpg",
    alt: "Formation dans le domaine du tourisme",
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

function FormationContent({ slug }: { slug: string }) {
  const formation = formations.find((item) => item.slug === slug);

  if (!formation) {
    notFound();
  }

  return (
    <div className="bg-[#F8F5EC]">
      <section className="bg-[#073B2E] px-4 py-12 text-white sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-[#C6A15B]"
            >
              <Home size={16} />
              Accueil
            </Link>

            <span>/</span>

            <Link href="/formations" className="hover:text-[#C6A15B]">
              Formations
            </Link>

            <span>/</span>

            <span className="text-[#C6A15B]">{formation.title}</span>
          </nav>

          <h1 className="max-w-3xl text-3xl font-extrabold sm:text-5xl md:text-6xl">
            {formation.title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            {formation.description}
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl sm:min-h-[400px]">
            <Image
              src={formation.image}
              alt={formation.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
              Centre WARADY
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#073B2E] sm:text-4xl">
              Présentation de la formation
            </h2>

            <p className="mt-5 text-base leading-8 text-[#252A27]/80">
              {formation.description}
            </p>

            <p className="mt-4 text-sm leading-7 text-[#252A27]/70">
              Découvrez cette filière et rapprochez-vous du Centre WARADY pour
              obtenir des informations sur son programme, ses conditions
              d&apos;admission et les modalités d&apos;inscription.
            </p>

            <Link
              href="/admissions"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#073B2E] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#C6A15B]"
            >
              S&apos;inscrire maintenant
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-8">
        <Link
          href="/formations"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#073B2E] transition-colors hover:text-[#C6A15B]"
        >
          <ArrowLeft size={18} />
          Retour à toutes les formations
        </Link>
      </div>
    </div>
  );
}

async function FormationPageContent({ params }: FormationPageProps) {
  const { slug } = await params;

  return <FormationContent slug={slug} />;
}

export default function FormationDetailPage({ params }: FormationPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[400px] bg-[#F8F5EC]" />}>
      <FormationPageContent params={params} />
    </Suspense>
  );
}
