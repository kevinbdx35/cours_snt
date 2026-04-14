import type { Route } from "./+types/web";
import { ModulePage } from "../../components/ModulePage";
import { webModule } from "../../utils/web-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Le Web - SNT" },
    { name: "description", content: "Découvrez le fonctionnement du Web, les langages HTML/CSS et les moteurs de recherche dans ce module interactif." },
    { name: "keywords", content: "Web, HTML, CSS, moteurs de recherche, Google, SEO, RGPD, privacy, SNT" },
  ];
}

export default function Web() {
  return <ModulePage module={webModule} />;
}