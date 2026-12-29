import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { getPrisma } from "@/lib/prisma";

function getEncodedKey() {
  const secretKey = process.env.AUTH_SECRET;

  if (!secretKey) {
    throw new Error("AUTH_SECRET est absente du fichier .env");
  }

  return new TextEncoder().encode(secretKey);
}

const COOKIE_NAME = "warady_session";
const SESSION_DURATION = 60 * 60 * 8; // 8 heures

type SessionPayload = {
  adminId: string;
  role: "SUPER_ADMIN" | "ADMIN";
};

export async function createSession(
  adminId: string,
  role: SessionPayload["role"],
) {
  const encodedKey = getEncodedKey();
  const expiresAt = new Date(Date.now() + SESSION_DURATION * 1000);

  const session = await new SignJWT({ adminId, role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(encodedKey);

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const encodedKey = getEncodedKey();
    const { payload } = await jwtVerify(token, encodedKey);

    if (
      typeof payload.adminId !== "string" ||
      (payload.role !== "ADMIN" && payload.role !== "SUPER_ADMIN")
    ) {
      return null;
    }

    const prisma = getPrisma();

    const admin = await prisma.admin.findUnique({
      where: { id: payload.adminId },
      select: {
        id: true,
        nom: true,
        email: true,
        role: true,
        actif: true,
      },
    });

    if (!admin || !admin.actif || admin.role !== payload.role) {
      return null;
    }

    return admin;
  } catch {
    return null;
  }
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
