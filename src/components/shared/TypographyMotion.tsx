"use client";

import { Slot } from "@radix-ui/react-slot";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactElement, useLayoutEffect, useRef } from "react";

import { createTextEntrance, type TextEffect } from "@/lib/motion/createTextEntrance";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type MotionProps = {
  children: ReactElement;
  playback?: "viewport" | "intro" | "scene";
};

const viewport = {
  start: "clamp(top bottom)",
  end: "clamp(top 64%)",
};

function TextMotion({
  effect,
  children,
  playback = "viewport",
}: MotionProps & { effect: TextEffect }) {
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
        const tween = createTextEntrance(element, effect, playback === "intro" ? 0.2 : 0.85);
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
