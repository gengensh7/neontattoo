"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { FadeContent } from "@/components/shared/TypographyMotion";

export function CourseScene({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useLayoutEffect(() => {
    if (imageFailed) {
      ScrollTrigger.refresh();
      return;
    }
    const track = trackRef.current;
    const stage = stageRef.current;
    const photo = photoRef.current;
    const caption = captionRef.current;
    if (!track || !stage || !photo || !caption) return;

    const aperture = stage.querySelector<HTMLElement>(".course-aperture")!;
    const [leftWord, rightWord] = stage.querySelectorAll<HTMLElement>(".course-word");
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        stacked: "(max-width: 847px) and (min-height: 500px)",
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
          const line = stacked
            ? leftWord.offsetHeight + parseFloat(getComputedStyle(title).rowGap)
            : 0;
          return {
            closed: `inset(${top}px ${right}px ${bottom}px ${left}px round ${leftWord.offsetHeight / 2}px)`,
            open: `inset(${line}px 0px ${line}px 0px round ${getComputedStyle(photo).borderRadius})`,
            firstTravel: stacked ? line - top : -left,
            lastTravel: stacked ? bottom - line : right,
            captionLift: (frame.height - title.offsetHeight) / 2,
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
            { [axis]: () => opening.lastTravel, skewX: -12 },
            0
          )
          .fromTo(caption, { y: () => -opening.captionLift }, { y: 0 }, 0);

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
      <figure ref={stageRef} className="top-24 group-data-expanding/course:sticky">
        <div className="relative isolate overflow-clip">
          <div className="z-10 mb-5 flex items-center group-data-expanding/course:absolute group-data-expanding/course:inset-0 group-data-expanding/course:mb-0">
            {children}
          </div>
          {!imageFailed && (
            <div
              ref={photoRef}
              className="bg-secondary relative h-88 max-h-[62svh] overflow-hidden rounded-xl group-data-[expanding=stacked]/course:h-116 sm:h-96 md:h-112 md:group-data-[expanding=stacked]/course:h-160 lg:h-128 xl:h-144"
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
        <figcaption
          ref={captionRef}
          className="relative flex items-center justify-center gap-4 pt-4"
        >
          <span aria-hidden="true" className="bg-primary-strong h-px w-6 shrink-0 sm:w-12" />
          <FadeContent>
            <p className="text-muted-foreground text-center text-sm sm:text-base">
              Курсы тату-мастера в Кишинёве
            </p>
          </FadeContent>
          <span aria-hidden="true" className="bg-primary-strong h-px w-6 shrink-0 sm:w-12" />
        </figcaption>
      </figure>
      <div
        aria-hidden="true"
        className="hidden h-80 max-h-[55svh] group-data-expanding/course:block md:h-96 xl:h-112"
      />
    </div>
  );
}
