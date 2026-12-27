"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock3,
  FileText,
  Users,
  CheckCircle2,
  XCircle,
  ChevronDown,
  CalendarDays,
  Mail,
  Phone,
  GraduationCap,
  MapPin,
  Download,
  X as CloseIcon,
} from "lucide-react";

type Status = "En attente" | "Acceptée" | "Refusée";

type Application = {
  id: number;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  formation: string;
  date: string;
  status: Status;
  city: string;
  education: string;
  message: string;
};

const initialApplications: Application[] = [
  {
    id: 1,
    reference: "WAR-2026-001",
    firstName: "Amina",
    lastName: "Mahamat",
    email: "amina.mahamat@gmail.com",
    phone: "+235 66 12 34 56",
    formation: "Cuisine & Pâtisserie",
    date: "28 nov. 2026",
    status: "En attente",
    city: "N'Djamena",
    education: "Baccalauréat",
    message:
      "Je souhaite suivre cette formation afin de développer mes compétences en cuisine et pâtisserie.",
  },
  {
    id: 2,
    reference: "WAR-2026-002",
    firstName: "Jean",
    lastName: "Djimadoum",
    email: "jean.djimadoum@gmail.com",
    phone: "+235 65 23 45 67",
    formation: "Réception & Hébergement",
    date: "27 nov. 2026",
    status: "Acceptée",
    city: "Moundou",
    education: "Licence 1",
    message:
      "Je suis intéressé par les métiers de l'accueil et de l'hébergement.",
  },
  {
    id: 3,
    reference: "WAR-2026-003",
    firstName: "Fatimé",
    lastName: "Abakar",
    email: "fatime.abakar@gmail.com",
    phone: "+235 63 45 67 89",
    formation: "Restaurant-Bar",
    date: "26 nov. 2026",
    status: "En attente",
    city: "N'Djamena",
    education: "Baccalauréat",
    message:
      "Je souhaite apprendre les techniques professionnelles du service en restauration.",
  },
  {
    id: 4,
    reference: "WAR-2026-004",
    firstName: "Moussa",
    lastName: "Saleh",
    email: "moussa.saleh@gmail.com",
    phone: "+235 62 34 56 78",
    formation: "Tourisme",
    date: "25 nov. 2026",
    status: "Refusée",
    city: "Sarh",
    education: "Terminale",
    message:
      "Je suis passionné par le tourisme et souhaite en faire mon métier.",
  },
  {
    id: 5,
    reference: "WAR-2026-005",
    firstName: "Mariama",
    lastName: "Hassan",
    email: "mariama.hassan@gmail.com",
    phone: "+235 66 78 90 12",
    formation: "Cuisine & Pâtisserie",
    date: "24 nov. 2026",
    status: "Acceptée",
    city: "Abéché",
    education: "Baccalauréat",
    message:
      "Je souhaite approfondir mes connaissances en cuisine professionnelle.",
  },
  {
    id: 6,
    reference: "WAR-2026-006",
    firstName: "Oumar",
    lastName: "Adam",
    email: "oumar.adam@gmail.com",
    phone: "+235 65 89 01 23",
    formation: "Réception & Hébergement",
    date: "23 nov. 2026",
    status: "En attente",
    city: "N'Djamena",
    education: "BTS",
    message:
      "Je souhaite acquérir une expérience professionnelle dans l'hôtellerie.",
  },
];

const statusStyles: Record<Status, string> = {
  "En attente": "border-amber-200 bg-amber-50 text-amber-700",
  Acceptée: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Refusée: "border-red-200 bg-red-50 text-red-700",
};

function StatusBadge({ status }: { status: Status }) {
  const Icon =
    status === "Acceptée"
      ? CheckCircle2
      : status === "Refusée"
        ? XCircle
        : Clock3;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[status]}`}
    >
      <Icon size={13} />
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
    <div className="group rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-[#582E23]">
            {value.toString().padStart(2, "0")}
          </p>

          <p className="mt-2 text-xs text-gray-400">{description}</p>
        </div>

        <div
          className={`rounded-xl p-3 transition-transform duration-200 group-hover:scale-105 ${color}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function CandidaturesPage() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Toutes");
  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  const [showConfirm, setShowConfirm] = useState<{
    application: Application;
    status: Status;
  } | null>(null);

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "En attente").length,
    accepted: applications.filter((a) => a.status === "Acceptée").length,
    refused: applications.filter((a) => a.status === "Refusée").length,
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        application.firstName,
        application.lastName,
        application.email,
        application.formation,
        application.reference,
      ].some((value) => value.toLowerCase().includes(searchValue));

      const matchesFilter =
        activeFilter === "Toutes" || application.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [applications, search, activeFilter]);

  function updateStatus(id: number, status: Status) {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id ? { ...application, status } : application,
      ),
    );

    setSelectedApplication((previous) =>
      previous?.id === id ? { ...previous, status } : previous,
    );

    setShowConfirm(null);
  }

  function exportApplications() {
    const headers = [
      "Référence",
      "Nom",
      "Prénom",
      "Email",
      "Téléphone",
      "Formation",
      "Date",
      "Statut",
    ];

    const rows = filteredApplications.map((application) => [
      application.reference,
      application.lastName,
      application.firstName,
      application.email,
      application.phone,
      application.formation,
      application.date,
      application.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(";"),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "candidatures-warady.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const quickFilters = [
    { label: "Toutes", count: stats.total },
    { label: "En attente", count: stats.pending },
    { label: "Acceptée", count: stats.accepted },
    { label: "Refusée", count: stats.refused },
  ];

  return (
    <div className="min-h-screen bg-[#F4F4F4] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-gray-400 sm:text-sm">
              <span>Administration</span>
              <span className="text-[#DB691C]">/</span>
              <span className="text-[#582E23]">Candidatures</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#582E23] sm:text-3xl">
              Gestion des candidatures
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Consultez les dossiers, suivez leur évolution et gérez les
              demandes d&apos;inscription des candidats.
            </p>
          </div>

          <button
            onClick={exportApplications}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#582E23] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#DB691C] sm:w-auto"
          >
            <Download size={17} />
            Exporter les données
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <StatCard
            title="Total des candidatures"
            value={stats.total}
            description="Dossiers enregistrés"
            icon={FileText}
            color="bg-[#F47927]/10 text-[#DB691C]"
          />

          <StatCard
            title="En attente"
            value={stats.pending}
            description="À examiner"
            icon={Clock3}
            color="bg-amber-50 text-amber-600"
          />

          <StatCard
            title="Acceptées"
            value={stats.accepted}
            description="Dossiers validés"
            icon={CheckCircle2}
            color="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            title="Refusées"
            value={stats.refused}
            description="Dossiers non retenus"
            icon={XCircle}
            color="bg-red-50 text-red-600"
          />
        </div>

        {/* Liste des candidatures */}
        <section className="overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm">
          {/* Barre de recherche et filtres */}
          <div className="border-b border-[#E8E1DA] p-5 sm:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#582E23]">
                  Liste des candidatures
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Retrouvez les dossiers et suivez leur évolution.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Rechercher un candidat..."
                    className="w-full rounded-xl border border-[#E8E1DA] bg-[#F4F4F4]/50 py-3 pl-10 pr-4 text-sm text-[#582E23] outline-none transition focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10 sm:w-64"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#DB691C]"
                  />

                  <select
                    value={activeFilter}
                    onChange={(event) => setActiveFilter(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E8E1DA] bg-[#F4F4F4]/50 py-3 pl-10 pr-10 text-sm text-[#582E23] outline-none transition focus:border-[#DB691C] focus:bg-white sm:w-44"
                  >
                    <option value="Toutes">Tous les statuts</option>
                    <option value="En attente">En attente</option>
                    <option value="Acceptée">Acceptées</option>
                    <option value="Refusée">Refusées</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Filtres rapides */}
          <div className="flex gap-2 overflow-x-auto border-b border-[#E8E1DA] px-5 py-4 sm:px-6">
            {quickFilters.map((filter) => (
              <button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  activeFilter === filter.label
                    ? "bg-[#582E23] text-white shadow-sm"
                    : "bg-[#F4F4F4] text-gray-500 hover:bg-[#E8E1DA] hover:text-[#582E23]"
                }`}
              >
                {filter.label === "Toutes"
                  ? "Toutes"
                  : filter.label === "Acceptée"
                    ? "Acceptées"
                    : filter.label === "Refusée"
                      ? "Refusées"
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

          {/* Version mobile : cartes */}
          <div className="space-y-3 p-4 sm:hidden">
            {filteredApplications.map((application) => (
              <div
                key={application.id}
                className="rounded-xl border border-[#E8E1DA] bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-sm font-bold text-[#DB691C]">
                    {application.firstName[0]}
                    {application.lastName[0]}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm font-bold text-[#582E23]">
                      {application.firstName} {application.lastName}
                    </p>

                    <p className="mt-1 break-all text-xs text-gray-500">
                      {application.email}
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {application.reference}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-[#F4F4F4] p-3">
                  <p className="text-xs font-semibold text-[#582E23]">
                    {application.formation}
                  </p>

                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <CalendarDays size={14} />
                    {application.date}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge status={application.status} />

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedApplication(application)}
                      title="Consulter les détails"
                      className="rounded-lg border border-[#E8E1DA] p-2.5 text-[#582E23] transition hover:border-[#DB691C] hover:bg-[#DB691C]/5"
                    >
                      <Eye size={16} />
                    </button>

                    {application.status === "En attente" && (
                      <>
                        <button
                          onClick={() =>
                            setShowConfirm({
                              application,
                              status: "Acceptée",
                            })
                          }
                          title="Accepter"
                          className="rounded-lg border border-emerald-200 p-2.5 text-emerald-600 transition hover:bg-emerald-50"
                        >
                          <Check size={16} />
                        </button>

                        <button
                          onClick={() =>
                            setShowConfirm({
                              application,
                              status: "Refusée",
                            })
                          }
                          title="Refuser"
                          className="rounded-lg border border-red-200 p-2.5 text-red-500 transition hover:bg-red-50"
                        >
                          <X size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Version ordinateur : tableau */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F4F4F4]">
                <tr className="text-[11px] font-bold uppercase tracking-wider text-[#8B817B]">
                  <th className="px-6 py-4">Candidat</th>
                  <th className="px-6 py-4">Formation</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E8E1DA]">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-[#F4F4F4]/70"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-sm font-bold text-[#DB691C]">
                          {application.firstName[0]}
                          {application.lastName[0]}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#582E23]">
                            {application.firstName} {application.lastName}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {application.email}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-400">
                            {application.reference}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-[#582E23]">
                        {application.formation}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays size={15} className="text-[#DB691C]" />
                        {application.date}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={application.status} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedApplication(application)}
                          title="Consulter les détails"
                          className="rounded-lg border border-[#E8E1DA] p-2.5 text-[#582E23] transition hover:border-[#DB691C] hover:bg-[#DB691C]/5 hover:text-[#DB691C]"
                        >
                          <Eye size={16} />
                        </button>

                        {application.status === "En attente" && (
                          <>
                            <button
                              onClick={() =>
                                setShowConfirm({
                                  application,
                                  status: "Acceptée",
                                })
                              }
                              title="Accepter"
                              className="rounded-lg border border-emerald-200 p-2.5 text-emerald-600 transition hover:bg-emerald-50"
                            >
                              <Check size={16} />
                            </button>

                            <button
                              onClick={() =>
                                setShowConfirm({
                                  application,
                                  status: "Refusée",
                                })
                              }
                              title="Refuser"
                              className="rounded-lg border border-red-200 p-2.5 text-red-500 transition hover:bg-red-50"
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Aucun résultat */}
          {filteredApplications.length === 0 && (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                <Users size={28} />
              </div>

              <p className="mt-4 font-semibold text-[#582E23]">
                Aucune candidature trouvée
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Essayez de modifier votre recherche ou votre filtre.
              </p>
            </div>
          )}

          {/* Pied de liste */}
          <div className="flex flex-col gap-2 border-t border-[#E8E1DA] bg-[#F4F4F4]/50 px-5 py-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>
              Affichage de{" "}
              <span className="font-semibold text-[#582E23]">
                {filteredApplications.length}
              </span>{" "}
              candidature(s) sur{" "}
              <span className="font-semibold text-[#582E23]">
                {applications.length}
              </span>
            </p>

            <p>Centre WARADY · Administration</p>
          </div>
        </section>
      </div>

      {/* Fenêtre des détails */}
      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8E1DA] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 flex items-start justify-between border-b border-[#E8E1DA] bg-white p-5 sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#DB691C]">
                  Dossier de candidature
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#582E23]">
                  {selectedApplication.firstName} {selectedApplication.lastName}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Référence : {selectedApplication.reference}
                </p>
              </div>

              <button
                onClick={() => setSelectedApplication(null)}
                aria-label="Fermer les détails"
                className="rounded-xl border border-[#E8E1DA] p-2 text-gray-400 transition hover:border-[#DB691C] hover:bg-[#DB691C]/5 hover:text-[#DB691C]"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F4F4F4] p-4">
                <span className="text-sm font-semibold text-[#582E23]">
                  Statut du dossier
                </span>

                <StatusBadge status={selectedApplication.status} />
              </div>

              {/* Informations personnelles */}
              <div>
                <h3 className="mb-4 text-sm font-bold text-[#582E23]">
                  Informations personnelles
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3 rounded-xl border border-[#E8E1DA] p-4">
                    <Mail
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />

                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Adresse email</p>

                      <p className="mt-1 break-all text-sm font-medium text-[#582E23]">
                        {selectedApplication.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 rounded-xl border border-[#E8E1DA] p-4">
                    <Phone
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />

                    <div>
                      <p className="text-xs text-gray-400">Téléphone</p>

                      <p className="mt-1 text-sm font-medium text-[#582E23]">
                        {selectedApplication.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 rounded-xl border border-[#E8E1DA] p-4">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />

                    <div>
                      <p className="text-xs text-gray-400">Ville</p>

                      <p className="mt-1 text-sm font-medium text-[#582E23]">
                        {selectedApplication.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 rounded-xl border border-[#E8E1DA] p-4">
                    <GraduationCap
                      size={17}
                      className="mt-0.5 shrink-0 text-[#DB691C]"
                    />

                    <div>
                      <p className="text-xs text-gray-400">
                        Niveau d&apos;études
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#582E23]">
                        {selectedApplication.education}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formation */}
              <div className="border-t border-[#E8E1DA] pt-5">
                <h3 className="mb-3 text-sm font-bold text-[#582E23]">
                  Formation demandée
                </h3>

                <div className="rounded-xl border border-[#E8E1DA] bg-[#F4F4F4] p-4">
                  <p className="font-semibold text-[#582E23]">
                    {selectedApplication.formation}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <CalendarDays size={14} className="text-[#DB691C]" />
                    Date de candidature : {selectedApplication.date}
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="border-t border-[#E8E1DA] pt-5">
                <h3 className="mb-3 text-sm font-bold text-[#582E23]">
                  Message du candidat
                </h3>

                <p className="rounded-xl border border-[#E8E1DA] bg-[#F4F4F4] p-4 text-sm leading-6 text-gray-600">
                  {selectedApplication.message}
                </p>
              </div>

              {/* Actions */}
              {selectedApplication.status === "En attente" && (
                <div className="flex flex-col gap-3 border-t border-[#E8E1DA] pt-5 sm:flex-row">
                  <button
                    onClick={() =>
                      setShowConfirm({
                        application: selectedApplication,
                        status: "Acceptée",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#582E23] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#DB691C]"
                  >
                    <Check size={17} />
                    Accepter la candidature
                  </button>

                  <button
                    onClick={() =>
                      setShowConfirm({
                        application: selectedApplication,
                        status: "Refusée",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <X size={17} />
                    Refuser la candidature
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confirmation d'action */}
      {showConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#E8E1DA] bg-white p-6 shadow-2xl">
            <div
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                showConfirm.status === "Acceptée"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {showConfirm.status === "Acceptée" ? (
                <CheckCircle2 size={26} />
              ) : (
                <XCircle size={26} />
              )}
            </div>

            <h3 className="mt-5 text-center text-lg font-bold text-[#582E23]">
              {showConfirm.status === "Acceptée"
                ? "Accepter cette candidature ?"
                : "Refuser cette candidature ?"}
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment{" "}
              {showConfirm.status === "Acceptée" ? "accepter" : "refuser"} le
              dossier de{" "}
              <strong className="text-[#582E23]">
                {showConfirm.application.firstName}{" "}
                {showConfirm.application.lastName}
              </strong>
              ?
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 rounded-xl border border-[#E8E1DA] px-4 py-3 text-sm font-semibold text-[#582E23] transition hover:bg-[#F4F4F4]"
              >
                Annuler
              </button>

              <button
                onClick={() =>
                  updateStatus(showConfirm.application.id, showConfirm.status)
                }
                className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${
                  showConfirm.status === "Acceptée"
                    ? "bg-[#582E23] hover:bg-[#DB691C]"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
