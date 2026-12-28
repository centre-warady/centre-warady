"use server";

import { redirect } from "next/navigation";
import { verifyAdminCredentials } from "@/lib/auth/dal";
import { createSession } from "@/lib/auth/session";

export type LoginState = {
  error?: string;
};

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return { error: "Veuillez remplir tous les champs." };
  }

  const admin = await verifyAdminCredentials(email, password);

  if (!admin) {
    return { error: "Adresse e-mail ou mot de passe incorrect." };
  }

  await createSession(admin.id, admin.role);

  redirect("/admin");
}
