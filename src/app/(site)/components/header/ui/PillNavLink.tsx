"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

type Props = {
  to: string;
  text: string;
  isActive: boolean;
};

// React Bits Pill Nav's circular fill and rolling labels, scoped to one header link.
// https://reactbits.dev/components/pill-nav
export const PillNavLink = ({ to, text, isActive }: Props) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const updateRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const link = linkRef.current;
    if (!link) return;

    const motion = gsap.matchMedia();
    motion.add(
      {
        desktop: "(min-width: 1024px)",
        finePointer: "(hover: hover) and (pointer: fine)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      context => {
        if (!context.conditions?.desktop) return;
        const { finePointer, reduced } = context.conditions;
        const fill = link.querySelector<HTMLElement>(".site-header__pill-fill");
        const label = link.querySelector<HTMLElement>(".site-header__pill-label");
        const alternate = link.querySelector<HTMLElement>(".site-header__pill-alternate");
        if (!fill || !label || !alternate) return;

        const measure = () => {
          // Reach the top corners from a circle centered at the bottom of the pill.
          const reach = Math.ceil(2 * Math.hypot(link.offsetWidth / 2, link.offsetHeight)) + 2;
          link.style.setProperty("--pill-reach", `${reach}px`);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(link);

        const timeline = gsap.timeline({
          paused: true,
          defaults: { duration: 0.28, ease: "power3.out" },
        });

        if (reduced) {
          gsap.set(fill, { x: 0, y: 0, xPercent: -50, yPercent: 50, opacity: 0 });
          gsap.set(alternate, { y: 0, yPercent: 0, opacity: 0 });
          timeline
            .to(fill, { opacity: 1, duration: 0.12 }, 0)
            // Switch opaque labels with the surface to retain contrast during the fade.
            .set(label, { opacity: 0 }, 0.025)
            .set(alternate, { opacity: 1 }, 0.025);
        } else {
          // Translate the circle from below instead of scaling from zero.
          gsap.set(fill, { x: 0, y: 0, xPercent: -50, yPercent: 100 });
          gsap.set(alternate, { y: 0, yPercent: 150 });
          timeline
            .to(fill, { yPercent: 50 }, 0)
            .to(label, { yPercent: -150 }, 0)
            .to(alternate, { yPercent: 0 }, 0);
        }

        let hovered = false;
        const update = () => {
          if (link.matches(":focus-visible")) {
            timeline.progress(1).pause();
          } else if (hovered || link.hasAttribute("aria-current")) {
            timeline.timeScale(1).play();
          } else {
            timeline.timeScale(1.4).reverse();
          }
        };
        const enter = (event: PointerEvent) => {
          if (!finePointer || event.pointerType === "touch") return;
          hovered = true;
          update();
        };
        const leave = () => {
          hovered = false;
          update();
        };
        const blur = () => {
          if (hovered || link.hasAttribute("aria-current")) update();
          else timeline.progress(0).pause();
        };

        updateRef.current = update;

        link.addEventListener("pointerenter", enter);
        link.addEventListener("pointerleave", leave);
        link.addEventListener("pointercancel", leave);
        link.addEventListener("focus", update);
        link.addEventListener("blur", blur);
        if (finePointer) hovered = link.matches(":hover");
        update();

        return () => {
          updateRef.current = null;
          observer.disconnect();
          link.style.removeProperty("--pill-reach");
          link.removeEventListener("pointerenter", enter);
          link.removeEventListener("pointerleave", leave);
          link.removeEventListener("pointercancel", leave);
          link.removeEventListener("focus", update);
          link.removeEventListener("blur", blur);
        };
      },
      link
    );

    return () => motion.revert();
  }, []);

  useEffect(() => {
    updateRef.current?.();
  }, [isActive]);

  return (
    <a
      ref={linkRef}
      href={`#${to}`}
      className="text-foreground relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-3.25 font-medium xl:px-4"
      aria-current={isActive ? "location" : undefined}
    >
      <span
        className="site-header__pill-fill bg-primary pointer-events-none absolute bottom-0 left-1/2 -z-1 aspect-square rounded-full"
        aria-hidden="true"
      />
      <span className="site-header__pill-label inline-block">{text}</span>
      <span
        className="site-header__pill-alternate text-primary-foreground pointer-events-none absolute"
        aria-hidden="true"
      >
        {text}
      </span>
    </a>
  );
};
