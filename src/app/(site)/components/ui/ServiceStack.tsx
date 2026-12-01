"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useLayoutEffect, useRef } from "react";

function addTilt(card: HTMLElement, signal: AbortSignal) {
  const surface = card.querySelector<HTMLElement>(".service-surface")!;
  const light = card.querySelector<HTMLElement>(".service-light")!;
  const ease = { duration: 0.3, ease: "power3.out" };
  const pitch = gsap.quickTo(surface, "rotationX", ease);
  const turn = gsap.quickTo(surface, "rotationY", ease);
  const lift = gsap.quickTo(surface, "y", ease);
  const lightX = gsap.quickTo(light, "xPercent", ease);
  const lightY = gsap.quickTo(light, "yPercent", ease);

  card.addEventListener(
    "pointermove",
    event => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      pitch(-y * 4);
      turn(x * 4);
      lift(-3);
      lightX(x * 45);
      lightY(y * 35);
    },
    { signal }
  );

  function settle() {
    pitch(0);
    turn(0);
    lift(0);
    lightX(0);
    lightY(0);
  }
  card.addEventListener("pointerleave", settle, { signal });
  card.addEventListener("pointercancel", settle, { signal });
}

// The list keeps its normal reading order and dimensions inside a one-card viewport.
function pinCards(
  stage: HTMLElement,
  spacer: HTMLElement,
  list: HTMLElement,
  cards: HTMLElement[],
  height: number,
  edge: number,
  desktop: boolean
) {
  const last = cards.length - 1;
  const pinTop = () =>
    Math.min(Math.max(88, Math.round(window.innerHeight * 0.14)), window.innerHeight - height - 16);
  gsap.set(stage, { height, overflowY: "clip" });
  const scene = gsap.timeline({
    scrollTrigger: {
      trigger: spacer,
      start: () => `top ${pinTop()}px`,
      end: () => `+=${list.offsetHeight + 16 - height}`,
      pin: stage,
      pinSpacer: spacer,
      pinSpacing: true,
      scrub: 0.3,
      invalidateOnRefresh: true,
    },
  });

  // Leave reading time on either side of each handoff. Only the two exchanging cards move.
  const hold = 0.18;
  const duration = 1 - 2 * hold;
  cards.slice(1).forEach((card, index) => {
    const at = index + hold;
    const previous = cards[index];
    scene
      .fromTo(
        card,
        {
          y: () => height - card.offsetTop,
          rotationX: desktop ? 1.5 : 0,
          scale: 0.99,
          transformPerspective: 1200,
        },
        {
          y: () => (index + 1) * edge - card.offsetTop,
          rotationX: 0,
          scale: 1,
          duration,
          ease: "sine.inOut",
          immediateRender: false,
        },
        at
      )
      .to(previous, { scale: 1 - (last - index) * 0.02, duration, ease: "sine.inOut" }, at)
      .to(
        previous.querySelector(".service-shade"),
        { opacity: 0.42, duration, ease: "sine.inOut" },
        at
      );
  });
  scene.to({}, { duration: hold });
  const pin = scene.scrollTrigger!;
  pin.refresh();

  function revealFocus(event: FocusEvent) {
    const target = event.target;
    if (!(target instanceof HTMLAnchorElement) || !target.matches(":focus-visible")) return;
    const index = cards.indexOf(target.closest<HTMLElement>(".service-card")!);
    if (index < 0) return;
    const bounds = cards[index].getBoundingClientRect();
    const link = target.getBoundingClientRect();
    const hit = document.elementFromPoint(link.left + link.width / 2, link.top + link.height / 2);
    if (bounds.top >= 80 && bounds.bottom <= window.innerHeight && target.contains(hit)) return;
    pin.scroll(pin.start + ((pin.end - pin.start) * index) / last);
    ScrollTrigger.update();
    pin.getTween()?.progress(1);
  }
  stage.addEventListener("focusin", revealFocus);
  return () => stage.removeEventListener("focusin", revealFocus);
}

export function ServiceStack({ children }: { children: ReactNode }) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const spacer = spacerRef.current;
    const list = listRef.current;
    if (!stage || !spacer || !list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>(".service-card"));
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

        const measure = () => {
          // Include the surface lift, the exposed edges and clearance below the fixed header.
          const height = Math.max(...cards.map((card, i) => card.offsetHeight + i * edge)) + 16;
          if (height === previousHeight) return;
          previousHeight = height;
          fit.revert();
          fit.add(
            `(min-height: ${Math.max(560, height + 104)}px)`,
            () => pinCards(stage, spacer, list, cards, height, edge, desktop),
            stage
          );
        };
        measure();
        const observer = new ResizeObserver(measure);
        cards.forEach(card => observer.observe(card));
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
        cards.forEach(card => addTilt(card, events.signal));
        return () => events.abort();
      },
      stage
    );
    return () => media.revert();
  }, []);

  return (
    <div ref={spacerRef} className="w-full">
      <div ref={stageRef} className="relative w-full py-2">
        <div ref={listRef} className="relative flex flex-col gap-8 md:gap-14">
          {children}
        </div>
      </div>
    </div>
  );
}
