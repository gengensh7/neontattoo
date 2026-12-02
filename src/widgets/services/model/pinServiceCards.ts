import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type DeckLayout = {
  stage: HTMLElement;
  spacer: HTMLElement;
  viewport: HTMLElement;
  progress: HTMLElement;
  cards: HTMLElement[];
  height: number;
  edge: number;
  desktop: boolean;
};

// The list keeps its normal reading order and dimensions inside a one-card viewport.
export function pinServiceCards({
  stage,
  spacer,
  viewport,
  progress,
  cards,
  height,
  edge,
  desktop,
}: DeckLayout) {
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
