import "leaflet/dist/leaflet.css";

import L from "leaflet";

import { STUDIO_MAP_URL } from "@/lib/config";

export function mountMap(element: HTMLDivElement, onLoad: (hasTiles: boolean) => void) {
  const studioCoords: L.LatLngTuple = [47.0200287, 28.8473541];
  const map = L.map(element).setView(studioCoords, 17);

  let hasTiles = false;
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors",
  })
    .once("tileload", () => {
      hasTiles = true;
    })
    .once("load", () => onLoad(hasTiles))
    .addTo(map);

  L.marker(studioCoords, {
    title: "Neon Tattoo",
    // Next.js emits hashed asset URLs. Keep Leaflet's default sizes and anchors.
    icon: L.icon({
      ...L.Icon.Default.prototype.options,
      iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).href,
      iconRetinaUrl: new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).href,
      shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).href,
    }),
  })
    .addTo(map)
    .bindPopup(
      `<a href="${STUDIO_MAP_URL}" target="_blank" rel="noopener noreferrer">
        <strong>Neon Tattoo</strong><br/>
        <small>str. Tighina 65</small><br/>
        <small>Chișinău, MD-2001</small><br/>
        <small>Open in Google Maps</small>
      </a>`
    )
    .openPopup();

  return () => map.remove();
}
