"use client";

import type { ReactNode } from "react";

import { ScrollFloat } from "@/components/shared/TypographyMotion";

import { useCourseTimeline } from "../model/useCourseTimeline";
import { CourseProgramArt } from "./CourseProgramArt";

export function CourseTimeline({ children }: { children: ReactNode }) {
  const { rootRef, trackRef, fillRef, artRef } = useCourseTimeline();

  return (
    <div
      ref={rootRef}
      className="mt-12 flex flex-col gap-7 md:mt-16 lg:mt-20 lg:flex-row lg:items-start lg:gap-10 xl:mt-24 xl:gap-16"
    >
      <div className="flex flex-col-reverse items-center gap-3 text-center lg:top-28 lg:w-3/8 lg:shrink-0 lg:flex-col lg:items-start lg:gap-4 lg:text-left lg:motion-safe:sticky">
        <ScrollFloat>
          <h3
            id="course-program-title"
            className="text-2xl leading-none font-medium tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Программы обучения
          </h3>
        </ScrollFloat>
        <CourseProgramArt ref={artRef} />
      </div>
      <div ref={trackRef} className="relative isolate min-w-0 flex-1">
        <span
          ref={fillRef}
          aria-hidden="true"
          className="bg-primary pointer-events-none absolute left-2 z-10 w-0.5 origin-top -translate-x-1/2"
        />
        <ol role="list" aria-labelledby="course-program-title">
          {children}
        </ol>
      </div>
    </div>
  );
}
