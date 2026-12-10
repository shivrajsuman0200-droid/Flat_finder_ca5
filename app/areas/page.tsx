import { listings } from "@/lib/listings";

export const revalidate = 3600;

export default function AreasPage() {
  const areas: string[] = [];
  listings.forEach((l) => {
    if (!areas.includes(l.area)) {
      areas.push(l.area);
    }
  });
  return (
    <div>
      <h1>Areas we cover</h1>
      <ul>
        {areas.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
