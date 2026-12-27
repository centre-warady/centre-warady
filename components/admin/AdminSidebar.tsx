"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  GraduationCap,
  Newspaper,
  MessageSquare,
  Settings,
  LogOut,
  X,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    label: "Tableau de bord",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Candidatures",
    href: "/admin/candidatures",
    icon: ClipboardList,
    badge: "12",
  },
  {
    label: "Formations",
    href: "/admin/formations",
    icon: BookOpen,
  },
  {
    label: "Formateurs",
    href: "/admin/formateurs",
    icon: GraduationCap,
  },
  {
    label: "Actualités",
    href: "/admin/actualites",
    icon: Newspaper,
  },
  {
    label: "Messages",
    href: "/admin/messages",
    icon: MessageSquare,
    badge: "5",
  },
];

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#582E23] text-white shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="relative flex h-24 shrink-0 items-center justify-center border-b border-white/10 px-5">
          <Link
            href="/admin/dashboard"
            onClick={onClose}
            className="flex h-full w-full items-center justify-center rounded-lg transition-opacity hover:opacity-90"
          >
            <img
              src="/logos/logo-warady.svg"
              alt="Logo du Centre WARADY"
              className="max-h-[72px] max-w-[190px] object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
            Menu principal
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group relative flex items-center justify-between overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-white text-[#582E23] shadow-sm"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      size={19}
                      strokeWidth={active ? 2.2 : 1.8}
                      className={
                        active
                          ? "text-[#DB691C]"
                          : "text-white/60 transition-colors group-hover:text-[#F47927]"
                      }
                    />

                    {item.label}
                  </span>

                  <span className="flex items-center gap-2">
                    {item.badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-[#DB691C] text-white"
                            : "bg-white/10 text-white/70"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}

                    {active && (
                      <ChevronRight size={15} className="text-[#DB691C]" />
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Configuration */}
          <p className="mb-4 mt-10 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
            Gestion du centre
          </p>

          <Link
            href="/admin/parametres"
            onClick={onClose}
            className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
              pathname === "/admin/parametres"
                ? "bg-white text-[#582E23] shadow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-3">
              <Settings
                size={19}
                strokeWidth={1.8}
                className={
                  pathname === "/admin/parametres"
                    ? "text-[#DB691C]"
                    : "text-white/60 group-hover:text-[#F47927]"
                }
              />
              Paramètres
            </span>

            {pathname === "/admin/parametres" && (
              <ChevronRight size={15} className="text-[#DB691C]" />
            )}
          </Link>
        </div>

        {/* Profil administrateur */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927] text-sm font-bold text-white">
              AD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                Administrateur
              </p>

              <p className="mt-0.5 truncate text-xs text-white/50">
                admin@gmail.com
              </p>
            </div>

            <span className="h-2 w-2 shrink-0 rounded-full bg-[#F47927]" />
          </div>

          <Link
            href="/admin/login"
            className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-[#F47927]"
          >
            <LogOut size={18} strokeWidth={1.8} />
            Déconnexion
          </Link>
        </div>
      </aside>
    </>
  );
}
