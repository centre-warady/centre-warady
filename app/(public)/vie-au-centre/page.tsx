import Image from "next/image";
export default function VieAuCentrePage() {
  return (
    <main>
      {/* Section principale */}
      <section className="bg-cream px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          {/* Partie gauche : texte */}
          <div>
            <span className="font-semibold uppercase tracking-widest text-secondary">
              Centre de formation WARADY
            </span>

            <h1 className="mt-4 text-4xl font-bold leading-tight text-primary md:text-5xl">
              Découvrez la vie au centre WARADY
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-text">
              Un environnement dynamique où les apprenants développent leurs
              compétences, partagent leurs expériences et construisent leur avenir.
            </p>

            <a
              href="/formations"
              className="mt-8 inline-block rounded-md bg-primary px-8 py-4 font-semibold text-white transition hover:bg-secondary"
            >
              Découvrir nos formations
            </a>
          </div>

          {/* Partie droite : image temporaire */}
          <div className="flex min-h-80 items-center justify-center rounded-2xl border-2 border-dashed border-secondary bg-white p-8">
            <p className="text-center text-text">
              Emplacement de la photographie du centre
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}