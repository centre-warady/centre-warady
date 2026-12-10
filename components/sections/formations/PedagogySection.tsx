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
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
            Notre approche pédagogique
          </span>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#073B2E] sm:text-4xl md:text-5xl">
            Apprendre, pratiquer et réussir
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#252A27]/75 sm:text-base">
            Nous privilégions une approche pédagogique qui associe les
            connaissances théoriques à la pratique afin de préparer les
            apprenants aux exigences de leur futur métier.
          </p>
        </div>

        {/* Étapes pédagogiques */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pedagogySteps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-[#073B2E]/10 bg-[#F8F5EC]/50 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C6A15B] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#073B2E] text-white transition-colors duration-300 group-hover:bg-[#C6A15B]">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-extrabold text-[#073B2E]/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#073B2E]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#252A27]/75">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Lien vers les admissions */}
        <div className="mt-12 text-center">
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 rounded-lg bg-[#073B2E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#C6A15B]"
          >
            Rejoindre le centre
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
