import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";

export async function GET() {
  try {
    const prisma = getPrisma();
    const formations = await prisma.formation.count();

    return NextResponse.json({
      success: true,
      message: "Connexion PostgreSQL et Prisma réussie !",
      formations,
    });
  } catch (error) {
    console.error("Erreur Prisma :", error);

    return NextResponse.json(
      {
        success: false,
        message: "Erreur de connexion à la base de données",
      },
      { status: 500 },
    );
  }
}
