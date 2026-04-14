import type { Route } from "./+types/internet";
import { ModulePage } from "../../components/ModulePage";
import { internetModule } from "../../utils/internet-data";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Internet - SNT" },
    { name: "description", content: "Découvrez l'histoire, le fonctionnement et les protocoles d'Internet dans ce module interactif de SNT." },
    { name: "keywords", content: "Internet, ARPANET, TCP/IP, HTTP, DNS, protocoles, histoire Internet, SNT" },
  ];
}

export default function Internet() {
  return <ModulePage module={internetModule} />;
}