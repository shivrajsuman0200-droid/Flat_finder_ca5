import SearchList from "@/components/SearchList";
import { listings, underBudget } from "@/lib/listings";

export default function HomePage() {
  const affordable = underBudget(listings, 30000);
  return (
    <div>
      <h1>Flats for rent</h1>
      <p className="meta">{affordable.length} flats are under Rs 30000 a month.</p>
      <SearchList listings={listings} />
    </div>
  );
}
