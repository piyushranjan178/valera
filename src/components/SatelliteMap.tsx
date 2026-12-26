"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";

/** Live satellite view (Esri World Imagery). Coordinates are approximate. */
export default function SatelliteMap({
  lat,
  lng,
  label,
}: {
  lat: number;
  lng: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false }).setView(
      [lat, lng],
      16
    );
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution:
          "Esri, Maxar, Earthstar Geographics — satellite imagery, approximate location",
        maxZoom: 19,
      }
    ).addTo(map);
    L.circleMarker([lat, lng], {
      radius: 10,
      color: "#e6c98a",
      weight: 2,
      fillColor: "#c6a15b",
      fillOpacity: 0.55,
    })
      .addTo(map)
      .bindPopup(`${label}<br/>Approximate location — exact pin shared privately.`)
      .openPopup();
    const t = setTimeout(() => map.invalidateSize(), 250);
    return () => {
      clearTimeout(t);
      map.remove();
    };
  }, [lat, lng, label]);
  return (
    <div
      ref={ref}
      className="h-[340px] w-full overflow-hidden sm:h-[420px]"
      aria-label={`Satellite view near ${label}`}
    />
  );
}
