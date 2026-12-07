import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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

export default function FormationsList() {
  return (
    <section className="bg-[#F8F5EC] px-4 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* En-tête de section */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
            Nos domaines de formation
          </span>

          <h2 className="text-3xl font-extrabold leading-tight text-[#073B2E] sm:text-4xl md:text-5xl">
            Découvrez nos formations
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#252A27]/75 sm:text-base">
            Le Centre WARADY vous accompagne dans l'acquisition de compétences
            professionnelles à travers plusieurs domaines de formation.
          </p>
        </div>

        {/* Cartes des formations */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {formations.map((formation) => (
            <article
              key={formation.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={formation.image}
                  alt={formation.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              </div>

              {/* Contenu */}
              <div className="flex min-h-[230px] flex-col p-5">
                <h3 className="text-xl font-bold leading-snug text-[#073B2E]">
                  {formation.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#252A27]/75">
                  {formation.description}
                </p>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/formations/${formation.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#073B2E] transition-colors hover:text-[#C6A15B]"
                  >
                    En savoir plus
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
