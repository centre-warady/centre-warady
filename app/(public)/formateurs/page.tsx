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
    nom: "Formatrice en cuisine",
    specialite: "Formatrice en cuisine",
    description:
      "Spécialiste des arts culinaires et des techniques de préparation en cuisine.",
    image: "/images/optimized/formatrice-cuisine.webp",
    Icon: ChefHat,
  },
  {
    nom: "Formateur en réception",
    specialite: "Formateur en réception et hébergement",
    description:
      "Spécialiste de l'accueil hôtelier, de la réception et de la gestion de l'hébergement.",
    image: "/images/optimized/reception.webp",
    Icon: BedDouble,
  },
  {
    nom: "Formatrice en restaurant-bar",
    specialite: "Formatrice en restaurant-bar",
    description:
      "Spécialiste du service en salle, de la restauration et des techniques de bar.",
    image: "/images/optimized/formatrice-restaurant-bar.webp",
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
      <section className="relative overflow-hidden bg-transparent lg:bg-[#582E23]">
        <div className="relative min-h-[340px] sm:min-h-[390px] lg:h-[430px] lg:min-h-0">
          {/* Image du Hero */}
          <div className="absolute inset-0 w-full lg:inset-y-0 lg:right-0 lg:left-auto lg:w-full">
            <Image
              src="/images/optimized/groupe-warady.webp"
              alt="Centre de formation WARADY"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_40%]"
            />
          </div>

          {/* Séparation et voile responsive */}
          <svg
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            viewBox="0 0 1000 430"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Mobile : voile marron sur toute la photo */}
            <rect
              className="lg:hidden"
              width="1000"
              height="430"
              fill="#582E23"
              fillOpacity="0.30"
            />
            {/* Ordinateur : panneau marron courbé */}
            <path
              className="hidden lg:block"
              d="M0 0 H500 C460 110 445 290 400 430 H0 Z"
              fill="#582E23"
            />

            {/* Ordinateur : séparation orange */}
            <path
              className="hidden lg:block"
              d="M500 0 C460 110 445 290 400 430 L414 430 C459 290 474 110 514 0 Z"
              fill="#DB691C"
            />
          </svg>
          {/* Texte du Hero */}
          <div className="relative z-20 flex min-h-[340px] w-full flex-col justify-center px-5 py-8 sm:min-h-[390px] sm:px-8 lg:h-full lg:min-h-0 lg:w-[48%] lg:px-12 xl:px-16">
            {/* Fil d'Ariane */}
            <div className="mb-6 flex items-center gap-2 text-xs font-medium text-white/80 sm:text-sm">
              <Link href="/" className="transition-colors hover:text-[#F47927]">
                Accueil
              </Link>

              <span className="text-[#F47927]">&gt;</span>

              <span className="font-semibold text-white">Formateurs</span>
            </div>

            {/* Titre */}
            <h1 className="text-3xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Nos
              <span className="block text-[#F47927]">Formateurs</span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-md text-sm font-medium italic leading-relaxed text-white/90 sm:text-lg lg:text-xl">
              Une équipe pédagogique qualifiée
              <br />
              pour vous accompagner
            </p>

            {/* Décoration */}
            <div className="mt-7 h-1 w-16 rounded-full bg-[#DB691C]" />
          </div>
        </div>
      </section>

      {/* ÉQUIPE PÉDAGOGIQUE */}
      <section className="bg-[#F4F4F4] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* En-tête */}
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C] sm:text-sm">
              Notre équipe
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#582E23] sm:text-3xl lg:text-4xl">
              Notre équipe pédagogique
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#DB691C]" />

            <p className="mt-4 text-sm leading-7 text-[#666666] sm:text-base">
              Des professionnels passionnés qui mettent leur savoir-faire et
              leur expérience au service de votre réussite.
            </p>
          </div>

          {/* Cartes des formateurs */}
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {formateurs.map((formateur) => {
              const Icon = formateur.Icon;

              return (
                <article
                  key={formateur.nom}
                  className="group overflow-hidden rounded-2xl border border-[#582E23]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Photo */}
                  <div className="relative h-[280px] overflow-hidden sm:h-[320px]">
                    <Image
                      src={formateur.image}
                      alt={formateur.nom}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="h-full w-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Badge spécialité */}
                    <div className="absolute bottom-4 left-4 inline-flex max-w-[90%] items-center gap-2 rounded-full bg-[#582E23]/95 px-4 py-2 text-xs font-semibold text-white shadow-lg sm:text-sm">
                      <Icon size={17} className="shrink-0 text-[#F47927]" />
                      <span>{formateur.specialite}</span>
                    </div>
                  </div>

                  {/* Informations */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold text-[#582E23] sm:text-xl">
                      {formateur.nom}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#666666]">
                      {formateur.description}
                    </p>

                    {/* Contacts à compléter */}
                    <div className="mt-5 flex items-center gap-3 border-t border-[#582E23]/10 pt-4">
                      <span
                        title="Profil professionnel à compléter"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#582E23]"
                      >
                        <BriefcaseBusiness size={17} />
                      </span>

                      <span
                        title="Profil LinkedIn à compléter"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#582E23]"
                      >
                        <LinkIcon size={17} />
                      </span>

                      <a
                        href="/contact"
                        title="Envoyer un e-mail au Centre WARADY"
                        aria-label="Contacter le Centre WARADY par e-mail"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#582E23] transition-colors hover:bg-[#DB691C] hover:text-white"
                      >
                        <Mail size={17} />
                      </a>

                      <span className="ml-auto text-xs font-semibold text-[#DB691C]">
                        Équipe WARADY
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOTRE EXPERTISE */}
      <section className="bg-white px-4 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-[#582E23] px-5 py-10 sm:px-10 lg:px-14">
            {/* En-tête */}
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F47927]">
                Notre engagement
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                Un accompagnement au service de votre réussite
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                Nous mettons l&apos;accent sur la qualité de l&apos;encadrement
                et l&apos;accompagnement des apprenants tout au long de leur
                formation.
              </p>
            </div>

            {/* Expertises */}
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-6">
              {expertises.map((expertise) => {
                const Icon = expertise.Icon;

                return (
                  <div
                    key={expertise.titre}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F47927] ring-1 ring-white/15">
                      <Icon size={32} strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-4 max-w-[190px] text-sm font-bold leading-6 text-white sm:text-base">
                      {expertise.titre}
                    </h3>

                    <div className="mt-3 h-1 w-10 rounded-full bg-[#DB691C]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* APPEL À L'ACTION */}
      <section className="bg-[#F4F4F4] px-4 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 overflow-hidden rounded-3xl bg-[#582E23] px-6 py-9 text-center text-white sm:px-10 md:flex-row md:text-left lg:px-14">
          {/* Texte */}
          <div className="flex max-w-2xl flex-col items-center gap-4 sm:flex-row md:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#F47927]">
              <Users size={34} strokeWidth={1.8} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl lg:text-3xl">
                Construisez votre avenir professionnel avec WARADY !
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/80 sm:text-base">
                Découvrez nos formations et développez les compétences
                nécessaires pour réussir dans les métiers de l&apos;hôtellerie
                et de la restauration.
              </p>
            </div>
          </div>

          {/* Bouton */}
          <Link
            href="/formations"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#DB691C] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#F47927] hover:shadow-lg"
          >
            Découvrir nos formations
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
