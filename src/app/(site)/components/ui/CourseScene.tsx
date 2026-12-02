"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

export function CourseScene({ children, intro }: { children: ReactNode; intro: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useLayoutEffect(() => {
    if (imageFailed) {
      ScrollTrigger.refresh();
      return;
    }
    const track = trackRef.current;
    const stage = stageRef.current;
    const photo = photoRef.current;
    const intro = introRef.current;
    if (!track || !stage || !photo || !intro) return;

    const aperture = stage.querySelector<HTMLElement>(".course-aperture")!;
    const [leftWord, rightWord] = stage.querySelectorAll<HTMLElement>(".course-word");
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        motion:
          "(prefers-reduced-motion: no-preference) and ((min-width: 640px) or (min-height: 500px))",
        stacked: "(max-width: 1023px) and (min-height: 500px)",
      },
      context => {
        if (!context.conditions?.motion) return;
        const stacked = Boolean(context.conditions.stacked);
        const axis = stacked ? "y" : "x";
        track.dataset.expanding = stacked ? "stacked" : "inline";

        const title = aperture.parentElement!;
        const measure = () => {
          const slot = aperture.getBoundingClientRect();
          const frame = photo.getBoundingClientRect();
          const top = slot.top - frame.top;
          const right = frame.right - slot.right;
          const bottom = frame.bottom - slot.bottom;
          const left = slot.left - frame.left;
          const gap = parseFloat(getComputedStyle(title).rowGap);
          const topLine = stacked ? leftWord.offsetHeight + gap : 0;
          const bottomLine = stacked ? rightWord.offsetHeight + gap : 0;
          return {
            closed: `inset(${top}px ${right}px ${bottom}px ${left}px round ${leftWord.offsetHeight / 2}px)`,
            open: `inset(${topLine}px 0px ${bottomLine}px 0px round ${getComputedStyle(photo).borderRadius})`,
            firstTravel: stacked ? topLine - top : -left,
            lastTravel: stacked ? bottom - bottomLine : right,
            introLift: (frame.height - title.offsetHeight) / 2,
          };
        };

        let opening = measure();
        const scene = gsap.timeline({
          defaults: { duration: 1, ease: "sine.inOut" },
          scrollTrigger: {
            trigger: track,
            start: "top 30%",
            end: () => `bottom ${stage.offsetHeight + parseFloat(getComputedStyle(stage).top)}px`,
            scrub: true,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              opening = measure();
            },
          },
        });

        scene
          .fromTo(photo, { clipPath: () => opening.closed }, { clipPath: () => opening.open }, 0)
          .fromTo(
            photo.querySelector("img"),
            { xPercent: 8, yPercent: stacked ? 30 : 12 },
            { xPercent: 0, yPercent: 0 },
            0
          )
          .fromTo(leftWord, { [axis]: 0 }, { [axis]: () => opening.firstTravel }, 0)
          .fromTo(
            rightWord,
            { [axis]: 0, skewX: 0 },
            { [axis]: () => opening.lastTravel, skewX: stacked ? 0 : -12 },
            0
          )
          .fromTo(intro, { y: () => -opening.introLift }, { y: 0 }, 0);

        return () => {
          delete track.dataset.expanding;
        };
      },
      track
    );
    return () => media.revert();
  }, [imageFailed]);

  return (
    <div ref={trackRef} className="group/course relative">
      <div ref={stageRef} className="top-24 group-data-expanding/course:sticky">
        <div className="relative isolate overflow-clip">
          <div className="z-10 mb-5 flex items-center group-data-expanding/course:absolute group-data-expanding/course:inset-0 group-data-expanding/course:mb-0">
            {children}
          </div>
          {!imageFailed && (
            <div
              ref={photoRef}
              className="bg-secondary relative h-88 max-h-[62svh] overflow-hidden rounded-xl group-data-[expanding=stacked]/course:h-116 sm:h-96 md:h-112 md:group-data-[expanding=stacked]/course:h-160 lg:h-128 xl:h-112"
            >
              <Image
                src="/images/about-neon-tattoo-studio-1.webp"
                alt="Чёрно-белый крупный план татуировок на кисти и предплечье"
                fill
                sizes="(min-width: 1536px) 1504px, (min-width: 1280px) 1248px, (min-width: 1024px) 992px, (min-width: 768px) 736px, (min-width: 640px) 608px, 100vw"
                className="object-cover object-top"
                onError={() => setImageFailed(true)}
              />
            </div>
          )}
        </div>
        <div ref={introRef}>{intro}</div>
      </div>
      <div aria-hidden="true" className="hidden h-40 group-data-expanding/course:block md:h-56" />
    </div>
  );
}
