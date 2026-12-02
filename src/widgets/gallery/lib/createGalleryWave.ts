import { gsap } from "gsap";

export function createGalleryWave(gallery: HTMLElement, compact: boolean) {
  const depth = compact ? -185 : -300;
  const frames = Array.from(
    gallery.querySelectorAll<HTMLElement>("[data-gallery-frame]"),
    (slot, index) => ({
      slot,
      print: slot.querySelector("a")!,
      pitch: (265 + 25 * Math.sin(index * 1.9)) * (compact ? 0.8 : 1),
      yaw: 20 * Math.sin(index * 1.5 + 0.4),
      roll: (compact ? 24 : 46) * Math.cos(index * 2.2 + 0.7),
      start: 0,
      span: 1,
      previous: NaN,
    })
  );
  if (!frames.length) return null;
  let travel = 0;

  function draw(progress: number) {
    const position = progress * travel;
    for (const frame of frames) {
      const p = gsap.utils.clamp(0, 1, (position - frame.start) / frame.span);
      if (p === frame.previous) continue;
      frame.previous = p;
      // Variation 2 is face-on and farthest away halfway through each turn.
      const turn = 1 - 2 * p;
      const z = depth * Math.sin(Math.PI * p) ** 4;
      frame.print.style.transform =
        `translateZ(${z}px) rotateZ(${turn * frame.roll}deg) ` +
        `rotateY(${turn * frame.yaw}deg) rotateX(${turn * frame.pitch}deg)`;
    }
  }

  function measure(scrollDistance: number) {
    // Measure the stationary slots only on refresh, never during a scroll frame.
    const bounds = frames.map(frame => frame.slot.getBoundingClientRect());
    const top = bounds[0].top;
    travel = scrollDistance;
    const viewportSpan = travel - (bounds[bounds.length - 1].bottom - top);
    frames.forEach((frame, i) => {
      frame.start = bounds[i].top - top;
      frame.span = bounds[i].height + viewportSpan;
    });
  }

  return {
    first: frames[0].slot,
    last: frames[frames.length - 1].slot,
    draw,
    measure,
    reset() {
      for (const { print } of frames) print.style.removeProperty("transform");
    },
  };
}
