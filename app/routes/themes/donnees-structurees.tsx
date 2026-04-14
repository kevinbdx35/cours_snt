import type { Route } from "./+types/donnees-structurees";
import { ModulePage } from "../../components/ModulePage";
import { donneesStructureesModule } from "../../utils/donnees-structurees-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Données structurées - SNT" },
    { name: "description", content: "Découvrez les bases de données, formats de données, métadonnées et traitements algorithmiques dans ce module interactif." },
    { name: "keywords", content: "données structurées, bases de données, SQL, NoSQL, CSV, JSON, XML, open data, algorithmes, métadonnées, SNT" },
  ];
}

export default function DonneesStructurees() {
  return <ModulePage module={donneesStructureesModule} />;
}