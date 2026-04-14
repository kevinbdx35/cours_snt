import type { Route } from "./+types/home";
import { HomePage } from "../components/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SNT - Sciences Numériques et Technologie" },
    { name: "description", content: "Cours interactif de Sciences Numériques et Technologie pour la classe de seconde" },
    { name: "keywords", content: "SNT, sciences numériques, technologie, seconde, lycée, internet, web, données" },
  ];
}

export default function Home() {
  return <HomePage />;
}
