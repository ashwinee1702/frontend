// =============================
// src/components/MapMini.jsx
// Ultra-light map: OSM embed iframe (no heavy SDK) with marker
// =============================
import React, { useMemo } from "react";

export default function MapMini({ lat, lng, size = { w: 320, h: 200 } }) {
  const url = useMemo(() => {
    if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) {
      return null;
    }
    const dx = 0.005;
    const dy = 0.005;
    const left = lng - dx;
    const right = lng + dx;
    const top = lat + dy;
    const bottom = lat - dy;

    const bbox = `${left},${bottom},${right},${top}`;
    const marker = `${lat},${lng}`;

    return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
      bbox
    )}&layer=mapnik&marker=${encodeURIComponent(marker)}`;
  }, [lat, lng]);

  if (!url) return <div className="map-mini--placeholder">No location</div>;

  return (
    <div className="map-mini" style={{ width: size.w, height: size.h }}>
      <iframe
        src={url}
        title="Mini map"
        style={{ border: 0, width: "100%", height: "100%" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}