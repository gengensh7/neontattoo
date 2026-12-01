"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useLayoutEffect, useRef } from "react";

export function AboutIntro({ children }: { children: ReactNode }) {
  const introRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const intro = introRef.current;
    if (!intro || !("IntersectionObserver" in window)) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const portraits = intro.querySelector<HTMLElement>(".about-portraits")!;
        const ink = portraits.querySelector<HTMLElement>(".about-ink")!;
        const main = portraits.querySelector<HTMLElement>(".about-print-main")!;
        const detail = portraits.querySelector<HTMLElement>(".about-print-detail")!;
        const heading = intro.querySelector("h2")!;
        const lines = Array.from(heading.querySelectorAll<HTMLElement>(".about-title-line"));

        // Watch the frames themselves so the lower portrait enters at its own viewport position.
        const entrances = new Map<Element, gsap.core.Animation>();
        const masks = lines.map(line => line.parentElement!);
        gsap.set(masks, { overflow: "clip" });
        entrances.set(
          heading,
          gsap
            .timeline({ paused: true })
            .from(lines, { yPercent: 110, duration: 0.85, stagger: 0.1, ease: "power3.out" }, 0)
            .set(masks, { clearProps: "overflow" })
        );

        for (const frame of [main, detail]) {
          entrances.set(
            frame,
            gsap
              .timeline({ paused: true })
              .fromTo(
                frame,
                { clipPath: "inset(0% 0% 100% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.95,
                  ease: "power3.inOut",
                  clearProps: "clipPath",
                },
                0
              )
              .from(
                frame.querySelector("img"),
                { scale: 1.06, duration: 1.1, ease: "power2.out" },
                0
              )
          );
        }

        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            const animation = entrances.get(entry.target)!;
            if (entry.isIntersecting) animation.play();
            else if (entry.boundingClientRect.bottom <= 0) animation.progress(1);
            else continue;
            observer.unobserve(entry.target);
          }
        });
        for (const target of entrances.keys()) observer.observe(target);

        // Float the image inside its scroll-driven layer so both transforms stay independent.
        const float = gsap.to(ink.querySelector("img"), {
          y: -5,
          rotation: 1.25,
          duration: 3.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          paused: true,
        });
        gsap
          .timeline({
            defaults: { duration: 1, ease: "none" },
            scrollTrigger: {
              trigger: portraits,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              onToggle: self => float.paused(!self.isActive),
            },
          })
          .fromTo(main, { yPercent: 2 }, { yPercent: -2 }, 0)
          .fromTo(ink, { yPercent: 9 }, { yPercent: -9 }, 0)
          .fromTo(detail, { yPercent: 6 }, { yPercent: -6 }, 0);

        return () => observer.disconnect();
      },
      intro
    );
    return () => motion.revert();
  }, []);

  return (
    <div
      ref={introRef}
      className="about-scene-intro mx-auto grid max-w-360 items-center gap-y-10 pt-[clamp(6rem,16svh,11rem)] motion-reduce:pt-20 md:grid-cols-12"
    >
      {children}
    </div>
  );
}
