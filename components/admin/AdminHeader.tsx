"use client";

import { Menu, Search, Bell, ChevronDown } from "lucide-react";

type AdminHeaderProps = {
  title: string;
  onMenuClick: () => void;
};

export default function AdminHeader({ title, onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#E8E1DA] bg-white/95 px-3 backdrop-blur-md sm:h-[76px] sm:px-7 lg:px-9">
      {/* TITRE ET MENU */}

      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
          className="shrink-0 rounded-xl p-2 text-[#582E23] transition-colors hover:bg-[#DB691C]/10 hover:text-[#DB691C] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <p className="hidden text-[10px] font-medium text-gray-400 sm:block">
            Administration <span className="text-[#DB691C]">/</span>
          </p>

          <h2 className="truncate text-sm font-bold text-[#582E23] sm:mt-1 sm:text-lg">
            {title}
          </h2>
        </div>
      </div>

      {/* ACTIONS */}

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        {/* RECHERCHE */}

        <div className="hidden items-center gap-2 rounded-xl border border-[#E8E1DA] bg-[#FAFAF8] px-3 py-2.5 transition-colors focus-within:border-[#DB691C] focus-within:bg-white md:flex">
          <Search size={17} className="text-[#DB691C]" />

          <input
            type="search"
            placeholder="Rechercher..."
            aria-label="Rechercher dans l'administration"
            className="w-36 bg-transparent text-xs text-[#582E23] outline-none placeholder:text-gray-400 lg:w-48"
          />

          <span className="rounded border border-[#E8E1DA] px-1.5 py-0.5 text-[9px] text-gray-400">
            /
          </span>
        </div>

        {/* NOTIFICATIONS */}

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-[#E8E1DA] bg-white p-2 text-[#582E23] transition-colors hover:border-[#DB691C]/40 hover:bg-[#DB691C]/5 sm:p-2.5"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#DB691C]" />
        </button>

        {/* SÉPARATEUR */}

        <div className="hidden h-9 w-px bg-[#E8E1DA] sm:block" />

        {/* PROFIL ADMINISTRATEUR */}

        <button
          type="button"
          aria-label="Profil administrateur"
          className="flex items-center gap-2 rounded-xl p-1 transition-colors hover:bg-[#F4F4F4] sm:gap-2.5 sm:px-2 sm:py-1.5"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#582E23] text-xs font-bold text-white ring-2 ring-[#DB691C]/20 sm:h-10 sm:w-10">
            AD
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold text-[#582E23]">Administrateur</p>

            <p className="mt-0.5 text-[10px] text-gray-400">Responsable</p>
          </div>

          <ChevronDown size={15} className="hidden text-[#DB691C] sm:block" />
        </button>
      </div>
    </header>
  );
}
