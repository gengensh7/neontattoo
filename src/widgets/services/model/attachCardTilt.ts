import { gsap } from "gsap";

export function attachCardTilt(card: HTMLElement, signal: AbortSignal) {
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
