
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";

const advantages = [
  {
    icon: BookOpen,
    title: "Une formation pratique",
    description:
      "Un apprentissage qui associe les connaissances théoriques aux exercices pratiques.",
  },
  {
    icon: Users,
    title: "Un encadrement pédagogique",
    description:
      "Un accompagnement tout au long du parcours de formation.",
  },
  {
    icon: ShieldCheck,
    title: "Une préparation professionnelle",
    description:
      "Une approche orientée vers les réalités et les exigences des métiers.",
  },
];

const steps = [
  {
    number: "01",
    title: "Prendre contact",
    description:
      "Échangez avec notre équipe pour obtenir les informations sur les formations et les modalités d'admission.",
  },
  {
    number: "02",
    title: "Se renseigner sur son dossier",
    description:
      "Demandez la liste des pièces à fournir et les conditions correspondant à la filière choisie.",
  },
  {
    number: "03",
    title: "Effectuer sa démarche",
    description:
      "Suivez les indications communiquées par le service des admissions pour constituer votre dossier.",
  },
  {
    number: "04",
    title: "Obtenir une réponse",
    description:
      "Restez en contact avec le Centre pour connaître la suite donnée à votre demande.",
  },
];

const tracks = [
  "Cuisine & Pâtisserie",
  "Réception & Hébergement",
  "Bar & Restaurant",
];

const faqs = [
  {
    question: "Quelles formations sont proposées par le Centre WARADY ?",
    answer:
      "Le Centre WARADY propose trois domaines de formation : Cuisine & Pâtisserie, Réception & Hébergement et Bar & Restaurant.",
  },
  {
    question: "Comment connaître les conditions d'admission ?",
    answer:
      "Les conditions peuvent dépendre de la formation et de la session. Contactez le service des admissions pour obtenir les informations actualisées.",
  },
  {
    question: "Quels documents dois-je fournir ?",
    answer:
      "La liste exacte des documents doit être confirmée auprès du service des admissions avant la constitution de votre dossier.",
  },
  {
    question: "Comment obtenir des informations sur les frais de formation ?",
    answer:
      "Vous pouvez contacter directement le Centre WARADY par téléphone ou par e-mail afin d'obtenir les tarifs et les modalités applicables à la session souhaitée.",
  },
  {
    question: "Puis-je obtenir des renseignements avant de m'inscrire ?",
    answer:
      "Oui. Vous pouvez prendre contact avec notre équipe pour poser vos questions et mieux comprendre les formations proposées.",
  },
];

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    formation: "",
    message: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedMessage(true);
  }

  return (
    <main className="overflow-hidden bg-white text-[#1A1A1A]">
      {/* HERO */}
      <section className="relative bg-white">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#F29D38]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] bg-[#F4F4F4] px-4 py-2 text-sm font-semibold text-[#582E23]">
              <GraduationCap size={17} />
              Rejoignez le Centre WARADY
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-[#582E23] sm:text-5xl lg:text-6xl">
              Votre avenir professionnel commence ici.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Faites le premier pas vers votre projet professionnel.
              Découvrez nos formations dans les métiers de l&apos;hôtellerie,
              de la restauration et des services.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#preinscription"
                className="inline-flex items-center gap-3 rounded-full bg-[#DB691C] px-7 py-4 font-bold text-white transition hover:bg-[#B4520F]"
              >
                Demander une préinscription
                <ArrowRight size={19} />
              </a>

              <a
                href="#etapes"
                className="inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] px-7 py-4 font-bold text-[#582E23] transition hover:bg-[#F4F4F4]"
              >
                Découvrir les étapes
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#DB691C]" />
                Formations professionnelles
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#DB691C]" />
                Accompagnement pédagogique
              </div>
            </div>
          </div>

          {/* HERO IMAGE : POSITIONNEMENT CORRIGÉ */}
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -right-5 -top-5 h-full w-full rounded-[30px] bg-[#F47927]/15" />

            <div className="relative h-[380px] overflow-hidden rounded-[30px] shadow-[0_18px_50px_rgba(88,46,35,0.15)] sm:h-[480px]">
              <Image
                src="/images/hero-warady.webp"
                alt="Présentation du Centre WARADY"
                fill
                priority
                className="object-cover object-[center_35%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-6 left-5 z-10 max-w-[260px] rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(88,46,35,0.15)] sm:left-[-25px]">
              <p className="text-sm font-semibold text-[#DB691C]">
                Centre WARADY
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#582E23]">
                Former aujourd&apos;hui, réussir demain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="bg-[#F4F4F4] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#DB691C]">
              Pourquoi nous rejoindre ?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#582E23] sm:text-4xl">
              Construisez vos compétences avec méthode
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Le Centre WARADY vous accompagne dans la découverte et
              l&apos;apprentissage des métiers de l&apos;hôtellerie et de la restauration.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-[#EBE1DC] bg-white p-8 shadow-[0_8px_24px_rgba(88,46,35,0.08)] transition hover:-translate-y-1"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DB691C]/10 text-[#DB691C]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#582E23]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FILIÈRES */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#DB691C]">
                Nos domaines de formation
              </span>

              <h2 className="mt-4 max-w-2xl text-3xl font-extrabold text-[#582E23] sm:text-4xl">
                Choisissez votre orientation professionnelle
              </h2>
            </div>

            <Link
              href="/formations"
              className="inline-flex items-center gap-2 font-bold text-[#DB691C] transition hover:text-[#B4520F]"
            >
              Voir toutes les formations
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <article className="group overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)]">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src="/images/cuisine-patisserie.webp"
                  alt="Formation en cuisine et pâtisserie"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-extrabold text-[#582E23]">
                  Cuisine & Pâtisserie
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Développez vos compétences dans la préparation culinaire
                  et les techniques de pâtisserie.
                </p>

                <Link
                  href="/formations"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#DB691C]"
                >
                  En savoir plus
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>

            <article className="group overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)]">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src="/images/reception-hebergement.webp"
                  alt="Formation en réception et hébergement"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-extrabold text-[#582E23]">
                  Réception & Hébergement
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Découvrez les compétences liées à l&apos;accueil, à la réception
                  et aux services d&apos;hébergement.
                </p>

                <Link
                  href="/formations"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#DB691C]"
                >
                  En savoir plus
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>

            <article className="group overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)]">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src="/images/restaurant-bar.webp"
                  alt="Formation en bar et restaurant"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-7">
                <h3 className="text-xl font-extrabold text-[#582E23]">
                  Bar & Restaurant
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Apprenez les fondamentaux des métiers du service
                  et de la restauration.
                </p>

                <Link
                  href="/formations"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-[#DB691C]"
                >
                  En savoir plus
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ÉTAPES */}
      <section id="etapes" className="bg-[#582E23] px-6 py-20 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#F9A66B]">
              Votre parcours d&apos;admission
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Comment rejoindre le Centre WARADY ?
            </h2>

            <p className="mt-5 leading-8 text-white/75">
              Voici les principales démarches pour commencer votre parcours.
              Les modalités définitives sont communiquées par le service des admissions.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-white/15 bg-white/5 p-7"
              >
                <span className="text-4xl font-extrabold text-[#F47927]">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 leading-7 text-white/70">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOSSIER ET CONDITIONS */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article className="overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)]">
            <div className="relative h-64">
              <Image
                src="/images/diploma-grad.webp"
                alt="Préparation d'un dossier de formation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/80 to-transparent" />

              <div className="absolute bottom-6 left-7 flex items-center gap-3 text-white">
                <FileText size={27} />
                <h2 className="text-2xl font-extrabold">
                  Votre dossier d&apos;admission
                </h2>
              </div>
            </div>

            <div className="p-8">
              <p className="leading-8 text-gray-600">
                Les pièces à fournir peuvent varier selon la formation
                et les modalités de la session.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F4F4F4] p-5">
                <p className="font-bold text-[#582E23]">
                  Avant de constituer votre dossier :
                </p>

                <p className="mt-2 leading-7 text-gray-600">
                  Contactez le service des admissions pour obtenir la liste
                  officielle des documents demandés.
                </p>
              </div>

              <a
                href="tel:+23566326442"
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#DB691C]"
              >
                Demander la liste des documents
                <ArrowRight size={18} />
              </a>
            </div>
          </article>

          <article className="rounded-3xl border border-[#EBE1DC] bg-[#F4F4F4] p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DB691C]/10 text-[#DB691C]">
              <GraduationCap size={29} />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold text-[#582E23]">
              Conditions d&apos;admission
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Les conditions d&apos;accès, le niveau requis et les modalités
              d&apos;inscription doivent être confirmés auprès de notre équipe.
              Nous vous invitons à prendre contact avant de préparer votre dossier.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl bg-white p-5">
                <CheckCircle2 className="mt-1 shrink-0 text-[#DB691C]" size={20} />
                <p className="leading-7 text-gray-600">
                  Choisir le domaine de formation qui correspond à votre projet.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-white p-5">
                <Clock3 className="mt-1 shrink-0 text-[#DB691C]" size={20} />
                <p className="leading-7 text-gray-600">
                  Se renseigner sur les prochaines sessions et leurs modalités.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-white p-5">
                <Phone className="mt-1 shrink-0 text-[#DB691C]" size={20} />
                <p className="leading-7 text-gray-600">
                  Échanger avec le service des admissions avant toute inscription.
                </p>
              </div>
            </div>

            <a
              href="tel:+23566326442"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#582E23] px-7 py-4 font-bold text-white transition hover:bg-[#DB691C]"
            >
              Contacter le Centre
              <ArrowRight size={18} />
            </a>
          </article>
        </div>
      </section>

      {/* PRÉINSCRIPTION */}
      <section
        id="preinscription"
        className="bg-[#F4F4F4] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#DB691C]">
              Première démarche
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#582E23] sm:text-4xl">
              Parlons de votre projet de formation.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Remplissez ce formulaire pour préparer votre demande
              de renseignements. Notre équipe pourra vous orienter
              vers la formation correspondant à votre projet.
            </p>

            <div className="relative mt-9 h-64 overflow-hidden rounded-3xl">
              <Image
                src="/images/support-advisor.webp"
                alt="Accompagnement et renseignements au Centre WARADY"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB691C]/10 text-[#DB691C]">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="font-bold text-[#582E23]">Téléphone</p>
                  <a
                    href="tel:+23566326442"
                    className="mt-1 block text-gray-600 hover:text-[#DB691C]"
                  >
                    +235 66 32 64 42
                  </a>
                  <a
                    href="tel:+23591719798"
                    className="mt-1 block text-gray-600 hover:text-[#DB691C]"
                  >
                    +235 91 71 97 98
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB691C]/10 text-[#DB691C]">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="font-bold text-[#582E23]">E-mail</p>
                  <a
                    href="mailto:warady2020@gmail.com"
                    className="mt-1 text-gray-600 hover:text-[#DB691C]"
                  >
                    warady2020@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DB691C]/10 text-[#DB691C]">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="font-bold text-[#582E23]">Localisation</p>
                  <p className="mt-1 leading-7 text-gray-600">
                    Chagoua, près de l&apos;axe Francophonie,
                    N&apos;Djaména – Tchad.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EBE1DC] bg-white p-7 shadow-[0_8px_24px_rgba(88,46,35,0.08)] sm:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-extrabold text-[#582E23]">
                Demande de renseignements
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Renseignez les informations ci-dessous.
              </p>
            </div>

            {submittedMessage ? (
              <div className="rounded-2xl border border-[#DB691C]/20 bg-[#DB691C]/5 p-6">
                <CheckCircle2 size={35} className="text-[#DB691C]" />

                <h4 className="mt-4 text-xl font-extrabold text-[#582E23]">
                  Votre formulaire est prêt.
                </h4>

                <p className="mt-3 leading-7 text-gray-600">
                  Cette démonstration n&apos;envoie pas encore vos informations
                  au Centre WARADY. Pour finaliser votre demande, contactez
                  directement notre équipe par téléphone ou par e-mail.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="tel:+23566326442"
                    className="rounded-full bg-[#DB691C] px-5 py-3 font-bold text-white transition hover:bg-[#B4520F]"
                  >
                    Appeler le Centre
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(false)}
                    className="rounded-full border border-[#EBE1DC] px-5 py-3 font-bold text-[#582E23] transition hover:bg-[#F4F4F4]"
                  >
                    Modifier le formulaire
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-bold text-[#582E23]"
                  >
                    Nom et prénom *
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        fullName: event.target.value,
                      })
                    }
                    placeholder="Votre nom complet"
                    className="w-full rounded-xl border border-[#EBE1DC] bg-white px-5 py-4 outline-none transition focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-bold text-[#582E23]"
                    >
                      Téléphone *
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          phone: event.target.value,
                        })
                      }
                      placeholder="+235 ..."
                      className="w-full rounded-xl border border-[#EBE1DC] px-5 py-4 outline-none transition focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-[#582E23]"
                    >
                      Adresse e-mail
                    </label>

                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          email: event.target.value,
                        })
                      }
                      placeholder="exemple@email.com"
                      className="w-full rounded-xl border border-[#EBE1DC] px-5 py-4 outline-none transition focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="formation"
                    className="mb-2 block text-sm font-bold text-[#582E23]"
                  >
                    Formation souhaitée *
                  </label>

                  <select
                    id="formation"
                    required
                    value={formData.formation}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        formation: event.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-[#EBE1DC] bg-white px-5 py-4 outline-none transition focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10"
                  >
                    <option value="">Choisir une formation</option>

                    {tracks.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-bold text-[#582E23]"
                  >
                    Votre message
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        message: event.target.value,
                      })
                    }
                    placeholder="Présentez brièvement votre projet ou vos questions..."
                    className="w-full resize-none rounded-xl border border-[#EBE1DC] px-5 py-4 outline-none transition focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#DB691C] px-7 py-4 font-bold text-white transition hover:bg-[#B4520F]"
                >
                  Préparer ma demande
                  <Send size={18} />
                </button>

                <p className="text-center text-xs leading-6 text-gray-500">
                  Les informations saisies ne sont pas encore transmises
                  au Centre par ce formulaire.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#DB691C]">
              Besoin d&apos;aide ?
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#582E23] sm:text-4xl">
              Questions fréquentes
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Retrouvez ici les réponses aux questions les plus courantes
              concernant les démarches d&apos;admission.
            </p>

            <div className="mt-8 rounded-3xl bg-[#F4F4F4] p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DB691C]/10 text-[#DB691C]">
                <Headphones size={24} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-[#582E23]">
                Vous avez une autre question ?
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Notre équipe est disponible pour vous renseigner.
              </p>

              <a
                href="tel:+23566326442"
                className="mt-6 inline-flex items-center gap-2 font-bold text-[#DB691C]"
              >
                Nous contacter
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#EBE1DC] bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left"
                >
                  <span className="font-bold text-[#582E23]">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-[#DB691C] transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-[#EBE1DC] px-6 pb-6 pt-4">
                    <p className="leading-8 text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[30px] bg-[#582E23] px-8 py-12 text-center text-white sm:px-12 lg:flex-row lg:text-left">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F9A66B]">
              Centre WARADY
            </p>

            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Prêt à construire votre avenir professionnel ?
            </h2>

            <p className="mt-3 leading-7 text-white/75">
              Prenez contact avec notre équipe pour obtenir des renseignements.
            </p>
          </div>

          <a
            href="tel:+23566326442"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#DB691C] px-7 py-4 font-bold text-white transition hover:bg-[#F47927]"
          >
            Contacter le Centre
            <ArrowRight size={19} />
          </a>
        </div>
      </section>
    </main>
  );
}
