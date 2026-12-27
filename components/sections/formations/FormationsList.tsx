import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Wallet } from "lucide-react";

const formations = [
  {
    slug: "cuisine-patisserie",
    title: "Cuisine & Pâtisserie",
    description:
      "Développez vos compétences en cuisine africaine et internationale, en pâtisserie et dans les techniques professionnelles de restauration.",
    duration: "8 mois",
    price: "85 000 FCFA",
    image: "/images/optimized/homme-cuisine-patisserie.webp",
    alt: "Formation en cuisine et pâtisserie",
  },
  {
    slug: "reception-hebergement",
    title: "Réception & Hébergement",
    description:
      "Apprenez les techniques d'accueil, la gestion des réservations et les différents services liés à l'hébergement.",
    duration: "6 mois",
    price: "75 000 FCFA",
    image: "/images/optimized/reception-hebergement.webp",
    alt: "Formation en réception et hébergement",
  },
  {
    slug: "restaurant-bar",
    title: "Restaurant-Bar",
    description:
      "Maîtrisez les techniques de service en salle, l'accueil des clients, la préparation des boissons et les activités du bar.",
    duration: "3 mois",
    price: "75 000 FCFA",
    image: "/images/optimized/restaurant-bar.webp",
    alt: "Formation en restaurant et bar",
  },
];

export default function FormationsList() {
  return (
    <section className="bg-[#F4F4F4] px-4 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* En-tête de section */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C] sm:text-sm">
            Nos domaines de formation
          </span>

          <h2 className="text-3xl font-extrabold leading-tight text-[#582E23] sm:text-4xl md:text-5xl">
            Découvrez nos formations
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#444444] sm:text-base">
            Le Centre WARADY vous accompagne dans l&apos;acquisition de
            compétences professionnelles à travers ses trois domaines de
            formation.
          </p>
        </div>

        {/* Cartes des formations */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {formations.map((formation) => (
            <article
              key={formation.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#582E23]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={formation.image}
                  alt={formation.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_25%] transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/40 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 h-1 w-12 rounded-full bg-[#DB691C]" />
              </div>

              {/* Contenu */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-[#582E23]">
                  {formation.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#444444]">
                  {formation.description}
                </p>

                {/* Durée et frais */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#F4F4F4] p-3">
                    <div className="flex items-center gap-2 text-[#DB691C]">
                      <Clock size={17} />
                      <span className="text-xs font-semibold">Durée</span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#582E23]">
                      {formation.duration}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F4F4F4] p-3">
                    <div className="flex items-center gap-2 text-[#DB691C]">
                      <Wallet size={17} />
                      <span className="text-xs font-semibold">Frais</span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#582E23]">
                      {formation.price}
                    </p>
                  </div>
                </div>

                {/* Lien vers la formation */}
                <div className="mt-6 border-t border-[#582E23]/10 pt-5">
                  <Link
                    href={`/formations/${formation.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#DB691C] transition-colors duration-300 hover:text-[#582E23]"
                  >
                    Découvrir la formation
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
