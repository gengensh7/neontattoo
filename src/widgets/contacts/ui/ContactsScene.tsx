"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useLayoutEffect, useRef } from "react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function ContactsScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>(".contacts-map-stage");
    const plate = section.querySelector<HTMLElement>(".contacts-map-plate");
    const signature = section.querySelector<SVGSVGElement>(".contacts-signature");
    if (!stage || !plate || !signature) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const visibility = new IntersectionObserver(entries => {
          for (const entry of entries) {
            entry.target.toggleAttribute("data-in-view", entry.isIntersecting);
          }
        });
        visibility.observe(stage);
        visibility.observe(signature);

        gsap.set(plate, { pointerEvents: "none" });
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "clamp(top 95%)",
            end: "clamp(top 42%)",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });
        reveal
          .fromTo(
            plate,
            {
              rotationX: 28,
              scale: 0.9,
              y: () => plate.offsetHeight * 0.13,
            },
            {
              rotationX: 0,
              scale: 1,
              y: 0,
              ease: "none",
              duration: 1,
            }
          )
          .set(plate, { pointerEvents: "auto" });

        // Keyboard users can enter the map before a pointer could accurately hit its tilted surface.
        function settleOnFocus() {
          const trigger = reveal.scrollTrigger;
          if (!trigger || reveal.progress() === 1) return;
          window.scrollTo({ top: Math.ceil(trigger.end), behavior: "instant" });
          trigger.update();
          trigger.getTween()?.progress(1);
        }
        plate.addEventListener("focusin", settleOnFocus);
        return () => {
          visibility.disconnect();
          plate.removeEventListener("focusin", settleOnFocus);
          stage.removeAttribute("data-in-view");
          signature.removeAttribute("data-in-view");
        };
      },
      section
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="container pt-12 pb-8 sm:pt-16 sm:pb-12 lg:pt-20">
      {children}
    </div>
  );
}
