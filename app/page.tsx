import { GaneshCard } from "./components/GaneshCard";
import { ScrollCard } from "./components/ScrollCard";
import { BlessingsCard } from "./components/BlessingsCard";
import { FamiliesCard } from "./components/FamiliesCard";
import { Celebrations } from "./components/Celebrations";
import { Gallery } from "./components/Gallery";
import { RsvpCard } from "./components/RsvpCard";
import { VenueCard } from "./components/VenueCard";

const cards = [
  GaneshCard,
  ScrollCard,
  BlessingsCard,
  FamiliesCard,
  Celebrations,
  Gallery,
  RsvpCard,
  VenueCard,
];

export default function Page() {
  return (
    <main className="deck">
      {cards.map((Card, i) => (
        <section className="slot" key={i}>
          <Card />
        </section>
      ))}
    </main>
  );
}
