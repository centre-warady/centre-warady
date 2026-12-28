import "dotenv/config";
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

async function main() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL est absente.");
  }

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  const terminal = createInterface({ input, output });

  try {
    const nom = (await terminal.question("Nom de l'administrateur : ")).trim();
    const email = (await terminal.question("Adresse e-mail : "))
      .trim()
      .toLowerCase();
    const password = await terminal.question("Mot de passe : ");

    if (!nom || !email || password.length < 12) {
      throw new Error(
        "Informations invalides. Mot de passe : 12 caractères minimum.",
      );
    }

    const existingAdmin = await prisma.admin.findUnique({
      where: { email },
    });

    if (existingAdmin) {
      throw new Error("Cette adresse e-mail possède déjà un compte.");
    }

    const motDePasse = await bcrypt.hash(password, 12);

    const admin = await prisma.admin.create({
      data: {
        nom,
        email,
        motDePasse,
        role: "SUPER_ADMIN",
      },
      select: {
        id: true,
        nom: true,
        email: true,
        role: true,
      },
    });

    console.log("\nCompte administrateur créé avec succès !");
    console.log(admin);
  } finally {
    terminal.close();
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Erreur :", error.message);
  process.exitCode = 1;
});
