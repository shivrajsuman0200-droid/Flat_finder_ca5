export type FlatType = "1BHK" | "2BHK" | "3BHK";

export interface Listing {
  id: string;
  title: string;
  area: string;
  type: FlatType;
  rent: number;
  photo: string;
  listedMinutesAgo: number;
  description: string;
}

export const listings: Listing[] = [
  { id: "f1", title: "Sunny flat near the metro", area: "Koramangala", type: "1BHK", rent: 18000, photo: "/flats/flat-1.jpg", listedMinutesAgo: 5, description: "A bright one-bedroom flat, a two-minute walk from the metro." },
  { id: "f2", title: "Quiet family home", area: "Indiranagar", type: "3BHK", rent: 42000, photo: "/flats/flat-2.jpg", listedMinutesAgo: 40, description: "Three bedrooms, a big balcony and covered parking." },
  { id: "f3", title: "Modern flat with a gym", area: "Whitefield", type: "2BHK", rent: 26000, photo: "/flats/flat-3.jpg", listedMinutesAgo: 12, description: "Two bedrooms in a gated complex with a gym and a pool." },
  { id: "f4", title: "Compact studio-style flat", area: "HSR Layout", type: "1BHK", rent: 15000, photo: "/flats/flat-4.jpg", listedMinutesAgo: 90, description: "A small, well-kept flat, ideal for one person." },
  { id: "f5", title: "Corner flat with two balconies", area: "Koramangala", type: "2BHK", rent: 31000, photo: "/flats/flat-5.jpg", listedMinutesAgo: 3, description: "Two bedrooms, two balconies and lots of morning light." },
  { id: "f6", title: "Spacious flat by the lake", area: "Bellandur", type: "3BHK", rent: 38000, photo: "/flats/flat-6.jpg", listedMinutesAgo: 25, description: "Three large bedrooms with a view of the lake." },
];

export function getListing(id: string): Listing | undefined {
  return listings.find((l) => l.id === id);
}

export function underBudget(list: Listing[], max: number): Listing[] {
  return list.filter((listing) => listing.rent <= max);
}
