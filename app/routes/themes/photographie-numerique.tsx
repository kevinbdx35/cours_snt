import type { Route } from "./+types/photographie-numerique";
import { ModulePage } from "../../components/ModulePage";
import { photographieNumeriqueModule } from "../../utils/photographie-numerique-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Photographie numérique - SNT" },
    { name: "description", content: "Découvrez la révolution de la photographie numérique, des capteurs aux enjeux éthiques de l'image." },
    { name: "keywords", content: "photographie numérique, capteurs, CCD, CMOS, traitement image, compression, JPEG, RAW, manipulation, éthique, IA générative, SNT" },
  ];
}

export default function PhotographieNumerique() {
  return <ModulePage module={photographieNumeriqueModule} />;
}