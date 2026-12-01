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
    icon: L.divIcon({
      className: "studio-map__marker",
      iconSize: [44, 44],
      iconAnchor: [22, 22],
      popupAnchor: [0, -16],
    }),
  })
    .addTo(map)
    .bindPopup(
      `<a href="${STUDIO_MAP_URL}" target="_blank" rel="noopener noreferrer"
          class="studio-map__link block p-2 text-center">
        <strong>Neon Tattoo</strong><br/>
        <small>str. Tighina 65</small><br/>
        <small>Chișinău, MD-2001</small><br/>
        <small class="text-primary mt-2 inline-block">Open in Google Maps</small>
      </a>`
    )
    .openPopup();

  return () => map.remove();
}
