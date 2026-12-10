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
  Clock3,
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
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#252A27] outline-none transition focus:border-[#073B2E] focus:ring-2 focus:ring-[#073B2E]/10";

  return (
    <div className="min-h-screen bg-[#F8F5EC] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-[#A17D3F]">
              Administration / Actualités
            </p>
            <h1 className="text-2xl font-bold text-[#073B2E] sm:text-3xl">
              Gestion des actualités
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Gérez les informations et les publications du Centre WARADY.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B5140]"
          >
            <Plus size={18} />
            Ajouter une actualité
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total des actualités</p>
                <p className="mt-2 text-3xl font-bold text-[#073B2E]">
                  {news.length.toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-[#073B2E]/10 p-3 text-[#073B2E]">
                <Newspaper size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Toutes les publications enregistrées
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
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

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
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

        {/* Filtres */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-[#073B2E]" />
            <h2 className="font-semibold text-[#252A27]">
              Rechercher et filtrer
            </h2>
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
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-[#073B2E]">Liste des actualités</h2>
              <p className="mt-1 text-xs text-gray-400">
                {filteredNews.length} résultat(s) trouvé(s)
              </p>
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <Newspaper size={38} className="mx-auto text-gray-300" />
              <p className="mt-4 font-semibold text-gray-600">
                Aucune actualité trouvée
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Modifiez vos critères de recherche ou ajoutez une actualité.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-gray-50/70 lg:flex-row lg:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#073B2E]/10 text-[#073B2E]">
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
                        <span className="rounded-full bg-[#C6A15B]/15 px-3 py-1 text-xs font-semibold text-[#8B692F]">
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

                      <h3 className="line-clamp-2 font-semibold text-[#252A27]">
                        {item.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                        {item.excerpt}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          {formatDate(item.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText size={14} />
                          {item.author}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <button
                      onClick={() => openDetails(item)}
                      title="Voir les détails"
                      className="rounded-lg border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => openEditForm(item)}
                      title="Modifier"
                      className="rounded-lg border border-gray-200 p-2.5 text-blue-700 transition hover:bg-blue-50"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => toggleStatus(item)}
                      title={
                        item.status === "Publiée" ? "Dépublier" : "Publier"
                      }
                      className="rounded-lg border border-gray-200 p-2.5 text-green-700 transition hover:bg-green-50"
                    >
                      <Send size={17} />
                    </button>

                    <button
                      onClick={() => setDeleteTarget(item)}
                      title="Supprimer"
                      className="rounded-lg border border-gray-200 p-2.5 text-red-600 transition hover:bg-red-50"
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
        <div className="fixed bottom-5 right-5 z-[80] flex max-w-sm items-center gap-3 rounded-xl bg-[#073B2E] px-5 py-4 text-sm text-white shadow-xl">
          <CheckCircle2 size={19} />
          {notification}
        </div>
      )}

      {/* Formulaire d'ajout et de modification */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#073B2E]">
                  {editingNews ? "Modifier l'actualité" : "Nouvelle actualité"}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Renseignez les informations de votre publication.
                </p>
              </div>

              <button
                onClick={() => setIsFormOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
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
                  <label className="mb-2 block text-sm font-medium text-gray-700">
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
                  <label className="mb-2 block text-sm font-medium text-gray-700">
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
                <label className="mb-2 block text-sm font-medium text-gray-700">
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
                <label className="mb-2 block text-sm font-medium text-gray-700">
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
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  URL de l'image (facultatif)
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
                  <label className="mb-2 block text-sm font-medium text-gray-700">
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
                  <label className="mb-2 block text-sm font-medium text-gray-700">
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

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B5140]"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <h2 className="font-bold text-[#073B2E]">
                Détails de l'actualité
              </h2>
              <button
                onClick={() => setIsDetailOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#073B2E]/10 text-[#073B2E]">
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
                <span className="rounded-full bg-[#C6A15B]/15 px-3 py-1 text-xs font-semibold text-[#8B692F]">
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

              <h3 className="text-xl font-bold text-[#073B2E]">
                {selectedNews.title}
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {selectedNews.excerpt}
              </p>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="mb-2 text-sm font-semibold text-[#252A27]">
                  Contenu de l'actualité
                </h4>
                <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                  {selectedNews.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {formatDate(selectedNews.date)}
                </span>
                <span className="flex items-center gap-2">
                  <FileText size={15} />
                  {selectedNews.author}
                </span>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setIsDetailOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    setIsDetailOpen(false);
                    openEditForm(selectedNews);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B5140]"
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
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-[#252A27]">
              Supprimer cette actualité ?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer « {deleteTarget.title} » ? Cette
              action est irréversible.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Annuler
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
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
