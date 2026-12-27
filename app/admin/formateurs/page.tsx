"use client";

import { useMemo, useState } from "react";
import type { ElementType, FormEvent } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  Eye,
  Pencil,
  Trash2,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ChevronDown,
  Save,
  BriefcaseBusiness,
  Award,
} from "lucide-react";

type TrainerStatus = "Actif" | "Inactif";

type Trainer = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialty: string;
  formation: string;
  experience: string;
  city: string;
  status: TrainerStatus;
  startDate: string;
  description: string;
};

type TrainerForm = Omit<Trainer, "id">;

const initialTrainers: Trainer[] = [
  {
    id: 1,
    firstName: "Mahamat",
    lastName: "Abakar",
    email: "mahamat.abakar@gmail.com",
    phone: "+235 66 12 34 56",
    specialty: "Cuisine professionnelle",
    formation: "Cuisine & Pâtisserie",
    experience: "8 ans",
    city: "N'Djamena",
    status: "Actif",
    startDate: "12 janvier 2024",
    description:
      "Formateur spécialisé dans les techniques de cuisine professionnelle, la préparation des plats et les règles d'hygiène alimentaire.",
  },
  {
    id: 2,
    firstName: "Aïcha",
    lastName: "Hassan",
    email: "aicha.hassan@gmail.com",
    phone: "+235 65 23 45 67",
    specialty: "Gestion hôtelière",
    formation: "Réception & Hébergement",
    experience: "6 ans",
    city: "N'Djamena",
    status: "Actif",
    startDate: "05 mars 2024",
    description:
      "Professionnelle de l'hôtellerie spécialisée dans l'accueil des clients, la gestion des réservations et l'organisation des services.",
  },
  {
    id: 3,
    firstName: "Jean",
    lastName: "Djimadoum",
    email: "jean.djimadoum@gmail.com",
    phone: "+235 63 45 67 89",
    specialty: "Service en restauration",
    formation: "Restaurant-Bar",
    experience: "5 ans",
    city: "Moundou",
    status: "Actif",
    startDate: "18 juin 2024",
    description:
      "Formateur en techniques de service, accueil des clients et organisation du travail en salle.",
  },
  {
    id: 4,
    firstName: "Fatimé",
    lastName: "Mahamat",
    email: "fatime.mahamat@gmail.com",
    phone: "+235 62 34 56 78",
    specialty: "Tourisme et accueil",
    formation: "Tourisme",
    experience: "4 ans",
    city: "N'Djamena",
    status: "Inactif",
    startDate: "10 septembre 2024",
    description:
      "Spécialiste de l'accueil touristique, de l'organisation des voyages et de la valorisation des destinations.",
  },
  {
    id: 5,
    firstName: "Oumar",
    lastName: "Saleh",
    email: "oumar.saleh@gmail.com",
    phone: "+235 66 78 90 12",
    specialty: "Pâtisserie",
    formation: "Cuisine & Pâtisserie",
    experience: "7 ans",
    city: "Abéché",
    status: "Actif",
    startDate: "15 février 2025",
    description:
      "Formateur en pâtisserie, décoration de gâteaux et réalisation de produits de boulangerie.",
  },
];

const emptyForm: TrainerForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  specialty: "",
  formation: "Cuisine & Pâtisserie",
  experience: "",
  city: "",
  status: "Actif",
  startDate: "",
  description: "",
};

const inputClass =
  "w-full rounded-xl border border-[#E8E1DA] bg-white px-4 py-3 text-sm text-[#582E23] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10";

const labelClass = "mb-2 block text-sm font-medium text-[#582E23]";

function TrainerStatusBadge({ status }: { status: TrainerStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        status === "Actif"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-gray-200 bg-gray-100 text-gray-600"
      }`}
    >
      {status === "Actif" ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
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

function TrainerAvatar({
  firstName,
  lastName,
  large = false,
}: {
  firstName: string;
  lastName: string;
  large?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#F47927]/10 font-bold text-[#DB691C] ${
        large ? "h-16 w-16 text-xl" : "h-11 w-11 text-sm"
      }`}
    >
      {firstName.charAt(0)}
      {lastName.charAt(0)}
    </div>
  );
}

export default function FormateursPage() {
  const [trainers, setTrainers] = useState(initialTrainers);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [editingTrainer, setEditingTrainer] = useState<Trainer | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState<Trainer | null>(null);
  const [formData, setFormData] = useState<TrainerForm>(emptyForm);
  const [formError, setFormError] = useState("");

  const stats = {
    total: trainers.length,
    active: trainers.filter((trainer) => trainer.status === "Actif").length,
    inactive: trainers.filter((trainer) => trainer.status === "Inactif").length,
    formations: new Set(trainers.map((trainer) => trainer.formation)).size,
  };

  const filteredTrainers = useMemo(() => {
    return trainers.filter((trainer) => {
      const value = search.toLowerCase();

      const matchesSearch = [
        trainer.firstName,
        trainer.lastName,
        trainer.email,
        trainer.specialty,
        trainer.formation,
      ].some((item) => item.toLowerCase().includes(value));

      const matchesFilter =
        activeFilter === "Tous" || trainer.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [trainers, search, activeFilter]);

  function openCreateForm() {
    setEditingTrainer(null);
    setFormData(emptyForm);
    setFormError("");
    setShowForm(true);
  }

  function openEditForm(trainer: Trainer) {
    setEditingTrainer(trainer);

    const { id, ...trainerData } = trainer;
    setFormData(trainerData);

    setFormError("");
    setSelectedTrainer(null);
    setShowForm(true);
  }

  function saveTrainer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.specialty.trim() ||
      !formData.experience.trim() ||
      !formData.city.trim()
    ) {
      setFormError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFormError("Veuillez saisir une adresse email valide.");
      return;
    }

    if (editingTrainer) {
      setTrainers((previous) =>
        previous.map((trainer) =>
          trainer.id === editingTrainer.id
            ? { ...trainer, ...formData }
            : trainer,
        ),
      );
    } else {
      const newTrainer: Trainer = {
        ...formData,
        id: Date.now(),
      };

      setTrainers((previous) => [newTrainer, ...previous]);
    }

    setShowForm(false);
    setEditingTrainer(null);
    setFormData(emptyForm);
    setFormError("");
  }

  function toggleStatus(trainer: Trainer) {
    const newStatus: TrainerStatus =
      trainer.status === "Actif" ? "Inactif" : "Actif";

    setTrainers((previous) =>
      previous.map((item) =>
        item.id === trainer.id ? { ...item, status: newStatus } : item,
      ),
    );

    setSelectedTrainer((previous) =>
      previous?.id === trainer.id
        ? { ...previous, status: newStatus }
        : previous,
    );
  }

  function deleteTrainer() {
    if (!showDelete) return;

    setTrainers((previous) =>
      previous.filter((trainer) => trainer.id !== showDelete.id),
    );

    setShowDelete(null);
    setSelectedTrainer(null);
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
              <span className="font-semibold text-[#DB691C]">Formateurs</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#582E23] sm:text-3xl">
              Gestion des formateurs
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Gérez les profils et les informations de vos formateurs.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#F47927] hover:shadow-md sm:w-auto"
          >
            <Plus size={19} />
            Ajouter un formateur
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total des formateurs"
            value={stats.total}
            description="Profils enregistrés"
            icon={Users}
          />
          <StatCard
            title="Formateurs actifs"
            value={stats.active}
            description="En activité"
            icon={UserCheck}
          />
          <StatCard
            title="Formateurs inactifs"
            value={stats.inactive}
            description="Non disponibles actuellement"
            icon={UserX}
          />
          <StatCard
            title="Formations couvertes"
            value={stats.formations}
            description="Avec au moins un formateur"
            icon={GraduationCap}
          />
        </div>

        {/* Liste des formateurs */}
        <section className="overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm">
          <div className="border-b border-[#EEE8E2] p-5 sm:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#582E23]">
                  Liste des formateurs
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Consultez les profils et suivez leur disponibilité.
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
                    placeholder="Rechercher un formateur..."
                    className={`${inputClass} pl-10 sm:w-64`}
                  />
                </div>

                <div className="relative">
                  <select
                    value={activeFilter}
                    onChange={(event) => setActiveFilter(event.target.value)}
                    className={`${inputClass} appearance-none pr-10 sm:w-48`}
                  >
                    <option value="Tous">Tous les statuts</option>
                    <option value="Actif">Actifs</option>
                    <option value="Inactif">Inactifs</option>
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
              { label: "Tous", count: stats.total },
              { label: "Actif", count: stats.active },
              { label: "Inactif", count: stats.inactive },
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
                {filter.label === "Tous"
                  ? "Tous"
                  : filter.label === "Actif"
                    ? "Actifs"
                    : "Inactifs"}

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

          {/* Tableau pour ordinateur */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F4F4F4]">
                <tr className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <th className="px-6 py-4">Formateur</th>
                  <th className="px-6 py-4">Spécialité</th>
                  <th className="px-6 py-4">Formation</th>
                  <th className="px-6 py-4">Expérience</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EEE8E2]">
                {filteredTrainers.map((trainer) => (
                  <tr
                    key={trainer.id}
                    className="transition hover:bg-[#F47927]/[0.035]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <TrainerAvatar
                          firstName={trainer.firstName}
                          lastName={trainer.lastName}
                        />

                        <div>
                          <p className="text-sm font-semibold text-[#582E23]">
                            {trainer.firstName} {trainer.lastName}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {trainer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">
                        {trainer.specialty}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">
                        {trainer.formation}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-[#582E23]">
                        {trainer.experience}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <TrainerStatusBadge status={trainer.status} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedTrainer(trainer)}
                          title="Consulter le profil"
                          aria-label={`Consulter ${trainer.firstName}`}
                          className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() => openEditForm(trainer)}
                          title="Modifier"
                          aria-label={`Modifier ${trainer.firstName}`}
                          className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => setShowDelete(trainer)}
                          title="Supprimer"
                          aria-label={`Supprimer ${trainer.firstName}`}
                          className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cartes pour mobile */}
          <div className="grid gap-4 p-4 md:hidden">
            {filteredTrainers.map((trainer) => (
              <article
                key={trainer.id}
                className="rounded-2xl border border-[#E8E1DA] p-4 transition hover:border-[#F47927]/50"
              >
                <div className="flex items-start gap-3">
                  <TrainerAvatar
                    firstName={trainer.firstName}
                    lastName={trainer.lastName}
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-bold text-[#582E23]">
                      {trainer.firstName} {trainer.lastName}
                    </h3>
                    <p className="mt-1 break-all text-xs text-gray-400">
                      {trainer.email}
                    </p>
                    <div className="mt-2">
                      <TrainerStatusBadge status={trainer.status} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3 rounded-xl bg-[#F4F4F4] p-3">
                  <div className="flex items-start gap-2">
                    <Award
                      size={15}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">Spécialité</p>
                      <p className="text-sm font-medium text-[#582E23]">
                        {trainer.specialty}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <GraduationCap
                      size={15}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">Formation</p>
                      <p className="text-sm font-medium text-[#582E23]">
                        {trainer.formation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <BriefcaseBusiness
                      size={15}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">Expérience</p>
                      <p className="text-sm font-medium text-[#582E23]">
                        {trainer.experience}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    onClick={() => setSelectedTrainer(trainer)}
                    aria-label={`Consulter ${trainer.firstName}`}
                    className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                  >
                    <Eye size={16} />
                  </button>

                  <button
                    onClick={() => openEditForm(trainer)}
                    aria-label={`Modifier ${trainer.firstName}`}
                    className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-500 hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => setShowDelete(trainer)}
                    aria-label={`Supprimer ${trainer.firstName}`}
                    className="rounded-lg border border-[#E8E1DA] p-2.5 text-gray-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredTrainers.length === 0 && (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                <Users size={30} />
              </div>
              <p className="mt-4 font-semibold text-[#582E23]">
                Aucun formateur trouvé
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Essayez de modifier votre recherche ou votre filtre.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2 border-t border-[#EEE8E2] px-5 py-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>
              Affichage de {filteredTrainers.length} formateur(s) sur{" "}
              {trainers.length}
            </p>
            <p>Centre WARADY · Administration</p>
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
                  {editingTrainer
                    ? "Modifier le formateur"
                    : "Ajouter un formateur"}
                </h2>
                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Renseignez les informations du formateur.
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

            <form onSubmit={saveTrainer} className="space-y-5 p-5 sm:p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Prénom *</label>
                  <input
                    value={formData.firstName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        firstName: event.target.value,
                      })
                    }
                    placeholder="Prénom du formateur"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Nom *</label>
                  <input
                    value={formData.lastName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        lastName: event.target.value,
                      })
                    }
                    placeholder="Nom du formateur"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Adresse email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        email: event.target.value,
                      })
                    }
                    placeholder="exemple@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Téléphone *</label>
                  <input
                    value={formData.phone}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        phone: event.target.value,
                      })
                    }
                    placeholder="+235 ..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Spécialité *</label>
                  <input
                    value={formData.specialty}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        specialty: event.target.value,
                      })
                    }
                    placeholder="Ex. Cuisine professionnelle"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Formation enseignée</label>
                  <select
                    value={formData.formation}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        formation: event.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Cuisine & Pâtisserie</option>
                    <option>Réception & Hébergement</option>
                    <option>Restaurant-Bar</option>
                    <option>Tourisme</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Années d&apos;expérience *
                  </label>
                  <input
                    value={formData.experience}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        experience: event.target.value,
                      })
                    }
                    placeholder="Ex. 5 ans"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Ville *</label>
                  <input
                    value={formData.city}
                    onChange={(event) =>
                      setFormData({ ...formData, city: event.target.value })
                    }
                    placeholder="Ex. N'Djamena"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Date de prise de fonction
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        startDate: event.target.value,
                      })
                    }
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
                        status: event.target.value as TrainerStatus,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Présentation du formateur</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      description: event.target.value,
                    })
                  }
                  placeholder="Présentez son parcours, ses compétences et son expérience..."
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
                  {editingTrainer
                    ? "Enregistrer les modifications"
                    : "Ajouter le formateur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Détails du formateur */}
      {selectedTrainer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#24140F]/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedTrainer(null)}
        >
          <div
            className="my-auto max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EEE8E2] p-5 sm:p-6">
              <div className="flex min-w-0 items-center gap-4">
                <TrainerAvatar
                  firstName={selectedTrainer.firstName}
                  lastName={selectedTrainer.lastName}
                  large
                />

                <div className="min-w-0">
                  <h2 className="break-words text-lg font-bold text-[#582E23] sm:text-xl">
                    {selectedTrainer.firstName} {selectedTrainer.lastName}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedTrainer.specialty}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedTrainer(null)}
                aria-label="Fermer"
                className="shrink-0 rounded-xl bg-[#F4F4F4] p-2 text-gray-500 transition hover:bg-[#F47927]/10 hover:text-[#DB691C]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-gray-500">
                  Statut professionnel
                </span>
                <TrainerStatusBadge status={selectedTrainer.status} />
              </div>

              <div>
                <h3 className="mb-4 text-sm font-bold text-[#582E23]">
                  Informations personnelles
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex min-w-0 gap-3">
                    <Mail
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Email</p>
                      <p className="mt-1 break-all text-sm text-gray-700">
                        {selectedTrainer.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">Téléphone</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedTrainer.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">Ville</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedTrainer.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CalendarDays
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />
                    <div>
                      <p className="text-xs text-gray-400">
                        Date de prise de fonction
                      </p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedTrainer.startDate || "Non renseignée"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#EEE8E2] pt-5">
                <h3 className="mb-3 text-sm font-bold text-[#582E23]">
                  Informations professionnelles
                </h3>

                <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#F4F4F4] p-4">
                  <div>
                    <p className="text-xs text-gray-400">Spécialité</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {selectedTrainer.specialty}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Formation</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {selectedTrainer.formation}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Expérience</p>
                    <p className="mt-1 text-sm font-semibold text-[#582E23]">
                      {selectedTrainer.experience}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#EEE8E2] pt-5">
                <h3 className="mb-3 text-sm font-bold text-[#582E23]">
                  Présentation
                </h3>

                <p className="rounded-xl bg-[#F4F4F4] p-4 text-sm leading-6 text-gray-600">
                  {selectedTrainer.description ||
                    "Aucune présentation renseignée."}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#EEE8E2] pt-5 sm:flex-row">
                <button
                  onClick={() => toggleStatus(selectedTrainer)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-[#582E23] transition hover:border-[#DB691C] hover:bg-[#F47927]/10 hover:text-[#DB691C]"
                >
                  {selectedTrainer.status === "Actif" ? (
                    <>
                      <UserX size={17} />
                      Désactiver
                    </>
                  ) : (
                    <>
                      <UserCheck size={17} />
                      Activer
                    </>
                  )}
                </button>

                <button
                  onClick={() => openEditForm(selectedTrainer)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927]"
                >
                  <Pencil size={17} />
                  Modifier le profil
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
              Supprimer ce formateur ?
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer le profil de{" "}
              <strong className="text-[#582E23]">
                {showDelete.firstName} {showDelete.lastName}
              </strong>{" "}
              de la liste ?
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setShowDelete(null)}
                className="flex-1 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#F4F4F4]"
              >
                Annuler
              </button>

              <button
                onClick={deleteTrainer}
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
