import type { Route } from "./+types/informatique-embarquee";
import { ModulePage } from "../../components/ModulePage";
import { informatiqueEmbarqueeModule } from "../../utils/informatique-embarquee-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Informatique embarquée - SNT" },
    { name: "description", content: "Découvrez l'informatique embarquée, l'IoT, les capteurs, la sécurité et l'impact sociétal des objets connectés." },
    { name: "keywords", content: "informatique embarquée, IoT, objets connectés, capteurs, actionneurs, Arduino, sécurité IoT, éthique, SNT" },
  ];
}

export default function InformatiqueEmbarquee() {
  return <ModulePage module={informatiqueEmbarqueeModule} />;
}