import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { attachCardTilt } from "./attachCardTilt";
import { pinServiceCards } from "./pinServiceCards";

export function useServiceStack() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const spacer = spacerRef.current;
    const viewport = viewportRef.current;
    const progress = progressRef.current;
    if (!stage || !spacer || !viewport || !progress) return;
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>(".service-card"));
    if (cards.length < 2) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 768px)",
      },
      context => {
        if (!context.conditions?.motion) return;
        const desktop = Boolean(context.conditions.desktop);
        const edge = desktop ? 12 : 6;
        const fit = gsap.matchMedia();
        let previousHeight = 0;
        let previousRailHeight = 0;

        const measure = () => {
          // Fit the padded deck, exposed edges and progress rail below the fixed header.
          const height = Math.max(...cards.map((card, i) => card.offsetHeight + i * edge)) + 16;
          const railHeight = progress.offsetHeight;
          if (height === previousHeight && railHeight === previousRailHeight) return;
          previousRailHeight = railHeight;
          previousHeight = height;
          fit.revert();
          fit.add(
            `(min-height: ${Math.max(560, height + railHeight + 104)}px)`,
            () =>
              pinServiceCards({ stage, spacer, viewport, progress, cards, height, edge, desktop }),
            stage
          );
        };
        measure();
        const observer = new ResizeObserver(measure);
        cards.forEach(card => observer.observe(card));
        observer.observe(progress);
        return () => {
          observer.disconnect();
          fit.revert();
        };
      },
      stage
    );

    media.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)",
      () => {
        const events = new AbortController();
        cards.forEach(card => attachCardTilt(card, events.signal));
        return () => events.abort();
      },
      stage
    );
    return () => media.revert();
  }, []);

  return { spacerRef, stageRef, viewportRef, progressRef };
}
