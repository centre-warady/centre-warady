"use client";

import { Menu, Search, Bell, ChevronDown } from "lucide-react";

type AdminHeaderProps = {
  title: string;
  onMenuClick: () => void;
};

export default function AdminHeader({ title, onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EAE6DC] bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
          className="rounded-lg p-2 text-[#073B2E] transition-colors hover:bg-[#F8F5EC] lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <p className="text-xs text-gray-400">Administration /</p>
          <h2 className="text-base font-bold text-[#073B2E] sm:text-lg">
            {title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-2 rounded-xl border border-[#EAE6DC] bg-[#FAFAF8] px-3 py-2.5 md:flex">
          <Search size={17} className="text-gray-400" />

          <input
            type="search"
            placeholder="Rechercher..."
            aria-label="Rechercher dans l'administration"
            className="w-36 bg-transparent text-xs outline-none placeholder:text-gray-400 lg:w-48"
          />

          <span className="rounded border border-gray-200 px-1.5 py-0.5 text-[9px] text-gray-400">
            /
          </span>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-[#EAE6DC] p-2.5 text-gray-500 transition-colors hover:bg-[#F8F5EC]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        <div className="hidden h-9 w-px bg-[#EAE6DC] sm:block" />

        <button type="button" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B2E] text-xs font-bold text-white">
            AD
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold text-[#252A27]">Administrateur</p>
            <p className="mt-0.5 text-[10px] text-gray-400">Responsable</p>
          </div>

          <ChevronDown size={15} className="hidden text-gray-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
