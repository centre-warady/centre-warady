import {
  BookOpen,
  CookingPot,
  UserRoundCheck,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const pedagogySteps = [
  {
    number: "01",
    icon: BookOpen,
    title: "Apprentissage théorique",
    description:
      "Acquérez les connaissances fondamentales et les notions essentielles liées à votre domaine de formation.",
  },
  {
    number: "02",
    icon: CookingPot,
    title: "Pratique professionnelle",
    description:
      "Mettez en application vos connaissances à travers des exercices pratiques et des mises en situation.",
  },
  {
    number: "03",
    icon: UserRoundCheck,
    title: "Encadrement personnalisé",
    description:
      "Bénéficiez d'un accompagnement pédagogique pour développer progressivement vos compétences.",
  },
  {
    number: "04",
    icon: BriefcaseBusiness,
    title: "Immersion professionnelle",
    description:
      "Préparez-vous au monde du travail grâce à une approche orientée vers les réalités des métiers.",
  },
];

export default function PedagogySection() {
  return (
    <section className="bg-white px-4 py-16 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* En-tête */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DB691C] sm:text-sm">
            Notre approche pédagogique
          </span>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#582E23] sm:text-4xl md:text-5xl">
            Apprendre, pratiquer et réussir
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#444444] sm:text-base">
            Nous privilégions une approche pédagogique qui associe les
            connaissances théoriques à la pratique afin de préparer les
            apprenants aux exigences de leur futur métier.
          </p>
        </div>

        {/* Étapes pédagogiques */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pedagogySteps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative overflow-hidden rounded-2xl border border-[#582E23]/10 bg-[#F4F4F4] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#DB691C]/50 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#582E23] text-white shadow-sm transition-colors duration-300 group-hover:bg-[#DB691C]">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-4xl font-extrabold text-[#DB691C]/20">
                    {step.number}
                  </span>
                </div>

                <div className="mt-5 h-1 w-10 rounded-full bg-[#DB691C] transition-all duration-300 group-hover:w-16" />

                <h3 className="mt-5 text-xl font-bold leading-snug text-[#582E23]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#444444]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Lien vers les admissions */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-[#582E23] px-7 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#DB691C]"
          >
            Rejoindre le centre
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
