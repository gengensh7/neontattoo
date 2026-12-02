import { type RefObject, useEffect, useRef } from "react";

import { createGlassMap } from "../lib/createGlassMap";

export function useHeaderGlass(headerRef: RefObject<HTMLElement | null>) {
  const barRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const bar = barRef.current;
    const map = mapRef.current;
    if (
      !header ||
      !bar ||
      !map ||
      typeof ResizeObserver === "undefined" ||
      !window.CSS?.supports("backdrop-filter", 'url("#nav-glass")')
    )
      return;

    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const { width, height } = bar.getBoundingClientRect();
      const href = createGlassMap(Math.round(width), Math.round(height));
      if (href) {
        map.setAttribute("href", href);
        header.dataset.refractive = "true";
      }
    };
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });

    update();
    observer.observe(bar);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      map.removeAttribute("href");
      delete header.dataset.refractive;
    };
  }, [headerRef]);

  return { barRef, mapRef };
}
