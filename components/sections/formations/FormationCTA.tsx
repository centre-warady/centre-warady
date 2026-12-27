import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FormationCTA() {
  return (
    <section className="bg-[#F4F4F4] px-4 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#582E23] px-6 py-12 text-center sm:px-12 md:py-16">
        {/* Décorations */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[30px] border-[#F47927]/15" />
        <div className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full border-[30px] border-white/5" />

        {/* Contenu */}
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F47927]">
            Votre avenir commence ici
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Trouvez votre voie avec{" "}
            <span className="text-[#F47927]">WARADY !</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Faites le premier pas vers votre avenir professionnel. Découvrez nos
            formations et rejoignez le Centre WARADY pour développer vos
            compétences.
          </p>

          <Link
            href="/admissions"
            className="group mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#DB691C] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F47927]"
          >
            S&apos;inscrire maintenant
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
