"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useLayoutEffect, useRef } from "react";

export function GalleryMotion({ children }: { children: ReactNode }) {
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
        const compact = context.conditions.compact;
        const depth = compact ? -185 : -300;
        const frames = Array.from(
          gallery.querySelectorAll<HTMLElement>("[data-gallery-frame]"),
          (slot, index) => ({
            slot,
            print: slot.querySelector("a")!,
            pitch: (265 + 25 * Math.sin(index * 1.9)) * (compact ? 0.8 : 1),
            yaw: 20 * Math.sin(index * 1.5 + 0.4),
            roll: (compact ? 24 : 46) * Math.cos(index * 2.2 + 0.7),
            start: 0,
            span: 1,
            previous: NaN,
          })
        );
        if (!frames.length) return;
        const playhead = { progress: 0 };
        let travel = 0;

        function draw() {
          const position = playhead.progress * travel;
          for (const frame of frames) {
            const p = gsap.utils.clamp(0, 1, (position - frame.start) / frame.span);
            if (p === frame.previous) continue;
            frame.previous = p;
            // Variation 2 is face-on and farthest away halfway through each turn.
            const turn = 1 - 2 * p;
            const z = depth * Math.sin(Math.PI * p) ** 4;
            frame.print.style.transform =
              `translateZ(${z}px) rotateZ(${turn * frame.roll}deg) ` +
              `rotateY(${turn * frame.yaw}deg) rotateX(${turn * frame.pitch}deg)`;
          }
        }

        ScrollTrigger.create({
          trigger: frames[0].slot,
          endTrigger: frames[frames.length - 1].slot,
          start: "top bottom+=20%",
          end: "bottom top-=20%",
          scrub: 0.25,
          animation: gsap.to(playhead, { progress: 1, ease: "none", onUpdate: draw }),
          onRefresh(self) {
            // Measure the stationary slots only on refresh, never during a scroll frame.
            const bounds = frames.map(frame => frame.slot.getBoundingClientRect());
            const top = bounds[0].top;
            travel = self.end - self.start;
            const viewportSpan = travel - (bounds[bounds.length - 1].bottom - top);
            frames.forEach((frame, i) => {
              frame.start = bounds[i].top - top;
              frame.span = bounds[i].height + viewportSpan;
            });
            draw();
          },
        });

        return () => {
          for (const { print } of frames) print.style.removeProperty("transform");
        };
      },
      gallery
    );
    return () => media.revert();
  }, []);

  return <div ref={root}>{children}</div>;
}
