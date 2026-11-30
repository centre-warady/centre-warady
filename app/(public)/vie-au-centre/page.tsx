"use client";
import {use, useState} from "react";
import Image from "next/image";
import CenterImage from "@/components/ui/CenterImage";

export default function VieAuCentrePage() {
  const [activeCategory, setActiveCategory] = useState("Tout");
  const categories = [
  "Tout",
  "Ateliers",
  "Stages",
  "Événements",
];
     const galleryItems = [
  // ATELIERS
  {
    id: 1,
    title: "Ateliers pratiques",
    category: "Ateliers",
    description: "Des séances pratiques pour développer les compétences des apprenants.",
  },
  {
    id: 2,
    title: "Formation en restauration",
    category: "Ateliers",
    description: "Des activités pratiques autour des métiers de la restauration.",
  },
  {
    id: 3,
    title: "Formation en cuisine",
    category: "Ateliers",
    description: "Les apprenants découvrent les techniques professionnelles de cuisine.",
  },

  // STAGES
  {
    id: 4,
    title: "Stages professionnels",
    category: "Stages",
    description: "Une immersion dans le monde professionnel.",
  },
  {
    id: 5,
    title: "Expérience professionnelle",
    category: "Stages",
    description: "La mise en pratique des connaissances acquises.",
  },
  {
    id: 6,
    title: "Stage en hôtellerie",
    category: "Stages",
    description: "Une expérience pratique dans les métiers de l'accueil et de l'hôtellerie.",
  },

  // ÉVÉNEMENTS
  {
    id: 7,
    title: "Cérémonies au centre",
    category: "Événements",
    description: "Des moments de célébration et de reconnaissance.",
  },
  {
    id: 8,
    title: "Rencontres et échanges",
    category: "Événements",
    description: "Des moments de partage entre apprenants et formateurs.",
  },
  {
    id: 9,
    title: "Vie collective",
    category: "Événements",
    description: "Des activités qui renforcent les liens au sein du centre.",
  },
];

const filteredItems =
  activeCategory === "Tout"
    ? galleryItems
    : galleryItems.filter(
        (item) => item.category === activeCategory
      );
  return (
    <main>
      {/* Section principale */}
      <section className="bg-cream px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          {/* Partie gauche : texte */}
          <div>
            <span className="font-semibold uppercase tracking-widest text-secondary">
              Centre de formation WARADY
            </span>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-primary md:text-5xl">
              Découvrez la vie au centre WARADY
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text">
              Un environnement dynamique où les apprenants développent leurs
              compétences, partagent leurs expériences et construisent leur avenir.
            </p>

            <a
              href="/formations"
              className="mt-8 inline-block rounded-md bg-primary px-8 py-4 font-semibold text-white transition hover:bg-secondary"
            >
              Découvrir nos formations
            </a>
          </div>

          {/* Partie droite : image temporaire */}
          <div className="flex min-h-80 items-center justify-center rounded-2xl border-2 border-dashed border-secondary bg-white p-8">
            <p className="text-center text-text">
              Emplacement de la photographie du centre
            </p>
          </div>

        </div>
      </section>
      {/* Section Notre quotidien */}
      <section className="bg-white px-6 py-16 md:px-12 lg:px-20">
         <div className="mx-auto max-w-7xl">

          {/* En-tête de section */}
         <div className="mb-12 text-center">
           <span className="font-semibold uppercase tracking-widest text-secondary">
              Notre environnement
            </span>

            <h2 className="mt-3 text-3xl font-bold text-primary md:text-4xl">
             Notre quotidien au centre
             </h2>

           <p className="mx-auto mt-4 max-w-2xl leading-8 text-text">
              Découvrez les différentes activités qui rythment la vie
             de nos apprenants et contribuent à leur réussite.
            </p>
          </div>

             {/* Grille des activités */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                 {/* Carte 1 */}
              <article className="overflow-hidden rounded-2xl bg-cream shadow-md">
                   <CenterImage
                      src="/images/ateliers-pratiques.jpg"
                      alt="Apprenants en atelier pratique"
                      width={600}
                      height={400}
                      className="h-56 w-full object-cover"
                     />

               <div className="p-6">
                  <h3 className="text-xl font-bold text-primary">
                       Ateliers pratiques
                  </h3>

                  <p className="mt-3 leading-7 text-text">
                     Des exercices pratiques pour développer les compétences
                     et préparer nos apprenants aux réalités du métier.
                  </p>
               </div>
            </article>

                  {/* Carte 2 */}
            <article className="overflow-hidden rounded-2xl bg-cream shadow-md">
                  <CenterImage
                       src="/images/stages-professionnels.jpg"
                       alt="Apprenants en stage professionnel"
                       width={600}
                       height={400}
                       className="h-56 w-full object-cover"
                  />

                <div className="p-6">
                    <h3 className="text-xl font-bold text-primary">
                            Stages professionnels
                    </h3>

                   <p className="mt-3 leading-7 text-text">
                       Une immersion dans le monde professionnel pour
                       mettre en application les connaissances acquises.
                   </p>
                  </div>
            </article>

                  {/* Carte 3 */}
            <article className="overflow-hidden rounded-2xl bg-cream shadow-md">
                   <CenterImage
                        src="/images/evenements.jpg"
                        alt="Événement organisé au centre"
                        width={600}
                        height={400}
                        className="h-56 w-full object-cover"
                    />

                    <div className="p-6">
                       <h3 className="text-xl font-bold text-primary">
                          Événements et cérémonies
                       </h3>

                       <p className="mt-3 leading-7 text-text">
                          Des moments de partage et de célébration qui
                          renforcent les liens entre les apprenants.
                       </p>
                    </div>
             </article>

         </div>
       </div>
     </section>
         <section className="bg-cream px-6 py-20 md:px-12 lg:px-20">
  <div className="mx-auto max-w-7xl">

    {/* En-tête de la galerie */}
    <div className="mb-12 text-center">
      <span className="font-semibold uppercase tracking-widest text-amber-600">
        Galerie photos
      </span>

      <h2 className="mt-3 text-3xl font-bold text-emerald-950 md:text-4xl">
        La vie au centre en images
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-gray-600">
        Découvrez les activités, les formations et les moments
        qui rythment le quotidien du Centre WARADY.
      </p>
    </div>

    {/* Boutons de filtrage */}
    <div className="mb-10 flex flex-wrap justify-center gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`rounded-full px-6 py-3 font-medium transition ${
            activeCategory === category
              ? "bg-emerald-950 text-white"
              : "border border-emerald-950 text-emerald-950 hover:bg-emerald-950 hover:text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>

    {/* Grille des photographies */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {filteredItems.map((item) => (
        <article
          key={item.id}
          className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Emplacement temporaire de la photographie */}
          <div className="flex aspect-[4/3] items-center justify-center bg-stone-200">
            <span className="text-sm font-medium text-stone-500">
              Image à intégrer
            </span>
          </div>

          {/* Informations de la carte */}
          <div className="p-6">
            <span className="text-sm font-semibold text-amber-600">
              {item.category}
            </span>

            <h3 className="mt-2 text-xl font-bold text-emerald-950">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>

  </div>
  </section>
    {/* Section CTA */}
<section className="bg-primary px-6 py-20 md:px-12 lg:px-20">
  <div className="mx-auto max-w-5xl text-center">

    <span className="font-semibold uppercase tracking-widest text-primary">
      Centre WARADY
    </span>

    <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
      Construisez votre avenir avec nous
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-light md:text-lg">
      Rejoignez un environnement de formation dynamique,
      développez vos compétences et préparez votre réussite
      professionnelle avec le Centre WARADY.
    </p>

    <div className="mt-9 flex flex-wrap justify-center gap-4">
      <a
        href="/contact"
        className="rounded-full bg-secondary px-8 py-4 font-semibold text-primary transition hover:bg-amber-300"
      >
        Nous contacter
      </a>

      <a
        href="/formations"
        className="rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-primary"
      >
        Nos formations
      </a>
    </div>

  </div>
</section>
</main>
  );
}