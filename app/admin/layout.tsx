"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Tableau de bord",
  "/admin/candidatures": "Candidatures",
  "/admin/formations": "Formations",
  "/admin/formateurs": "Formateurs",
  "/admin/actualites": "Actualités",
  "/admin/messages": "Messages",
  "/admin/parametres": "Paramètres",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // La page de connexion conserve son propre design.
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // Récupération du titre de la page actuelle.
  const pageTitle = pageTitles[pathname] ?? "Administration";

  return (
    <div className="min-h-screen bg-[#F8F5EC]">
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[270px]">
        <AdminHeader
          title={pageTitle}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main>{children}</main>
      </div>
    </div>
  );
}
