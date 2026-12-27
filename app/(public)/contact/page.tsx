"use client";

import Image from "next/image";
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
  Building2,
  ExternalLink,
  LockKeyhole,
} from "lucide-react";

export default function ContactPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [isMapOpenMobile, setIsMapOpenMobile] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const faqItems = [
    {
      question: "Comment contacter le Centre WARADY ?",
      answer:
        "Vous pouvez nous appeler sur l'un de nos numéros de téléphone, nous écrire par e-mail ou nous envoyer un message WhatsApp. Vous pouvez également utiliser le formulaire de contact de cette page.",
    },
    {
      question: "Comment obtenir des informations sur les formations ?",
      answer:
        "Contactez notre équipe en précisant la formation qui vous intéresse. Nous pourrons vous renseigner sur les filières proposées, les modalités et les prochaines étapes.",
    },
    {
      question: "Comment procéder à une préinscription ?",
      answer:
        "Vous pouvez consulter notre page Admissions pour découvrir les informations relatives à la préinscription, puis contacter le Centre WARADY si vous avez besoin d'un accompagnement.",
    },
    {
      question: "Où se trouve le Centre WARADY ?",
      answer:
        "Le Centre WARADY se trouve à Chagoua, près de l'axe de la Francophonie, à N'Djaména au Tchad. Vous pouvez nous contacter avant votre déplacement pour obtenir des indications complémentaires.",
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const nom = String(formData.get("nom") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const telephone = String(formData.get("telephone") || "").trim();
    const sujet = String(formData.get("sujet") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const whatsappMessage = [
      "Bonjour Centre WARADY,",
      "",
      "Je souhaite vous contacter depuis votre site web.",
      "",
      `Nom complet : ${nom}`,
      `Adresse e-mail : ${email}`,
      `Téléphone : ${telephone}`,
      `Sujet : ${sujet}`,
      "",
      "Mon message :",
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/23566326442?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setFormMessage(
      "Votre message est prêt dans WhatsApp. Vérifiez son contenu puis confirmez l'envoi."
    );

    formElement.reset();
  };

  return (
    <main className="min-h-screen bg-white text-[#1A1A1A]">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-28 -top-32 -z-10 h-96 w-96 rounded-full bg-[#F29D38]/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-2 lg:gap-14 lg:px-12">
          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#DB691C]">
              <span className="h-0.5 w-8 bg-[#DB691C]" />
              RESTONS EN CONTACT
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#582E23] sm:text-5xl lg:text-6xl">
              Parlons de votre
              <span className="text-[#DB691C]"> avenir.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
              Une question sur nos formations, une demande de renseignement ou
              un projet de collaboration ? Le Centre WARADY est à votre écoute.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#formulaire-contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#DB691C] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#DB691C]/20 transition hover:-translate-y-0.5 hover:bg-[#B4520F]"
              >
                Nous écrire
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://wa.me/23566326442"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] bg-white px-6 py-3.5 text-sm font-bold text-[#582E23] transition hover:border-[#DB691C] hover:text-[#DB691C]"
              >
                WhatsApp
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href="https://www.facebook.com/waradys"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiter la page Facebook officielle du Centre WARADY"
                className="inline-flex items-center gap-2 rounded-full border border-[#EBE1DC] bg-white px-6 py-3.5 text-sm font-bold text-[#582E23] transition hover:-translate-y-0.5 hover:border-[#DB691C] hover:text-[#DB691C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
                </svg>
                Facebook
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#DB691C]" />
                Assistance téléphonique
              </span>

              <span className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#DB691C]" />
                Échange direct
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-3xl bg-[#F47927]/20" />

            <div className="relative overflow-hidden rounded-[28px] border border-[#EBE1DC] bg-[#F4F4F4] shadow-[0_16px_45px_rgba(88,46,35,0.13)]">
              <Image
                src="/images/centre-warady.webp"
                alt="Accueil et environnement du Centre WARADY"
                width={900}
                height={700}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[410px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#582E23]/55 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#DB691C]">
                  Centre WARADY
                </p>

                <p className="mt-1 text-lg font-extrabold text-[#582E23]">
                  Former aujourd’hui, réussir demain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <section className="bg-[#F4F4F4] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#DB691C]">
              À votre écoute
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#582E23] md:text-4xl">
              Comment pouvons-nous vous aider ?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Retrouvez nos coordonnées, envoyez-nous votre demande ou
              consultez les réponses aux questions les plus fréquentes.
            </p>
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-12">
            {/* COORDONNÉES */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-[#EBE1DC] bg-white p-6 shadow-[0_8px_24px_rgba(88,46,35,0.08)] md:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#582E23] text-white">
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#DB691C]">
                      Contact
                    </p>

                    <h2 className="text-xl font-extrabold text-[#582E23]">
                      Nos coordonnées
                    </h2>
                  </div>
                </div>

                <div className="mt-8 space-y-6">
                  {/* ADRESSE */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#582E23]">Adresse</h3>

                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        Chagoua, près de l&apos;axe de la Francophonie
                        <br />
                        N&apos;Djaména, Tchad
                      </p>
                    </div>
                  </div>

                  {/* TÉLÉPHONE */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                      <Phone className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#582E23]">Téléphone</h3>

                      <a
                        href="tel:+23566326442"
                        className="mt-1 block text-sm text-gray-600 transition hover:text-[#DB691C]"
                      >
                        +235 66 32 64 42
                      </a>

                      <a
                        href="tel:+23591719798"
                        className="mt-1 block text-sm text-gray-600 transition hover:text-[#DB691C]"
                      >
                        +235 91 71 97 98
                      </a>
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                      <Mail className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-[#582E23]">E-mail</h3>

                      <a
                        href="mailto:warady2020@gmail.com"
                        className="mt-1 block break-all text-sm text-gray-600 transition hover:text-[#DB691C]"
                      >
                        warady2020@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* HORAIRES */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47927]/10 text-[#DB691C]">
                      <Clock className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#582E23]">
                        Horaires d&apos;ouverture
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        Lundi – Vendredi : 7h30 – 17h30
                        <br />
                        Samedi : 8h00 – 12h00
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#EBE1DC] pt-6">
                  <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#582E23]">
                    <Share2 className="h-4 w-4 text-[#DB691C]" />
                    Contactez-nous directement
                  </div>

                  <a
                    href="https://wa.me/23566326442"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#B4520F]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Discuter sur WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href="https://www.facebook.com/waradys"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visiter la page Facebook officielle du Centre WARADY"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#EBE1DC] bg-white px-4 py-3 text-sm font-bold text-[#582E23] transition hover:border-[#DB691C] hover:text-[#DB691C]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
                    </svg>

                    Suivre le Centre sur Facebook
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* PHOTO DU CENTRE */}
              <div className="overflow-hidden rounded-3xl border border-[#EBE1DC] bg-white shadow-[0_8px_24px_rgba(88,46,35,0.08)]">
                <Image
                  src="/images/batiment-warady.webp"
                  alt="Bâtiment du Centre WARADY"
                  width={800}
                  height={500}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
                />

                <div className="p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#582E23]">
                    <Building2 className="h-4 w-4 text-[#DB691C]" />
                    Centre WARADY
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Un espace dédié à la formation professionnelle et au
                    développement des compétences.
                  </p>
                </div>
              </div>
            </div>

            {/* FORMULAIRE ET FAQ */}
            <div className="space-y-7 lg:col-span-8">
              {/* FORMULAIRE */}
              <div
                id="formulaire-contact"
                className="scroll-mt-24 rounded-3xl border border-[#EBE1DC] bg-white p-6 shadow-[0_8px_24px_rgba(88,46,35,0.08)] md:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#582E23] text-white">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#DB691C]">
                      Écrivez-nous
                    </p>

                    <h2 className="text-xl font-extrabold text-[#582E23] md:text-2xl">
                      Envoyez-nous un message
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-gray-600">
                  Remplissez les champs ci-dessous. Votre message sera préparé
                  dans WhatsApp afin que vous puissiez le vérifier et l&apos;envoyer.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2"
                >
                  {/* NOM */}
                  <div>
                    <label
                      htmlFor="contact-nom"
                      className="mb-2 block text-sm font-semibold text-[#582E23]"
                    >
                      Nom complet *
                    </label>

                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                      <input
                        id="contact-nom"
                        type="text"
                        name="nom"
                        placeholder="Votre nom complet"
                        autoComplete="name"
                        required
                        className="w-full rounded-xl border border-[#EBE1DC] bg-[#FAF9F8] py-3.5 pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-semibold text-[#582E23]"
                    >
                      Adresse e-mail *
                    </label>

                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        placeholder="exemple@email.com"
                        autoComplete="email"
                        required
                        className="w-full rounded-xl border border-[#EBE1DC] bg-[#FAF9F8] py-3.5 pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10"
                      />
                    </div>
                  </div>

                  {/* TÉLÉPHONE */}
                  <div>
                    <label
                      htmlFor="contact-telephone"
                      className="mb-2 block text-sm font-semibold text-[#582E23]"
                    >
                      Téléphone *
                    </label>

                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                      <input
                        id="contact-telephone"
                        type="tel"
                        name="telephone"
                        placeholder="+235 ..."
                        autoComplete="tel"
                        required
                        className="w-full rounded-xl border border-[#EBE1DC] bg-[#FAF9F8] py-3.5 pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10"
                      />
                    </div>
                  </div>

                  {/* SUJET */}
                  <div>
                    <label
                      htmlFor="contact-sujet"
                      className="mb-2 block text-sm font-semibold text-[#582E23]"
                    >
                      Sujet de votre demande *
                    </label>

                    <div className="relative">
                      <List className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                      <select
                        id="contact-sujet"
                        name="sujet"
                        required
                        defaultValue=""
                        className="w-full appearance-none rounded-xl border border-[#EBE1DC] bg-[#FAF9F8] py-3.5 pl-11 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10"
                      >
                        <option value="" disabled>
                          Choisissez un sujet
                        </option>

                        <option value="Renseignements généraux">
                          Renseignements généraux
                        </option>

                        <option value="Informations sur les formations">
                          Informations sur les formations
                        </option>

                        <option value="Admissions et préinscriptions">
                          Admissions et préinscriptions
                        </option>

                        <option value="Stages et partenariats">
                          Stages et partenariats
                        </option>

                        <option value="Autre demande">Autre demande</option>
                      </select>

                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    </div>
                  </div>

                  {/* MESSAGE */}
                  <div className="md:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-semibold text-[#582E23]"
                    >
                      Votre message *
                    </label>

                    <div className="relative">
                      <MessageSquare className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-gray-400" />

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="Expliquez-nous votre demande..."
                        required
                        className="w-full resize-y rounded-xl border border-[#EBE1DC] bg-[#FAF9F8] py-3.5 pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:bg-white focus:ring-2 focus:ring-[#DB691C]/10"
                      />
                    </div>
                  </div>

                  {/* BOUTON */}
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#DB691C] px-6 py-4 text-sm font-bold text-white shadow-md shadow-[#DB691C]/20 transition hover:-translate-y-0.5 hover:bg-[#B4520F] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Préparer mon message WhatsApp
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    {formMessage && (
                      <p
                        role="status"
                        aria-live="polite"
                        className="mt-4 rounded-xl border border-[#DB691C]/20 bg-[#DB691C]/5 p-4 text-sm leading-6 text-[#582E23]"
                      >
                        {formMessage}
                      </p>
                    )}
                  </div>
                </form>
              </div>

              {/* FAQ */}
              <div className="rounded-3xl border border-[#EBE1DC] bg-white p-6 shadow-[0_8px_24px_rgba(88,46,35,0.08)] md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                      <HelpCircle className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#DB691C]">
                        Besoin d&apos;aide ?
                      </p>

                      <h2 className="text-xl font-extrabold text-[#582E23]">
                        Questions fréquentes
                      </h2>
                    </div>
                  </div>

                  <a
                    href="/faq"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#DB691C] transition hover:text-[#B4520F]"
                  >
                    Toutes les questions
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-7 space-y-3">
                  {faqItems.map((item, index) => {
                    const isOpen = openQuestion === index;

                    return (
                      <div
                        key={item.question}
                        className="overflow-hidden rounded-2xl border border-[#EBE1DC] bg-[#FAF9F8]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenQuestion(isOpen ? null : index)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#F4F0ED]"
                        >
                          <span className="text-sm font-bold leading-6 text-[#582E23]">
                            {item.question}
                          </span>

                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#DB691C]">
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#EBE1DC] bg-white px-5 py-4">
                            <p className="text-sm leading-7 text-gray-600">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* LOCALISATION */}
              <div className="rounded-3xl border border-[#EBE1DC] bg-white p-6 shadow-[0_8px_24px_rgba(88,46,35,0.08)] md:p-8">
                <button
                  type="button"
                  onClick={() => setIsMapOpenMobile(!isMapOpenMobile)}
                  aria-expanded={isMapOpenMobile}
                  className="flex w-full items-center justify-between gap-4 text-left lg:cursor-default"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F47927]/10 text-[#DB691C]">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#DB691C]">
                        Nous trouver
                      </p>

                      <h2 className="text-xl font-extrabold text-[#582E23]">
                        Notre localisation
                      </h2>
                    </div>
                  </div>

                  <span className="lg:hidden">
                    {isMapOpenMobile ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </span>
                </button>

                <div
                  className={`mt-6 ${
                    isMapOpenMobile ? "block" : "hidden"
                  } lg:block`}
                >
                  <div className="rounded-2xl bg-[#F4F4F4] p-6 sm:p-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-[#DB691C] shadow-sm">
                        <MapPin className="h-8 w-8" />
                      </div>

                      <div>
                        <h3 className="text-lg font-extrabold text-[#582E23]">
                          Centre WARADY
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-gray-600">
                          Chagoua, près de l&apos;axe de la Francophonie,
                          <br />
                          N&apos;Djaména, Tchad.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#EBE1DC] pt-5">
                      <p className="text-sm leading-6 text-gray-600">
                        Pour obtenir des indications complémentaires avant
                        votre déplacement, contactez directement notre équipe.
                      </p>

                      <a
                        href="tel:+23566326442"
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#582E23] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#DB691C]"
                      >
                        <Phone className="h-4 w-4" />
                        Nous appeler
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDEAU FINAL */}
      <section className="bg-[#582E23] px-5 py-12 text-white sm:px-8 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#F47927]">
              Centre WARADY
            </p>

            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">
              Une question ? Nous sommes là pour vous.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/75">
              Échangeons sur votre projet de formation professionnelle.
            </p>
          </div>

          <a
            href="https://wa.me/23566326442"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F47927] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#DB691C]"
          >
            Contacter le centre
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* ESPACE ADMINISTRATEUR */}
      <section className="border-t border-[#EBE1DC] bg-white px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <LockKeyhole className="h-4 w-4 text-[#DB691C]" />
            <span>Accès réservé à l&apos;administration du centre.</span>
          </div>

          <a
            href="/admin/login"
            className="inline-flex items-center gap-2 rounded-lg border border-[#EBE1DC] px-4 py-2.5 text-sm font-semibold text-[#582E23] transition hover:border-[#DB691C] hover:bg-[#F4F4F4] hover:text-[#DB691C]"
          >
            Espace administrateur
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
