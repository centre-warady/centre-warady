"use client";

import { useRef, useState, type SubmitEvent } from "react";
import {
  Building2,
  UserRound,
  LockKeyhole,
  Bell,
  Save,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  ShieldCheck,
  ImagePlus,
  Trash2,
} from "lucide-react";

export default function ParametresPage() {
  const [centre, setCentre] = useState({
    nom: "Centre WARADY",
    adresse: "Chagoua, 7e Arrondissement, N'Djamena, Tchad",
    telephone: "",
    email: "",
  });

  const [administrateur, setAdministrateur] = useState({
    nom: "Administrateur",
    email: "admin@centre-warady.com",
  });

  const [securite, setSecurite] = useState({
    ancienMotDePasse: "",
    nouveauMotDePasse: "",
    confirmation: "",
  });

  const [notifications, setNotifications] = useState({
    candidatures: true,
    messages: true,
    actualites: false,
  });

  const [message, setMessage] = useState("");

  const logoInputRef = useRef<HTMLInputElement>(null);

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoFileName, setLogoFileName] = useState("");

  function handleLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Veuillez sélectionner un fichier image valide.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("L'image ne doit pas dépasser 5 Mo.");
      return;
    }

    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }

    const imageUrl = URL.createObjectURL(file);

    setLogoPreview(imageUrl);
    setLogoFileName(file.name);
    setMessage("");
  }

  function handleRemoveLogo() {
    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }

    setLogoPreview(null);
    setLogoFileName("");

    if (logoInputRef.current) {
      logoInputRef.current.value = "";
    }
  }

  function handleSave(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      securite.nouveauMotDePasse &&
      securite.nouveauMotDePasse !== securite.confirmation
    ) {
      setMessage("Les deux nouveaux mots de passe ne correspondent pas.");
      return;
    }

    setMessage(
      "Modifications prises en compte dans cette démonstration. Aucune donnée n'est encore envoyée au serveur.",
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#E8E1DA] bg-white px-4 py-3 text-sm text-[#582E23] outline-none transition placeholder:text-gray-400 focus:border-[#DB691C] focus:ring-2 focus:ring-[#DB691C]/10";

  const sectionClass =
    "overflow-hidden rounded-2xl border border-[#E8E1DA] bg-white shadow-sm";

  const sectionHeaderClass =
    "flex items-center gap-3 border-b border-[#E8E1DA] px-5 py-5 sm:px-6";

  const iconBoxClass = "rounded-xl bg-[#F47927]/10 p-3 text-[#DB691C]";

  const labelClass = "mb-2 block text-sm font-semibold text-[#582E23]";

  return (
    <div className="min-h-screen bg-[#F4F4F4] px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* En-tête */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#DB691C]">
            <Building2 size={16} />
            Administration
            <span className="text-gray-400">/</span>
            Paramètres
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#582E23] sm:text-3xl">
            Paramètres du centre
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Gérez les informations du centre, votre profil et les préférences de
            l&apos;administration.
          </p>
        </div>

        {/* Message de retour */}
        {message && (
          <div
            className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
              message.startsWith("Les deux") ||
              message.startsWith("Veuillez") ||
              message.startsWith("L'image")
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-[#DB691C]/20 bg-[#F47927]/10 text-[#582E23]"
            }`}
          >
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <p>{message}</p>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-7">
          {/* INFORMATIONS DU CENTRE */}
          <section className={sectionClass}>
            <div className={sectionHeaderClass}>
              <div className={iconBoxClass}>
                <Building2 size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-[#582E23]">
                  Informations du centre
                </h2>

                <p className="text-sm text-gray-500">
                  Informations générales de l&apos;établissement.
                </p>
              </div>
            </div>

            <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-2">
              {/* LOGO */}
              <div className="md:col-span-2">
                <label className={labelClass}>Logo du centre</label>

                <div className="flex flex-col gap-5 rounded-xl border border-dashed border-[#DB691C]/30 bg-[#F4F4F4] p-5 sm:flex-row sm:items-center">
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E8E1DA] bg-white">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Aperçu du logo du Centre WARADY"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-gray-400">
                        <ImagePlus size={32} />
                        <span className="text-xs">Aucun logo</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-[#582E23]">
                      Ajouter le logo du Centre WARADY
                    </p>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Sélectionnez une image depuis votre ordinateur. Formats
                      acceptés : JPG, PNG ou WebP. Taille maximale : 5 Mo.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <input
                        ref={logoInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleLogoChange}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => logoInputRef.current?.click()}
                        className="flex items-center gap-2 rounded-xl bg-[#DB691C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#F47927]"
                      >
                        <ImagePlus size={17} />
                        {logoPreview ? "Changer l'image" : "Choisir une image"}
                      </button>

                      {logoPreview && (
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                          Supprimer
                        </button>
                      )}
                    </div>

                    {logoFileName && (
                      <p className="mt-3 break-all text-xs text-gray-500">
                        Fichier sélectionné : {logoFileName}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* NOM DU CENTRE */}
              <div>
                <label className={labelClass}>Nom du centre</label>

                <input
                  type="text"
                  value={centre.nom}
                  onChange={(e) =>
                    setCentre({ ...centre, nom: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              {/* ADRESSE */}
              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#DB691C]" />
                    Adresse
                  </span>
                </label>

                <input
                  type="text"
                  value={centre.adresse}
                  onChange={(e) =>
                    setCentre({ ...centre, adresse: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              {/* TÉLÉPHONE */}
              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <Phone size={16} className="text-[#DB691C]" />
                    Téléphone
                  </span>
                </label>

                <input
                  type="tel"
                  value={centre.telephone}
                  onChange={(e) =>
                    setCentre({ ...centre, telephone: e.target.value })
                  }
                  placeholder="Entrez le numéro du centre"
                  className={inputClass}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <Mail size={16} className="text-[#DB691C]" />
                    Adresse e-mail
                  </span>
                </label>

                <input
                  type="email"
                  value={centre.email}
                  onChange={(e) =>
                    setCentre({ ...centre, email: e.target.value })
                  }
                  placeholder="contact@centre-warady.com"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* PROFIL ADMINISTRATEUR */}
          <section className={sectionClass}>
            <div className={sectionHeaderClass}>
              <div className={iconBoxClass}>
                <UserRound size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-[#582E23]">
                  Profil administrateur
                </h2>

                <p className="text-sm text-gray-500">
                  Gérez les informations de votre compte.
                </p>
              </div>
            </div>

            <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>Nom complet</label>

                <input
                  type="text"
                  value={administrateur.nom}
                  onChange={(e) =>
                    setAdministrateur({
                      ...administrateur,
                      nom: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Adresse e-mail</label>

                <input
                  type="email"
                  value={administrateur.email}
                  onChange={(e) =>
                    setAdministrateur({
                      ...administrateur,
                      email: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* SÉCURITÉ */}
          <section className={sectionClass}>
            <div className={sectionHeaderClass}>
              <div className={iconBoxClass}>
                <LockKeyhole size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-[#582E23]">Sécurité</h2>

                <p className="text-sm text-gray-500">
                  Modifiez le mot de passe de votre compte.
                </p>
              </div>
            </div>

            <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Ancien mot de passe</label>

                <input
                  type="password"
                  value={securite.ancienMotDePasse}
                  onChange={(e) =>
                    setSecurite({
                      ...securite,
                      ancienMotDePasse: e.target.value,
                    })
                  }
                  placeholder="Entrez votre ancien mot de passe"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Nouveau mot de passe</label>

                <input
                  type="password"
                  value={securite.nouveauMotDePasse}
                  onChange={(e) =>
                    setSecurite({
                      ...securite,
                      nouveauMotDePasse: e.target.value,
                    })
                  }
                  placeholder="Nouveau mot de passe"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Confirmer le mot de passe</label>

                <input
                  type="password"
                  value={securite.confirmation}
                  onChange={(e) =>
                    setSecurite({
                      ...securite,
                      confirmation: e.target.value,
                    })
                  }
                  placeholder="Confirmez le nouveau mot de passe"
                  className={inputClass}
                />
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#DB691C]/10 bg-[#F47927]/5 p-4 text-sm text-gray-600 md:col-span-2">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-[#DB691C]"
                />

                <p className="leading-6">
                  Le changement réel du mot de passe devra être relié au système
                  d&apos;authentification du backend.
                </p>
              </div>
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className={sectionClass}>
            <div className={sectionHeaderClass}>
              <div className={iconBoxClass}>
                <Bell size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-[#582E23]">Notifications</h2>

                <p className="text-sm text-gray-500">
                  Choisissez les notifications que vous souhaitez recevoir.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#E8E1DA] px-5 sm:px-6">
              {[
                {
                  key: "candidatures" as const,
                  titre: "Nouvelles candidatures",
                  description: "Être informé lorsqu'une candidature est reçue.",
                },
                {
                  key: "messages" as const,
                  titre: "Nouveaux messages",
                  description:
                    "Être informé lorsqu'un visiteur envoie un message.",
                },
                {
                  key: "actualites" as const,
                  titre: "Actualités",
                  description:
                    "Recevoir des notifications concernant les actualités.",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4 py-5 transition hover:bg-[#F4F4F4]/50"
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#582E23]">
                      {item.titre}
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-gray-500">
                      {item.description}
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={notifications[item.key]}
                    onChange={(e) =>
                      setNotifications({
                        ...notifications,
                        [item.key]: e.target.checked,
                      })
                    }
                    className="h-5 w-5 shrink-0 cursor-pointer accent-[#DB691C]"
                  />
                </label>
              ))}
            </div>
          </section>

          {/* ENREGISTREMENT */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#E8E1DA] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="font-semibold text-[#582E23]">
                Enregistrer les paramètres
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Validez vos modifications pour cette démonstration.
              </p>
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#DB691C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#F47927] active:scale-[0.98]"
            >
              <Save size={18} />
              Enregistrer les modifications
            </button>
          </div>
        </form>

        <p className="mt-6 pb-4 text-center text-xs text-gray-400">
          Centre WARADY — Espace d&apos;administration
        </p>
      </div>
    </div>
  );
}
