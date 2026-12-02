import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

export function usePrinciplesProgress() {
  const storyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const track = trackRef.current;
    const steps = stepsRef.current;
    const fill = fillRef.current;
    if (!story || !track || !steps || !fill) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const chapters = track.querySelectorAll<HTMLElement>("[data-chapter]");
        const markers = steps.querySelectorAll("li");
        let chapterStarts: number[] = [];
        let activeStep = -1;

        function updateActiveStep({ progress }: ScrollTrigger) {
          const step = Math.max(
            0,
            chapterStarts.findLastIndex(start => progress >= start)
          );
          if (step === activeStep) return;

          markers[activeStep]?.removeAttribute("aria-current");
          chapters[activeStep]?.removeAttribute("data-active");
          markers[step].setAttribute("aria-current", "step");
          chapters[step].setAttribute("data-active", "");
          activeStep = step;
        }

        story.dataset.storyReady = "";
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: "top 55%",
              end: "bottom 55%",
              scrub: true,
              onRefresh: self => {
                chapterStarts = Array.from(
                  chapters,
                  chapter => chapter.offsetTop / track.offsetHeight
                );
                updateActiveStep(self);
              },
              onUpdate: updateActiveStep,
            },
          }
        );

        return () => {
          delete story.dataset.storyReady;
          markers[activeStep]?.removeAttribute("aria-current");
          chapters[activeStep]?.removeAttribute("data-active");
        };
      },
      story
    );

    return () => motion.revert();
  }, []);

  return { storyRef, trackRef, stepsRef, fillRef };
}
