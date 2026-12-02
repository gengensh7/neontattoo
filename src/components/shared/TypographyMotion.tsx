"use client";

import { Slot } from "@radix-ui/react-slot";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { type ReactElement, useLayoutEffect, useRef } from "react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

type Effect = "scroll-float" | "fade-content";
type MotionProps = {
  children: ReactElement;
  playback?: "viewport" | "intro" | "scene";
};

const timing = {
  duration: 0.64,
  ease: "sine.out",
};

const viewport = {
  start: "clamp(top bottom)",
  end: "clamp(top 64%)",
};

function entrance(element: HTMLElement, effect: Effect, fromOpacity: number) {
  if (effect === "fade-content") {
    return gsap.fromTo(element, { opacity: fromOpacity }, { ...timing, opacity: 1 });
  }

  const runs = element.querySelectorAll("[data-float-text]");
  const { words } = SplitText.create(runs.length ? runs : element, {
    type: "words",
    tag: "span",
    wordsClass: "inline-block",
    aria: "none",
  });
  return gsap.fromTo(
    words,
    { opacity: fromOpacity, yPercent: 60 },
    { ...timing, opacity: 1, yPercent: 0, stagger: { amount: 0.18 } }
  );
}

// The film owns this interval. Fit both entrances inside its existing handoff.
export function addHandoffText(scene: gsap.core.Timeline, intro: HTMLElement) {
  for (const element of intro.querySelectorAll<HTMLElement>("[data-type-scene]")) {
    const effect = element.dataset.typeMotion;
    if (effect === "scroll-float" || effect === "fade-content") {
      scene.add(entrance(element, effect, 0).totalDuration(0.2), "handoff");
    }
  }
}

function TextMotion({ effect, children, playback = "viewport" }: MotionProps & { effect: Effect }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = gsap.matchMedia();
    // A short viewport uses ordinary document flow instead of the pinned film.
    const query =
      playback === "scene"
        ? "(prefers-reduced-motion: no-preference) and (max-height: 559px)"
        : "(prefers-reduced-motion: no-preference)";
    media.add(
      query,
      () => {
        // A scrub can rest on its first frame. Keep even muted reading text legible there.
        const tween = entrance(element, effect, playback === "intro" ? 0.2 : 0.85);
        if (playback !== "intro") {
          ScrollTrigger.create({
            trigger: element,
            animation: tween,
            ...viewport,
            scrub: effect === "scroll-float" ? 0.25 : false,
            once: effect === "fade-content",
          });
        }
      },
      element
    );
    return () => media.revert();
  }, [children, effect, playback]);

  return (
    <Slot ref={ref} data-type-motion={effect} data-type-scene={playback === "scene" || undefined}>
      {children}
    </Slot>
  );
}

export function ScrollFloat(props: MotionProps) {
  return <TextMotion {...props} effect="scroll-float" />;
}

export function FadeContent(props: MotionProps) {
  return <TextMotion {...props} effect="fade-content" />;
}
