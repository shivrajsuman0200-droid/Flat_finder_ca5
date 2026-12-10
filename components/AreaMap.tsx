"use client";

export default function AreaMap({ area }: { area: string }) {
  // This widget reads the browser window, so it cannot run on the server.
  const width = window.innerWidth;
  return (
    <div className="map-box">
      Map of {area} (screen width {width}px)
    </div>
  );
}
