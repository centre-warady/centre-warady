import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChefHat,
  GraduationCap,
  Handshake,
  Link as LinkIcon,
  Mail,
  Users,
  Utensils,
  BedDouble,
} from "lucide-react";

// Données provisoires des formateurs.
// Les noms et descriptions pourront être remplacés par les informations réelles.
const formateurs = [
  {
    nom: "Formateur en cuisine",
    specialite: "Formateur en cuisine",
    description:
      "Spécialiste des arts culinaires et des techniques de préparation en cuisine.",
    image: "/images/cuisine-patisserie.jpeg",
    Icon: ChefHat,
  },
  {
    nom: "Formatrice en réception",
    specialite: "Formatrice en réception et hébergement",
    description:
      "Spécialiste de l'accueil hôtelier, de la réception et de la gestion de l'hébergement.",
    image: "/images/reception-hebergement.jpeg",
    Icon: BedDouble,
  },
  {
    nom: "Formateur en restaurant-bar",
    specialite: "Formateur en restaurant-bar",
    description:
      "Spécialiste du service en salle, de la restauration et des techniques de bar.",
    image: "/images/restaurant-bar.jpg",
    Icon: Utensils,
  },
];

const expertises = [
  {
    titre: "Expérience professionnelle",
    Icon: GraduationCap,
  },
  {
    titre: "Pédagogie adaptée",
    Icon: Users,
  },
  {
    titre: "Accompagnement personnalisé",
    Icon: Handshake,
  },
  {
    titre: "Orientation vers l'emploi",
    Icon: ChartNoAxesCombined,
  },
];

export default function FormateursPage() {
  return (
    <main className="bg-[#F8F5EC] text-[#252A27]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#073B2E]">
        <div className="relative min-h-[460px] lg:h-[360px]">
          {/* Image du Hero */}
          <div className="absolute inset-y-0 right-0 w-[38%] sm:w-[45%] lg:w-full">
            <Image
              src="/images/hero-warady.jpg"
              alt="Centre de formation WARADY"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Séparation courbe verte et dorée */}
          <svg
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
            viewBox="0 0 1000 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 H500 C460 90 445 245 400 360 H0 Z" fill="#073B2E" />

            <path
              d="M500 0 C460 90 445 245 400 360 L414 360 C459 245 474 90 514 0 Z"
              fill="#E8AD27"
            />
          </svg>

          {/* Texte du Hero */}
          <div className="relative z-20 flex min-h-[360px] w-[62%] flex-col justify-center px-4 py-8 sm:w-[55%] sm:px-8 lg:h-full lg:min-h-0 lg:w-[48%] lg:px-12 xl:px-16">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium text-white">
              <Link
                href="/"
                className="flex items-center gap-2 hover:text-[#E8AD27]"
              >
                Accueil
              </Link>
              <span className="text-[#E8AD27]">&gt;</span>
              <span>Formateurs</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Nos
              <span className="block text-[#E8AD27]">Formateurs</span>
            </h1>

            <p className="mt-4 max-w-md text-sm font-semibold italic leading-relaxed text-white sm:text-lg lg:text-xl">
              Une équipe pédagogique qualifiée
              <br />
              pour vous accompagner
            </p>
          </div>
        </div>
      </section>

      {/* ÉQUIPE PÉDAGOGIQUE */}
      <section className="px-4 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px flex-1 max-w-[180px] bg-[#C6A15B] sm:block" />
              <h2 className="text-2xl font-extrabold text-[#073B2E] sm:text-3xl">
                Notre équipe pédagogique
              </h2>
              <span className="hidden h-px flex-1 max-w-[180px] bg-[#C6A15B] sm:block" />
            </div>

            <p className="mt-2 text-sm text-gray-700 sm:text-base">
              Des professionnels passionnés au service de votre réussite
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {formateurs.map((formateur, index) => {
              const Icon = formateur.Icon;

              return (
                <article
                  key={formateur.nom}
                  className="group overflow-hidden rounded-xl border border-[#E5DFD0] bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="grid min-h-[260px] grid-cols-[40%_60%]">
                    {/* Photo */}
                    <div className="relative min-h-full overflow-hidden">
                      <Image
                        src={formateur.image}
                        alt={formateur.nom}
                        fill
                        sizes="(max-width: 768px) 40vw, 250px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Informations */}
                    <div className="flex flex-col justify-between p-4 sm:p-5">
                      <div>
                        <h3 className="text-base font-extrabold leading-snug text-[#073B2E] sm:text-lg">
                          {formateur.nom}
                        </h3>

                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#07513D] px-3 py-2 text-xs font-semibold text-white">
                          <Icon size={17} />
                          <span>{formateur.specialite}</span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-gray-700">
                          {formateur.description}
                        </p>
                      </div>

                      {/* Contacts provisoires */}
                      <div className="mt-5 flex items-center gap-3">
                        <span
                          title="Profil du formateur à compléter"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B2E] text-white"
                        >
                          <BriefcaseBusiness size={17} />
                        </span>

                        <span
                          title="LinkedIn à compléter"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B2E] text-white"
                        >
                          <LinkIcon size={17} />
                        </span>

                        <span
                          title="Adresse e-mail à compléter"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B2E] text-white"
                        >
                          <Mail size={17} />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOTRE EXPERTISE */}
      <section className="px-4 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E4F0D5] px-5 py-8 sm:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-[#073B2E] sm:text-3xl">
              Notre expertise
            </h2>
            <p className="mt-1 text-sm text-gray-800 sm:text-base">
              Un encadrement de qualité pour une formation réussie
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {expertises.map((expertise, index) => {
              const Icon = expertise.Icon;

              return (
                <div
                  key={expertise.titre}
                  className={`flex flex-col items-center justify-center px-3 text-center ${
                    index % 2 === 0 ? "" : ""
                  } md:border-l md:border-[#557461] md:first:border-l-0`}
                >
                  <Icon
                    size={38}
                    strokeWidth={2.2}
                    className="text-[#073B2E]"
                  />

                  <h3 className="mt-3 max-w-[180px] text-sm font-semibold text-[#073B2E] sm:text-base">
                    {expertise.titre}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPEL À L'ACTION */}
      <section className="px-4 pb-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#073B2E] px-6 py-7 text-white sm:flex-row sm:px-10">
          <div className="flex items-center gap-5">
            <Users
              size={54}
              strokeWidth={1.8}
              className="shrink-0 text-white"
            />

            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Rejoignez une équipe d&apos;excellence !
              </h2>

              <p className="mt-1 text-sm italic text-white/90 sm:text-base">
                Apprenez aux côtés de formateurs expérimentés et passionnés.
              </p>
            </div>
          </div>

          <Link
            href="/formations"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E8AD27] px-6 py-3 font-bold text-[#252A27] shadow-md transition hover:bg-[#F3BE42]"
          >
            Découvrir nos formations
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
