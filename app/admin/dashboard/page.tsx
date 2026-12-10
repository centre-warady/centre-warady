"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  BookOpen,
  MessageSquare,
  Search,
  ArrowUpRight,
  ArrowRight,
  UserPlus,
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
  TrendingUp,
} from "lucide-react";

// DONNÉES DES STATISTIQUES

const statistics = [
  {
    label: "Candidatures reçues",
    value: "248",
    evolution: "+12,5 %",
    description: "Par rapport au mois dernier",
    icon: Users,
    color: "bg-blue-50 text-blue-700",
  },
  {
    label: "Formations actives",
    value: "04",
    evolution: "En activité",
    description: "Programmes de formation",
    icon: BookOpen,
    color: "bg-amber-50 text-amber-700",
  },
  {
    label: "Formateurs",
    value: "18",
    evolution: "Équipe pédagogique",
    description: "Formateurs enregistrés",
    icon: GraduationCap,
    color: "bg-purple-50 text-purple-700",
  },
  {
    label: "Messages reçus",
    value: "36",
    evolution: "05 non lus",
    description: "Messages des visiteurs",
    icon: MessageSquare,
    color: "bg-emerald-50 text-emerald-700",
  },
];

// DONNÉES DES CANDIDATURES

const applications = [
  {
    name: "Amina Mahamat",
    email: "amina.mahamat@gmail.com",
    formation: "Cuisine & Pâtisserie",
    date: "28 Nov. 2026",
    status: "En attente",
    initials: "AM",
    color: "bg-rose-100 text-rose-700",
  },
  {
    name: "Moussa Abdoulaye",
    email: "moussa.abdoulaye@gmail.com",
    formation: "Réception & Hébergement",
    date: "27 Nov. 2026",
    status: "Acceptée",
    initials: "MA",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Fatimé Hassan",
    email: "fatime.hassan@gmail.com",
    formation: "Restaurant-Bar",
    date: "26 Nov. 2026",
    status: "En examen",
    initials: "FH",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Issa Mahamat",
    email: "issa.mahamat@gmail.com",
    formation: "Tourisme",
    date: "25 Nov. 2026",
    status: "En attente",
    initials: "IM",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Aïcha Saleh",
    email: "aicha.saleh@gmail.com",
    formation: "Cuisine & Pâtisserie",
    date: "24 Nov. 2026",
    status: "Refusée",
    initials: "AS",
    color: "bg-violet-100 text-violet-700",
  },
];
// DONNÉES DES FORMATIONS

const formations = [
  { name: "Cuisine & Pâtisserie", count: 86, percentage: 85 },
  { name: "Réception & Hébergement", count: 64, percentage: 65 },
  { name: "Restaurant-Bar", count: 58, percentage: 58 },
  { name: "Tourisme", count: 40, percentage: 40 },
];
// COMPOSANT : BADGE DE STATUT

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "En attente": "bg-amber-50 text-amber-700",
    Acceptée: "bg-emerald-50 text-emerald-700",
    "En examen": "bg-blue-50 text-blue-700",
    Refusée: "bg-rose-50 text-rose-700",
  };

  const icons: Record<string, typeof Clock3> = {
    "En attente": Clock3,
    Acceptée: CheckCircle2,
    "En examen": Clock3,
    Refusée: XCircle,
  };

  const Icon = icons[status] ?? Clock3;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}
// PAGE : TABLEAU DE BORD

export default function AdminDashboardPage() {
  // État de la recherche des candidatures
  const [search, setSearch] = useState("");

  // Filtrer les candidatures selon le texte recherché
  const filteredApplications = applications.filter((application) => {
    const query = search.toLowerCase();

    return (
      application.name.toLowerCase().includes(query) ||
      application.formation.toLowerCase().includes(query) ||
      application.status.toLowerCase().includes(query)
    );
  });

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9">
      {/* BIENVENUE */}

      <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#073B2E] sm:text-3xl">
            Bonjour, Administrateur
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Voici un aperçu de l&apos;activité du Centre WARADY.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#EAE6DC] bg-white px-3 py-2.5 text-xs font-medium text-gray-600 sm:self-auto">
          <CalendarDays size={16} className="text-[#94702D]" />
          28 novembre 2026
        </div>
      </section>
      {/* STATISTIQUES */}

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#EAE6DC] bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {stat.label}
                  </p>

                  <p className="mt-3 text-3xl font-bold tracking-tight text-[#073B2E]">
                    {stat.value}
                  </p>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <TrendingUp size={13} />
                  {stat.evolution}
                </span>

                <span className="text-[10px] text-gray-400">
                  {stat.description}
                </span>
              </div>
            </div>
          );
        })}
      </section>
      {/* ACCÈS RAPIDES */}

      <section className="mb-8">
        <div className="mb-4">
          <h2 className="text-base font-bold text-[#073B2E]">Accès rapides</h2>

          <p className="mt-1 text-xs text-gray-400">
            Accédez rapidement aux principales fonctionnalités.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {/* Candidatures */}
          <Link
            href="/admin/candidatures"
            className="group flex items-center justify-between rounded-2xl border border-[#EAE6DC] bg-white p-4 transition-all hover:border-[#C6A15B] hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#F8F5EC] p-3 text-[#94702D]">
                <UserPlus size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#252A27]">Candidatures</p>

                <p className="mt-1 text-xs text-gray-400">
                  Consulter les demandes
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={18}
              className="text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#073B2E]"
            />
          </Link>

          {/* Formations */}
          <Link
            href="/admin/formations"
            className="group flex items-center justify-between rounded-2xl border border-[#EAE6DC] bg-white p-4 transition-all hover:border-[#C6A15B] hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <BookOpen size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#252A27]">Formations</p>

                <p className="mt-1 text-xs text-gray-400">
                  Gérer les programmes
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={18}
              className="text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#073B2E]"
            />
          </Link>

          {/* Messages */}
          <Link
            href="/admin/messages"
            className="group flex items-center justify-between rounded-2xl border border-[#EAE6DC] bg-white p-4 transition-all hover:border-[#C6A15B] hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <MessageSquare size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#252A27]">Messages</p>

                <p className="mt-1 text-xs text-gray-400">
                  Lire les messages reçus
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={18}
              className="text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#073B2E]"
            />
          </Link>
        </div>
      </section>
      {/* TABLEAU DES CANDIDATURES ET FORMATIONS */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* DERNIÈRES CANDIDATURES */}

        <div className="overflow-hidden rounded-2xl border border-[#EAE6DC] bg-white xl:col-span-2">
          <div className="flex flex-col justify-between gap-3 border-b border-[#F0EDE6] p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-[#073B2E]">
                Dernières candidatures
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Les dernières demandes de préinscription reçues.
              </p>
            </div>

            <Link
              href="/admin/candidatures"
              className="flex items-center gap-2 self-start text-xs font-bold text-[#94702D] transition-colors hover:text-[#073B2E] sm:self-auto"
            >
              Voir tout
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Recherche */}
          <div className="border-b border-[#F0EDE6] px-5 py-3">
            <div className="flex items-center gap-2 rounded-lg border border-[#EAE6DC] px-3 py-2">
              <Search size={15} className="text-gray-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un candidat, une formation..."
                className="w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Tableau */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="bg-[#FAFAF8] text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  <th className="px-5 py-4">Candidat</th>
                  <th className="px-4 py-4">Formation</th>
                  <th className="px-4 py-4">Date</th>
                  <th className="px-4 py-4">Statut</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EDE6]">
                {filteredApplications.map((application) => (
                  <tr
                    key={application.email}
                    className="transition-colors hover:bg-[#FAFAF8]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${application.color}`}
                        >
                          {application.initials}
                        </div>

                        <div>
                          <p className="text-xs font-bold text-[#252A27]">
                            {application.name}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-400">
                            {application.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-xs text-gray-600">
                      {application.formation}
                    </td>

                    <td className="px-4 py-4 text-xs text-gray-500">
                      {application.date}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={application.status} />
                    </td>
                  </tr>
                ))}

                {filteredApplications.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-xs text-gray-400"
                    >
                      Aucune candidature ne correspond à cette recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#F0EDE6] px-5 py-3">
            <p className="text-[10px] text-gray-400">
              Affichage de {filteredApplications.length} candidature(s)
              fictive(s).
            </p>
          </div>
        </div>

        {/* FORMATIONS POPULAIRES */}

        <div className="rounded-2xl border border-[#EAE6DC] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#073B2E]">
                Formations populaires
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Candidatures par formation
              </p>
            </div>

            <button
              type="button"
              aria-label="Autres options"
              className="rounded-lg p-2 text-gray-400 hover:bg-[#F8F5EC]"
            >
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="mt-7 space-y-6">
            {formations.map((formation) => (
              <div key={formation.name}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#252A27]">
                    {formation.name}
                  </p>

                  <p className="shrink-0 text-xs font-bold text-[#073B2E]">
                    {formation.count}
                  </p>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#F0EDE6]">
                  <div
                    className="h-full rounded-full bg-[#073B2E]"
                    style={{ width: `${formation.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-[#F8F5EC] p-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={17} className="text-[#94702D]" />

              <p className="text-xs font-bold text-[#073B2E]">
                Aperçu des candidatures
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              La Cuisine & Pâtisserie est actuellement la formation qui reçoit
              le plus de demandes dans ces données de démonstration.
            </p>
          </div>
        </div>
      </section>
      {/* PIED DE PAGE */}
      <footer className="mt-10 border-t border-[#EAE6DC] py-5 text-center">
        <p className="text-[11px] text-gray-400">
          © 2026 Centre de Formation WARADY. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}
