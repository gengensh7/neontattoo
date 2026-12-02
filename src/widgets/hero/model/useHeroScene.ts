import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { createTextEntrance } from "@/lib/motion/createTextEntrance";

import { createVideoScrubber, LAST_VIDEO_FRAME } from "../lib/createVideoScrubber";

export function useHeroScene() {
  const storyRef = useRef<HTMLDivElement>(null);
  const pinSpacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const pinSpacer = pinSpacerRef.current;
    const video = videoRef.current;
    if (!story || !stage || !pinSpacer || !video) return;

    const track = story.querySelector<HTMLElement>(".ink-story-track");
    if (!track) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(
      {
        animate: "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
        reduce: "(prefers-reduced-motion: reduce), (max-height: 559px)",
      },
      context => {
        if (!context.conditions?.animate) return;

        const media = story.querySelector<HTMLElement>(".ink-media");
        const copy = story.querySelector<HTMLElement>(".hero-copy");
        const furniture = story.querySelectorAll<HTMLElement>("[data-hero-furniture]");
        const handoff = story.querySelector<HTMLElement>("[data-about-handoff]");
        const videoScrubber = createVideoScrubber(video, story);
        story.dataset.motion = "enhanced";

        const scene = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "koi-story",
            trigger: track,
            start: "top top",
            end: () => `+=${track.clientHeight - stage.clientHeight}`,
            pin: stage,
            // Keep the animated subtree attached during hydration and refresh.
            pinSpacer,
            pinSpacing: false,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        scene
          .addLabel("ink", 0)
          .addLabel("transformation", 0.08)
          .addLabel("koi", 0.5)
          .addLabel("handoff", 0.62)
          .to(
            videoScrubber.playhead,
            {
              frame: LAST_VIDEO_FRAME,
              duration: 0.86,
              onUpdate: videoScrubber.requestSeek,
            },
            "ink"
          )
          .to(copy, { autoAlpha: 0, y: -48, duration: 0.22 }, "transformation")
          .to(furniture, { autoAlpha: 0, duration: 0.12 }, "transformation")
          .to(
            media,
            {
              x: () => (window.innerWidth >= 1024 ? -window.innerWidth * 0.11 : 0),
              y: () => (window.innerWidth >= 1024 ? 0 : stage.clientHeight * 0.16),
              duration: 0.4,
              ease: "power1.inOut",
            },
            0.18
          )
          .to(
            media,
            {
              scale: () => (window.innerWidth >= 1024 ? 0.74 : 0.82),
              x: () => (window.innerWidth >= 1024 ? window.innerWidth * 0.14 : 0),
              duration: 0.3,
              ease: "power1.inOut",
            },
            "koi"
          )
          .to(
            media,
            { y: () => stage.clientHeight * 0.54, duration: 0.42, ease: "power1.inOut" },
            0.58
          )
          .to(media, { autoAlpha: 0, duration: 0.24 }, 0.64);

        // The About copy enters on the film's clock, including during reverse scrolling.
        if (handoff) {
          for (const element of handoff.querySelectorAll<HTMLElement>("[data-type-scene]")) {
            const effect = element.dataset.typeMotion;
            if (effect === "scroll-float" || effect === "fade-content") {
              scene.add(createTextEntrance(element, effect, 0).totalDuration(0.2), "handoff");
            }
          }
        }

        // Honor an anchor or a restored scroll position before the first seek.
        scene.scrollTrigger?.refresh();
        videoScrubber.requestSeek();

        return () => {
          videoScrubber.dispose();
          delete story.dataset.motion;
        };
      },
      story
    );

    return () => motion.revert();
  }, []);

  return { storyRef, pinSpacerRef, stageRef, videoRef };
}
