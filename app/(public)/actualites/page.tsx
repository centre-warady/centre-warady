"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Calendar,
  ArrowRight,
  LayoutGrid,
  Megaphone,
  CalendarDays,
  GraduationCap,
  Users,
  Newspaper,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  Mail,
  Bell,
  Send,
  Home,
} from "lucide-react";

type CategoryKey =
  | "all"
  | "annonces"
  | "evenements"
  | "formations"
  | "vie-du-centre";

interface ArticleItem {
  id: number;
  title: string;
  date: string;
  category: Exclude<CategoryKey, "all">;
  categoryLabel: string;
  excerpt: string;
  image: string;
  slug: string;
  featured?: boolean;
}

const ARTICLES: ArticleItem[] = [
  {
    id: 1,
    title: "Rentrée académique 2026-2027 : le Centre WARADY ouvre ses portes !",
    date: "15 Septembre 2026",
    category: "annonces",
    categoryLabel: "Annonce",
    excerpt:
      "Le Centre WARADY est heureux d'annoncer l'ouverture des inscriptions pour la rentrée académique 2026-2027. Rejoignez une formation dans les métiers de l'hospitalité.",
    image: "/images/news-featured-chef.webp",
    slug: "rentree-academique-2026-2027",
    featured: true,
  },
  {
    id: 2,
    title: "Journée portes ouvertes 2026",
    date: "10 Octobre 2026",
    category: "evenements",
    categoryLabel: "Événement",
    excerpt:
      "Découvrez le Centre WARADY, ses espaces, ses formations et son approche pédagogique.",
    image: "/images/news-portes-ouvertes.webp",
    slug: "journee-portes-ouvertes-2026",
  },
  {
    id: 3,
    title: "Nouvelles sessions de formation",
    date: "28 Septembre 2026",
    category: "formations",
    categoryLabel: "Formation",
    excerpt:
      "Retrouvez les informations relatives aux nouvelles sessions de formation du centre.",
    image: "/images/news-sessions-formation.webp",
    slug: "nouvelles-sessions-de-formation",
  },
  {
    id: 4,
    title: "Nos apprenants à l'honneur",
    date: "20 Septembre 2026",
    category: "vie-du-centre",
    categoryLabel: "Vie du centre",
    excerpt:
      "Retour sur les activités et les moments qui mettent en valeur l'engagement de nos apprenants.",
    image: "/images/news-apprenants-honneur.webp",
    slug: "nos-apprenants-a-l-honneur",
  },
  {
    id: 5,
    title: "Horaires et informations utiles",
    date: "12 Septembre 2026",
    category: "annonces",
    categoryLabel: "Annonce",
    excerpt:
      "Retrouvez les informations pratiques et les horaires de fonctionnement du centre.",
    image: "/images/news-horaires-infos.webp",
    slug: "horaires-et-informations-utiles",
  },
];

const CATEGORY_STYLES: Record<Exclude<CategoryKey, "all">, string> = {
  annonces: "bg-[#FDF0E7] text-[#B4520F]",
  evenements: "bg-[#F4EAE6] text-[#582E23]",
  formations: "bg-[#FFF3E8] text-[#DB691C]",
  "vie-du-centre": "bg-[#F4F4F4] text-[#582E23]",
};

const CATEGORY_ICONS: Record<Exclude<CategoryKey, "all">, typeof Megaphone> = {
  annonces: Megaphone,
  evenements: CalendarDays,
  formations: GraduationCap,
  "vie-du-centre": Users,
};

export default function ActualitesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCategoriesOpenMobile, setIsCategoriesOpenMobile] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const categories = [
    { key: "all" as const, label: "Toutes les actualités", icon: LayoutGrid },
    { key: "annonces" as const, label: "Annonces", icon: Megaphone },
    { key: "evenements" as const, label: "Événements", icon: CalendarDays },
    { key: "formations" as const, label: "Formations", icon: GraduationCap },
    { key: "vie-du-centre" as const, label: "Vie du centre", icon: Users },
  ];

  const featuredArticle = useMemo(
    () => ARTICLES.find((article) => article.featured) ?? ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = ARTICLES.filter((article) => !article.featured).filter(
      (article) => {
        const matchesCategory =
          selectedCategory === "all" ||
          article.category === selectedCategory;

        const matchesQuery =
          !query ||
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.categoryLabel.toLowerCase().includes(query);

        return matchesCategory && matchesQuery;
      }
    );

    return sortOrder === "oldest" ? [...matched].reverse() : matched;
  }, [selectedCategory, searchQuery, sortOrder]);

  const pageSize = 4;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / pageSize)
  );

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredArticles.slice(start, start + pageSize);
  }, [filteredArticles, currentPage]);

  const handleCategorySelect = (key: CategoryKey) => {
    setSelectedCategory(key);
    setCurrentPage(1);
  };

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!newsletterEmail.trim()) return;

    setNewsletterStatus(
      "Merci ! Le formulaire est actuellement en préparation. Votre adresse n'a pas encore été enregistrée."
    );
  };

  return (
    <main className="min-h-screen bg-white text-[#1A1A1A]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#F29D38]/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#F47927]/5 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            <div className="max-w-2xl">
              <nav
                aria-label="Fil d'Ariane"
                className="mb-8 flex items-center gap-2 text-sm text-[#582E23]/65"
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 transition hover:text-[#DB691C]"
                >
                  <Home className="h-4 w-4" />
                  Accueil
                </Link>

                <ChevronRight className="h-4 w-4" />

                <span className="font-semibold text-[#582E23]">
                  Actualités
                </span>
              </nav>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] bg-[#F4F4F4] px-4 py-2">
                <Newspaper className="h-4 w-4 text-[#DB691C]" />
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#582E23]">
                  Le journal du centre
                </span>
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tight text-[#582E23] sm:text-5xl lg:text-[56px]">
                Actualités et événements
                <span className="mt-2 block text-[#DB691C]">
                  du Centre WARADY
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#1A1A1A]/75 sm:text-lg">
                Découvrez les nouvelles, les activités et les temps forts qui
                rythment la vie du Centre WARADY et de ses formations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="#article-a-la-une"
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-[#DB691C] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(219,105,28,0.20)] transition duration-300 hover:-translate-y-1 hover:bg-[#B4520F]"
                >
                  Explorer les actualités
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#582E23]">
                  <CalendarDays className="h-5 w-5 text-[#DB691C]" />
                  La vie du centre
                </span>
              </div>
            </div>

            {/* IMAGE HERO */}
            <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#F29D38]/20 blur-2xl" />
              <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-[#DB691C]/15 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-[#EBE1DC] bg-[#F4F4F4] p-2 shadow-[0_16px_40px_rgba(88,46,35,0.14)]">
                <img
                  src="/images/hospitality-teams.webp"
                  alt="Équipe dans les métiers de l'hospitalité et de la restauration"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full rounded-[22px] object-cover object-center sm:aspect-[5/4]"
                />
              </div>

              <div className="absolute -bottom-5 left-5 rounded-2xl border border-[#EBE1DC] bg-white px-5 py-3 shadow-[0_8px_24px_rgba(88,46,35,0.12)] sm:left-8">
                <p className="text-xs font-bold uppercase tracking-wider text-[#DB691C]">
                  Centre WARADY
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#582E23]">
                  Former aujourd&apos;hui, réussir demain
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ARTICLE À LA UNE ET CATÉGORIES */}
      <section
        id="article-a-la-une"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-8 w-1.5 rounded-full bg-[#F47927]" />

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#DB691C]">
                  À découvrir
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#582E23]">
                  À la une
                </h2>
              </div>
            </div>

            <article className="grid overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.10)] md:grid-cols-2">

              {/* IMAGE ARTICLE À LA UNE */}
              <div className="relative h-64 overflow-hidden bg-[#F4F4F4] sm:h-80 md:h-full md:min-h-[420px]">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                />

                <span className="absolute left-5 top-5 rounded-full bg-[#F47927] px-4 py-2 text-xs font-bold text-white shadow-sm">
                  Actualité à la une
                </span>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8">
                <span className="w-fit rounded-full bg-[#FDF0E7] px-3 py-1.5 text-xs font-bold text-[#B4520F]">
                  {featuredArticle.categoryLabel}
                </span>

                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#582E23] sm:text-2xl">
                  {featuredArticle.title}
                </h3>

                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-500">
                  <Calendar className="h-4 w-4 text-[#DB691C]" />
                  {featuredArticle.date}
                </div>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {featuredArticle.excerpt}
                </p>

                <Link
                  href={`/actualites/${featuredArticle.slug}`}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-[#582E23] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#DB691C]"
                >
                  Lire l&apos;article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>

          {/* CATÉGORIES */}
          <aside className="h-fit rounded-3xl border border-[#EBE1DC] bg-[#F4F4F4] p-5 sm:p-6 lg:col-span-4">

            <button
              type="button"
              onClick={() =>
                setIsCategoriesOpenMobile(!isCategoriesOpenMobile)
              }
              aria-expanded={isCategoriesOpenMobile}
              className="flex w-full items-center justify-between text-left lg:cursor-default"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#582E23] text-white">
                  <LayoutGrid className="h-5 w-5" />
                </span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#DB691C]">
                    Explorer
                  </p>
                  <h2 className="text-lg font-extrabold text-[#582E23]">
                    Catégories
                  </h2>
                </div>
              </div>

              <span className="lg:hidden">
                {isCategoriesOpenMobile ? (
                  <ChevronUp className="h-5 w-5 text-[#582E23]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#582E23]" />
                )}
              </span>
            </button>

            <div
              className={`mt-6 space-y-2 ${
                isCategoriesOpenMobile ? "block" : "hidden"
              } lg:block`}
            >
              {categories.map((category) => {
                const Icon = category.icon;
                const active = selectedCategory === category.key;

                return (
                  <button
                    key={category.key}
                    type="button"
                    onClick={() => handleCategorySelect(category.key)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                      active
                        ? "bg-[#582E23] text-white shadow-sm"
                        : "bg-white text-[#582E23] hover:bg-[#FDF0E7] hover:text-[#B4520F]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      {category.label}
                    </span>

                    <ChevronRight
                      className={`h-4 w-4 ${
                        active ? "text-[#F47927]" : "text-gray-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-[#582E23] p-5 text-white">
              <div className="flex items-center gap-2">
                <Megaphone className="h-5 w-5 text-[#F47927]" />
                <h3 className="font-bold">Restez informé</h3>
              </div>

              <p className="mt-2 text-xs leading-6 text-white/80">
                Retrouvez ici les informations et les temps forts du Centre
                WARADY.
              </p>
            </div>
          </aside>

        </div>
      </section>

      {/* DERNIÈRES ACTUALITÉS */}
      <section className="bg-[#F4F4F4] py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DB691C]">
                Le fil de nos nouvelles
              </p>

              <h2 className="mt-2 text-2xl font-extrabold text-[#582E23] sm:text-3xl">
                Dernières actualités
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Parcourez les publications du Centre WARADY.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Rechercher une actualité..."
                  aria-label="Rechercher une actualité"
                  className="w-full rounded-xl border border-[#EBE1DC] bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />

                <select
                  aria-label="Trier les actualités"
                  value={sortOrder}
                  onChange={(event) => {
                    setSortOrder(
                      event.target.value as "recent" | "oldest"
                    );
                    setCurrentPage(1);
                  }}
                  className="w-full cursor-pointer appearance-none rounded-xl bg-[#582E23] py-3 pl-10 pr-10 text-sm font-semibold text-white outline-none transition hover:bg-[#DB691C] sm:w-auto"
                >
                  <option value="recent">Plus récents</option>
                  <option value="oldest">Plus anciens</option>
                </select>

                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white" />
              </div>
            </div>
          </div>

          {paginatedArticles.length === 0 ? (
            <div className="rounded-3xl border border-[#EBE1DC] bg-white px-6 py-14 text-center">
              <Search className="mx-auto h-10 w-10 text-[#DB691C]" />

              <h3 className="mt-4 text-lg font-bold text-[#582E23]">
                Aucune actualité trouvée
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Essayez un autre mot-clé ou choisissez une autre catégorie.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setCurrentPage(1);
                }}
                className="mt-5 rounded-xl bg-[#582E23] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#DB691C]"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (

            /* GRILLE RESPONSIVE DES ACTUALITÉS */
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {paginatedArticles.map((article) => {
                const CategoryIcon = CATEGORY_ICONS[article.category];

                return (
                  <article
                    key={article.id}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(88,46,35,0.14)]"
                  >

                    {/* IMAGE DE LA CARTE */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F4F4]">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.05]"
                      />

                      <span
                        className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-sm ${
                          CATEGORY_STYLES[article.category]
                        }`}
                      >
                        {article.categoryLabel}
                      </span>
                    </div>

                    {/* CONTENU DE LA CARTE */}
                    <div className="relative flex flex-1 flex-col px-6 pb-6 pt-8">

                      <span
                        aria-hidden="true"
                        className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#7A3E2E] text-white shadow-md ring-4 ring-white"
                      >
                        <CategoryIcon className="h-5 w-5" />
                      </span>

                      <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                        <Calendar className="h-3.5 w-3.5 text-[#DB691C]" />
                        {article.date}
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#582E23] transition group-hover:text-[#DB691C]">
                        {article.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-gray-600">
                        {article.excerpt}
                      </p>

                      <Link
                        href={`/actualites/${article.slug}`}
                        className="mt-auto inline-flex w-fit items-center gap-2 border-b-2 border-[#F47927] pt-5 pb-1 text-sm font-bold text-[#582E23] transition hover:text-[#DB691C]"
                      >
                        Lire la suite
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </Link>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

          {/* PAGINATION */}
          {filteredArticles.length > pageSize && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                disabled={currentPage === 1}
                aria-label="Page précédente"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EBE1DC] bg-white text-[#582E23] transition hover:bg-[#FDF0E7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition ${
                      currentPage === page
                        ? "bg-[#582E23] text-white"
                        : "border border-[#EBE1DC] bg-white text-[#582E23] hover:bg-[#FDF0E7]"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                aria-label="Page suivante"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EBE1DC] bg-white text-[#582E23] transition hover:bg-[#FDF0E7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

            </div>
          )}

        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#582E23] px-6 py-10 text-white shadow-[0_8px_24px_rgba(88,46,35,0.12)] sm:px-10 lg:px-14">

          <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-[#F29D38]/20 blur-3xl" />

          <div className="grid items-center gap-8 lg:grid-cols-12">

            <div className="lg:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F47927] text-white">
                <Mail className="h-6 w-6" />
              </span>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#F47927]">
                Suivez nos actualités
              </p>

              <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
                Restez connecté au Centre WARADY
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
                Une newsletter sera prochainement disponible pour vous
                permettre de suivre nos annonces, activités et événements.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col gap-3"
              >
                <label
                  htmlFor="newsletter-email"
                  className="text-sm font-semibold text-white"
                >
                  Votre adresse e-mail
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    setNewsletterStatus("");
                  }}
                  placeholder="exemple@email.com"
                  className="w-full rounded-xl border border-white/20 bg-white px-4 py-3.5 text-sm text-[#1A1A1A] outline-none placeholder:text-gray-400 focus:border-[#F47927]"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47927] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#DB691C]"
                >
                  <Send className="h-4 w-4" />
                  Me tenir informé
                </button>
              </form>

              {newsletterStatus && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-white/20 bg-white/10 p-3 text-xs leading-6 text-white"
                >
                  {newsletterStatus}
                </p>
              )}
            </div>

          </div>

          <div className="mt-8 flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-white/65">
            <Bell className="h-4 w-4 text-[#F47927]" />
            <span>
              Le service d&apos;inscription sera activé après la mise en place du
              système de newsletter.
            </span>
          </div>

        </div>
      </section>

    </main>
  );
}