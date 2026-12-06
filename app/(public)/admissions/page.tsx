"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Trophy,
  Users,
  Briefcase,
  TrendingUp,
  FileText,
  Check,
  FolderOpen,
  HelpCircle,
  Plus,
  Minus,
  ClipboardList,
  User,
  Phone,
  Mail,
  GraduationCap,
  MessageSquare,
  Send,
  Headphones,
  ArrowRight,
  Home,
} from "lucide-react";

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState("");

  const advantages = [
    {
      title: "Une formation de qualité",
      icon: Trophy,
    },
    {
      title: "Un encadrement professionnel",
      icon: Users,
    },
    {
      title: "Des stages en entreprise",
      icon: Briefcase,
    },
    {
      title: "Une meilleure insertion professionnelle",
      icon: TrendingUp,
    },
  ];

  const steps = [
    {
      number: "1",
      label: "Remplir le formulaire de préinscription",
    },
    {
      number: "2",
      label: "Soumettre votre dossier",
    },
    {
      number: "3",
      label: "Passer un entretien (si nécessaire)",
    },
    {
      number: "4",
      label: "Recevoir votre notification",
    },
  ];

  const documents = [
    "Copie d'acte de naissance",
    "Copie du dernier diplôme ou bulletin",
    "Photos d'identité récentes",
    "Pièce d'identité (CNI ou équivalent)",
  ];

  const conditions = [
    "Être titulaire d'un niveau minimum (à préciser selon la filière).",
    "Avoir un bon dossier scolaire.",
    "Motivation pour les métiers de l'hospitalité.",
  ];

  const faqs = [
    {
      question: "Quel est le niveau requis pour s'inscrire ?",
      answer:
        "Le niveau requis dépend de la filière choisie. Contactez notre service des admissions au +235 66 00 00 00 ou déposez votre dossier à Chagoua, 7e Arr., N'Djamena pour vérifier l'éligibilité de votre profil.",
    },
    {
      question: "Les formations sont-elles certifiantes ?",
      answer:
        "Oui, les parcours du Centre WARADY sont orientés vers l'acquisition de compétences pratiques reconnues et délivrent une attestation ou un certificat de fin de formation selon le programme suivi.",
    },
    {
      question: "Comment se déroule la sélection ?",
      answer:
        "Après réception de votre préinscription et de vos pièces justificatives, un entretien de motivation ou d'orientation peut être organisé afin de valider votre projet professionnel.",
    },
  ];

  const scrollToForm = () => {
    const el = document.getElementById("formulaire-preinscription");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePreinscription = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedMessage(
      "Votre demande de préinscription a bien été enregistrée. Nous vous contacterons prochainement."
    );
  };

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-gray-800">
      {/* ================= HERO ADMISSIONS ================= */}
      <section className="relative overflow-hidden bg-[#0B4F32]">
        {/* Liseré jaune-or oblique (Desktop) */}
        <div
          aria-hidden="true"
          style={{
            clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[63%] bg-[#F4C430] md:block lg:w-[60%]"
        />

        {/* Photo de l'équipe nette avec découpe oblique identique (Desktop) */}
        <div
          style={{
            clipPath: "polygon(11.3% 0, 100% 0, 100% 100%, 1.3% 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[63%] md:block lg:w-[60%]"
        >
          <img
            src="/images/hospitality-team.jpg"
            alt="Équipe en formation aux métiers de l'hospitalité - Centre WARADY"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Version Mobile : séparation oblique jaune-or + image nette à droite */}
        <div
          aria-hidden="true"
          style={{
            clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[44%] bg-[#F4C430] md:hidden"
        />
        <div
          style={{
            clipPath: "polygon(24.5% 0, 100% 0, 100% 100%, 2.5% 100%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[44%] md:hidden"
        >
          <img
            src="/images/hospitality-team.jpg"
            alt="Équipe en formation aux métiers de l'hospitalité - Centre WARADY"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Texte à gauche */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 md:px-10 lg:py-14">
          <div className="max-w-[58%] md:max-w-md lg:max-w-lg">
            {/* Fil d'Ariane */}
            <nav
              aria-label="Fil d'Ariane"
              className="mb-3 flex items-center gap-1.5 text-xs font-medium text-white/90"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#F4C430] hover:underline"
              >
                <Home className="h-3.5 w-3.5 text-[#F4C430]" />
                <span>Accueil</span>
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/60" />
              <span className="font-semibold text-white">Admissions</span>
            </nav>

            <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[42px]">
              Rejoignez le
              <br />
              <span className="text-[#F4C430]">Centre WARADY</span>
            </h1>

            <p className="mt-3 max-w-md text-xs italic leading-relaxed text-white/95 sm:text-base">
              Construisez votre avenir dans les métiers de l&apos;hospitalité
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4C430] px-4 py-2 text-xs font-bold text-[#083B25] shadow-sm transition hover:bg-[#e5b522] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Je préinscris maintenant
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTENU PRINCIPAL ================= */}
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* ---------- COLONNE GAUCHE (7/12) ---------- */}
          <div className="space-y-6 lg:col-span-7">
            {/* Pourquoi nous rejoindre ? */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 flex items-center gap-2.5 text-lg font-bold text-[#0B4F32]">
                <span className="text-xl text-[#0B4F32]">★</span>
                Pourquoi nous rejoindre ?
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                {advantages.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-lg bg-[#FAF9F6] p-3 md:flex-col md:bg-transparent md:p-1 md:text-center"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B4F32] text-white">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-semibold leading-snug text-gray-800">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Procédure d'inscription */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-5 flex items-center gap-2.5 text-lg font-bold text-[#0B4F32]">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0B4F32] text-white">
                  <FileText className="h-4 w-4" />
                </span>
                Procédure d&apos;inscription
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                {steps.map((step, idx) => (
                  <div
                    key={step.number}
                    className="relative flex items-start gap-3 md:flex-col md:items-center md:text-center"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B4F32] text-xs font-bold text-white">
                        {step.number}
                      </span>
                      {idx < steps.length - 1 && (
                        <ArrowRight className="hidden h-4 w-4 text-[#0B4F32]/60 md:block" />
                      )}
                    </div>
                    <p className="text-xs font-medium leading-snug text-gray-700 md:mt-2">
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents à fournir */}
            <div className="relative overflow-hidden rounded-xl border border-gray-100 bg-[#EEF4EE] p-6 shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[62%]">
                <img
                  src="/images/diploma-grad.jpg"
                  alt="Diplôme et chapeau de remise de diplôme"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#EEF4EE] via-[#EEF4EE]/80 to-transparent" />
              </div>

              <div className="relative z-10 max-w-md">
                <h2 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-[#0B4F32]">
                  <FolderOpen className="h-5 w-5 text-[#0B4F32]" />
                  Documents à fournir
                </h2>

                <ul className="space-y-3">
                  {documents.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 text-xs font-medium text-gray-800 sm:text-sm"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B4F32] text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Questions fréquentes */}
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#0B4F32]">
                <HelpCircle className="h-5 w-5 fill-[#0B4F32] text-white" />
                Questions fréquentes
              </h2>

              <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-[#FAF9F6]">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-gray-800 transition hover:bg-[#F2EFE8] sm:text-sm"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="inline-block h-2 w-2 rounded-sm border border-[#0B4F32] bg-white" />
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0 text-[#0B4F32]" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-[#0B4F32]" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="bg-white px-4 py-3 text-xs leading-relaxed text-gray-600 sm:text-sm">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ---------- COLONNE DROITE (5/12) ---------- */}
          <div className="space-y-6 lg:col-span-5">
            {/* Conditions d'admission */}
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
              <div className="bg-[#0B4F32] px-5 py-3.5 text-white">
                <h2 className="flex items-center gap-2.5 text-base font-bold">
                  <ClipboardList className="h-4 w-4 text-[#F4C430]" />
                  Conditions d&apos;admission
                </h2>
              </div>

              <ul className="space-y-3 p-5">
                {conditions.map((cond, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-700 sm:text-sm"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0B4F32] text-white">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Formulaire de préinscription */}
            <div
              id="formulaire-preinscription"
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <h2 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-[#0B4F32]">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-[#0B4F32] text-white">
                  <FileText className="h-4 w-4" />
                </span>
                Formulaire de préinscription
              </h2>

              <form onSubmit={handlePreinscription} className="space-y-3.5">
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

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <GraduationCap className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <select
                    name="filiere"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-8 text-sm text-gray-700 outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  >
                    <option value="" disabled>
                      Filière souhaitée *
                    </option>
                    <option value="arts-culinaires">
                      Arts culinaires &amp; Pâtisserie
                    </option>
                    <option value="hotellerie-restauration">
                      Hôtellerie &amp; Restauration
                    </option>
                    <option value="accueil-tourisme">
                      Accueil, Réception &amp; Tourisme
                    </option>
                    <option value="gestion-evenementielle">
                      Gestion hôtelière &amp; Événementiel
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                    <MessageSquare className="h-3.5 w-3.5 text-[#0B4F32]" />
                    Message (facultatif)
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Votre message..."
                    className="w-full resize-y rounded-lg border border-gray-200 bg-[#FAF9F6] p-3 text-sm outline-none transition focus:border-[#0B4F32] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B4F32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#083B25]"
                >
                  <Send className="h-4 w-4" />
                  Soumettre ma préinscription
                </button>

                {submittedMessage && (
                  <p className="rounded-lg bg-green-50 p-3 text-center text-xs font-medium text-[#0B4F32]">
                    {submittedMessage}
                  </p>
                )}
              </form>
            </div>

            {/* Besoin d'aide ? */}
            <div className="relative overflow-hidden rounded-xl border border-gray-100 bg-[#F3F5EC] p-5 shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[48%]">
                <img
                  src="/images/support-advisor.jpg"
                  alt="Conseillère d'orientation Centre WARADY"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F3F5EC] via-[#F3F5EC]/75 to-transparent" />
              </div>

              <div className="relative z-10 max-w-[62%] space-y-2.5">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0B4F32]">
                  <Headphones className="h-4 w-4 text-[#0B4F32]" />
                  Besoin d&apos;aide ?
                </h2>
                <p className="text-xs leading-relaxed text-gray-700">
                  Notre équipe est à votre écoute pour répondre à toutes vos
                  questions.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0B4F32] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#083B25]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}