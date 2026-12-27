import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  Play,
  BriefcaseBusiness,
  Building2,
  Handshake,
  ChefHat,
  ConciergeBell,
  Utensils,
  Plane,
  Users,
  Trophy,
  Megaphone,
  CalendarDays,
  Quote,
} from "lucide-react";

const advantages = [
  {
    icon: GraduationCap,
    title: "Formations de qualité",
    description: "Des programmes adaptés au marché de l'emploi",
  },
  {
    icon: BriefcaseBusiness,
    title: "Encadrement professionnel",
    description: "Une équipe pédagogique expérimentée",
  },
  {
    icon: Building2,
    title: "Ateliers pratiques",
    description: "Une formation par la pratique",
  },
  {
    icon: Handshake,
    title: "Partenariats solides",
    description: "Avec des entreprises et institutions reconnues",
  },
];

const formations = [
  {
    slug: "cuisine-patisserie",
    title: "Cuisine & Pâtisserie",
    image: "/images/optimized/cuisine-patisserie.webp",
    icon: ChefHat,
    alt: "Formation professionnelle en cuisine et pâtisserie",
  },
  {
    slug: "reception-hebergement",
    title: "Réception & Hébergement",
    image: "/images/optimized/reception-hebergement.webp",
    icon: ConciergeBell,
    alt: "Formation en réception et hébergement hôtelier",
  },
  {
    slug: "restaurant-bar",
    title: "Restaurant-Bar",
    image: "/images/optimized/restaurant-bar.webp",
    icon: Utensils,
    alt: "Formation professionnelle en restaurant et bar",
  },
];

const statistics = [
  {
    icon: GraduationCap,
    number: "3+",
    label: "Formations",
  },
  {
    icon: Users,
    number: "85+",
    label: "Apprenants",
    detail: "(première promo)",
  },
  {
    icon: Trophy,
    number: "5+",
    label: "Années",
    detail: "d'expérience",
  },
];
export default function Home() {
  return (
    <section className="relative isolate min-h-[430px] overflow-hidden bg-[#003B2D] text-white lg:min-h-[340px]">
      <section className="relative isolate min-h-[430px] overflow-hidden bg-[#582E23] text-white lg:min-h-[400px]">
        {/* Image en arrière-plan */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/optimized/hero-warady.webp"
            alt="Équipe professionnelle du Centre WARADY"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
        </div>

        {/* Dégradé marron léger pour assurer la lisibilité */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#582E23]/60 via-[#582E23]/40 via-40% to-[#582E23]/5 lg:via-55%" />

        {/* Contenu */}
        <div className="mx-auto flex min-h-[430px] max-w-[1600px] items-center px-6 py-12 sm:px-10 lg:min-h-[400px] lg:px-12 xl:px-16">
          <div className="w-full max-w-[520px]">
            <p className="text-xl font-bold sm:text-2xl lg:text-[30px]">
              Centre de formation
            </p>

            <h1 className="mt-1 text-6xl font-black leading-[1.05] tracking-wide text-[#F47927] sm:text-7xl lg:text-[76px]">
              WARADY
            </h1>

            <p className="mt-2 text-lg font-bold italic sm:text-xl lg:text-[23px]">
              Former aujourd&apos;hui, réussir demain
            </p>

            <p className="mt-4 max-w-[390px] text-xl leading-6 text-white sm:text-base lg:text-[17px]">
              Un centre de formation professionnelle aux métiers de
              l&apos;hôtellerie, de la restauration et du service au Tchad.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {/* Bouton formations */}
              <Link
                href="/formations"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full  border-2 border-white px-5 py-3 text-sm font-extrabold text-white  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-all duration-300 hover:bg-white hover:text-[#582E23]"
              >
                <GraduationCap size={20} strokeWidth={2.5} />
                Nos formations
                <ArrowRight size={18} strokeWidth={2.5} />
              </Link>

              {/* Bouton présentation */}
              <Link
                href="/admissions"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F47927] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white bg-[#DB691C]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#582E23]">
                  <Play size={12} fill="currentColor" />
                </span>
                Je m&apos;inscris
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Indicateurs du slider */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <span className="h-2 w-6 rounded-full bg-[#F2B21B]" />
      </div>

      <section className="relative z-10 bg-[#F4F4F4]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 px-4 py-4 sm:px-6 lg:grid-cols-4 lg:px-10 lg:py-5">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 px-3 py-3 sm:px-5 lg:py-3 xl:px-6 ${
                  index % 2 === 0 ? "border-r border-[#DB691C]/40" : ""
                } ${
                  index === 2 || index === 3
                    ? "border-t border-[#DB691C]/30 lg:border-t-0"
                    : ""
                } ${index === 3 ? "lg:border-r-0" : ""}`}
              >
                {/* Icône */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#582E23] text-white sm:h-12 sm:w-12">
                  <Icon size={23} strokeWidth={2} />
                </div>

                {/* Texte */}
                <div className="min-w-0">
                  <h3 className="text-[11px] font-extrabold leading-tight text-[#582E23] sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-[1.5] text-[#666666] sm:text-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="formations"
        className="bg-white px-5 py-10 sm:px-8 lg:px-10 lg:py-12"
      >
        <div className="mx-auto max-w-[1500px]">
          {/* Titre */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px max-w-[180px] flex-1 bg-gradient-to-r from-transparent to-[#DB691C]" />

            <h2 className="whitespace-nowrap text-xl font-extrabold text-[#582E23] sm:text-2xl lg:text-3xl">
              Nos Formations
            </h2>

            <span className="h-px max-w-[180px] flex-1 bg-gradient-to-l from-transparent to-[#DB691C]" />
          </div>

          {/* Sous-titre */}
          <p className="mt-2 text-center text-sm text-[#666666] sm:text-base">
            Des filières professionnelles pour construire votre avenir
          </p>

          {/* Cartes */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {formations.map((formation) => {
              const Icon = formation.icon;

              return (
                <article
                  key={formation.title}
                  className="group overflow-hidden rounded-[24px] border border-[#F0E9E6] bg-white shadow-[0_3px_12px_rgba(88,46,35,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#DB691C]/50 hover:shadow-[0_10px_25px_rgba(88,46,35,0.13)]"
                >
                  {/* Photographie */}
                  <div className="relative h-[250px] overflow-hidden bg-[#F4F4F4] sm:h-[230px] lg:h-[280px]">
                    <Image
                      src={formation.image}
                      alt={formation.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[center_25%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Informations */}
                  <div className="flex min-h-[112px] items-center gap-3 px-4 py-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#582E23] text-white transition-colors duration-300 group-hover:bg-[#DB691C]">
                      <Icon size={21} strokeWidth={2} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold leading-snug text-[#582E23] sm:text-base">
                        {formation.title}
                      </h3>

                      <Link
                        href={`/formations/${formation.slug}`}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#DB691C] underline underline-offset-4 transition-colors hover:text-[#582E23] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB691C]"
                      >
                        En savoir plus
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FCF9F2]">
        {/* A PROPOS DU CENTRE WARADY */}

        <section id="apropos" className="bg-white py-10 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr_1.2fr] lg:gap-10 lg:px-10">
            {/* Photo du bâtiment */}
            <div className="relative h-[250px] overflow-hidden rounded-2xl sm:h-[300px] lg:h-[280px]">
              <Image
                src="/images/optimized/batiment-wardy.webp"
                alt="Bâtiment du Centre de formation WARADY"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Présentation */}
            <div className="flex flex-col justify-center">
              <span className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C]">
                Qui sommes-nous ?
              </span>

              <h2 className="text-2xl font-extrabold leading-tight text-[#582E23] sm:text-3xl">
                À propos du Centre WARADY
              </h2>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#DB691C]" />

              <p className="mt-5 text-sm leading-7 text-[#666666] sm:text-base">
                WARADY Centre de Formation forme aux métiers de la restauration,
                du bar et de l&apos;hébergement à N&apos;Djaména, quartier
                Chagoua, près de l&apos;axe de la Francophonie. Il accompagne
                les apprenants dans le développement de compétences pratiques et
                professionnelles adaptées aux exigences du monde du travail.
              </p>

              <Link
                href="/a-propos"
                className="mt-6 inline-flex h-[52px] w-fit items-center gap-3 rounded-full bg-[#582E23] px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-[#DB691C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB691C]"
              >
                Découvrir notre centre
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Statistiques */}
            <div className="grid min-h-[250px] grid-cols-3 items-center rounded-2xl bg-[#F4F4F4] px-3 py-8 sm:px-5 lg:min-h-[280px]">
              {statistics.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col items-center px-2 text-center ${
                      index !== 2 ? "border-r border-[#DB691C]/30" : ""
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#582E23] text-white sm:h-14 sm:w-14">
                      <Icon size={25} strokeWidth={2} />
                    </div>

                    <strong className="mt-4 text-2xl font-black text-[#582E23] sm:text-3xl">
                      {stat.number}
                    </strong>

                    <span className="mt-2 text-[11px] font-bold leading-tight text-[#582E23] sm:text-sm">
                      {stat.label}
                    </span>

                    {stat.detail && (
                      <span className="mt-1 text-[10px] leading-tight text-[#666666] sm:text-xs">
                        {stat.detail}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACTUALITES ET TEMOIGNAGES */}

        <section className="bg-[#F4F4F4] py-10 sm:py-14">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:px-10">
            {/* ACTUALITES */}
            <div className="rounded-3xl border border-[#582E23]/10 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-7">
              {/* En-tête */}
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-3 text-lg font-extrabold text-[#582E23] sm:text-xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#582E23] text-white">
                    <Megaphone size={21} />
                  </span>
                  Actualités récentes
                </h2>

                <Link
                  href="/actualites"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#DB691C] transition-colors hover:text-[#582E23] sm:text-sm"
                >
                  Voir toutes
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Actualité */}
              <article className="group flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* Image */}
                <div className="relative h-[190px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[150px] sm:w-[190px] lg:h-[170px] lg:w-[210px]">
                  <Image
                    src="/images/optimized/actualites.webp"
                    alt="Équipe de professionnels en cuisine"
                    fill
                    sizes="(max-width: 640px) 100vw, 210px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Texte actualité */}
                <div className="flex flex-col justify-center">
                  <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#F4F4F4] px-3 py-1 text-[11px] font-bold text-[#DB691C]">
                    <CalendarDays size={13} /> octobre 2026
                  </span>

                  <h3 className="text-base font-extrabold leading-snug text-[#582E23] sm:text-lg">
                    Rentrée académique 2026-2027 : bienvenue à nos nouveaux
                    apprenants !
                  </h3>

                  <Link
                    href="/actualites"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#DB691C] transition-colors hover:text-[#582E23]"
                  >
                    Lire l&apos;actualité
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            </div>

            {/* TEMOIGNAGES */}
            <div className="relative overflow-hidden rounded-3xl border border-[#582E23]/10 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-7">
              {/* Accent décoratif */}
              <div className="absolute right-0 top-0 h-1.5 w-1/3 bg-[#DB691C]" />

              {/* En-tête */}
              <div className="mb-6">
                <h2 className="flex items-center gap-3 text-lg font-extrabold text-[#582E23] sm:text-xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#582E23] text-white">
                    <Quote size={21} />
                  </span>
                  Témoignage
                </h2>
              </div>

              {/* Témoignage */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* Portrait */}
                <div className="relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-full border-4 border-[#F4F4F4] ring-2 ring-[#DB691C]/30">
                  <Image
                    src="/images/optimized/temoignage.webp"
                    alt="Portrait provisoire d'une apprenante"
                    fill
                    sizes="110px"
                    className="object-cover"
                  />
                </div>

                {/* Citation */}
                <div className="flex-1">
                  <Quote size={26} className="mb-2 text-[#DB691C]" />

                  <blockquote className="text-base font-medium italic leading-relaxed text-[#582E23] sm:text-lg">
                    « Une formation de qualité qui prépare vraiment à la vie
                    professionnelle. »
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </section>
  );
}
