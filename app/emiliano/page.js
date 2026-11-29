import StoreSite from "../components/StoreSite";
import { emiliano } from "../../data/sites/emiliano";

export const metadata = {
  title: "Emiliano store – Guides et packs de marketing digital",
  description: "Des guides et des packs pratiques pour lancer tes publicités, vendre sur WhatsApp et Facebook et développer ton activité.",
};

export default function Page() {
  return <StoreSite site={emiliano} />;
}
