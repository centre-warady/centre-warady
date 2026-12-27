import Image from "next/image";
import Link from "next/link";

/**
 * Icônes SVG utilisées dans les différentes sections.
 * Les icônes sont dessinées directement pour éviter les emojis.
 */

function TargetIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="h-10 w-10"
    >
      <circle cx="23" cy="25" r="15" />
      <circle cx="23" cy="25" r="8" />
      <circle cx="23" cy="25" r="2" />
      <path
        d="M25 23 42 6m-9 0h9v9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="h-10 w-10"
    >
      <path d="M3 24s7-13 21-13 21 13 21 13-7 13-21 13S3 24 3 24Z" />
      <circle cx="24" cy="24" r="7" />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="h-10 w-10"
    >
      <path d="M8 15 16 5h16l8 10-16 28L8 15Z" strokeLinejoin="round" />
      <path
        d="m8 15 32 0M16 5l8 38L32 5M8 15l16 28 16-28"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GraduationIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className="h-7 w-7">
      <path d="m24 7-21 11 21 11 17-9v13h4V18L24 7Z" />
      <path d="M11 25v10c7 7 19 7 26 0V25l-13 7-13-7Z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className="h-7 w-7">
      <circle cx="18" cy="14" r="7" />
      <circle cx="33" cy="17" r="5" />
      <path d="M4 37c0-8 6-14 14-14s14 6 14 14v3H4v-3Zm28-11c7 0 12 5 12 12v2H35v-3c0-4-1-8-3-11Z" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className="h-7 w-7">
      <path d="M13 5h22v8c0 11-5 17-11 17s-11-6-11-17V5Z" />
      <path d="M13 9H5v5c0 8 5 12 12 12l-2-5c-4-1-6-3-6-7h4V9Zm22 0h8v5c0 8-5 12-12 12l2-5c4-1 6-3 6-7h-4V9ZM21 29h6v7h8v5H13v-5h8v-7Z" />
    </svg>
  );
}

function HandshakeIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className="h-7 w-7">
      <path d="m3 17 8-8 9 2 4 4-5 5-4-3-7 7-5-7Zm42 0-8-8-9 2-4 4 5 5 4-3 7 7 5-7ZM13 26l5-5 6 5 6-5 5 5-13 13-9-8Zm-3-3 4-4 7 6-4 4-7-6Zm28 0-4-4-7 6 4 4 7-6Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="h-5 w-5 shrink-0"
    >
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-[#F8F5EC]">
      {/* HERO : À PROPOS DE CENTRE WARADY */}
      <section className="relative overflow-hidden bg-[#582E23] px-5 py-10 text-white sm:px-8 lg:px-0 lg:py-0">
        {/* IMAGE À DROITE */}
        <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:block">
          <Image
            src="/images/optimized/batiment-wardy.webp"
            alt="Bâtiment du Centre de formation WARADY"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />
        </div>

        {/* DÉGRADÉ DE TRANSITION */}
        <div className="absolute right-0 top-0 hidden h-full w-1/2 bg-gradient-to-r from-[#582E23]/30 via-transparent to-transparent lg:block" />

        {/* CONTENU */}
        <div className="relative mx-auto max-w-7xl">
          {/* BREADCRUMB */}
          <nav className="mb-8 flex pt-2 flex-wrap items-center gap-2 text-xs text-white/70 sm:text-sm">
            <Link href="/" className="transition-colors hover:text-[#F47927]">
              Accueil
            </Link>

            <span>/</span>

            <span className="text-[#F47927]">À propos</span>
          </nav>

          {/* TEXTE */}
          <div className="max-w-3xl py-6 lg:w-1/2 lg:py-16 lg:pr-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47927] sm:text-sm">
              Découvrez notre établissement
            </span>

            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">
              À propos du
              <br />
              Centre <span className="text-[#F47927]">WARADY</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              Un centre de formation professionnelle engagé dans le
              développement des compétences et la préparation de votre avenir.
            </p>

            <Link
              href="/formations"
              className="mt-8 inline-flex h-[52px] items-center gap-3 rounded-full bg-[#DB691C] px-7 text-sm font-bold text-white transition-colors hover:bg-[#F47927]"
            >
              Découvrir nos formations
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* IMAGE MOBILE */}
        <div className="relative mx-auto mt-6 h-[260px] max-w-7xl overflow-hidden rounded-2xl lg:hidden">
          <Image
            src="/images/optimized/batiment-wardy.webp"
            alt="Bâtiment du Centre de formation WARADY"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* NOTRE HISTOIRE */}

      <section className="bg-white px-5 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_1fr_0.95fr] lg:gap-10">
          {/* Photographie */}
          <div className="group relative h-[250px] overflow-hidden rounded-2xl shadow-lg sm:h-[320px]">
            <Image
              src="/images/optimized/groupe-warady.webp"
              alt="Apprenants du Centre WARADY en formation"
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/30 to-transparent" />
          </div>

          {/* Texte de présentation */}
          <div className="py-2">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C]">
              Qui sommes-nous ?
            </span>

            <h2 className="mb-5 border-l-[5px] border-[#DB691C] pl-4 text-2xl font-bold leading-tight text-[#582E23] sm:text-3xl">
              Notre histoire
            </h2>

            <p className="text-sm leading-7 text-[#444444] sm:text-base sm:leading-8">
              WARADY Centre de Formation forme aux métiers de la restauration,
              du bar et de l&apos;hébergement à N&apos;Djaména, quartier
              Chagoua, près de l&apos;axe de la Francophonie. Depuis sa
              création, il s&apos;engage à offrir une formation de qualité,
              alliant savoir-faire pratique et excellence académique.
            </p>

            <Link
              href="/actualites"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#582E23] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#DB691C]"
            >
              Découvrir nos actualités
              <span aria-hidden="true" className="text-lg">
                →
              </span>
            </Link>
          </div>

          {/* Citation */}
          <div className="relative flex min-h-[230px] flex-col justify-center overflow-hidden rounded-2xl border border-[#DB691C]/15 bg-[#F4F4F4] p-7 shadow-sm sm:min-h-[280px]">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#DB691C]/10" />

            <span className="relative text-7xl font-bold leading-[0.6] text-[#DB691C]">
              “
            </span>

            <blockquote className="relative mt-4 text-center text-base font-medium italic leading-8 text-[#582E23] sm:text-lg">
              Former des professionnels compétents pour un secteur hôtelier et
              touristique dynamique au Tchad.
            </blockquote>

            <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#DB691C]" />

            <p className="mt-3 text-center text-sm font-bold tracking-wide text-[#582E23]">
              Centre WARADY
            </p>
          </div>
        </div>
      </section>

      {/* MISSION - VISION - VALEURS */}

      <section className="bg-white px-5 pb-14 pt-5 sm:px-10 lg:px-12 lg:pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 rounded-3xl border border-[#582E23]/10 bg-[#F4F4F4] p-5 shadow-sm md:grid-cols-3 md:gap-0 md:p-8">
          {/* Mission */}
          <div className="group flex items-start gap-5 border-b border-[#DB691C]/30 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#582E23] text-white shadow-md transition-colors duration-300 group-hover:bg-[#DB691C]">
              <TargetIcon />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#DB691C]">
                Notre engagement
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#582E23]">
                Notre mission
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#444444]">
                Former des professionnels qualifiés dans les métiers de
                l&apos;hôtellerie, de la pâtisserie et de la restauration puis
                bar.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="group flex items-start gap-5 border-b border-[#DB691C]/30 pb-6 md:border-b-0 md:border-r md:px-6 md:pb-0">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#582E23] text-white shadow-md transition-colors duration-300 group-hover:bg-[#DB691C]">
              <EyeIcon />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#DB691C]">
                Notre ambition
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#582E23]">
                Notre vision
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#444444]">
                Devenir une référence nationale et sous-régionale en matière de
                formation professionnelle dans notre domaine.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="group flex items-start gap-5 md:pl-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#582E23] text-white shadow-md transition-colors duration-300 group-hover:bg-[#DB691C]">
              <DiamondIcon />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#DB691C]">
                Nos principes
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#582E23]">
                Nos valeurs
              </h3>

              <ul className="mt-3 space-y-2 text-sm text-[#444444]">
                <li className="flex items-center gap-2">
                  <span className="text-[#DB691C]">
                    <CheckIcon />
                  </span>
                  Excellence
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#DB691C]">
                    <CheckIcon />
                  </span>
                  Professionnalisme
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#DB691C]">
                    <CheckIcon />
                  </span>
                  Solidarité
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#DB691C]">
                    <CheckIcon />
                  </span>
                  Innovation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NOTRE APPROCHE PÉDAGOGIQUE */}

      <section className="overflow-hidden bg-[#582E23]">
        <div className="grid min-h-[380px] lg:grid-cols-2">
          {/* Texte et engagements pédagogiques */}
          <div className="flex items-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47927]">
                Notre méthode de formation
              </span>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Notre approche
                <br />
                <span className="text-[#F47927]">pédagogique</span>
              </h2>

              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                {/* Présentation */}
                <div>
                  <p className="text-sm leading-7 text-white/90">
                    Nous privilégions une formation pratique, encadrée par des
                    formateurs expérimentés, avec des stages en entreprise pour
                    une meilleure insertion professionnelle.
                  </p>

                  <Link
                    href="/formations"
                    className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#DB691C] px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#F47927]"
                  >
                    En savoir plus
                    <span aria-hidden="true" className="text-lg">
                      →
                    </span>
                  </Link>
                </div>

                {/* Engagements pédagogiques */}
                <ul className="space-y-5 sm:pt-1">
                  {[
                    "Formation pratique",
                    "Encadrement de qualité",
                    "Stages en entreprise",
                    "Suivi personnalisé",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-white"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DB691C] text-white">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Image de l'approche pédagogique */}
          <div className="group relative min-h-[280px] overflow-hidden sm:min-h-[350px] lg:min-h-full">
            <Image
              src="/images/optimized/approche-pedagogique.webp"
              alt="Accompagnement et formation pratique au Centre WARADY"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/25 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#582E23]/20 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* QUELQUES CHIFFRES */}

      <section className="bg-white px-5 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 rounded-3xl bg-[#582E23] px-5 py-9 shadow-lg sm:grid-cols-4 sm:gap-0 sm:px-6 sm:py-10">
          {[
            { icon: <GraduationIcon />, value: "3+", label: "Formations" },
            {
              icon: <UsersIcon />,
              value: "85+",
              label: "Apprenants",
              detail: "(première promotion)",
            },
            {
              icon: <TrophyIcon />,
              value: "5+",
              label: "Années d'expérience",
            },
            {
              icon: <HandshakeIcon />,
              value: "Un partenariat",
              label: "pour votre réussite",
            },
          ].map((stat, index) => (
            <div
              key={stat.value}
              className={`flex flex-col items-center justify-center px-3 text-center text-white ${
                index % 2 !== 0 ? "border-l border-white/15 sm:border-l-0" : ""
              } ${index > 1 ? "sm:border-l sm:border-white/20" : ""}`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#DB691C] text-white">
                {stat.icon}
              </div>

              <p className="text-2xl font-extrabold text-[#F47927] sm:text-3xl">
                {stat.value}
              </p>

              <p className="mt-1 text-sm font-bold sm:text-base">
                {stat.label}
              </p>

              {"detail" in stat && (
                <p className="mt-1 text-xs text-white/70">{stat.detail}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. APPEL À L'ACTION */}

      <section className="overflow-hidden bg-[#582E23]">
        <div className="grid min-h-[230px] items-center lg:grid-cols-[0.9fr_1.4fr_0.9fr]">
          {/* Photographie du groupe */}
          <div className="group relative min-h-[200px] overflow-hidden lg:min-h-[230px]">
            <Image
              src="/images/optimized/centre.webp"
              alt="Groupe d'apprenants du Centre WARADY"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#582E23]/20" />
          </div>

          {/* Texte */}
          <div className="flex flex-col justify-center px-6 py-8 text-center lg:px-8 lg:py-6 lg:text-left">
            <span className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F47927]">
              Votre avenir commence ici
            </span>

            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Rejoignez le{" "}
              <span className="text-[#F47927]">Centre WARADY !</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/85 sm:text-base">
              Construisez votre avenir dans les métiers de l&apos;hôtellerie et
              du tourisme.
            </p>
          </div>

          {/* Bouton */}
          <div className="flex items-center justify-center px-6 pb-9 lg:justify-end lg:px-8 lg:pb-0">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#DB691C] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#F47927]"
            >
              Démande d&apos;admission
              <span aria-hidden="true" className="text-lg">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
