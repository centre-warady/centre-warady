
"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  User,
  List,
  MessageSquare,
  Send,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Share2,
} from "lucide-react";

export default function ContactPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const [isMapOpenMobile, setIsMapOpenMobile] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const faqItems = [
    {
      question: "Comment s'inscrire au Centre WARADY ?",
      answer:
        "Vous pouvez remplir le formulaire de préinscription en ligne, nous contacter via le formulaire ci-dessus, sur WhatsApp au +235 66 32 64 42 ou vous rendre directement au centre sur l'Avenue du 10 octobre.",
    },
    {
      question: "Quelles sont les conditions d'admission ?",
      answer:
        "Les conditions varient selon la filière choisie. Un dossier composé d'une pièce d'identité, des derniers relevés de notes ou diplômes et d'une fiche de renseignement est généralement demandé.",
    },
    {
      question: "Quels sont les débouchés après la formation ?",
      answer:
        "Nos formations professionnelles sont conçues en adéquation avec les besoins du marché du travail tchadien et sous-régional, favorisant l'insertion directe en entreprise ou l'entrepreneuriat.",
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFormMessage(
      "Votre message a bien été pris en compte. Notre équipe vous répondra dans les plus brefs délais."
    );
  };

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-gray-800">

      {/* ================= SECTION HERO ================= */}
      <section className="relative isolate overflow-hidden bg-[#0B4F32]">

        {/* Image de fond */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/centre-warady.jpeg')",
          }}
        />

        {/* Dégradé vert */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B4F32]/95 via-[#0B4F32]/80 to-[#0B4F32]/30" />

        {/* Contenu Hero */}
        <div className="relative mx-auto flex min-h-[260px] max-w-7xl items-center px-6 py-12 md:min-h-[340px] md:px-12">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Contactez<span className="text-[#F4C430]">-nous</span>
            </h1>

            <p className="mt-4 text-base italic leading-relaxed text-white/95 md:text-xl">
              Nous sommes à votre écoute
              <br />
              pour répondre à toutes vos questions.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTENU PRINCIPAL ================= */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">

          {/* ================= COLONNE 1 : COORDONNÉES ================= */}
          <div className="space-y-6 lg:col-span-3">

            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-6 flex items-center gap-3 text-lg font-bold text-[#0B4F32]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B4F32] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                Nos coordonnées
              </h2>

              <div className="space-y-5 text-sm">

                {/* Adresse */}
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F32]" />

                  <div>
                    <h3 className="font-bold text-gray-900">Adresse</h3>

                    <p className="mt-0.5 leading-relaxed text-gray-600">
                      Avenue du 10 octobre
                      <br />
                      N'Djaména, Tchad
                    </p>
                  </div>
                </div>

                {/* Téléphone */}
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F32]" />

                  <div>
                    <h3 className="font-bold text-gray-900">Téléphone</h3>

                    <a
                      href="tel:+23566326442"
                      className="mt-0.5 block leading-relaxed text-gray-600 hover:text-[#0B4F32]"
                    >
                      +235 66 32 64 42
                    </a>
                  </div>
                </div>

                {/* E-mail */}
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F32]" />

                  <div>
                    <h3 className="font-bold text-gray-900">E-mail</h3>

                    <a
                      href="mailto:warady2020@gmail.com"
                      className="mt-0.5 block break-all text-gray-600 hover:text-[#0B4F32]"
                    >
                      warady2020@gmail.com
                    </a>
                  </div>
                </div>

                <hr className="border-gray-100" />

                {/* Horaires */}
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F32]" />

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Horaires d'ouverture
                    </h3>

                    <p className="mt-1 leading-relaxed text-gray-600">
                      Lundi - Vendredi : 7h30 - 17h30
                      <br />
                      Samedi : 8h00 - 12h00
                    </p>
                  </div>
                </div>

                <hr className="border-gray-100" />

                {/* Réseaux sociaux */}
                <div>
                  <div className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                    <Share2 className="h-4 w-4 text-[#0B4F32]" />
                    <span>Suivez-nous</span>
                  </div>

                  <div className="flex items-center gap-3">

                    {/* Facebook */}
                    <a
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook Warady"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:opacity-90"
                    >
                      <span className="text-sm font-bold">f</span>
                    </a>

                    {/* YouTube */}
                    <a
                      href="#youtube"
                      aria-label="YouTube"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF0000] text-white transition hover:opacity-90"
                    >
                      <span className="text-xs">▶</span>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href="#linkedin"
                      aria-label="LinkedIn"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A66C2] text-white transition hover:opacity-90"
                    >
                      <span className="text-xs font-bold">in</span>
                    </a>

                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/23566326442"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp Warady"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:opacity-90"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>

                  </div>
                </div>
              </div>
            </div>

            {/* Photo du bâtiment */}
            <div className="hidden overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm lg:block">
              <img
                src="/images/batiment-warady.jpeg"
                alt="Bâtiment du Centre WARADY"
                className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

          </div>

          {/* ================= COLONNE 2 : FORMULAIRE ET FAQ ================= */}
          <div className="space-y-6 lg:col-span-6">

            {/* Formulaire */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="flex items-center gap-2.5 text-lg font-bold text-[#0B4F32]">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0B4F32] text-white">
                  <Mail className="h-4 w-4" />
                </span>
                Envoyez-nous un message
              </h2>

              <p className="mt-1.5 text-xs text-gray-600 md:text-sm">
                Remplissez le formulaire ci-dessous, nous vous répondrons dans les
                plus brefs délais.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2"
              >

                {/* Nom */}
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="nom"
                    placeholder="Nom complet *"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                {/* E-mail */}
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Adresse e-mail *"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                {/* Téléphone */}
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <input
                    type="tel"
                    name="telephone"
                    placeholder="Téléphone *"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                {/* Sujet */}
                <div className="relative">
                  <List className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                  <select
                    name="sujet"
                    required
                    defaultValue=""
                    className="w-full appearance-none rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-8 text-sm text-gray-700 outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  >
                    <option value="" disabled>
                      Sujet *
                    </option>

                    <option value="renseignements">
                      Renseignements généraux
                    </option>

                    <option value="formations">
                      Informations sur les formations
                    </option>

                    <option value="admissions">
                      Admissions et inscriptions
                    </option>

                    <option value="stages">
                      Stages et partenariats
                    </option>

                    <option value="autre">
                      Autre demande
                    </option>
                  </select>

                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                </div>

                {/* Message */}
                <div className="relative md:col-span-2">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />

                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Votre message *"
                    required
                    className="w-full resize-y rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                {/* Bouton */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B4F32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#083B25] md:col-span-2"
                >
                  <Send className="h-4 w-4" />
                  Envoyer mon message
                </button>

                {/* Confirmation */}
                {formMessage && (
                  <p className="rounded-lg bg-green-50 p-3 text-center text-xs font-medium text-[#0B4F32] md:col-span-2">
                    {formMessage}
                  </p>
                )}

              </form>
            </div>

            {/* Questions fréquentes */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

              <div className="mb-4 flex items-center justify-between gap-2">

                <h2 className="flex items-center gap-2 text-base font-bold text-[#0B4F32] md:text-lg">
                  <HelpCircle className="h-5 w-5 fill-[#0B4F32] text-white" />
                  Questions fréquentes
                </h2>

                <a
                  href="/faq"
                  className="hidden items-center gap-1 text-xs font-semibold text-[#0B4F32] hover:underline sm:flex"
                >
                  Voir toutes les questions
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

              </div>

              <div className="space-y-2.5">

                {faqItems.map((item, index) => {
                  const isOpen = openQuestion === index;

                  return (
                    <div
                      key={index}
                      className="overflow-hidden rounded-lg border border-[#EDE6D6] bg-[#FAF6EC]"
                    >

                      <button
                        type="button"
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : index)
                        }
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-gray-800 transition hover:bg-[#F3ECDC] md:text-sm"
                      >
                        <span>{item.question}</span>

                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-gray-600" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-gray-600" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#EDE6D6] bg-white px-4 py-3 text-xs leading-relaxed text-gray-600 md:text-sm">
                          {item.answer}
                        </div>
                      )}

                    </div>
                  );
                })}

              </div>
            </div>

          </div>

          {/* ================= COLONNE 3 : LOCALISATION ================= */}
          <div className="lg:col-span-3">

            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

              <button
                type="button"
                onClick={() => setIsMapOpenMobile(!isMapOpenMobile)}
                className="flex w-full items-center justify-between text-left lg:cursor-default"
              >

                <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B4F32]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B4F32] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  Notre localisation
                </h2>

                <span className="lg:hidden">
                  {isMapOpenMobile ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </span>

              </button>

              <div
                className={`mt-4 ${
                  isMapOpenMobile ? "block" : "hidden"
                } lg:block`}
              >

                <div className="relative h-64 w-full overflow-hidden rounded-lg border border-gray-200">

                  <iframe
                    title="Localisation Centre WARADY - Avenue du 10 octobre, N'Djaména"
                    src="https://www.google.com/maps?q=Avenue+du+10+octobre,+N'Djamena,+Tchad&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Avenue+du+10+octobre+N'Djamena+Tchad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B4F32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#083B25]"
                >
                  Voir sur Google Maps
                  <ArrowRight className="h-4 w-4" />
                </a>

              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
