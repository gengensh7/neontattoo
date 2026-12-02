"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useLayoutEffect, useRef } from "react";

function addTilt(card: HTMLElement, signal: AbortSignal) {
  const surface = card.querySelector<HTMLElement>(".service-surface")!;
  const reflection = card.querySelector<HTMLElement>(".service-reflection")!;
  const foil = card.querySelector<HTMLElement>(".service-foil")!;
  const ease = { duration: 0.48, ease: "power3.out" };
  const pitch = gsap.quickTo(surface, "rotationX", ease);
  const turn = gsap.quickTo(surface, "rotationY", ease);
  const intensity = gsap.quickTo(reflection, "opacity", ease);
  const lightX = gsap.quickTo(foil, "xPercent", ease);
  const lightY = gsap.quickTo(foil, "yPercent", ease);

  card.addEventListener(
    "pointermove",
    event => {
      if (event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      pitch(-y * 5);
      turn(x * 4);
      intensity(0.75);
      lightX(x * 52);
      lightY(y * 42);
    },
    { signal }
  );

  function settle() {
    pitch(0);
    turn(0);
    intensity(0);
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
  viewport: HTMLElement,
  progress: HTMLElement,
  cards: HTMLElement[],
  height: number,
  edge: number,
  desktop: boolean
) {
  const last = cards.length - 1;
  gsap.set(viewport, { height, overflowY: "clip" });

  const pinTop = () => Math.round((window.innerHeight - stage.offsetHeight + 80) / 2);
  const steps = Array.from(progress.querySelectorAll("li"));
  const fill = progress.querySelector<HTMLElement>(".service-progress-fill")!;
  let current = -1;
  function markStep(index: number) {
    if (current === index) return;
    steps[current]?.removeAttribute("aria-current");
    steps[index].setAttribute("aria-current", "step");
    current = index;
  }
  markStep(0);
  gsap.set(fill, { scaleX: 1 / cards.length });
  const scene = gsap.timeline({
    scrollTrigger: {
      trigger: spacer,
      start: () => `top ${pinTop()}px`,
      end: () => `+=${Math.round(height * 0.8) * last}`,
      pin: stage,
      pinSpacer: spacer,
      pinSpacing: true,
      scrub: 0.3,
      invalidateOnRefresh: true,
    },
  });

  // Leave reading time on either side of each handoff. Only the two exchanging cards move.
  const hold = 0.22;
  const duration = 1 - 2 * hold;
  // Park every upcoming card beyond the clipping edge, including before its tween starts.
  cards.slice(1).forEach((card, index) => {
    gsap.set(card, { y: height - card.offsetTop });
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
      .to(fill, { scaleX: (index + 2) / cards.length, duration, ease: "sine.inOut" }, at)
      .to(previous, { scale: 1 - (last - index) * 0.02, duration, ease: "sine.inOut" }, at)
      .to(
        previous.querySelector(".service-shade"),
        { opacity: 0.42, duration, ease: "sine.inOut" },
        at
      );
  });
  scene.to({}, { duration: hold });
  scene.eventCallback("onUpdate", () => markStep(Math.round(scene.time())));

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
    window.scrollTo({
      top: pin.start + ((pin.end - pin.start) * index) / last,
      behavior: "instant",
    });
    ScrollTrigger.update();
    pin.getTween()?.progress(1);
  }
  stage.addEventListener("focusin", revealFocus);
  return () => {
    stage.removeEventListener("focusin", revealFocus);
    steps[current].removeAttribute("aria-current");
  };
}

export function ServiceStack({ children, titles }: { children: ReactNode; titles: string[] }) {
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
            () => pinCards(stage, spacer, viewport, progress, cards, height, edge, desktop),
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
        cards.forEach(card => addTilt(card, events.signal));
        return () => events.abort();
      },
      stage
    );
    return () => media.revert();
  }, []);

  return (
    <div ref={spacerRef} className="w-full">
      <div ref={stageRef} className="relative w-full">
        <div ref={viewportRef} className="relative py-2">
          <div className="relative flex flex-col gap-8 md:gap-14">{children}</div>
        </div>
        <div ref={progressRef} className="w-full pt-2 md:pt-4">
          <div aria-hidden="true" className="bg-primary/20 h-0.5">
            <div className="service-progress-fill bg-primary h-full origin-left" />
          </div>
          <ol
            aria-label="Услуги по порядку"
            className="flex flex-col gap-y-2 pt-3 md:flex-row md:pt-4"
          >
            {titles.map((title, index) => (
              <li
                key={title}
                className="text-muted-foreground aria-[current=step]:text-primary flex items-baseline gap-2 pr-2 text-sm leading-tight transition-colors duration-200 aria-[current=step]:font-semibold motion-reduce:transition-none md:w-1/4 md:text-base"
              >
                <span className="text-xs tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                {title}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
