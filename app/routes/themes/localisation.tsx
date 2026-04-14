import type { Route } from "./+types/localisation";
import { ModulePage } from "../../components/ModulePage";
import { localisationModule } from "../../utils/localisation-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Localisation - SNT" },
    { name: "description", content: "Découvrez le GPS, la cartographie numérique, la géolocalisation et les villes intelligentes dans ce module interactif." },
    { name: "keywords", content: "GPS, géolocalisation, cartographie, SIG, navigation, mobilité, smart cities, vie privée, transport intelligent, SNT" },
  ];
}

export default function Localisation() {
  return <ModulePage module={localisationModule} />;
}