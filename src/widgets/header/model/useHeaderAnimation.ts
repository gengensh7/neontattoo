import { gsap } from "gsap";
import { type RefObject, useEffect } from "react";

export function useHeaderAnimation(headerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const motion = gsap.matchMedia(header);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(header, {
        opacity: 0,
        y: -12,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });

    let frame = 0;
    const updateDocked = () => {
      frame = 0;
      const docked = String(window.scrollY > 32);
      if (header.dataset.docked !== docked) header.dataset.docked = docked;
    };
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateDocked);
    }

    updateDocked();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      cancelAnimationFrame(frame);
      motion.revert();
    };
  }, [headerRef]);
}
