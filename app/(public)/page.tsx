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
    title: "Cuisine & Pâtisserie",
    image: "/images/cuisine-patisserie.jpeg",
    icon: ChefHat,
    alt: "Formation professionnelle en cuisine et pâtisserie",
  },
  {
    title: "Réception & Hébergement",
    image: "/images/reception-hebergement.jpeg",
    icon: ConciergeBell,
    alt: "Formation en réception et hébergement hôtelier",
  },
  {
    title: "Restaurant-Bar",
    image: "/images/restaurant-bar.jpg",
    icon: Utensils,
    alt: "Formation professionnelle en restaurant et bar",
  },
  {
    title: "Tourisme",
    image: "/images/tourisme.jpg",
    icon: Plane,
    alt: "Formation professionnelle dans le secteur du tourisme",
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
    number: "2+",
    label: "Années",
    detail: "d'expérience",
  },
];
export default function Home() {
  return (
    <section className="relative isolate min-h-[430px] overflow-hidden bg-[#003B2D] text-white lg:min-h-[340px]">
      {/* Image en arrière-plan */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero-warady.jpg"
          alt="Équipe professionnelle du Centre WARADY"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_85%] "
        />
      </div>

      {/* Dégradé vert sur l'image */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#002E24] via-[#003B2D]/95 via-40% to-transparent lg:via-45%" />
      {/* Contenu */}
      <div className="mx-auto flex min-h-[430px] max-w-[1600px] items-center px-6 py-12 sm:px-10 lg:min-h-[340px] lg:px-12 xl:px-16">
        <div className="w-full max-w-[520px]">
          <p className="text-xl font-bold sm:text-2xl lg:text-[30px]">
            Centre de formation
          </p>

          <h1 className="mt-0 text-6xl font-black leading-[1.05] tracking-wide text-[#F2B21B] sm:text-7xl lg:text-[76px]">
            WARADY
          </h1>

          <p className="mt-1 text-lg font-bold italic sm:text-xl lg:text-[23px]">
            Former aujourd&apos;hui, réussir demain
          </p>

          <p className="mt-4 max-w-[390px] text-sm leading-6 text-white sm:text-base lg:text-[17px]">
            Un centre d&apos;excellence en hôtellerie, tourisme et restauration
            au Tchad.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {/* Bouton formations */}
            <Link
              href="/formations"
              className="inline-flex min-h-[43px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#EBA400] to-[#F8C044] px-5 py-3 text-sm font-extrabold text-[#17251D] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <GraduationCap size={20} strokeWidth={2.5} />
              Découvrir nos formations
              <ArrowRight size={18} strokeWidth={2.5} />
            </Link>

            {/* Bouton présentation */}
            <Link
              href="/a-propos"
              className="inline-flex min-h-[43px] items-center justify-center gap-3 rounded-full border-2 border-white px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#003B2D]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#003B2D]">
                <Play size={12} fill="currentColor" />
              </span>
              Voir la présentation
            </Link>
          </div>
        </div>
      </div>

      {/* Indicateurs du slider */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <span className="h-2 w-6 rounded-full bg-[#F2B21B]" />
      </div>

      <section className="relative z-10 bg-[#FCF9F1]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 px-4 py-3 sm:px-6 lg:grid-cols-4 lg:px-10 lg:py-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 px-3 py-3 sm:px-5 lg:py-2 xl:px-6 ${
                  index % 2 === 0
                    ? "border-r border-[#EBA400]/70 lg:border-r"
                    : "lg:border-r lg:border-[#EBA400]/70"
                } ${
                  index === 2 || index === 3
                    ? "border-t border-[#EBA400]/40 lg:border-t-0"
                    : ""
                } ${index === 3 ? "lg:border-r-0" : ""}`}
              >
                {/* Icône */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#003B2D] text-white sm:h-11 sm:w-11">
                  <Icon size={23} strokeWidth={2} />
                </div>

                {/* Texte */}
                <div className="min-w-0">
                  <h3 className="text-[11px] font-extrabold leading-tight text-[#002E24] sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-[1.4] text-[#252525] sm:text-xs">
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
        className="bg-white px-5 py-5 sm:px-8 lg:px-10 lg:py-3"
      >
        <div className="mx-auto max-w-[1500px]">
          {/* Titre de la section */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#EBA400]" />

            <h2 className="whitespace-nowrap text-xl font-extrabold text-[#003B2D] sm:text-2xl">
              Nos Formations
            </h2>

            <span className="h-px flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#EBA400]" />
          </div>

          {/* Sous-titre */}
          <p className="mt-1 text-center text-xs text-[#252525] sm:text-sm">
            Des filières complètes pour bâtir votre avenir
          </p>

          {/* Cartes des formations */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {formations.map((formation) => {
              const Icon = formation.icon;

              return (
                <article
                  key={formation.title}
                  className="group overflow-hidden rounded-xl border border-[#E8E8E8] bg-white shadow-[0_2px_7px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Photographie */}
                  <div className="relative h-[145px] overflow-hidden sm:h-[125px] lg:h-[85px] xl:h-[95px]">
                    <Image
                      src={formation.image}
                      alt={formation.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Informations */}
                  <div className="flex min-h-[55px] items-center gap-3 px-3 py-2">
                    {/* Icône */}
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#003B2D] text-white">
                      <Icon size={19} strokeWidth={2} />
                    </div>

                    {/* Titre et lien */}
                    <div className="min-w-0">
                      <h3 className="text-xs font-extrabold leading-tight text-[#171717] sm:text-[13px]">
                        {formation.title}
                      </h3>

                      <Link
                        href="/formations"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#003B2D] underline underline-offset-2 transition-colors hover:text-[#D99A00]"
                      >
                        En savoir plus
                        <ArrowRight size={13} />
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
        {/*A PROPOS DU CENTRE WARADY */}

        <div
          id="apropos"
          className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-5 px-5 py-5 sm:px-8 lg:grid-cols-[1fr_0.95fr_1.25fr] lg:gap-5 lg:px-10 lg:py-2"
        >
          {/* Photo du bâtiment */}
          <div className="relative h-[190px] overflow-hidden rounded-xl sm:h-[240px] lg:h-[115px] xl:h-[125px]">
            <Image
              src="/images/batiment-warady.jpeg"
              alt="Bâtiment du Centre de formation WARADY"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Présentation */}
          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-extrabold text-[#003B2D] sm:text-2xl lg:text-xl xl:text-2xl">
              À propos du Centre WARADY
            </h2>

            <p className="mt-2 text-sm leading-[1.5] text-[#252525] lg:text-xs xl:text-[13px]">
              Le Centre WARADY est un établissement de formation professionnelle
              spécialisé dans les métiers de l&apos;hôtellerie, du tourisme et
              de la restauration.
            </p>

            <Link
              href="/a-propos"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#003B2D] px-4 py-2 text-xs font-bold text-white transition-all duration-300 hover:bg-[#075A43]"
            >
              En savoir plus
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Statistiques */}
          <div className="grid min-h-[115px] grid-cols-3 items-center rounded-xl bg-gradient-to-br from-[#E5F0DF] to-[#D8E9D1] px-2 py-4 sm:px-4 lg:min-h-[110px]">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center text-center ${
                    index !== 2 ? "border-r border-[#A8C9A1]" : ""
                  }`}
                >
                  <Icon
                    size={27}
                    strokeWidth={2.5}
                    className="text-[#003B2D]"
                  />

                  <strong className="mt-1 text-2xl font-black text-[#111D18]">
                    {stat.number}
                  </strong>

                  <span className="text-xs font-medium text-[#202820]">
                    {stat.label}
                  </span>

                  {stat.detail && (
                    <span className="text-[10px] text-[#202820]">
                      {stat.detail}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/*  ACTUALITES ET TEMOIGNAGES*/}

        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-3 px-5 pb-3 sm:px-8 lg:grid-cols-2 lg:gap-3 lg:px-10 lg:pb-2">
          {/* ACTUALITES */}
          <div className="rounded-xl border border-[#EEEEEE] bg-white p-3 shadow-sm">
            {/* En-tête */}
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#003B2D]">
                <Megaphone size={20} />
                Actualités Récentes
              </h2>

              <Link
                href="/actualites"
                className="text-xs font-semibold text-[#003B2D] transition-colors hover:text-[#D99A00]"
              >
                Voir toutes →
              </Link>
            </div>

            {/* Actualité */}
            <article className="flex items-center gap-3">
              {/* Image provisoire en ligne */}
              <div className="relative h-[85px] w-[125px] shrink-0 overflow-hidden rounded-lg sm:w-[145px]">
                <img
                  src="https://images.unsplash.com/photo-1723608908659-ba16b9b14d14?auto=format&fit=crop&w=500&q=80"
                  alt="Équipe de professionnels en cuisine"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Texte actualité */}
              <div>
                <h3 className="text-sm font-extrabold leading-snug text-[#171717]">
                  Rentrée académique 2026-2027 : bienvenue à nos nouveaux
                  apprenants !
                </h3>

                <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <CalendarDays size={14} />5 octobre 2026
                </p>
              </div>
            </article>
          </div>

          {/* TEMOIGNAGES */}
          <div className="relative rounded-xl border border-[#EEEEEE] bg-white p-4 shadow-sm">
            {/* En-tête */}
            <div className="mb-3">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#003B2D]">
                <Quote size={20} fill="currentColor" />
                Témoignages
              </h2>
            </div>

            {/* Témoignage */}
            <div className="flex items-center gap-4">
              {/* Portrait provisoire en ligne */}
              <div className="relative h-[85px] w-[85px] shrink-0 overflow-hidden rounded-full border-2 border-[#E8D8B7]">
                <img
                  src="https://images.unsplash.com/photo-1745434159123-5b99b94206ca?auto=format&fit=crop&w=300&q=80"
                  alt="Portrait provisoire d'une apprenante"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Citation */}
              <div>
                <blockquote className="text-sm italic leading-relaxed text-[#202020]">
                  « Une formation de qualité qui prépare vraiment à la vie
                  professionnelle. »
                </blockquote>

                <p className="mt-3 text-xs font-bold text-[#171717]">
                  N. Fabienne, Ancienne apprenante
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
