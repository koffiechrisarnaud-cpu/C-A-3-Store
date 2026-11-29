import StoreSite from "../components/StoreSite";
import { glow } from "../../data/sites/glow";

export const metadata = {
  title: "Glow Naturel – Glow en 30 jours : routine peau, cheveux et sommeil",
  description: "Un mini-guide gratuit et un programme complet de 30 jours pour une routine simple : peau, cheveux et sommeil. PDF lisible sur téléphone.",
};

export default function Page() {
  return <StoreSite site={glow} />;
}
