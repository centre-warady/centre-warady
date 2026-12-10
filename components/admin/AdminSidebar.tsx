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
} from "lucide-react";

const navigation = [
  { label: "Tableau de bord", href: "/admin/dashboard", icon: LayoutDashboard },
  {
    label: "Candidatures",
    href: "/admin/candidatures",
    icon: ClipboardList,
    badge: "12",
  },
  { label: "Formations", href: "/admin/formations", icon: BookOpen },
  { label: "Formateurs", href: "/admin/formateurs", icon: GraduationCap },
  { label: "Actualités", href: "/admin/actualites", icon: Newspaper },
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
      {isOpen && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#073B2E] text-white transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-24 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide">WARADY</h1>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Centre de Formation
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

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
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#C6A15B] text-[#172B23]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} strokeWidth={1.8} />
                    {item.label}
                  </span>

                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-[#073B2E] text-white"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <p className="mb-4 mt-10 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
            Configuration
          </p>

          <Link
            href="/admin/parametres"
            onClick={onClose}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
              pathname === "/admin/parametres"
                ? "bg-[#C6A15B] text-[#172B23]"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Settings size={19} strokeWidth={1.8} />
            Paramètres
          </Link>
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C6A15B] text-sm font-bold text-[#073B2E]">
              AD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Administrateur</p>
              <p className="mt-0.5 truncate text-xs text-white/50">
                admin@warady.td
              </p>
            </div>
          </div>

          <Link
            href="/admin/login"
            className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Déconnexion
          </Link>
        </div>
      </aside>
    </>
  );
}
