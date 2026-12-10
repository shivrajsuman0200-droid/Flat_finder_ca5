import MapBox from "@/components/MapBox";
import { getListing, listings } from "@/lib/listings";

export function generateStaticParams() {
  return listings.map((listing) => ({ id: listing.id }));
}

export default function FlatPage({ params }: { params: { id: string } }) {
  const listing = getListing(params.id);
  if (!listing) {
    return <h1>Flat not found</h1>;
  }
  return (
    <div>
      <h1>{listing.title}</h1>
      <p className="meta">{listing.area} · {listing.type} · Rs {listing.rent} a month</p>
      <p>{listing.description}</p>
      <MapBox area={listing.area} />
    </div>
  );
}
