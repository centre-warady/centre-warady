import type { Metadata } from "next";
import FormationsHero from "@/components/sections/formations/FormationsHero";
import FormationsList from "@/components/sections/formations/FormationsList";
import PedagogySection from "@/components/sections/formations/PedagogySection";
import FormationCTA from "@/components/sections/formations/FormationCTA";

export const metadata: Metadata = {
  title: "Nos formations | Centre WARADY",
  description:
    "Découvrez les formations professionnelles proposées par le Centre WARADY.",
};

export default function FormationsPage() {
  return (
    <>
      <FormationsHero />
      <FormationsList />
      <PedagogySection />
      <FormationCTA />
    </>
  );
}
