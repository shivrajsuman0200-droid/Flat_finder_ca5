import Image from "next/image";
import Link from "next/link";
import ListedAgo from "@/components/ListedAgo";
import { Listing } from "@/lib/listings";

type Props = {
  listing: Listing;
};

export default function FlatCard({ listing }: Props) {
  return (
    <div className="card">
      <div className="photo">
        <Image
          src={listing.photo}
          alt={listing.title}
          fill
          sizes="(max-width: 600px) 100vw, 33vw"
        />
      </div>
      <div className="card-body">
        <h3>{listing.title}</h3>
        <p className="meta">{listing.area} · {listing.type} · Rs {listing.rent}</p>
        <ListedAgo start={listing.listedMinutesAgo} />
        <p><Link href={"/flats/" + listing.id}>View flat</Link></p>
      </div>
    </div>
  );
}
