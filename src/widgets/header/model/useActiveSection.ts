import { useEffect, useState } from "react";

import { siteSections } from "@/lib/config";

const headerPx = 96;
const topResetPx = headerPx / 2;

export function useActiveSection() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = siteSections
      .map(({ id }) => document.getElementById(id))
      .filter(el => el !== null);
    if (!elements.length) return;

    const pickActive = () => {
      let bestId = "";
      let bestDist = Number.POSITIVE_INFINITY;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - headerPx);
        if (rect.bottom > headerPx && dist < bestDist) {
          bestDist = dist;
          bestId = el.id;
        }
      }

      if (window.scrollY < topResetPx) setActiveId("");
      else if (bestId) setActiveId(bestId);
    };

    const observer = new IntersectionObserver(pickActive, {
      rootMargin: `-${headerPx}px 0px -60% 0px`,
      threshold: [0.1, 0.25, 0.5],
    });

    elements.forEach(el => observer.observe(el));
    pickActive();

    window.addEventListener("scroll", pickActive, { passive: true });
    window.addEventListener("resize", pickActive);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pickActive);
      window.removeEventListener("resize", pickActive);
    };
  }, []);

  return activeId;
}
