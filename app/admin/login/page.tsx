"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "L'interface est prête. Le système d'authentification sera connecté lors du développement du backend.",
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F4F4] px-4 py-10 sm:px-6">
      {/* Éléments décoratifs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#DB691C]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#582E23]/10 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#E8E1DA] bg-white shadow-[0_20px_70px_rgba(88,46,35,0.12)] lg:grid-cols-2">
        {/* Partie gauche : présentation */}
        <section className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#582E23] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-[#F47927]/20" />
          <div className="absolute -bottom-12 -left-12 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative z-10">
            <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
              <Image
                src="/logos/logo-warady-second.svg"
                alt="Logo du Centre WARADY"
                width={100}
                height={100}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#F47927]">
              Centre de Formation
            </p>

            <h1 className="max-w-sm text-4xl font-bold leading-tight xl:text-5xl">
              Bienvenue dans votre espace d&apos;administration.
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              Gérez les activités du Centre WARADY, suivez les candidatures et
              participez au développement de la formation professionnelle.
            </p>
          </div>

          <div className="relative z-10">
            <div className="mb-5 h-px w-full bg-white/15" />

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                <ShieldCheck className="h-5 w-5 text-[#F47927]" />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Espace réservé à l&apos;administration
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Centre de Formation WARADY
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Partie droite : formulaire de connexion */}
        <section className="flex min-h-[650px] flex-col justify-center px-6 py-12 sm:px-12 lg:px-10 xl:px-14">
          {/* Logo mobile */}
          <div className="mb-10 flex flex-col items-center lg:hidden">
            <div className="mb-4 h-20 w-20 rounded-2xl bg-white p-2 shadow-sm">
              <Image
                src="/logos/logo-warady-second.svg"
                alt="Logo WARADY"
                width={100}
                height={100}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#582E23]">
              Centre de Formation WARADY
            </p>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="mb-8">
              <span className="inline-flex items-center rounded-full border border-[#DB691C]/15 bg-[#F47927]/10 px-4 py-2 text-xs font-bold text-[#DB691C]">
                ESPACE ADMINISTRATEUR
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#582E23]">
                Connexion
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Connectez-vous pour accéder à votre espace de gestion.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Adresse e-mail */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#582E23]"
                >
                  Adresse e-mail
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@warady.td"
                    autoComplete="username"
                    required
                    className="h-13 w-full rounded-xl border border-[#E8E1DA] bg-white pl-12 pr-4 text-sm text-[#582E23] outline-none transition-all placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-4 focus:ring-[#DB691C]/10"
                  />
                </div>
              </div>

              {/* Mot de passe */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#582E23]"
                >
                  Mot de passe
                </label>

                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Entrez votre mot de passe"
                    autoComplete="current-password"
                    required
                    className="h-13 w-full rounded-xl border border-[#E8E1DA] bg-white pl-12 pr-12 text-sm text-[#582E23] outline-none transition-all placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-4 focus:ring-[#DB691C]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#DB691C]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Options */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-[#DB691C]"
                  />
                  Se souvenir de moi
                </label>

                <Link
                  href="/admin/mot-de-passe-oublie"
                  className="text-sm font-semibold text-[#DB691C] transition-colors hover:text-[#582E23]"
                >
                  Mot de passe oublié ?
                </Link>
              </div>

              {/* Message informatif */}
              {message && (
                <div
                  role="status"
                  className="rounded-xl border border-[#DB691C]/20 bg-[#F47927]/10 p-3 text-sm leading-6 text-[#582E23]"
                >
                  {message}
                </div>
              )}

              {/* Bouton de connexion */}
              <button
                type="submit"
                className="group flex h-13 w-full items-center justify-center gap-3 rounded-xl bg-[#DB691C] px-5 text-sm font-bold text-white shadow-lg shadow-[#DB691C]/15 transition-all hover:-translate-y-0.5 hover:bg-[#F47927] hover:shadow-xl"
              >
                Se connecter
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-10 border-t border-[#EEE8E2] pt-6 text-center">
              <p className="text-xs leading-6 text-gray-400">
                Cet espace est réservé au personnel autorisé du Centre WARADY.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
