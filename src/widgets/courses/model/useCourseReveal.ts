import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

export function useCourseReveal(imageFailed: boolean) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const frame = frameRef.current;
    const photo = photoRef.current;
    gsap.registerPlugin(ScrollTrigger);
    if (imageFailed) {
      ScrollTrigger.refresh();
      return;
    }
    if (!scene || !frame || !photo) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        scene.dataset.reveal = "";
        const pillWidth = () => gsap.utils.clamp(128, 224, scene.clientWidth * 0.22);
        const radius = () => pillWidth() / 5;
        const insetY = () => frame.clientHeight / 2 - radius();

        // Lift the closed crop to the top of the frame, just below the heading.
        // The frame opens as it scrolls into view, then leaves with the course introduction.
        gsap.fromTo(
          photo,
          {
            y: () => -insetY(),
            clipPath: () => {
              const insetX = (frame.clientWidth - pillWidth()) / 2;
              return `inset(${insetY()}px ${insetX}px ${insetY()}px ${insetX}px round ${radius()}px)`;
            },
          },
          {
            y: 0,
            clipPath: () =>
              `inset(0px 0px 0px 0px round ${getComputedStyle(frame).borderTopLeftRadius})`,
            ease: "sine.inOut",
            scrollTrigger: {
              trigger: frame,
              start: "top center",
              end: "center 55%",
              scrub: true,
              invalidateOnRefresh: true,
              refreshPriority: -1,
            },
          }
        );

        return () => {
          delete scene.dataset.reveal;
        };
      },
      scene
    );
    return () => media.revert();
  }, [imageFailed]);

  return { sceneRef, frameRef, photoRef };
}
