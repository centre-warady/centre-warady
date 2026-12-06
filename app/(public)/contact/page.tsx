"use client";
import { useState, type FormEvent } from "react";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
export default function ContactPage(){
    const [openQuestion, setOpenQuestion] = useState<number | null>(null);
    const faqItems = [
  {
    question: "Quelles formations sont proposées par le Centre WARADY ?",
    answer:
      "Le Centre WARADY propose des formations professionnelles adaptées aux besoins du marché du travail. Contactez-nous pour découvrir les filières disponibles.",
  },
  {
    question: "Comment s'inscrire à une formation ?",
    answer:
      "Vous pouvez nous contacter à travers le formulaire de cette page ou directement par téléphone afin d'obtenir les informations relatives à l'inscription.",
  },
  {
    question: "Quels sont les documents nécessaires pour l'admission ?",
    answer:
      "Les documents nécessaires dépendent de la formation choisie. Notre service des admissions pourra vous communiquer la liste exacte.",
  },
  {
    question: "Le Centre WARADY propose-t-il des stages pratiques ?",
    answer:
      "Les modalités de stages pratiques dépendent de la formation suivie. Contactez notre équipe pour obtenir davantage de renseignements.",
  },
  {
    question: "Comment contacter le service des admissions ?",
    answer:
      "Vous pouvez contacter notre équipe par téléphone ou utiliser le formulaire de contact disponible sur cette page.",
  },
];
const [formMessage, setFormMessage] = useState("");

const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  setFormMessage(
    "Votre formulaire est valide. L'envoi des messages sera activé prochainement."
  );
};
    return(
        <main>
            {/*section accueil */}
                       
<section className="overflow-hidden bg-primary">
  <div className="mx-auto grid max-w-7xl md:grid-cols-2">

    {/* Partie gauche : texte */}
                <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
                 <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                        Contactez<span className="text-secondary">-nous</span>
                 </h1>

                 <p className="mt-5 max-w-lg text-lg italic leading-8 text-white/90">
                    Nous sommes à votre écoute pour répondre à toutes vos questions.
                 </p>

                 <div className="mt-6 h-1 w-24 rounded-full bg-secondary" />
                 </div>

                   {/* Partie droite : photographie */}
                    <div className="flex min-h-72 items-center justify-center bg-white/10 p-6 md:min-h-96">
                       <p className="text-center text-white/80">
                            Photographie de l'accueil du Centre WARADY
                       </p>
                    </div>

                </div>
            </section>

            {/*section coordonnees  */}            
            <section className="bg-cream px-6 py-12 md:px-10 lg:px-16">
              <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-12">

                                          
                 <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-3">
                      <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-primary">
                           <span className="rounded-lg bg-primary p-2 text-white">
                             <Phone className="h-5 w-5" />
                          </span>
                               Nos coordonnées
                      </h2>

                      <div className="space-y-5">

                           {/* Adresse */}
                           <div className="flex items-start gap-3">
                           <MapPin className="h-5 w-5 text-primary" />
                           <div>
                           <h3 className="font-bold text-primary">Adresse</h3>
                           <p className="mt-1 text-sm leading-6 text-text">
                                  N'Djamena, Tchad
                           </p>
                        </div>
                  </div>

                   {/* Téléphone */}
                  <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                           <h3 className="font-bold text-primary">Téléphone</h3>
                           <p className="mt-1 text-sm leading-6 text-text">
                                 +235 66 00 00 00
                             <br />
                                +235 99 99 99 99
                           </p>
                      </div>
                  </div>

                  {/* E-mail */}
                  <div className="flex items-start gap-3">
                       <Mail className="h-5 w-5 text-primary" />
                       <div>
                             <h3 className="font-bold text-primary">E-mail</h3>
                             <p className="mt-1 break-all text-sm text-text">
                                   contact@warady.td
                             </p>
                       </div>
                   </div>

                   {/* Horaires */}
                   <div className="flex items-start gap-3">
                            <Clock className="h-5 w-5 text-primary" />
                            <div>
                                    <h3 className="font-bold text-primary">Horaires d'ouverture</h3>
                                    <p className="mt-1 text-sm leading-6 text-text">
                                         Lundi - Vendredi : 7h30 - 17h30
                                       <br />
                                            Samedi : 8h00 - 12h00
                                    </p>
                    </div>
               </div>

            </div>
        </div>


                    
{/* Colonne 2 : Formulaire */}
<div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-6">

    <div className="mb-6">
       <h2 className="text-xl font-bold text-primary">
           Envoyez-nous un message
       </h2>

  <p className="mt-2 text-sm leading-6 text-text">
    Remplissez le formulaire ci-dessous, nous vous répondrons dans les
    plus brefs délais.
  </p>
</div>
  <form
  onSubmit={handleSubmit}
  className="grid grid-cols-1 gap-4 md:grid-cols-2">

    {/* Nom complet */}
      <div>
  <label
    htmlFor="nom"
    className="mb-2 block text-sm font-semibold text-text"
  >
    Nom complet
  </label>

  <input
    id="nom"
    name="nom"
    type="text"
    placeholder="Votre nom complet"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  />
</div>
    {/* Adresse e-mail */}
<div>
  <label
    htmlFor="email"
    className="mb-2 block text-sm font-semibold text-text"
  >
    Adresse e-mail
  </label>

  <input
    id="email"
    name="email"
    type="email"
    placeholder="exemple@email.com"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  />
</div>

    {/* Téléphone */}
<div>
  <label
    htmlFor="telephone"
    className="mb-2 block text-sm font-semibold text-text"
  >
    Téléphone
  </label>

  <input
    id="telephone"
    name="telephone"
    type="tel"
    placeholder="Votre numéro de téléphone"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  />
</div>

  {/* Sujet */}
<div>
  <label
    htmlFor="sujet"
    className="mb-2 block text-sm font-semibold text-text"
  >
    Sujet
  </label>

  <select
    id="sujet"
    name="sujet"
    required
    defaultValue=""
    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  >
    <option value="" disabled>
      Choisissez un sujet
    </option>

    <option value="renseignements">Renseignements généraux</option>
    <option value="formations">Informations sur les formations</option>
    <option value="admissions">Admissions et inscriptions</option>
    <option value="stages">Stages</option>
    <option value="partenariat">Partenariat</option>
    <option value="autre">Autre demande</option>
  </select>
</div>

  {/* Message */}
<div className="md:col-span-2">
  <label
    htmlFor="message"
    className="mb-2 block text-sm font-semibold text-text"
  >
    Votre message
  </label>

  <textarea
    id="message"
    name="message"
    rows={5}
    placeholder="Écrivez votre message ici..."
    required
    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  />
</div>

   {/* Bouton d'envoi */}
<button
  type="submit"
  className="md:col-span-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-secondary hover:shadow-md "
>
  Envoyer le message
</button>
  </form>
</div>

                  {/* Colonne 3 : Localisation */}
                  <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-3">
                      <h2 className="text-xl font-bold text-primary">
                             Notre localisation
                      </h2>
                  </div>

                </div>
            </section>

            {/*section du formulaire */}
                {/* Section FAQ */}
<section className="bg-white px-6 py-16 md:px-10 lg:px-16">
  <div className="mx-auto max-w-4xl">

    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold text-primary">
        Questions fréquentes
      </h2>

      <p className="mt-3 text-text">
        Retrouvez les réponses aux questions les plus courantes.
      </p>
    </div>

    <div className="space-y-4">
      {faqItems.map((item, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl border border-secondary/30 bg-white shadow-sm transition duration-300 hover:shadow-md"
        >
          <button
            type="button"
            onClick={() =>
              setOpenQuestion(openQuestion === index ? null : index)
            }
            className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-primary transition duration-300 hover:bg-cream">
            {item.question}

             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-xl font-bold text-primary transition">
                 {openQuestion === index ? "−" : "+"}
            </span>
          </button>
                  {openQuestion === index && (
                  <div className="border-t border-secondary/20 bg-cream/40 px-5 py-5 text-sm leading-7 text-text">
                      {item.answer}
                  </div>
)}
        </div>
      ))}
    </div>

  </div>
</section>
            {/*section de localisation */}
        </main>
    )
} 