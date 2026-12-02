import "leaflet/dist/leaflet.css";

import L from "leaflet";

import { STUDIO_STREET } from "@/lib/config";

export function mountMap(
  element: HTMLDivElement,
  studioCoords: L.LatLngTuple,
  popupContent: HTMLElement,
  onLoad: (hasTiles: boolean) => void
) {
  const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const map = L.map(element, {
    zoomControl: false,
    zoomAnimation: animate,
    fadeAnimation: animate,
    markerZoomAnimation: animate,
  }).setView(studioCoords, 17);
  // Start with the pin near the bottom so the popup has room as soon as tiles load.
  map.panBy([0, 44 - map.getSize().y / 2], { animate: false });
  L.control.zoom({ zoomInTitle: "Приблизить карту", zoomOutTitle: "Отдалить карту" }).addTo(map);
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');

  let hasTiles = false;
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
  })
    .once("tileload", () => {
      hasTiles = true;
      onLoad(true);
    })
    .once("load", () => {
      if (!hasTiles) onLoad(false);
    })
    .addTo(map);

  // Leaflet positions this outer icon. Only its ink drop and surface ripples move.
  L.marker(studioCoords, {
    title: `Neon Tattoo, ${STUDIO_STREET}`,
    interactive: false,
    keyboard: false,
    icon: L.divIcon({
      className: "contacts-pin",
      iconSize: [64, 64],
      iconAnchor: [32, 55],
      html: `<span aria-hidden="true" class="contacts-pin-waves absolute -inset-x-2 -bottom-0.5 grid h-5.5 place-items-center rounded-full *:col-start-1 *:row-start-1 *:size-full *:rounded-full *:border *:border-primary">
          <i class="opacity-65 motion-reduce:scale-65"></i>
          <i class="opacity-0"></i>
          <i class="opacity-0"></i>
        </span>
        <span aria-hidden="true" class="absolute bottom-2.25 left-1/2 h-7 w-0.5 -translate-x-1/2 bg-linear-to-b from-primary-strong to-primary-hover"></span>
        <span aria-hidden="true" class="contacts-pin-drop absolute inset-x-0 top-0.5 mx-auto size-8.5 -rotate-45 rounded-full rounded-bl-[7%] border border-primary-strong"></span>`,
    }),
  }).addTo(map);
  // Leave space above the popup for zoom controls and below it for the pin and attribution.
  L.popup({
    className: "contacts-popup",
    minWidth: 212,
    maxWidth: 248,
    offset: [0, -42],
    autoPanPaddingTopLeft: [12, 106],
    autoPanPaddingBottomRight: [12, 70],
    keepInView: true,
    closeButton: false,
    closeOnClick: false,
    closeOnEscapeKey: false,
  })
    .setLatLng(studioCoords)
    .setContent(popupContent)
    .openOn(map);

  return () => map.remove();
}
