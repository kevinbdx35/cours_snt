import type { Route } from "./+types/reseaux-sociaux";
import { ModulePage } from "../../components/ModulePage";
import { reseauxSociauxModule } from "../../utils/reseaux-sociaux-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Réseaux sociaux - SNT" },
    { name: "description", content: "Découvrez l'histoire, les algorithmes et l'impact sociétal des réseaux sociaux dans ce module interactif." },
    { name: "keywords", content: "réseaux sociaux, algorithmes, Facebook, Twitter, TikTok, Instagram, données personnelles, économie de l'attention, SNT" },
  ];
}

export default function ReseauxSociaux() {
  return <ModulePage module={reseauxSociauxModule} />;
}