import { Deck } from "@/components/Deck";
import { slides } from "@/lib/slides";

export default function Page() {
  return <Deck slides={slides} />;
}
