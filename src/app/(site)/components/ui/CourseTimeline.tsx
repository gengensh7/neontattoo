"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useLayoutEffect, useRef } from "react";

import { ScrollFloat } from "@/components/shared/TypographyMotion";

export function CourseTimeline({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    const art = artRef.current;
    if (!root || !track || !fill || !art) return;
    const steps = Array.from(track.querySelectorAll<HTMLElement>(".course-step"));
    const stops = Array.from(track.querySelectorAll<HTMLElement>(".course-stop"));
    const last = stops.length - 1;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        let thresholds: number[] = [];
        let current = -1;
        const markStep = ({ progress }: ScrollTrigger) => {
          const next = Math.max(
            0,
            thresholds.findLastIndex(value => value <= progress)
          );
          if (current === next) return;
          steps[current]?.removeAttribute("aria-current");
          steps[next].setAttribute("aria-current", "step");
          steps.forEach((step, index) => step.toggleAttribute("data-reached", index <= next));
          current = next;
        };

        const journey = gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: {
            trigger: stops[0],
            endTrigger: stops[last],
            start: "center 55%",
            end: "center 55%",
            scrub: true,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onRefresh: self => {
              const centers = stops.map(stop => {
                const rect = stop.getBoundingClientRect();
                return rect.top + rect.height / 2;
              });
              const length = centers[last] - centers[0];
              fill.style.top = `${centers[0] - track.getBoundingClientRect().top}px`;
              fill.style.height = `${length}px`;
              thresholds = centers.map(center => (center - centers[0]) / length);
              markStep(self);
            },
            onUpdate: markStep,
          },
        });
        journey
          .fromTo(fill, { scaleY: 0 }, { scaleY: 1 }, 0)
          .fromTo(
            art,
            { y: () => art.offsetHeight * 0.06 },
            { y: () => -art.offsetHeight * 0.12 },
            0
          );

        // The outer layer follows the scroll. The ink floats only while it is on screen.
        const float = gsap.fromTo(
          art.querySelector("img"),
          { y: -3, rotation: -2 },
          {
            y: 3,
            rotation: 2,
            duration: 3.6,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: true,
          }
        );
        const visibility = new IntersectionObserver(([entry]) =>
          float.paused(!entry.isIntersecting)
        );
        visibility.observe(art);

        return () => {
          visibility.disconnect();
          fill.style.removeProperty("height");
          fill.style.removeProperty("top");
          steps.forEach(step => {
            step.removeAttribute("aria-current");
            step.removeAttribute("data-reached");
          });
        };
      },
      root
    );
    return () => media.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="mt-8 flex flex-col gap-4 md:mt-10 md:flex-row md:items-start md:gap-8 lg:gap-12"
    >
      <div className="flex items-center justify-between gap-3 md:top-28 md:w-1/3 md:shrink-0 md:flex-col md:items-start md:gap-3 md:motion-safe:sticky">
        <ScrollFloat>
          <h3
            id="course-program-title"
            className="text-3xl leading-none font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            Программы обучения
          </h3>
        </ScrollFloat>
        <div
          ref={artRef}
          aria-hidden="true"
          className="pointer-events-none w-20 shrink-0 select-none sm:w-28 md:w-48 lg:w-56"
        >
          <Image
            src="/images/liquid-splash-3.webp"
            width={1536}
            height={1024}
            alt=""
            sizes="(min-width: 1024px) 224px, (min-width: 768px) 192px, (min-width: 640px) 112px, 80px"
            className="h-auto w-full object-contain"
            onError={() => {
              if (artRef.current) artRef.current.hidden = true;
              ScrollTrigger.refresh();
            }}
          />
        </div>
      </div>
      <div ref={trackRef} className="relative isolate min-w-0 flex-1">
        <span
          ref={fillRef}
          aria-hidden="true"
          className="bg-primary pointer-events-none absolute left-2 z-10 w-0.5 origin-top -translate-x-1/2"
        />
        <ol role="list" aria-labelledby="course-program-title">
          {children}
        </ol>
      </div>
    </div>
  );
}
