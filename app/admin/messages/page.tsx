"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Mail,
  MailOpen,
  Archive,
  Trash2,
  Eye,
  X,
  Send,
  Clock3,
  CheckCircle2,
  MessageSquare,
  User,
  CalendarDays,
  Reply,
  Inbox,
  Filter,
} from "lucide-react";

type MessageStatus = "Non lu" | "Lu" | "Archivé";

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  content: string;
  date: string;
  status: MessageStatus;
};

const initialMessages: ContactMessage[] = [
  {
    id: 1,
    name: "Mahamat Abakar",
    email: "mahamat.abakar@example.com",
    phone: "+235 66 12 34 56",
    subject: "Demande d'informations sur la formation en cuisine",
    content:
      "Bonjour, je souhaiterais obtenir davantage d'informations concernant votre formation en cuisine et pâtisserie. J'aimerais connaître la durée de la formation, les conditions d'inscription ainsi que les frais de formation. Merci pour votre retour.",
    date: "2026-11-28T09:30:00",
    status: "Non lu",
  },
  {
    id: 2,
    name: "Aïcha Hassan",
    email: "aicha.hassan@example.com",
    phone: "+235 65 22 11 09",
    subject: "Inscription à la formation en hôtellerie",
    content:
      "Bonjour, je suis intéressée par votre formation en réception et hébergement. Je voudrais savoir si les inscriptions sont encore ouvertes et quels sont les documents à fournir pour constituer mon dossier.",
    date: "2026-11-27T14:15:00",
    status: "Non lu",
  },
  {
    id: 3,
    name: "Jean Djimadoum",
    email: "jean.djimadoum@example.com",
    phone: "+235 99 45 67 12",
    subject: "Partenariat professionnel",
    content:
      "Bonjour, je représente une structure professionnelle et nous aimerions discuter d'une éventuelle collaboration avec le Centre WARADY dans le domaine de la formation professionnelle. Serait-il possible d'organiser une rencontre ?",
    date: "2026-11-26T11:00:00",
    status: "Lu",
  },
  {
    id: 4,
    name: "Fatimé Mahamat",
    email: "fatime.mahamat@example.com",
    phone: "+235 63 88 45 20",
    subject: "Renseignements sur les formations disponibles",
    content:
      "Bonjour, pourriez-vous m'envoyer la liste de toutes les formations proposées par votre centre, avec les durées et les conditions d'admission ? Merci d'avance.",
    date: "2026-11-25T08:45:00",
    status: "Lu",
  },
  {
    id: 5,
    name: "Oumar Saleh",
    email: "oumar.saleh@example.com",
    phone: "+235 67 33 22 11",
    subject: "Demande de rendez-vous",
    content:
      "Bonjour, je souhaiterais prendre rendez-vous avec un responsable du Centre WARADY afin de discuter de mon projet de formation. Merci de bien vouloir m'indiquer vos disponibilités.",
    date: "2026-11-23T16:20:00",
    status: "Archivé",
  },
  {
    id: 6,
    name: "Mariam Adam",
    email: "mariam.adam@example.com",
    phone: "+235 62 10 20 30",
    subject: "Question concernant les frais de formation",
    content:
      "Bonjour, je voudrais savoir si les frais de formation peuvent être réglés en plusieurs tranches. Je vous remercie pour votre réponse.",
    date: "2026-11-22T10:10:00",
    status: "Non lu",
  },
];

function formatDate(date: string) {
  return new Date(date).toLocaleString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null,
  );
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [notification, setNotification] = useState("");

  const [replyMessage, setReplyMessage] = useState<ContactMessage | null>(null);
  const [replyContent, setReplyContent] = useState("");

  const unreadCount = messages.filter(
    (message) => message.status === "Non lu",
  ).length;

  const readCount = messages.filter(
    (message) => message.status === "Lu",
  ).length;

  const archivedCount = messages.filter(
    (message) => message.status === "Archivé",
  ).length;

  const filteredMessages = useMemo(() => {
    return messages.filter((message) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        message.name.toLowerCase().includes(searchText) ||
        message.email.toLowerCase().includes(searchText) ||
        message.subject.toLowerCase().includes(searchText) ||
        message.content.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "Tous" || message.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [messages, search, statusFilter]);

  function showNotification(message: string) {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 3000);
  }

  function openMessage(message: ContactMessage) {
    const updatedMessage = {
      ...message,
      status:
        message.status === "Non lu" ? ("Lu" as MessageStatus) : message.status,
    };

    if (message.status === "Non lu") {
      setMessages((previous) =>
        previous.map((item) =>
          item.id === message.id ? updatedMessage : item,
        ),
      );
    }

    setSelectedMessage(updatedMessage);
    setIsDetailOpen(true);
  }

  function toggleReadStatus(message: ContactMessage) {
    const newStatus: MessageStatus =
      message.status === "Non lu" ? "Lu" : "Non lu";

    setMessages((previous) =>
      previous.map((item) =>
        item.id === message.id ? { ...item, status: newStatus } : item,
      ),
    );

    if (selectedMessage?.id === message.id) {
      setSelectedMessage({ ...message, status: newStatus });
    }

    showNotification(
      newStatus === "Lu"
        ? "Message marqué comme lu."
        : "Message marqué comme non lu.",
    );
  }

  function archiveMessage(message: ContactMessage) {
    setMessages((previous) =>
      previous.map((item) =>
        item.id === message.id ? { ...item, status: "Archivé" } : item,
      ),
    );

    if (selectedMessage?.id === message.id) {
      setSelectedMessage({ ...message, status: "Archivé" });
    }

    showNotification("Message archivé avec succès.");
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    setMessages((previous) =>
      previous.filter((item) => item.id !== deleteTarget.id),
    );

    if (selectedMessage?.id === deleteTarget.id) {
      setIsDetailOpen(false);
      setSelectedMessage(null);
    }

    setDeleteTarget(null);
    showNotification("Message supprimé avec succès.");
  }

  function openReply(message: ContactMessage) {
    setReplyMessage(message);
    setReplyContent("");
  }

  function handleReplySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!replyContent.trim()) return;

    // L'envoi réel sera connecté au backend ultérieurement.
    setReplyMessage(null);
    setReplyContent("");
    showNotification(
      "Réponse préparée. L'envoi sera activé après la connexion au backend.",
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5EC] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* En-tête */}
        <div>
          <p className="mb-2 text-sm font-medium text-[#A17D3F]">
            Administration / Messages
          </p>
          <h1 className="text-2xl font-bold text-[#073B2E] sm:text-3xl">
            Gestion des messages
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Consultez et gérez les messages reçus depuis le site du Centre
            WARADY.
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total des messages</p>
                <p className="mt-2 text-3xl font-bold text-[#073B2E]">
                  {messages.length.toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-[#073B2E]/10 p-3 text-[#073B2E]">
                <Inbox size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Non lus</p>
                <p className="mt-2 text-3xl font-bold text-amber-600">
                  {unreadCount.toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Mail size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Lus</p>
                <p className="mt-2 text-3xl font-bold text-green-700">
                  {readCount.toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <MailOpen size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Archivés</p>
                <p className="mt-2 text-3xl font-bold text-gray-600">
                  {archivedCount.toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
                <Archive size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Recherche et filtres */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-[#073B2E]" />
            <h2 className="font-semibold text-[#252A27]">
              Rechercher et filtrer
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nom, e-mail, sujet ou contenu..."
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-[#252A27] outline-none transition focus:border-[#073B2E] focus:ring-2 focus:ring-[#073B2E]/10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#252A27] outline-none focus:border-[#073B2E] focus:ring-2 focus:ring-[#073B2E]/10"
            >
              <option value="Tous">Tous les messages</option>
              <option value="Non lu">Non lus</option>
              <option value="Lu">Lus</option>
              <option value="Archivé">Archivés</option>
            </select>
          </div>
        </div>

        {/* Liste des messages */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-[#073B2E]">Boîte de réception</h2>
              <p className="mt-1 text-xs text-gray-400">
                {filteredMessages.length} message(s) trouvé(s)
              </p>
            </div>
          </div>

          {filteredMessages.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <MessageSquare size={38} className="mx-auto text-gray-300" />
              <p className="mt-4 font-semibold text-gray-600">
                Aucun message trouvé
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Modifiez vos critères de recherche ou de filtrage.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex flex-col gap-4 p-5 transition hover:bg-gray-50/70 lg:flex-row lg:items-center ${
                    message.status === "Non lu" ? "bg-[#F8F5EC]/40" : ""
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#073B2E]/10 font-bold text-[#073B2E]">
                      {message.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-sm text-[#252A27] ${
                            message.status === "Non lu"
                              ? "font-bold"
                              : "font-semibold"
                          }`}
                        >
                          {message.name}
                        </h3>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            message.status === "Non lu"
                              ? "bg-amber-50 text-amber-700"
                              : message.status === "Lu"
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {message.status}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-sm font-medium text-gray-700">
                        {message.subject}
                      </p>

                      <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                        {message.content}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Mail size={13} />
                          {message.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock3 size={13} />
                          {formatDate(message.date)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                    <button
                      onClick={() => openMessage(message)}
                      title="Lire le message"
                      className="rounded-lg border border-gray-200 p-2.5 text-[#073B2E] transition hover:bg-[#073B2E]/5"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => toggleReadStatus(message)}
                      title={
                        message.status === "Non lu"
                          ? "Marquer comme lu"
                          : "Marquer comme non lu"
                      }
                      disabled={message.status === "Archivé"}
                      className="rounded-lg border border-gray-200 p-2.5 text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {message.status === "Non lu" ? (
                        <MailOpen size={17} />
                      ) : (
                        <Mail size={17} />
                      )}
                    </button>

                    <button
                      onClick={() => archiveMessage(message)}
                      title="Archiver"
                      disabled={message.status === "Archivé"}
                      className="rounded-lg border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Archive size={17} />
                    </button>

                    <button
                      onClick={() => setDeleteTarget(message)}
                      title="Supprimer"
                      className="rounded-lg border border-gray-200 p-2.5 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="pb-4 text-center text-xs text-gray-400">
          Centre WARADY — Administration des messages
        </p>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-[80] flex max-w-sm items-center gap-3 rounded-xl bg-[#073B2E] px-5 py-4 text-sm text-white shadow-xl">
          <CheckCircle2 size={19} />
          {notification}
        </div>
      )}

      {/* Détail du message */}
      {isDetailOpen && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="font-bold text-[#073B2E]">Détail du message</h2>
                <p className="mt-1 text-xs text-gray-400">
                  Message reçu depuis le formulaire de contact
                </p>
              </div>

              <button
                onClick={() => setIsDetailOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#073B2E]/10 text-lg font-bold text-[#073B2E]">
                  {selectedMessage.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="font-bold text-[#252A27]">
                    {selectedMessage.name}
                  </h3>
                  <p className="break-all text-sm text-gray-500">
                    {selectedMessage.email}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-xl bg-[#F8F5EC] p-4 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={16} className="text-[#073B2E]" />
                  {selectedMessage.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <User size={16} className="text-[#073B2E]" />
                  {selectedMessage.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 sm:col-span-2">
                  <CalendarDays size={16} className="text-[#073B2E]" />
                  {formatDate(selectedMessage.date)}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Sujet du message
                </p>
                <h3 className="font-semibold text-[#073B2E]">
                  {selectedMessage.subject}
                </h3>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Contenu du message
                </p>
                <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                  {selectedMessage.content}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:flex-wrap sm:justify-end">
                <button
                  onClick={() => setIsDetailOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Fermer
                </button>

                <button
                  onClick={() => {
                    archiveMessage(selectedMessage);
                    setIsDetailOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  <Archive size={16} />
                  Archiver
                </button>

                <button
                  onClick={() => openReply(selectedMessage)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B5140]"
                >
                  <Reply size={16} />
                  Répondre
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fenêtre de réponse */}
      {replyMessage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="font-bold text-[#073B2E]">
                  Répondre au message
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Destinataire : {replyMessage.email}
                </p>
              </div>

              <button
                onClick={() => setReplyMessage(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleReplySubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Sujet
                </label>
                <input
                  readOnly
                  value={`Re : ${replyMessage.subject}`}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Votre réponse
                </label>
                <textarea
                  required
                  rows={6}
                  value={replyContent}
                  onChange={(event) => setReplyContent(event.target.value)}
                  placeholder="Rédigez votre réponse..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm text-[#252A27] outline-none focus:border-[#073B2E] focus:ring-2 focus:ring-[#073B2E]/10"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setReplyMessage(null)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#073B2E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B5140]"
                >
                  <Send size={16} />
                  Préparer la réponse
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation de suppression */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-[#252A27]">
              Supprimer ce message ?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Voulez-vous vraiment supprimer le message de{" "}
              <strong>{deleteTarget.name}</strong> ? Cette action est
              irréversible.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Annuler
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
