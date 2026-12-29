import "server-only";

import { getPrisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";

export async function verifyAdminCredentials(email: string, password: string) {
  const prisma = getPrisma();

  const admin = await prisma.admin.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!admin || !admin.actif) {
    return null;
  }

  const { compare } = await import("bcryptjs");

  const passwordIsValid = await compare(password, admin.motDePasse);

  if (!passwordIsValid) {
    return null;
  }

  return {
    id: admin.id,
    nom: admin.nom,
    email: admin.email,
    role: admin.role,
  };
}

export async function getCurrentAdmin() {
  return getSession();
}
