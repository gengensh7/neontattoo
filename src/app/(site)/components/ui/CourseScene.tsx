"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

export function CourseScene({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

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

  return (
    <div ref={sceneRef} className="group/course">
      <div className="flex flex-col justify-end group-data-reveal/course:min-h-[35svh]">
        {children}
      </div>
      {!imageFailed && (
        <div
          ref={frameRef}
          className="relative mx-auto mt-6 aspect-5/4 max-h-[60svh] w-full max-w-4xl overflow-clip rounded-2xl sm:mt-8 sm:aspect-video sm:rounded-3xl"
        >
          <div ref={photoRef} className="bg-secondary absolute inset-0">
            <Image
              src="/images/about-neon-tattoo-studio-1.webp"
              alt="Чёрно-белый крупный план татуировок на кисти и предплечье"
              fill
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover md:object-top"
              onError={() => setImageFailed(true)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
