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

  // Référence vers le champ de sélection de fichier.
  const logoInputRef = useRef<HTMLInputElement>(null);

  // Aperçu de l'image sélectionnée.
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // Nom du fichier sélectionné.
  const [logoFileName, setLogoFileName] = useState("");

  // Sélectionner une image depuis l'ordinateur.
  function handleLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    // Vérifier que le fichier est bien une image.
    if (!file.type.startsWith("image/")) {
      setMessage("Veuillez sélectionner un fichier image valide.");
      return;
    }

    // Vérifier la taille maximale : 5 Mo.
    if (file.size > 5 * 1024 * 1024) {
      setMessage("L'image ne doit pas dépasser 5 Mo.");
      return;
    }

    // Créer un aperçu de l'image.
    const imageUrl = URL.createObjectURL(file);

    setLogoPreview(imageUrl);
    setLogoFileName(file.name);
    setMessage("");
  }

  // Supprimer l'image sélectionnée.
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

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-7 sm:px-7 lg:px-9">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#073B2E]">
          Paramètres du centre
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Gérez les informations du centre, votre profil et les préférences de
          l&apos;administration.
        </p>
      </div>

      {message && (
        <div
          className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            message.startsWith("Les deux")
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-800"
          }`}
        >
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-7">
        {/* INFORMATIONS DU CENTRE */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">
            <div className="rounded-xl bg-green-50 p-3 text-[#07513D]">
              <Building2 size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                Informations du centre
              </h2>
              <p className="text-sm text-gray-500">
                Informations générales de l&apos;établissement.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2">
            {/* LOGO DU CENTRE */}
            <div className="md:col-span-2">
              <label className="mb-3 block text-sm font-medium text-gray-700">
                Logo du centre
              </label>

              <div className="flex flex-col gap-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5 sm:flex-row sm:items-center">
                {/* Aperçu de l'image */}
                <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white">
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

                {/* Actions */}
                <div className="flex-1">
                  <p className="font-medium text-gray-800">
                    Ajouter le logo du Centre WARADY
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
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
                      className="flex items-center gap-2 rounded-lg bg-[#07513D] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#073B2E]"
                    >
                      <ImagePlus size={17} />
                      {logoPreview ? "Changer l'image" : "Choisir une image"}
                    </button>

                    {logoPreview && (
                      <button
                        type="button"
                        onClick={handleRemoveLogo}
                        className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                        Supprimer
                      </button>
                    )}
                  </div>

                  {logoFileName && (
                    <p className="mt-3 text-xs text-gray-500">
                      Fichier sélectionné : {logoFileName}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Nom du centre
              </label>
              <input
                type="text"
                value={centre.nom}
                onChange={(e) => setCentre({ ...centre, nom: e.target.value })}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <MapPin size={16} />
                Adresse
              </label>
              <input
                type="text"
                value={centre.adresse}
                onChange={(e) =>
                  setCentre({ ...centre, adresse: e.target.value })
                }
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <Phone size={16} />
                Téléphone
              </label>
              <input
                type="tel"
                value={centre.telephone}
                onChange={(e) =>
                  setCentre({ ...centre, telephone: e.target.value })
                }
                placeholder="Entrez le numéro du centre"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                <Mail size={16} />
                Adresse e-mail
              </label>
              <input
                type="email"
                value={centre.email}
                onChange={(e) =>
                  setCentre({ ...centre, email: e.target.value })
                }
                placeholder="contact@centre-warady.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </section>

        {/* PROFIL ADMINISTRATEUR */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">
            <div className="rounded-xl bg-green-50 p-3 text-[#07513D]">
              <UserRound size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                Profil administrateur
              </h2>
              <p className="text-sm text-gray-500">
                Gérez les informations de votre compte.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Nom complet
              </label>
              <input
                type="text"
                value={administrateur.nom}
                onChange={(e) =>
                  setAdministrateur({
                    ...administrateur,
                    nom: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Adresse e-mail
              </label>
              <input
                type="email"
                value={administrateur.email}
                onChange={(e) =>
                  setAdministrateur({
                    ...administrateur,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </section>

        {/* SÉCURITÉ */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">
            <div className="rounded-xl bg-green-50 p-3 text-[#07513D]">
              <LockKeyhole size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Sécurité</h2>
              <p className="text-sm text-gray-500">
                Modifiez le mot de passe de votre compte.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Ancien mot de passe
              </label>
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Nouveau mot de passe
              </label>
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Confirmer le mot de passe
              </label>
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
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#07513D] focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-gray-50 p-4 text-sm text-gray-600 md:col-span-2">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-[#07513D]"
              />
              <p>
                Le changement réel du mot de passe devra être relié au système
                d&apos;authentification du backend.
              </p>
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">
            <div className="rounded-xl bg-green-50 p-3 text-[#07513D]">
              <Bell size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Notifications</h2>
              <p className="text-sm text-gray-500">
                Choisissez les notifications que vous souhaitez recevoir.
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100 px-6">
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
                className="flex cursor-pointer items-center justify-between gap-4 py-5"
              >
                <span>
                  <span className="block text-sm font-medium text-gray-800">
                    {item.titre}
                  </span>
                  <span className="mt-1 block text-sm text-gray-500">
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
                  className="h-5 w-5 accent-[#07513D]"
                />
              </label>
            ))}
          </div>
        </section>

        {/* ACTION */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-[#07513D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#073B2E]"
          >
            <Save size={18} />
            Enregistrer les modifications
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-gray-400">
        Centre WARADY — Espace d&apos;administration
      </p>
    </div>
  );
}
