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
  ArrowUpRight,
  Download,
  MoreHorizontal,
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
  "En attente": "bg-amber-50 text-amber-700 border-amber-200",
  Acceptée: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Refusée: "bg-red-50 text-red-700 border-red-200",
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
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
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

  return (
    <div className="min-h-screen bg-[#F8F9F7] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
              <span>Administration</span>
              <span>/</span>
              <span className="font-medium text-[#073B2E]">Candidatures</span>
            </div>

            <h1 className="text-2xl font-semibold text-[#252A27] sm:text-3xl">
              Gestion des candidatures
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Consultez et gérez les demandes d&apos;inscription des candidats.
            </p>
          </div>

          <button
            onClick={exportApplications}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition hover:border-[#C6A15B] hover:text-[#073B2E]"
          >
            <Download size={17} />
            Exporter les données
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total des candidatures"
            value={stats.total}
            description="Dossiers enregistrés"
            icon={FileText}
            color="bg-blue-50 text-blue-600"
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

        {/* Tableau des candidatures */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#252A27]">
                  Liste des candidatures
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Retrouvez les dossiers et suivez leur évolution.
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
                    placeholder="Rechercher un candidat..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#073B2E] sm:w-64"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <select
                    value={activeFilter}
                    onChange={(event) => setActiveFilter(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-9 text-sm text-gray-600 outline-none focus:border-[#073B2E] sm:w-44"
                  >
                    <option value="Toutes">Tous les statuts</option>
                    <option value="En attente">En attente</option>
                    <option value="Acceptée">Acceptées</option>
                    <option value="Refusée">Refusées</option>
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
              { label: "En attente", count: stats.pending },
              { label: "Acceptée", count: stats.accepted },
              { label: "Refusée", count: stats.refused },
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

          {/* Tableau */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50/80">
                <tr className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  <th className="px-6 py-4">Candidat</th>
                  <th className="px-6 py-4">Formation</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#073B2E]/10 text-sm font-semibold text-[#073B2E]">
                          {application.firstName[0]}
                          {application.lastName[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#252A27]">
                            {application.firstName} {application.lastName}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {application.email}
                          </p>
                          <p className="mt-1 text-[10px] text-gray-400">
                            {application.reference}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">
                        {application.formation}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays size={15} className="text-gray-400" />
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
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#073B2E] hover:bg-[#073B2E]/5 hover:text-[#073B2E]"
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
                              className="rounded-lg border border-emerald-100 p-2 text-emerald-600 transition hover:bg-emerald-50"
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
                              className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50"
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

            {filteredApplications.length === 0 && (
              <div className="px-6 py-16 text-center">
                <Users size={35} className="mx-auto text-gray-300" />
                <p className="mt-3 font-medium text-gray-600">
                  Aucune candidature trouvée
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Essayez de modifier votre recherche ou votre filtre.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-gray-100 px-5 py-4 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>
              Affichage de {filteredApplications.length} candidature(s) sur{" "}
              {applications.length}
            </p>
            <p>Centre WARADY · Administration</p>
          </div>
        </section>
      </div>

      {/* Fenêtre des détails */}
      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-gray-100 p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#C6A15B]">
                  Dossier de candidature
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#252A27]">
                  {selectedApplication.firstName} {selectedApplication.lastName}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Référence : {selectedApplication.reference}
                </p>
              </div>
              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-medium text-gray-500">
                  Statut du dossier
                </span>
                <StatusBadge status={selectedApplication.status} />
              </div>

              <div>
                <h3 className="mb-4 text-sm font-semibold text-[#252A27]">
                  Informations personnelles
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <Mail size={17} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">Adresse email</p>
                      <p className="mt-1 break-all text-sm text-gray-700">
                        {selectedApplication.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Phone size={17} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">Téléphone</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedApplication.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin size={17} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">Ville</p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedApplication.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <GraduationCap size={17} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-400">
                        Niveau d&apos;études
                      </p>
                      <p className="mt-1 text-sm text-gray-700">
                        {selectedApplication.education}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-3 text-sm font-semibold text-[#252A27]">
                  Formation demandée
                </h3>
                <div className="rounded-xl bg-[#F8F5EC] p-4">
                  <p className="font-medium text-[#073B2E]">
                    {selectedApplication.formation}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Date de candidature : {selectedApplication.date}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h3 className="mb-3 text-sm font-semibold text-[#252A27]">
                  Message du candidat
                </h3>
                <p className="rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                  {selectedApplication.message}
                </p>
              </div>

              {selectedApplication.status === "En attente" && (
                <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                  <button
                    onClick={() =>
                      setShowConfirm({
                        application: selectedApplication,
                        status: "Acceptée",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#052D23]"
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
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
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
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div
              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                showConfirm.status === "Acceptée"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {showConfirm.status === "Acceptée" ? (
                <CheckCircle2 size={24} />
              ) : (
                <XCircle size={24} />
              )}
            </div>

            <h3 className="mt-4 text-center text-lg font-semibold text-[#252A27]">
              {showConfirm.status === "Acceptée"
                ? "Accepter cette candidature ?"
                : "Refuser cette candidature ?"}
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment{" "}
              {showConfirm.status === "Acceptée" ? "accepter" : "refuser"} le
              dossier de{" "}
              <strong>
                {showConfirm.application.firstName}{" "}
                {showConfirm.application.lastName}
              </strong>
              ?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={() =>
                  updateStatus(showConfirm.application.id, showConfirm.status)
                }
                className={`flex-1 rounded-xl px-4 py-3 text-sm font-medium text-white ${
                  showConfirm.status === "Acceptée"
                    ? "bg-[#073B2E] hover:bg-[#052D23]"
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
