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
      {/*  HERO : À PROPOS DE CENTRE WARADY*/}

      {/* HERO : À PROPOS DE CENTRE WARADY */}

      <section className="relative overflow-hidden bg-[#073B2E]">
        <div className="relative min-h-[400px] lg:h-[300px]">
          {/* Image à droite */}
          <div className="absolute inset-y-0 right-0 w-[57%]">
            <Image
              src="/images/hero-apropos.jpeg"
              alt="Bâtiment du Centre de formation WARADY"
              fill
              priority
              sizes="57vw"
              className="object-cover object-center"
            />
          </div>

          {/* Texte à gauche */}
          <div className="relative z-10 flex min-h-[260px] w-[43%] items-center px-3 py-5 sm:px-6 lg:min-h-0 lg:h-full lg:px-10 xl:px-14">
            <div className="w-full max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-[10px] text-white/90 sm:text-xs lg:mb-2">
                <Link href="/" className="transition hover:text-[#E8AD27]">
                  Accueil
                </Link>
                <span>/</span>
                <span>À propos</span>
              </div>

              <h1 className="text-xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[38px]">
                À propos de
                <br />
                Centre <span className="text-[#E8AD27]">WARADY</span>
              </h1>

              <p className="mt-2 text-[10px] italic text-white/95 sm:text-sm lg:text-base">
                Un centre d&apos;excellence au service de votre avenir
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*NOTRE HISTOIRE*/}

      <section className="px-5 py-10 sm:px-10 lg:px-12 lg:py-6">
        <div className="mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[1.05fr_1fr_0.95fr]">
          {/* Photographie */}
          <div className="relative h-[220px] overflow-hidden rounded-xl shadow-md sm:h-[280px]">
            <Image
              src="/images/centre-warady.jpeg"
              alt="Apprenants du Centre WARADY en formation"
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover"
            />
          </div>

          {/* Texte de présentation */}
          <div>
            <h2 className="mb-4 border-l-[6px] border-[#E8AD27] pl-3 text-2xl font-bold text-[#073B2E]">
              Notre histoire
            </h2>

            <p className="text-sm leading-6 text-[#252A27] sm:text-base sm:leading-7">
              Le Centre WARADY est un établissement de formation professionnelle
              spécialisé dans les métiers de l&apos;hôtellerie, du tourisme et
              de la restauration au Tchad. Depuis sa création, il s&apos;engage
              à offrir une formation de qualité, alliant savoir-faire pratique
              et excellence académique.
            </p>

            <Link
              href="/formations"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#073B2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5743]"
            >
              Découvrir notre histoire
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Citation */}
          <div className="flex min-h-[190px] flex-col justify-center rounded-2xl bg-[#E0EFD8] p-6 shadow-sm sm:min-h-[220px]">
            <span className="text-6xl font-bold leading-[0.6] text-[#E8AD27]">
              “
            </span>

            <blockquote className="mt-2 text-center text-lg font-medium italic leading-7 text-[#17251E]">
              Former des professionnels compétents pour un secteur hôtelier et
              touristique dynamique au Tchad.
            </blockquote>

            <div className="mx-auto mt-5 h-0.5 w-10 bg-[#E8AD27]" />

            <p className="mt-2 text-center text-sm font-bold text-[#073B2E]">
              Centre WARADY
            </p>
          </div>
        </div>
      </section>

      {/*  MISSION - VISION - VALEURS */}

      <section className="px-5 pb-8 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-5 rounded-2xl border border-[#E9E0CE] bg-[#FCF9F2] p-5 shadow-sm md:grid-cols-3 md:gap-0 md:p-7">
          {/* Mission */}
          <div className="flex items-center gap-5 border-b border-[#E8AD27] pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#073B2E] text-white">
              <TargetIcon />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#073B2E]">
                Notre mission
              </h3>
              <p className="mt-1 text-sm leading-5 text-[#252A27]">
                Former des professionnels qualifiés dans les métiers de
                l&apos;hôtellerie, du tourisme et de la restauration.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="flex items-center gap-5 border-b border-[#E8AD27] pb-5 md:border-b-0 md:border-r md:px-6 md:pb-0">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#073B2E] text-white">
              <EyeIcon />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#073B2E]">Notre vision</h3>
              <p className="mt-1 text-sm leading-5 text-[#252A27]">
                Devenir une référence nationale et sous-régionale en matière de
                formation professionnelle dans notre domaine.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="flex items-center gap-5 md:pl-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#073B2E] text-white">
              <DiamondIcon />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#073B2E]">Nos valeurs</h3>

              <ul className="mt-1 space-y-1 text-sm text-[#252A27]">
                <li className="flex items-center gap-2">
                  <CheckIcon /> Excellence
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Professionnalisme
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Solidarité
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon /> Innovation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NOTRE APPROCHE PÉDAGOGIQUE */}

      <section className="overflow-hidden bg-[#073B2E]">
        <div className="grid min-h-[300px] lg:grid-cols-2">
          {/* Texte et engagements pédagogiques */}
          <div className="flex items-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-xl">
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Notre approche
                <br />
                <span className="text-[#E8AD27]">pédagogique</span>
              </h2>

              <div className="mt-5 grid gap-7 sm:grid-cols-2">
                <div>
                  <p className="text-sm leading-6 text-white/90">
                    Nous privilégions une formation pratique, encadrée par des
                    formateurs expérimentés, avec des stages en entreprise pour
                    une meilleure insertion professionnelle.
                  </p>

                  <Link
                    href="/formations"
                    className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#E8AD27] px-6 py-3 text-sm font-bold text-[#073B2E] transition hover:bg-[#F4C85C]"
                  >
                    En savoir plus
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <ul className="space-y-4">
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
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8AD27] text-[#073B2E]">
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
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[350px] lg:min-h-[300px]">
            <Image
              src="/images/approche-pedagogique.jpeg"
              alt="Accompagnement et formation pratique au Centre WARADY"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#073B2E]/15 to-transparent" />
          </div>
        </div>
      </section>

      {/* QUELQUES CHIFFRES*/}

      <section className="px-5 py-5 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 rounded-2xl bg-[#E0EFD8] px-4 py-6 sm:grid-cols-4 sm:gap-0 sm:px-6">
          {[
            { icon: <GraduationIcon />, value: "3+", label: "Formations" },
            {
              icon: <UsersIcon />,
              value: "85+",
              label: "Apprenants",
              detail: "(première promotion)",
            },
            { icon: <TrophyIcon />, value: "2+", label: "Années d'expérience" },
            {
              icon: <HandshakeIcon />,
              value: "Un partenariat",
              label: "pour votre réussite",
            },
          ].map((stat, index) => (
            <div
              key={stat.value}
              className={`flex flex-col items-center justify-center text-center text-[#073B2E] ${
                index !== 0 ? "sm:border-l sm:border-[#073B2E]" : ""
              }`}
            >
              {stat.icon}
              <p className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm font-bold">{stat.label}</p>
              {"detail" in stat && <p className="text-xs">{stat.detail}</p>}
            </div>
          ))}
        </div>
      </section>

      {/*  6. APPEL À L'ACTION */}

      <section className="overflow-hidden bg-[#073B2E]">
        <div className="grid min-h-[115px] lg:grid-cols-[0.9fr_1.4fr_0.9fr]">
          {/* Photographie du groupe */}
          <div className="relative min-h-[130px] overflow-hidden lg:min-h-[115px]">
            <Image
              src="/images/notre-mission.jpeg"
              alt="Groupe d'apprenants du Centre WARADY"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover object-center"
            />
          </div>

          {/* Texte */}
          <div className="flex flex-col justify-center px-6 py-6 text-center lg:px-8 lg:text-left">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Rejoignez le{" "}
              <span className="text-[#E8AD27]">Centre WARADY !</span>
            </h2>
            <p className="mt-1 text-sm italic text-white/90">
              Construisez votre avenir dans les métiers de l&apos;hôtellerie et
              du tourisme.
            </p>
          </div>

          {/* Bouton */}
          <div className="flex items-center justify-center px-6 pb-6 lg:justify-end lg:pb-0 lg:pr-8">
            <Link
              href="/formations"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E8AD27] px-7 py-4 text-sm font-bold text-[#073B2E] shadow-md transition hover:-translate-y-1 hover:bg-[#F4C85C]"
            >
              Découvrir nos formations
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
