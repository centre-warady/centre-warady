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
  badgeColor: string;
  excerpt: string;
  image: string;
  slug: string;
  featured?: boolean;
}

const ARTICLES: ArticleItem[] = [
  {
    id: 1,
    title:
      "Rentrée académique 2026-2027 : le Centre WARADY ouvre ses portes !",
    date: "15 Septembre 2026",
    category: "annonces",
    categoryLabel: "Annonce",
    badgeColor: "bg-[#2E7D32] text-white",
    excerpt:
      "Le Centre WARADY est heureux d'annoncer l'ouverture des inscriptions pour la rentrée académique 2026-2027. Rejoignez une formation de qualité dans les métiers de l'hospitalité.",
    image: "/images/news-featured-chef.jpg",
    slug: "rentree-academique-2026-2027",
    featured: true,
  },
  {
    id: 2,
    title: "Journée portes ouvertes 2026",
    date: "10 Octobre 2026",
    category: "evenements",
    categoryLabel: "Événement",
    badgeColor: "bg-[#0B4F32] text-white",
    excerpt:
      "Découvrez notre centre, nos formations et nos infrastructures...",
    image: "/images/news-portes-ouvertes.jpg",
    slug: "journee-portes-ouvertes-2026",
  },
  {
    id: 3,
    title: "Nouvelles sessions de formation",
    date: "28 Septembre 2026",
    category: "formations",
    categoryLabel: "Formation",
    badgeColor: "bg-[#1565C0] text-white",
    excerpt:
      "Inscrivez-vous dès maintenant à nos nouvelles sessions...",
    image: "/images/news-sessions-formation.jpg",
    slug: "nouvelles-sessions-de-formation",
  },
  {
    id: 4,
    title: "Nos apprenants à l'honneur",
    date: "20 Septembre 2026",
    category: "vie-du-centre",
    categoryLabel: "Vie du centre",
    badgeColor: "bg-[#2E7D32] text-white",
    excerpt:
      "Une belle performance lors du concours culinaire régional...",
    image: "/images/news-apprenants-honneur.jpg",
    slug: "nos-apprenants-a-l-honneur",
  },
  {
    id: 5,
    title: "Horaires et informations utiles",
    date: "12 Septembre 2026",
    category: "annonces",
    categoryLabel: "Annonce",
    badgeColor: "bg-[#E65100] text-white",
    excerpt: "Voici les nouveaux horaires du centre...",
    image: "/images/news-horaires-infos.jpg",
    slug: "horaires-et-informations-utiles",
  },
];

export default function ActualitesPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"recent" | "oldest">("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCategoriesOpenMobile, setIsCategoriesOpenMobile] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const categories: {
    key: CategoryKey;
    label: string;
    icon: typeof LayoutGrid;
  }[] = [
    { key: "all", label: "Toutes les actualités", icon: LayoutGrid },
    { key: "annonces", label: "Annonces", icon: Megaphone },
    { key: "evenements", label: "Événements", icon: CalendarDays },
    { key: "formations", label: "Formations", icon: GraduationCap },
    { key: "vie-du-centre", label: "Vie du centre", icon: Users },
  ];

  const featuredArticle = useMemo(
    () => ARTICLES.find((a) => a.featured) ?? ARTICLES[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const baseList = ARTICLES.filter((a) => !a.featured);

    const matched = baseList.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    return sortOrder === "oldest" ? [...matched].reverse() : matched;
  }, [selectedCategory, searchQuery, sortOrder]);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / pageSize));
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
      "Merci pour votre inscription ! Vous recevrez nos prochaines actualités."
    );
    setNewsletterEmail("");
  };

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-gray-800">
      {/* ================= HERO ACTUALITÉS ================= */}
      <section className="relative overflow-hidden bg-[#0B4F32]">
        {/* Image de fond sur toute la largeur */}
        <img
          src="/images/hospitality-teams.jpg"
          alt="Équipe et formations du Centre WARADY"
          className="absolute inset-0 h-full w-full object-cover object-right md:object-center"
        />

        {/* Dégradé vert foncé progressif de la gauche (opaque) vers la droite (transparent) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B4F32] via-[#0B4F32]/90 to-[#0B4F32]/20"
        />

        {/* Contenu texte à gauche */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-10 lg:py-16">
          <div className="max-w-xl">
            <nav
              aria-label="Fil d'Ariane"
              className="mb-3 flex items-center gap-1.5 text-xs font-medium text-white/90"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#F4C430] hover:underline"
              >
                <Home className="h-3.5 w-3.5 text-[#F4C430]" />
                <span>Accueil</span>
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/60" />
              <span className="font-semibold text-white">Actualités</span>
            </nav>

            <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[42px]">
              Actualités et événements
              <br />
              du <span className="text-[#F4C430]">Centre WARADY</span>
            </h1>

            <p className="mt-3 max-w-md text-xs italic leading-relaxed text-white/95 sm:text-base">
              Restez informé de nos dernières nouvelles, activités et événements.
            </p>
          </div>
        </div>
      </section>

      {/* ================= À LA UNE + CATÉGORIES ================= */}
      <section className="mx-auto max-w-7xl px-4 pt-8 md:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* À la une (8 colonnes) */}
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0B4F32]">
              <span className="text-[#0B4F32]">★</span>
              À la une
            </h2>

            <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              <div className="overflow-hidden rounded-lg sm:col-span-5">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="h-52 w-full object-cover object-top sm:h-48"
                />
              </div>

              <div className="space-y-3 sm:col-span-7">
                <h3 className="text-lg font-extrabold leading-snug text-gray-900 sm:text-xl">
                  {featuredArticle.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-gray-600">
                    <Calendar className="h-3.5 w-3.5 text-[#0B4F32]" />
                    {featuredArticle.date}
                  </span>
                  <span
                    className={`rounded px-2.5 py-0.5 text-[11px] font-semibold ${featuredArticle.badgeColor}`}
                  >
                    {featuredArticle.categoryLabel}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-1">
                  <Link
                    href={`/actualites/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0B4F32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#083B25]"
                  >
                    Lire la suite
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Catégories (4 colonnes) */}
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm lg:col-span-4">
            <button
              type="button"
              onClick={() => setIsCategoriesOpenMobile(!isCategoriesOpenMobile)}
              className="flex w-full items-center justify-between text-left lg:cursor-default"
            >
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B4F32]">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#0B4F32] text-white">
                  <Newspaper className="h-3.5 w-3.5" />
                </span>
                Catégories
              </h2>
              <span className="lg:hidden">
                {isCategoriesOpenMobile ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </span>
            </button>

            <div
              className={`mt-4 space-y-1.5 ${
                isCategoriesOpenMobile ? "block" : "hidden"
              } lg:block`}
            >
              {categories.map((cat) => {
                const IconComponent = cat.icon;
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => handleCategorySelect(cat.key)}
                    className={`flex w-full items-center gap-2.5 rounded-md px-3.5 py-2 text-left text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-[#0B4F32] text-white"
                        : "text-gray-700 hover:bg-[#FAF6EC] hover:text-[#0B4F32]"
                    }`}
                  >
                    <IconComponent className="h-4 w-4 shrink-0" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= DERNIÈRES ACTUALITÉS ================= */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          {/* En-tête + Recherche + Filtrer */}
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B4F32]">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-[#0B4F32] text-white">
                <Newspaper className="h-3.5 w-3.5" />
              </span>
              Dernières actualités
            </h2>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Rechercher une actualité..."
                  className="w-full rounded-md border border-gray-200 bg-[#FAF9F6] py-2 pl-9 pr-3 text-xs outline-none transition focus:border-[#0B4F32] focus:bg-white sm:w-56"
                />
              </div>

              <div className="relative">
                <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white" />
                <select
                  aria-label="Filtrer par ordre"
                  value={sortOrder}
                  onChange={(e) =>
                    setSortOrder(e.target.value as "recent" | "oldest")
                  }
                  className="cursor-pointer appearance-none rounded-md bg-[#0B4F32] py-2 pl-8 pr-7 text-xs font-semibold text-white outline-none transition hover:bg-[#083B25]"
                >
                  <option value="recent" className="bg-white text-gray-800">
                    Filtrer : Plus récents
                  </option>
                  <option value="oldest" className="bg-white text-gray-800">
                    Filtrer : Plus anciens
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white" />
              </div>
            </div>
          </div>

          {/* Grille 4 cartes */}
          {paginatedArticles.length === 0 ? (
            <div className="rounded-lg bg-[#FAF9F6] p-8 text-center text-sm text-gray-600">
              Aucune actualité ne correspond à votre recherche.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {paginatedArticles.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xs transition hover:shadow-md"
                >
                  <div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-36 w-full object-cover object-top"
                    />

                    <div className="p-3.5">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                        <span className="inline-flex items-center gap-1 font-medium text-gray-500">
                          <Calendar className="h-3 w-3 text-[#0B4F32]" />
                          {item.date}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-semibold ${item.badgeColor}`}
                        >
                          {item.categoryLabel}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold leading-snug text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 pt-1">
                    <Link
                      href={`/actualites/${item.slug}`}
                      className="inline-block text-xs font-semibold text-[#0B4F32] hover:underline"
                    >
                      Lire la suite
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Page précédente"
              className="flex h-7 w-7 items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {[1, 2, 3].map((pageNum) => {
              const active = currentPage === pageNum;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() =>
                    setCurrentPage(pageNum <= totalPages ? pageNum : 1)
                  }
                  className={`flex h-7 w-7 items-center justify-center rounded transition ${
                    active
                      ? "bg-[#0B4F32] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage === totalPages}
              aria-label="Page suivante"
              className="flex h-7 w-7 items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= BANNIÈRE NEWSLETTER ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-10 md:px-8">
        <div className="relative overflow-hidden rounded-xl bg-[#0B4F32] px-6 py-6 text-white shadow-sm md:px-10">
          <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4C430] text-[#083B25] sm:flex">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-white sm:text-xl">
                  Abonnez-vous à notre newsletter
                </h2>
                <p className="mt-0.5 text-xs italic text-white/90 sm:text-sm">
                  Recevez toutes nos actualités et événements directement dans
                  votre boîte mail.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Votre adresse e-mail..."
                className="w-full rounded-md bg-white px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 outline-none sm:w-64 sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#F4C430] px-5 py-2.5 text-xs font-bold text-[#083B25] transition hover:bg-[#e5b522] sm:text-sm"
              >
                <Send className="h-3.5 w-3.5" />
                S&apos;abonner
              </button>
            </form>

            <div className="hidden text-[#F4C430]/80 xl:block">
              <Bell className="h-10 w-10 rotate-12" />
            </div>
          </div>

          {newsletterStatus && (
            <p className="mt-3 rounded-md bg-white/15 px-4 py-2 text-center text-xs font-medium text-[#F4C430]">
              {newsletterStatus}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}