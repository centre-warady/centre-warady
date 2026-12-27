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
    color: "bg-[#F47927]/10 text-[#DB691C]",
  },
  {
    label: "Formations actives",
    value: "04",
    evolution: "En activité",
    description: "Programmes de formation",
    icon: BookOpen,
    color: "bg-[#582E23]/10 text-[#582E23]",
  },
  {
    label: "Formateurs",
    value: "18",
    evolution: "Équipe pédagogique",
    description: "Formateurs enregistrés",
    icon: GraduationCap,
    color: "bg-[#DB691C]/10 text-[#DB691C]",
  },
  {
    label: "Messages reçus",
    value: "36",
    evolution: "05 non lus",
    description: "Messages des visiteurs",
    icon: MessageSquare,
    color: "bg-[#582E23]/10 text-[#582E23]",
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

// BADGE DE STATUT

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "En attente": "bg-amber-50 text-amber-700 border-amber-200",
    Acceptée: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "En examen": "bg-blue-50 text-blue-700 border-blue-200",
    Refusée: "bg-rose-50 text-rose-700 border-rose-200",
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
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        styles[status] ?? "border-gray-200 bg-gray-100 text-gray-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

// PAGE : TABLEAU DE BORD

export default function AdminDashboardPage() {
  const [search, setSearch] = useState("");

  const filteredApplications = applications.filter((application) => {
    const query = search.toLowerCase();

    return (
      application.name.toLowerCase().includes(query) ||
      application.formation.toLowerCase().includes(query) ||
      application.status.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-[#F4F4F4]">
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
        {/* BIENVENUE */}

        <section className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-[#DB691C]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#DB691C]">
                Espace administration
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#582E23] sm:text-3xl">
              Bonjour, Administrateur
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500">
              Retrouvez ici un aperçu de l&apos;activité du Centre WARADY et
              accédez rapidement à vos outils de gestion.
            </p>
          </div>

          <div className="flex w-fit items-center gap-3 rounded-xl border border-[#E8E1DA] bg-white px-4 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#582E23]/10 text-[#582E23]">
              <CalendarDays size={19} />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                Aujourd&apos;hui
              </p>
              <p className="mt-1 text-xs font-bold text-[#582E23]">
                28 novembre 2026
              </p>
            </div>
          </div>
        </section>

        {/* STATISTIQUES */}

        <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-[#E8E1DA] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#DB691C]/40 hover:shadow-md sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium leading-4 text-gray-500 sm:text-xs">
                      {stat.label}
                    </p>

                    <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#582E23] sm:text-3xl">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`shrink-0 rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-105 sm:p-3 ${stat.color}`}
                  >
                    <Icon size={19} className="sm:h-[22px] sm:w-[22px]" />
                  </div>
                </div>

                <div className="mt-4 border-t border-[#F0EDE6] pt-3">
                  <span className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-[#DB691C] sm:text-[11px]">
                    <TrendingUp size={13} />
                    {stat.evolution}
                  </span>

                  <p className="mt-1.5 text-[10px] leading-4 text-gray-400">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* ACCÈS RAPIDES */}

        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-base font-bold text-[#582E23] sm:text-lg">
              Accès rapides
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Accédez directement aux principales fonctionnalités.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {/* Candidatures */}

            <Link
              href="/admin/candidatures"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E8E1DA] bg-white p-4 shadow-sm transition-all hover:border-[#DB691C]/50 hover:shadow-md sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB691C]/10 text-[#DB691C] sm:h-12 sm:w-12">
                  <UserPlus size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#582E23]">
                    Candidatures
                  </p>

                  <p className="mt-1 text-xs leading-4 text-gray-500">
                    Consulter les demandes
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#DB691C]"
              />
            </Link>

            {/* Formations */}

            <Link
              href="/admin/formations"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E8E1DA] bg-white p-4 shadow-sm transition-all hover:border-[#DB691C]/50 hover:shadow-md sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#582E23]/10 text-[#582E23] sm:h-12 sm:w-12">
                  <BookOpen size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#582E23]">Formations</p>

                  <p className="mt-1 text-xs leading-4 text-gray-500">
                    Gérer les programmes
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#DB691C]"
              />
            </Link>

            {/* Messages */}

            <Link
              href="/admin/messages"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E8E1DA] bg-white p-4 shadow-sm transition-all hover:border-[#DB691C]/50 hover:shadow-md sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C] sm:h-12 sm:w-12">
                  <MessageSquare size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#582E23]">Messages</p>

                  <p className="mt-1 text-xs leading-4 text-gray-500">
                    Lire les messages reçus
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#DB691C]"
              />
            </Link>
          </div>
        </section>

        {/* CANDIDATURES ET FORMATIONS */}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {/* DERNIÈRES CANDIDATURES */}

          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm xl:col-span-2">
            <div className="flex flex-col justify-between gap-3 border-b border-[#F0EDE6] p-4 sm:flex-row sm:items-center sm:p-5">
              <div>
                <h2 className="text-base font-bold text-[#582E23]">
                  Dernières candidatures
                </h2>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Les dernières demandes de préinscription reçues.
                </p>
              </div>

              <Link
                href="/admin/candidatures"
                className="flex w-fit items-center gap-2 rounded-lg bg-[#582E23]/5 px-3 py-2 text-xs font-bold text-[#582E23] transition-colors hover:bg-[#DB691C]/10 hover:text-[#DB691C]"
              >
                Voir tout
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* RECHERCHE */}

            <div className="border-b border-[#F0EDE6] p-4 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAFAF8] px-3.5 py-3 transition-colors focus-within:border-[#DB691C] focus-within:bg-white">
                <Search size={16} className="shrink-0 text-[#DB691C]" />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Rechercher un candidat, une formation..."
                  className="w-full bg-transparent text-xs text-[#582E23] outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* TABLEAU DESKTOP / TABLETTE */}

            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="bg-[#FAF8F5] text-[10px] font-bold uppercase tracking-wider text-gray-500">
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
                      className="transition-colors hover:bg-[#FAF8F5]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${application.color}`}
                          >
                            {application.initials}
                          </div>

                          <div>
                            <p className="text-xs font-bold text-[#582E23]">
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

            {/* AFFICHAGE MOBILE EN CARTES */}

            <div className="space-y-3 p-3 sm:hidden">
              {filteredApplications.map((application) => (
                <div
                  key={application.email}
                  className="rounded-xl border border-[#E8E1DA] bg-[#FAFAF8] p-3.5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${application.color}`}
                    >
                      {application.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#582E23]">
                        {application.name}
                      </p>

                      <p className="mt-1 break-all text-[10px] text-gray-500">
                        {application.email}
                      </p>

                      <p className="mt-3 text-xs font-semibold leading-5 text-gray-700">
                        {application.formation}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <StatusBadge status={application.status} />

                        <span className="text-[10px] text-gray-400">
                          {application.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredApplications.length === 0 && (
                <div className="rounded-xl bg-[#FAFAF8] px-4 py-10 text-center text-xs text-gray-400">
                  Aucune candidature ne correspond à cette recherche.
                </div>
              )}
            </div>

            <div className="border-t border-[#F0EDE6] bg-[#FAFAF8] px-4 py-3 sm:px-5">
              <p className="text-[10px] text-gray-500">
                Affichage de {filteredApplications.length} candidature(s)
                fictive(s).
              </p>
            </div>
          </div>

          {/* FORMATIONS POPULAIRES */}

          <div className="min-w-0 rounded-2xl border border-[#E8E1DA] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#582E23]">
                  Formations populaires
                </h2>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Candidatures par formation
                </p>
              </div>

              <button
                type="button"
                aria-label="Autres options"
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-[#F8F5EC] hover:text-[#DB691C]"
              >
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="mt-7 space-y-6">
              {formations.map((formation) => (
                <div key={formation.name}>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <p className="text-xs font-semibold leading-5 text-[#582E23]">
                      {formation.name}
                    </p>

                    <p className="shrink-0 rounded-md bg-[#582E23]/5 px-2 py-1 text-xs font-bold text-[#582E23]">
                      {formation.count}
                    </p>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#F0EDE6]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#582E23] to-[#DB691C] transition-all duration-500"
                      style={{ width: `${formation.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[#DB691C]/20 bg-[#F47927]/5 p-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DB691C]/10 text-[#DB691C]">
                  <TrendingUp size={17} />
                </div>

                <p className="text-xs font-bold text-[#582E23]">
                  Aperçu des candidatures
                </p>
              </div>

              <p className="mt-3 text-xs leading-5 text-gray-600">
                La Cuisine & Pâtisserie est actuellement la formation qui reçoit
                le plus de demandes dans ces données de démonstration.
              </p>
            </div>
          </div>
        </section>

        {/* PIED DE PAGE */}

        <footer className="mt-8 border-t border-[#E8E1DA] py-5 text-center sm:mt-10">
          <p className="text-[10px] leading-5 text-gray-400 sm:text-[11px]">
            © 2026 Centre de Formation WARADY. Tous droits réservés.
          </p>
        </footer>
      </div>
    </div>
  );
}
