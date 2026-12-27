import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

// Police principale : titres et textes généraux
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Police secondaire : coordonnées et informations de contact
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

// Métadonnées générales du site
export const metadata: Metadata = {
  title: {
    default: "Centre WARADY | Formation professionnelle",
    template: "%s | Centre WARADY",
  },
  description:
    "Centre de formation professionnelle spécialisé en cuisine, pâtisserie, réception, hébergement, restaurant et bar à N'Djaména, Tchad.",
};

// Layout racine de toute l'application
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
