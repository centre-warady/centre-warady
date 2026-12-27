"use client";

import { useMemo, useState } from "react";
import type { ElementType, FormEvent } from "react";
import {
  Search,
  Plus,
  BookOpen,
  Users,
  Eye,
  Pencil,
  Trash2,
  X,
  Clock3,
  CheckCircle2,
  XCircle,
  ChevronDown,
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

const inputClass =
  "w-full rounded-xl border border-[#E8E1DA] bg-white px-4 py-3 text-sm text-[#582E23] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10";

const labelClass = "mb-2 block text-sm font-medium text-[#582E23]";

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
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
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
}: {
  title: string;
  value: number;
  description: string;
  icon: ElementType;
}) {
  return (
    <div className="rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#582E23]">
            {value.toString().padStart(2, "0")}
          </p>
          <p className="mt-2 text-xs text-gray-400">{description}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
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

  function saveFormation(event: FormEvent<HTMLFormElement>) {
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
    <div className="min-h-screen bg-[#F4F4F4] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-gray-400 sm:text-sm">
              <span>Administration</span>
              <span>/</span>
              <span className="font-semibold text-[#DB691C]">Formations</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#582E23] sm:text-3xl">
              Gestion des formations
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Gérez le catalogue des formations proposées par le Centre WARADY.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#F47927] hover:shadow-md sm:w-auto"
          >
            <Plus size={19} />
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
          />
          <StatCard
            title="Formations publiées"
            value={stats.published}
            description="Visibles sur le site"
            icon={CheckCircle2}
          />
          <StatCard
            title="Brouillons"
            value={stats.drafts}
            description="En préparation"
            icon={Clock3}
          />
          <StatCard
            title="Apprenants inscrits"
            value={stats.enrolled}
            description="Sur toutes les formations"
            icon={Users}
          />
        </div>

        {/* Catalogue */}
        <section className="overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm">
          <div className="border-b border-[#EEE8E2] p-5 sm:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#582E23]">
                  Catalogue des formations
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Consultez et modifiez les formations disponibles.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">
                <div className="relative flex-1 xl:flex-none">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher une formation..."
                    className={`${inputClass} pl-10 sm:w-64`}
                  />
                </div>

                <div className="relative">
                  <select
                    value={activeFilter}
                    onChange={(event) => setActiveFilter(event.target.value)}
                    className={`${inputClass} appearance-none pr-10 sm:w-48`}
                  >
                    <option value="Toutes">Tous les statuts</option>
                    <option value="Publiée">Publiées</option>
                    <option value="Brouillon">Brouillons</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Filtres rapides */}
          <div className="flex gap-2 overflow-x-auto border-b border-[#EEE8E2] px-5 py-4 sm:px-6">
            {[
              { label: "Toutes", count: stats.total },
              { label: "Publiée", count: stats.published },
              { label: "Brouillon", count: stats.drafts },
            ].map((filter) => (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                  activeFilter === filter.label
                    ? "bg-[#582E23] text-white shadow-sm"
                    : "bg-[#F4F4F4] text-gray-500 hover:bg-[#F47927]/10 hover:text-[#DB691C]"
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

          {/* Cartes */}
          <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6">
            {filteredFormations.map((formation) => (
              <article
                key={formation.id}
                className="group rounded-2xl border border-[#E8E1DA] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#F47927]/50 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C] transition group-hover:bg-[#DB691C] group-hover:text-white">
                      <FormationIcon type={formation.icon} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#DB691C]">
                        {formation.category}
                      </p>
                      <h3 className="mt-1 break-words font-bold text-[#582E23]">
                        {formation.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFormation(formation)}
                    title="Plus d'options"
                    aria-label={`Options pour ${formation.title}`}
                    className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-[#F4F4F4] hover:text-[#DB691C]"
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                <p className="mt-4 min-h-[48px] text-sm leading-6 text-gray-500">
                  {formation.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[#F4F4F4] p-4">
                  <div>
                    <p className="text-xs text-gray-400">Durée</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {formation.duration}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Niveau</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {formation.level}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Capacité</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {formation.capacity} places
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Inscrits</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {formation.enrolled} apprenants
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge status={formation.status} />

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedFormation(formation)}
                      title="Consulter"
                      aria-label={`Consulter ${formation.title}`}
                      className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => openEditForm(formation)}
                      title="Modifier"
                      aria-label={`Modifier ${formation.title}`}
                      className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => setShowDelete(formation)}
                      title="Supprimer"
                      aria-label={`Supprimer ${formation.title}`}
                      className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {filteredFormations.length === 0 && (
              <div className="col-span-full py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                  <BookOpen size={30} />
                </div>

                <p className="mt-4 font-semibold text-[#582E23]">
                  Aucune formation trouvée
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Essayez de modifier votre recherche ou votre filtre.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-[#EEE8E2] px-5 py-4 text-xs text-gray-400 sm:px-6">
            {filteredFormations.length} formation(s) affichée(s) sur{" "}
            {formations.length}
          </div>
        </section>
      </div>

      {/* Formulaire d'ajout et de modification */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#24140F]/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setShowForm(false)}
        >
          <div
            className="my-auto max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EEE8E2] bg-white p-5 sm:p-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#DB691C]">
                  Centre WARADY
                </span>
                <h2 className="mt-1 text-lg font-bold text-[#582E23] sm:text-xl">
                  {editingFormation
                    ? "Modifier la formation"
                    : "Ajouter une formation"}
                </h2>
                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Renseignez les informations de la formation.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                aria-label="Fermer"
                className="rounded-xl bg-[#F4F4F4] p-2.5 text-gray-500 transition hover:bg-[#F47927]/10 hover:text-[#DB691C]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveFormation} className="space-y-5 p-5 sm:p-6">
              <div>
                <label className={labelClass}>Nom de la formation *</label>
                <input
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  placeholder="Ex. Cuisine & Pâtisserie"
                  className={inputClass}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Catégorie *</label>
                  <input
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value,
                      })
                    }
                    placeholder="Ex. Hôtellerie"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Durée *</label>
                  <input
                    value={formData.duration}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        duration: event.target.value,
                      })
                    }
                    placeholder="Ex. 6 mois"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Niveau</label>
                  <select
                    value={formData.level}
                    onChange={(event) =>
                      setFormData({ ...formData, level: event.target.value })
                    }
                    className={inputClass}
                  >
                    <option>Débutant</option>
                    <option>Intermédiaire</option>
                    <option>Avancé</option>
                    <option>Tous niveaux</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Capacité d&apos;accueil</label>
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
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Frais de formation</label>
                  <input
                    value={formData.price}
                    onChange={(event) =>
                      setFormData({ ...formData, price: event.target.value })
                    }
                    placeholder="Ex. 75 000 FCFA"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Statut</label>
                  <select
                    value={formData.status}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        status: event.target.value as Formation["status"],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Brouillon">Brouillon</option>
                    <option value="Publiée">Publiée</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Icône de la formation</label>
                <select
                  value={formData.icon}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      icon: event.target.value as Formation["icon"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="cuisine">Cuisine</option>
                  <option value="hotel">Hôtellerie</option>
                  <option value="restaurant">Restaurant-Bar</option>
                  <option value="tourisme">Tourisme</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Description *</label>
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
                  className={`${inputClass} resize-none`}
                />
              </div>

              {formError && (
                <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[#EEE8E2] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-[#E8E1DA] px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#F4F4F4]"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927]"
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#24140F]/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedFormation(null)}
        >
          <div
            className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EEE8E2] p-5 sm:p-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                  <FormationIcon type={selectedFormation.icon} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#DB691C]">
                    {selectedFormation.category}
                  </p>
                  <h2 className="mt-1 break-words text-lg font-bold text-[#582E23]">
                    {selectedFormation.title}
                  </h2>
                </div>
              </div>

              <button
                onClick={() => setSelectedFormation(null)}
                aria-label="Fermer"
                className="shrink-0 rounded-xl bg-[#F4F4F4] p-2 text-gray-500 transition hover:bg-[#F47927]/10 hover:text-[#DB691C]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-gray-500">
                  Statut de la formation
                </span>
                <StatusBadge status={selectedFormation.status} />
              </div>

              <div>
                <h3 className="mb-2 text-sm font-bold text-[#582E23]">
                  Description
                </h3>
                <p className="text-sm leading-6 text-gray-500">
                  {selectedFormation.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#F4F4F4] p-4">
                <div>
                  <p className="text-xs text-gray-400">Durée</p>
                  <p className="mt-1 text-sm font-semibold text-[#582E23]">
                    {selectedFormation.duration}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Niveau</p>
                  <p className="mt-1 text-sm font-semibold text-[#582E23]">
                    {selectedFormation.level}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Capacité</p>
                  <p className="mt-1 text-sm font-semibold text-[#582E23]">
                    {selectedFormation.capacity} places
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Apprenants inscrits</p>
                  <p className="mt-1 text-sm font-semibold text-[#582E23]">
                    {selectedFormation.enrolled}
                  </p>
                </div>

                <div className="col-span-2 border-t border-[#E8E1DA] pt-3">
                  <p className="text-xs text-gray-400">Frais de formation</p>
                  <p className="mt-1 text-sm font-semibold text-[#DB691C]">
                    {selectedFormation.price || "Non renseignés"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#EEE8E2] pt-5 sm:flex-row">
                <button
                  onClick={() => toggleStatus(selectedFormation)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-[#582E23] transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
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
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927]"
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
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#24140F]/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#E8E1DA] bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2 size={24} />
            </div>

            <h3 className="mt-5 text-center text-lg font-bold text-[#582E23]">
              Supprimer cette formation ?
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer la formation{" "}
              <strong className="text-[#582E23]">{showDelete.title}</strong> ?
              Cette action retirera la formation de cette liste.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setShowDelete(null)}
                className="flex-1 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#F4F4F4]"
              >
                Annuler
              </button>

              <button
                onClick={deleteFormation}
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
