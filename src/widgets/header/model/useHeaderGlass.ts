import { useEffect, useRef } from "react";

import { createGlassMap } from "../lib/createGlassMap";

export function useHeaderGlass() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const surface = surfaceRef.current;
    const map = mapRef.current;
    // WebKit and Firefox can accept url() in CSS without rendering a displaced backdrop.
    if (
      !surface ||
      !map ||
      typeof ResizeObserver === "undefined" ||
      !/(?:Chrome|Chromium)\//.test(navigator.userAgent) ||
      !window.CSS?.supports("backdrop-filter", 'url("#nav-glass")')
    )
      return;

    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const { clientWidth: width, clientHeight: height } = surface;
      if (!width || !height) return;
      map.setAttribute("href", createGlassMap(width, height));
      surface.dataset.refractive = "true";
    };
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });

    update();
    observer.observe(surface);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      map.removeAttribute("href");
      delete surface.dataset.refractive;
    };
  }, []);

  return { surfaceRef, mapRef };
}
