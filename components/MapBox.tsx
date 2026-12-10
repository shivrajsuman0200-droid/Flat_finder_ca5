"use client";

import dynamic from "next/dynamic";

const AreaMap = dynamic(() => import("@/components/AreaMap"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export default function MapBox({ area }: { area: string }) {
  return <AreaMap area={area} />;
}
