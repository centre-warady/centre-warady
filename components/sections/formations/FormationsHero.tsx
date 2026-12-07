import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function FormationsHero() {
  return (
    <section className="relative overflow-hidden bg-transparent">
      <div className="relative grid min-h-[230px] grid-cols-[1.08fr_0.92fr] md:min-h-[320px]">
        {/* Photographie sur toute la surface */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-formations.jpeg"
            alt="Apprenants du Centre WARADY en formation professionnelle"
            fill
            priority
            sizes="100vw"
            className="object-cover "
          />
          <div className="absolute inset-0 bg-black/5" />
        </div>

        {/* Découpage réel du panneau vert */}
        <svg
          className="absolute inset-0 z-[1] h-full w-full"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M0 0 H570 C455 75 455 325 570 400 H0 Z" fill="#073B2E" />

          <path
            d="M570 0 C455 75 455 325 570 400"
            fill="none"
            stroke="#C6A15B"
            strokeWidth="9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Textes */}
        <div className="relative z-10 col-span-2 flex min-h-[230px] w-[58%] flex-col justify-center px-4 py-8 text-white sm:px-8 md:min-h-[320px] md:px-12 lg:px-16">
          {/* Fil d'Ariane */}
          <nav
            aria-label="Fil d'Ariane"
            className="mb-5 flex items-center gap-2 text-xs font-medium sm:text-sm"
          >
            <Link
              href="/"
              className="flex items-center gap-2 transition-colors hover:text-[#EBA400]"
            >
              <Home size={16} />
              <span>Accueil</span>
            </Link>

            <ChevronRight size={15} />

            <span className="text-[#EBA400]">Formations</span>
          </nav>

          {/* Titre */}
          <h1 className="text-3xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Nos
            <span className="block text-[#EBA400]">Formations</span>
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-md text-sm font-semibold italic leading-snug text-white sm:text-lg md:text-xl">
            Des formations professionnelles
            <br />
            pour bâtir votre avenir
          </p>
        </div>
      </div>
    </section>
  );
}
