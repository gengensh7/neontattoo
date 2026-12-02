import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { createGalleryWave } from "../lib/createGalleryWave";

export function useGalleryScroll() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const gallery = root.current;
    if (!gallery) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        compact: "(max-width: 767px), (max-height: 559px)",
      },
      context => {
        if (!context.conditions?.motion) return;
        const wave = createGalleryWave(gallery, Boolean(context.conditions.compact));
        if (!wave) return;

        const playhead = { progress: 0 };
        const draw = () => wave.draw(playhead.progress);
        ScrollTrigger.create({
          trigger: wave.first,
          endTrigger: wave.last,
          start: "top bottom+=20%",
          end: "bottom top-=20%",
          scrub: 0.25,
          animation: gsap.to(playhead, { progress: 1, ease: "none", onUpdate: draw }),
          onRefresh(self) {
            wave.measure(self.end - self.start);
            draw();
          },
        });

        return wave.reset;
      },
      gallery
    );
    return () => media.revert();
  }, []);

  return root;
}
