"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Newspaper,
  Eye,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Save,
  Image as ImageIcon,
  CheckCircle2,
  FileText,
  Send,
  Filter,
  Tag,
} from "lucide-react";

type NewsStatus = "Publiée" | "Brouillon";

type News = {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  status: NewsStatus;
};

type NewsForm = {
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  status: NewsStatus;
};

const initialNews: News[] = [
  {
    id: 1,
    title: "Le Centre WARADY lance une nouvelle session de formation",
    category: "Formation",
    excerpt:
      "Une nouvelle session de formation professionnelle ouvre ses portes aux personnes souhaitant développer leurs compétences.",
    content:
      "Le Centre WARADY annonce le lancement d'une nouvelle session de formation professionnelle. Cette session permettra aux apprenants de renforcer leurs compétences pratiques et théoriques dans leur domaine de spécialisation.",
    image: "",
    author: "Administration",
    date: "2026-11-20",
    status: "Publiée",
  },
  {
    id: 2,
    title: "Une journée portes ouvertes au Centre WARADY",
    category: "Événement",
    excerpt:
      "Découvrez nos formations, rencontrez nos formateurs et échangez avec notre équipe pédagogique.",
    content:
      "Le Centre WARADY organise une journée portes ouvertes destinée au public. Les visiteurs pourront découvrir les différentes formations proposées, visiter les espaces de formation et échanger avec les formateurs.",
    image: "",
    author: "Service communication",
    date: "2026-11-18",
    status: "Publiée",
  },
  {
    id: 3,
    title: "Les inscriptions pour la formation en cuisine sont ouvertes",
    category: "Inscriptions",
    excerpt:
      "Les candidats intéressés par la cuisine et la pâtisserie peuvent désormais soumettre leur dossier de candidature.",
    content:
      "Les inscriptions à la formation Cuisine et Pâtisserie sont ouvertes. Les personnes intéressées peuvent prendre contact avec l'administration du Centre WARADY pour obtenir les informations nécessaires.",
    image: "",
    author: "Administration",
    date: "2026-11-15",
    status: "Publiée",
  },
  {
    id: 4,
    title: "Portrait de nos formateurs professionnels",
    category: "Vie du centre",
    excerpt:
      "Découvrez les professionnels qui accompagnent nos apprenants tout au long de leur parcours.",
    content:
      "Le Centre WARADY met à l'honneur ses formateurs, des professionnels qui transmettent leurs connaissances et leur expérience aux apprenants.",
    image: "",
    author: "Service communication",
    date: "2026-11-12",
    status: "Brouillon",
  },
  {
    id: 5,
    title: "Pourquoi choisir une formation professionnelle ?",
    category: "Conseils",
    excerpt:
      "La formation professionnelle permet d'acquérir des compétences concrètes et de mieux préparer son insertion.",
    content:
      "Choisir une formation professionnelle, c'est investir dans son avenir. Elle permet de développer des compétences pratiques, de découvrir un métier et de mieux se préparer aux réalités du monde professionnel.",
    image: "",
    author: "Administration",
    date: "2026-11-08",
    status: "Brouillon",
  },
];

const categories = [
  "Formation",
  "Événement",
  "Inscriptions",
  "Vie du centre",
  "Conseils",
  "Autre",
];

const emptyForm: NewsForm = {
  title: "",
  category: "Formation",
  excerpt: "",
  content: "",
  image: "",
  author: "Administration",
  date: new Date().toISOString().slice(0, 10),
  status: "Brouillon",
};

function formatDate(date: string) {
  if (!date) return "Date non définie";

  return new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ActualitesPage() {
  const [news, setNews] = useState<News[]>(initialNews);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Toutes");
  const [categoryFilter, setCategoryFilter] = useState("Toutes");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const [formData, setFormData] = useState<NewsForm>(emptyForm);

  const [deleteTarget, setDeleteTarget] = useState<News | null>(null);
  const [notification, setNotification] = useState("");

  const publishedCount = news.filter(
    (item) => item.status === "Publiée",
  ).length;

  const draftCount = news.filter((item) => item.status === "Brouillon").length;

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.excerpt.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.author.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "Toutes" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "Toutes" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [news, search, statusFilter, categoryFilter]);

  function openAddForm() {
    setEditingNews(null);
    setFormData({
      ...emptyForm,
      date: new Date().toISOString().slice(0, 10),
    });
    setIsFormOpen(true);
  }

  function openEditForm(item: News) {
    setEditingNews(item);
    setFormData({
      title: item.title,
      category: item.category,
      excerpt: item.excerpt,
      content: item.content,
      image: item.image,
      author: item.author,
      date: item.date,
      status: item.status,
    });
    setIsFormOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.excerpt.trim() ||
      !formData.content.trim()
    ) {
      return;
    }

    if (editingNews) {
      setNews((previous) =>
        previous.map((item) =>
          item.id === editingNews.id ? { ...item, ...formData } : item,
        ),
      );
      showNotification("L'actualité a été modifiée avec succès.");
    } else {
      const newItem: News = {
        id: Date.now(),
        ...formData,
      };

      setNews((previous) => [newItem, ...previous]);
      showNotification("La nouvelle actualité a été ajoutée.");
    }

    setIsFormOpen(false);
    setEditingNews(null);
  }

  function toggleStatus(item: News) {
    const newStatus: NewsStatus =
      item.status === "Publiée" ? "Brouillon" : "Publiée";

    setNews((previous) =>
      previous.map((newsItem) =>
        newsItem.id === item.id ? { ...newsItem, status: newStatus } : newsItem,
      ),
    );

    if (selectedNews?.id === item.id) {
      setSelectedNews({ ...item, status: newStatus });
    }

    showNotification(
      newStatus === "Publiée"
        ? "L'actualité a été publiée."
        : "L'actualité a été déplacée dans les brouillons.",
    );
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    setNews((previous) =>
      previous.filter((item) => item.id !== deleteTarget.id),
    );

    if (selectedNews?.id === deleteTarget.id) {
      setIsDetailOpen(false);
      setSelectedNews(null);
    }

    setDeleteTarget(null);
    showNotification("L'actualité a été supprimée.");
  }

  function showNotification(message: string) {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 3000);
  }

  function openDetails(item: News) {
    setSelectedNews(item);
    setIsDetailOpen(true);
  }

  const inputClass =
    "w-full rounded-xl border border-[#E8E1DA] bg-white px-4 py-3 text-sm text-[#582E23] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10";

  const iconButtonClass =
    "flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E1DA] bg-white transition hover:border-[#DB691C]/40 hover:bg-[#F47927]/10 hover:text-[#DB691C]";

  return (
    <div className="min-h-screen bg-[#F4F4F4] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#DB691C]">
              <Newspaper size={16} />
              Administration
              <span className="text-gray-400">/</span>
              Actualités
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#582E23] sm:text-3xl">
              Gestion des actualités
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Gérez les informations et les publications du Centre WARADY.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#F47927] active:scale-[0.98]"
          >
            <Plus size={18} />
            Ajouter une actualité
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">Total des actualités</p>
                <p className="mt-2 text-3xl font-bold text-[#582E23]">
                  {news.length.toString().padStart(2, "0")}
                </p>
              </div>

              <div className="rounded-xl bg-[#F47927]/10 p-3 text-[#DB691C]">
                <Newspaper size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Toutes les publications enregistrées
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">Actualités publiées</p>
                <p className="mt-2 text-3xl font-bold text-green-700">
                  {publishedCount.toString().padStart(2, "0")}
                </p>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <CheckCircle2 size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Visibles sur le site public
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">Brouillons</p>
                <p className="mt-2 text-3xl font-bold text-amber-600">
                  {draftCount.toString().padStart(2, "0")}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <FileText size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Publications en préparation
            </p>
          </div>
        </div>

        {/* Recherche et filtres */}
        <div className="rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-[#F47927]/10 p-2 text-[#DB691C]">
              <Filter size={18} />
            </div>

            <div>
              <h2 className="font-semibold text-[#582E23]">
                Rechercher et filtrer
              </h2>
              <p className="mt-0.5 text-xs text-gray-400">
                Retrouvez rapidement une publication.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher une actualité..."
                className={`${inputClass} pl-11`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className={inputClass}
            >
              <option value="Toutes">Tous les statuts</option>
              <option value="Publiée">Publiées</option>
              <option value="Brouillon">Brouillons</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className={inputClass}
            >
              <option value="Toutes">Toutes les catégories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Liste des actualités */}
        <div className="overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E8E1DA] px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-[#582E23]">Liste des actualités</h2>

              <p className="mt-1 text-xs text-gray-400">
                {filteredNews.length} résultat(s) trouvé(s)
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#DB691C]">
              <Tag size={15} />
              {filteredNews.length} publication(s)
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                <Newspaper size={30} />
              </div>

              <p className="mt-4 font-semibold text-[#582E23]">
                Aucune actualité trouvée
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Modifiez vos critères de recherche ou ajoutez une actualité.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0EBE6]">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-[#F4F4F4]/70 lg:flex-row lg:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImageIcon size={28} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#F47927]/10 px-3 py-1 text-xs font-semibold text-[#A84E14]">
                          {item.category}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === "Publiée"
                              ? "bg-green-50 text-green-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="line-clamp-2 font-semibold text-[#582E23]">
                        {item.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-gray-500">
                        {item.excerpt}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={14} className="text-[#DB691C]" />
                          {formatDate(item.date)}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <FileText size={14} className="text-[#DB691C]" />
                          {item.author}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#F0EBE6] pt-3 lg:justify-end lg:border-0 lg:pt-0">
                    <button
                      onClick={() => openDetails(item)}
                      title="Voir les détails"
                      aria-label="Voir les détails"
                      className={iconButtonClass}
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => openEditForm(item)}
                      title="Modifier"
                      aria-label="Modifier"
                      className={iconButtonClass}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => toggleStatus(item)}
                      title={
                        item.status === "Publiée" ? "Dépublier" : "Publier"
                      }
                      aria-label={
                        item.status === "Publiée" ? "Dépublier" : "Publier"
                      }
                      className={`${iconButtonClass} ${
                        item.status === "Publiée"
                          ? "text-green-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
                          : "text-[#DB691C]"
                      }`}
                    >
                      <Send size={17} />
                    </button>

                    <button
                      onClick={() => setDeleteTarget(item)}
                      title="Supprimer"
                      aria-label="Supprimer"
                      className={`${iconButtonClass} text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="pb-4 text-center text-xs text-gray-400">
          Centre WARADY — Administration des actualités
        </p>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-[80] flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-xl bg-[#582E23] px-5 py-4 text-sm text-white shadow-xl">
          <CheckCircle2 size={19} className="shrink-0 text-[#F47927]" />
          {notification}
        </div>
      )}

      {/* Formulaire d'ajout et de modification */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#24140F]/60 p-3 backdrop-blur-[2px] sm:p-4"
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="my-4 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E1DA] px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-[#582E23]">
                  {editingNews ? "Modifier l'actualité" : "Nouvelle actualité"}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Renseignez les informations de votre publication.
                </p>
              </div>

              <button
                onClick={() => setIsFormOpen(false)}
                aria-label="Fermer"
                className="rounded-xl p-2 text-gray-500 transition hover:bg-[#F4F4F4] hover:text-[#DB691C]"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="max-h-[calc(100vh-9rem)] space-y-5 overflow-y-auto p-5 sm:p-6"
            >
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                  Titre de l'actualité *
                </label>

                <input
                  required
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  placeholder="Ex : Lancement d'une nouvelle formation"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                    Catégorie *
                  </label>

                  <select
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({ ...formData, category: event.target.value })
                    }
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                    Date de publication *
                  </label>

                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(event) =>
                      setFormData({ ...formData, date: event.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                  Résumé *
                </label>

                <textarea
                  required
                  rows={2}
                  value={formData.excerpt}
                  onChange={(event) =>
                    setFormData({ ...formData, excerpt: event.target.value })
                  }
                  placeholder="Un court résumé qui sera affiché dans la liste des actualités..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                  Contenu complet *
                </label>

                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={(event) =>
                    setFormData({ ...formData, content: event.target.value })
                  }
                  placeholder="Rédigez le contenu complet de votre actualité..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                  URL de l&apos;image (facultatif)
                </label>

                <input
                  type="url"
                  value={formData.image}
                  onChange={(event) =>
                    setFormData({ ...formData, image: event.target.value })
                  }
                  placeholder="https://exemple.com/image.jpg"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                    Auteur
                  </label>

                  <input
                    value={formData.author}
                    onChange={(event) =>
                      setFormData({ ...formData, author: event.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#582E23]">
                    Statut
                  </label>

                  <select
                    value={formData.status}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        status: event.target.value as NewsStatus,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Brouillon">Brouillon</option>
                    <option value="Publiée">Publiée</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#E8E1DA] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-xl border border-[#E8E1DA] px-5 py-3 text-sm font-semibold text-[#582E23] transition hover:bg-[#F4F4F4]"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927] active:scale-[0.98]"
                >
                  <Save size={17} />

                  {editingNews
                    ? "Enregistrer les modifications"
                    : "Ajouter l'actualité"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Détails d'une actualité */}
      {isDetailOpen && selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#24140F]/60 p-3 backdrop-blur-[2px] sm:p-4"
          onClick={() => setIsDetailOpen(false)}
        >
          <div
            className="my-4 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E1DA] px-5 py-5 sm:px-6">
              <div>
                <h2 className="font-bold text-[#582E23]">
                  Détails de l&apos;actualité
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Informations de la publication
                </p>
              </div>

              <button
                onClick={() => setIsDetailOpen(false)}
                aria-label="Fermer"
                className="rounded-xl p-2 text-gray-500 transition hover:bg-[#F4F4F4] hover:text-[#DB691C]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[calc(100vh-9rem)] space-y-5 overflow-y-auto p-5 sm:p-6">
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                {selectedNews.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedNews.image}
                    alt={selectedNews.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon size={48} />
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F47927]/10 px-3 py-1 text-xs font-semibold text-[#A84E14]">
                  {selectedNews.category}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    selectedNews.status === "Publiée"
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {selectedNews.status}
                </span>
              </div>

              <h3 className="text-xl font-bold leading-snug text-[#582E23]">
                {selectedNews.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {selectedNews.excerpt}
              </p>

              <div className="border-t border-[#E8E1DA] pt-4">
                <h4 className="mb-2 text-sm font-semibold text-[#582E23]">
                  Contenu de l&apos;actualité
                </h4>

                <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                  {selectedNews.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-[#E8E1DA] pt-4 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} className="text-[#DB691C]" />
                  {formatDate(selectedNews.date)}
                </span>

                <span className="flex items-center gap-2">
                  <FileText size={15} className="text-[#DB691C]" />
                  {selectedNews.author}
                </span>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#E8E1DA] pt-5 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setIsDetailOpen(false)}
                  className="rounded-xl border border-[#E8E1DA] px-5 py-3 text-sm font-semibold text-[#582E23] transition hover:bg-[#F4F4F4]"
                >
                  Fermer
                </button>

                <button
                  onClick={() => {
                    setIsDetailOpen(false);
                    openEditForm(selectedNews);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927]"
                >
                  <Pencil size={16} />
                  Modifier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation de suppression */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#24140F]/60 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-[#E8E1DA] bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-[#582E23]">
              Supprimer cette actualité ?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer « {deleteTarget.title} » ? Cette
              action est irréversible.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-[#582E23] transition hover:bg-[#F4F4F4]"
              >
                Annuler
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
