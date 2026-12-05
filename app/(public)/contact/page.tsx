import { MapPin, Phone, Mail, Clock } from "lucide-react";
export default function ContactPage(){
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

  <h2 className="mb-6 text-xl font-bold text-primary">
    Envoyez-nous un message
  </h2>

  <form className="grid grid-cols-1 gap-4 md:grid-cols-2">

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

  <input
    id="sujet"
    name="sujet"
    type="text"
    placeholder="Objet de votre demande"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
  />
</div>

  {/* Message */}
<div md:col-span-2>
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
  className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-secondary hover:shadow-md "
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
            {/*section de localisation */}
        </main>
    )
}