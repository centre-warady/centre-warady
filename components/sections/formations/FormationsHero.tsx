import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export default function FormationsHero() {
  return (
    <section className="relative overflow-hidden bg-[#582E23]">
      <div className="relative grid min-h-[300px] md:min-h-[430px] grid-cols-[1.08fr_0.92fr] ">
        {/* Photographie sur toute la surface */}
        <div className="absolute inset-0">
          <Image
            src="/images/optimized/food-cuisine-patisserie.webp"
            alt="Apprenants du Centre WARADY en formation professionnelle"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Panneau marron : plein écran sur mobile, découpage sur ordinateur */}
        <svg
          className="absolute inset-0 z-[1] h-full w-full"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Mobile : voile marron transparent sur toute la photo */}
          <rect
            className="md:hidden"
            width="1000"
            height="400"
            fill="#582E23"
            fillOpacity="0.78"
          />

          {/* Ordinateur : panneau marron courbé actuel */}
          <path
            className="hidden md:block"
            d="M0 0 H570 C455 75 455 325 570 400 H0 Z"
            fill="#582E23"
          />

          <path
            className="hidden md:block"
            d="M570 0 C455 75 455 325 570 400"
            fill="none"
            stroke="#DB691C"
            strokeWidth="9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Textes */}
        <div className="relative z-10 col-span-2 flex w-full flex-col justify-center px-5 py-8 text-white min-h-[300px] sm:px-8 md:min-h-[430px] md:w-[58%] md:px-12 lg:px-16">
          {/* Fil d'Ariane */}
          <nav
            aria-label="Fil d'Ariane"
            className="mb-6 flex items-center gap-2 text-xs font-medium sm:text-sm"
          >
            <Link
              href="/"
              className="flex items-center gap-2 transition-colors hover:text-[#F47927]"
            >
              <Home size={16} />
              <span>Accueil</span>
            </Link>

            <ChevronRight size={15} />

            <span className="font-semibold text-[#F47927]">Formations</span>
          </nav>

          {/* Titre */}
          <h1 className="text-3xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Nos
            <span className="block text-[#F47927]">Formations</span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-md text-sm font-semibold italic leading-relaxed text-white/90 sm:text-lg md:text-xl">
            Des formations professionnelles
            <br />
            pour bâtir votre avenir
          </p>
        </div>
      </div>
    </section>
  );
}
