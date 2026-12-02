import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

export type TextEffect = "scroll-float" | "fade-content";

const timing = {
  duration: 0.64,
  ease: "sine.out",
};

export function createTextEntrance(element: HTMLElement, effect: TextEffect, fromOpacity: number) {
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
