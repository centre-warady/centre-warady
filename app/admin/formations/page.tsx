"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  BookOpen,
  GraduationCap,
  Users,
  Eye,
  Pencil,
  Trash2,
  X,
  Clock3,
  CheckCircle2,
  XCircle,
  ChevronDown,
  CalendarDays,
  Save,
  ChefHat,
  Hotel,
  Utensils,
  Map,
  MoreHorizontal,
} from "lucide-react";

type Formation = {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: string;
  level: string;
  price: string;
  capacity: number;
  enrolled: number;
  status: "Publiée" | "Brouillon";
  icon: "cuisine" | "hotel" | "restaurant" | "tourisme";
};

const initialFormations: Formation[] = [
  {
    id: 1,
    title: "Cuisine & Pâtisserie",
    category: "Arts culinaires",
    description:
      "Apprenez les techniques de cuisine professionnelle, la préparation des plats, la pâtisserie et les règles d'hygiène alimentaire.",
    duration: "6 mois",
    level: "Débutant",
    price: "À définir",
    capacity: 30,
    enrolled: 24,
    status: "Publiée",
    icon: "cuisine",
  },
  {
    id: 2,
    title: "Réception & Hébergement",
    category: "Hôtellerie",
    description:
      "Développez les compétences nécessaires pour accueillir les clients, gérer les réservations et assurer le suivi des séjours.",
    duration: "6 mois",
    level: "Débutant",
    price: "À définir",
    capacity: 25,
    enrolled: 18,
    status: "Publiée",
    icon: "hotel",
  },
  {
    id: 3,
    title: "Restaurant-Bar",
    category: "Restauration",
    description:
      "Maîtrisez les techniques de service en salle, l'accueil des clients et les bonnes pratiques du métier de serveur.",
    duration: "4 mois",
    level: "Débutant",
    price: "À définir",
    capacity: 25,
    enrolled: 20,
    status: "Publiée",
    icon: "restaurant",
  },
  {
    id: 4,
    title: "Tourisme",
    category: "Tourisme",
    description:
      "Découvrez les métiers du tourisme, l'organisation des voyages, l'accueil touristique et la valorisation des destinations.",
    duration: "6 mois",
    level: "Débutant",
    price: "À définir",
    capacity: 20,
    enrolled: 12,
    status: "Brouillon",
    icon: "tourisme",
  },
];

const emptyForm: Omit<Formation, "id" | "enrolled"> = {
  title: "",
  category: "",
  description: "",
  duration: "",
  level: "Débutant",
  price: "",
  capacity: 20,
  status: "Brouillon",
  icon: "cuisine",
};

function FormationIcon({ type }: { type: Formation["icon"] }) {
  const iconClass = "h-6 w-6";

  switch (type) {
    case "cuisine":
      return <ChefHat className={iconClass} />;
    case "hotel":
      return <Hotel className={iconClass} />;
    case "restaurant":
      return <Utensils className={iconClass} />;
    case "tourisme":
      return <Map className={iconClass} />;
  }
}

function StatusBadge({ status }: { status: Formation["status"] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
        status === "Publiée"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-amber-200 bg-amber-50 text-amber-700"
      }`}
    >
      {status === "Publiée" ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
      {status}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-[#252A27]">
            {value.toString().padStart(2, "0")}
          </p>
          <p className="mt-2 text-xs text-gray-400">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function FormationsPage() {
  const [formations, setFormations] = useState(initialFormations);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Toutes");
  const [selectedFormation, setSelectedFormation] = useState<Formation | null>(
    null,
  );
  const [editingFormation, setEditingFormation] = useState<Formation | null>(
    null,
  );
  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState<Formation | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const stats = {
    total: formations.length,
    published: formations.filter((f) => f.status === "Publiée").length,
    drafts: formations.filter((f) => f.status === "Brouillon").length,
    enrolled: formations.reduce((total, f) => total + f.enrolled, 0),
  };

  const filteredFormations = useMemo(() => {
    return formations.filter((formation) => {
      const value = search.toLowerCase();

      const matchesSearch = [
        formation.title,
        formation.category,
        formation.description,
      ].some((item) => item.toLowerCase().includes(value));

      const matchesFilter =
        activeFilter === "Toutes" || formation.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [formations, search, activeFilter]);

  function openCreateForm() {
    setEditingFormation(null);
    setFormData(emptyForm);
    setFormError("");
    setShowForm(true);
  }

  function openEditForm(formation: Formation) {
    setEditingFormation(formation);
    setFormData({
      title: formation.title,
      category: formation.category,
      description: formation.description,
      duration: formation.duration,
      level: formation.level,
      price: formation.price,
      capacity: formation.capacity,
      status: formation.status,
      icon: formation.icon,
    });
    setFormError("");
    setShowForm(true);
    setSelectedFormation(null);
  }

  function saveFormation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.description.trim() ||
      !formData.duration.trim()
    ) {
      setFormError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (formData.capacity < 1) {
      setFormError("La capacité doit être supérieure à zéro.");
      return;
    }

    if (editingFormation) {
      setFormations((previous) =>
        previous.map((formation) =>
          formation.id === editingFormation.id
            ? { ...formation, ...formData }
            : formation,
        ),
      );
    } else {
      const newFormation: Formation = {
        ...formData,
        id: Date.now(),
        enrolled: 0,
      };

      setFormations((previous) => [newFormation, ...previous]);
    }

    setShowForm(false);
    setEditingFormation(null);
    setFormData(emptyForm);
    setFormError("");
  }

  function toggleStatus(formation: Formation) {
    const newStatus = formation.status === "Publiée" ? "Brouillon" : "Publiée";

    setFormations((previous) =>
      previous.map((item) =>
        item.id === formation.id ? { ...item, status: newStatus } : item,
      ),
    );

    setSelectedFormation((previous) =>
      previous?.id === formation.id
        ? { ...previous, status: newStatus }
        : previous,
    );
  }

  function deleteFormation() {
    if (!showDelete) return;

    setFormations((previous) =>
      previous.filter((item) => item.id !== showDelete.id),
    );

    setShowDelete(null);
    setSelectedFormation(null);
  }

  return (
    <div className="min-h-screen bg-[#F8F9F7] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
              <span>Administration</span>
              <span>/</span>
              <span className="font-medium text-[#073B2E]">Formations</span>
            </div>

            <h1 className="text-2xl font-semibold text-[#252A27] sm:text-3xl">
              Gestion des formations
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Gérez le catalogue des formations proposées par le Centre WARADY.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#052D23]"
          >
            <Plus size={18} />
            Ajouter une formation
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total des formations"
            value={stats.total}
            description="Formations enregistrées"
            icon={BookOpen}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Formations publiées"
            value={stats.published}
            description="Visibles sur le site"
            icon={CheckCircle2}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Brouillons"
            value={stats.drafts}
            description="En préparation"
            icon={Clock3}
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Apprenants inscrits"
            value={stats.enrolled}
            description="Sur toutes les formations"
            icon={Users}
            color="bg-purple-50 text-purple-600"
          />
        </div>

        {/* Liste des formations */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#252A27]">
                  Catalogue des formations
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Consultez et modifiez les formations disponibles.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher une formation..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#073B2E] sm:w-64"
                  />
                </div>

                <div className="relative">
                  <select
                    value={activeFilter}
                    onChange={(event) => setActiveFilter(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-9 text-sm text-gray-600 outline-none focus:border-[#073B2E] sm:w-44"
                  >
                    <option value="Toutes">Tous les statuts</option>
                    <option value="Publiée">Publiées</option>
                    <option value="Brouillon">Brouillons</option>
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Filtres rapides */}
          <div className="flex gap-2 overflow-x-auto border-b border-gray-100 px-5 py-4 sm:px-6">
            {[
              { label: "Toutes", count: stats.total },
              { label: "Publiée", count: stats.published },
              { label: "Brouillon", count: stats.drafts },
            ].map((filter) => (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                  activeFilter === filter.label
                    ? "bg-[#073B2E] text-white"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {filter.label === "Publiée"
                  ? "Publiées"
                  : filter.label === "Brouillon"
                    ? "Brouillons"
                    : filter.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    activeFilter === filter.label
                      ? "bg-white/15 text-white"
                      : "bg-white text-gray-500"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Cartes des formations */}
          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-2">
            {filteredFormations.map((formation) => (
              <article
                key={formation.id}
                className="group rounded-2xl border border-gray-100 p-5 transition hover:border-[#C6A15B]/60 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#073B2E]/10 text-[#073B2E]">
                      <FormationIcon type={formation.icon} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">
                        {formation.category}
                      </p>
                      <h3 className="mt-1 font-semibold text-[#252A27]">
                        {formation.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFormation(formation)}
                    title="Plus d'options"
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <p className="mt-4 min-h-[48px] text-sm leading-6 text-gray-500">
                  {formation.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4">
                  <div>
                    <p className="text-xs text-gray-400">Durée</p>
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {formation.duration}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Niveau</p>
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {formation.level}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Capacité</p>
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {formation.capacity} places
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Inscrits</p>
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {formation.enrolled} apprenants
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge status={formation.status} />

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedFormation(formation)}
                      title="Consulter"
                      className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#073B2E] hover:text-[#073B2E]"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => openEditForm(formation)}
                      title="Modifier"
                      className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#C6A15B] hover:text-[#073B2E]"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => setShowDelete(formation)}
                      title="Supprimer"
                      className="rounded-lg border border-gray-200 p-2 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {filteredFormations.length === 0 && (
              <div className="col-span-full py-16 text-center">
                <BookOpen size={35} className="mx-auto text-gray-300" />
                <p className="mt-3 font-medium text-gray-600">
                  Aucune formation trouvée
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Essayez de modifier votre recherche ou votre filtre.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400 sm:px-6">
            {filteredFormations.length} formation(s) affichée(s) sur{" "}
            {formations.length}
          </div>
        </section>
      </div>

      {/* Formulaire d'ajout et de modification */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowForm(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h2 className="text-xl font-semibold text-[#252A27]">
                  {editingFormation
                    ? "Modifier la formation"
                    : "Ajouter une formation"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Renseignez les informations de la formation.
                </p>
              </div>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveFormation} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Nom de la formation *
                </label>
                <input
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  placeholder="Ex. Cuisine & Pâtisserie"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Catégorie *
                  </label>
                  <input
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value,
                      })
                    }
                    placeholder="Ex. Hôtellerie"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Durée *
                  </label>
                  <input
                    value={formData.duration}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        duration: event.target.value,
                      })
                    }
                    placeholder="Ex. 6 mois"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Niveau
                  </label>
                  <select
                    value={formData.level}
                    onChange={(event) =>
                      setFormData({ ...formData, level: event.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                  >
                    <option>Débutant</option>
                    <option>Intermédiaire</option>
                    <option>Avancé</option>
                    <option>Tous niveaux</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Capacité d'accueil
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.capacity}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        capacity: Number(event.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Frais de formation
                  </label>
                  <input
                    value={formData.price}
                    onChange={(event) =>
                      setFormData({ ...formData, price: event.target.value })
                    }
                    placeholder="Ex. À définir"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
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
                        status: event.target.value as Formation["status"],
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                  >
                    <option value="Brouillon">Brouillon</option>
                    <option value="Publiée">Publiée</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Icône de la formation
                </label>
                <select
                  value={formData.icon}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      icon: event.target.value as Formation["icon"],
                    })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                >
                  <option value="cuisine">Cuisine</option>
                  <option value="hotel">Hôtellerie</option>
                  <option value="restaurant">Restaurant-Bar</option>
                  <option value="tourisme">Tourisme</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description *
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      description: event.target.value,
                    })
                  }
                  placeholder="Présentez les objectifs et le contenu de la formation..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#073B2E]"
                />
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-medium text-white hover:bg-[#052D23]"
                >
                  <Save size={17} />
                  {editingFormation
                    ? "Enregistrer les modifications"
                    : "Créer la formation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Détails d'une formation */}
      {selectedFormation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedFormation(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-gray-100 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073B2E]/10 text-[#073B2E]">
                  <FormationIcon type={selectedFormation.icon} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">
                    {selectedFormation.category}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-[#252A27]">
                    {selectedFormation.title}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setSelectedFormation(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Statut</span>
                <StatusBadge status={selectedFormation.status} />
              </div>

              <div>
                <h3 className="mb-2 text-sm font-semibold text-[#252A27]">
                  Description
                </h3>
                <p className="text-sm leading-6 text-gray-500">
                  {selectedFormation.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                <div>
                  <p className="text-xs text-gray-400">Durée</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedFormation.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Niveau</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedFormation.level}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Capacité</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedFormation.capacity} places
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Apprenants inscrits</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedFormation.enrolled}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Frais</p>
                  <p className="mt-1 text-sm font-medium text-gray-700">
                    {selectedFormation.price || "Non renseignés"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  onClick={() => toggleStatus(selectedFormation)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  {selectedFormation.status === "Publiée" ? (
                    <>
                      <XCircle size={17} />
                      Mettre en brouillon
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={17} />
                      Publier la formation
                    </>
                  )}
                </button>
                <button
                  onClick={() => openEditForm(selectedFormation)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-4 py-3 text-sm font-medium text-white hover:bg-[#052D23]"
                >
                  <Pencil size={17} />
                  Modifier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation de suppression */}
      {showDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h3 className="mt-4 text-center text-lg font-semibold text-[#252A27]">
              Supprimer cette formation ?
            </h3>
            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer la formation{" "}
              <strong>{showDelete.title}</strong> ? Cette action retirera la
              formation de cette liste.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowDelete(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={deleteFormation}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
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
