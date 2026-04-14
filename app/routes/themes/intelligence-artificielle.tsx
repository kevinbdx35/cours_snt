import type { Route } from "./+types/intelligence-artificielle";
import { ModulePage } from "../../components/ModulePage";
import { intelligenceArtificielleModule } from "../../utils/intelligence-artificielle-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Intelligence Artificielle - SNT" },
    { name: "description", content: "Découvrez les concepts fondamentaux de l'intelligence artificielle, ses applications et ses enjeux éthiques dans ce module interactif de SNT." },
    { name: "keywords", content: "Intelligence Artificielle, IA, Machine Learning, Deep Learning, Éthique IA, Algorithmes, Apprentissage automatique, SNT" },
  ];
}

export default function IntelligenceArtificielle() {
  return <ModulePage module={intelligenceArtificielleModule} />;
}