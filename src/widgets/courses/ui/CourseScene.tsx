"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";

import { useCourseReveal } from "../model/useCourseReveal";

export function CourseScene({ children }: { children: ReactNode }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { sceneRef, frameRef, photoRef } = useCourseReveal(imageFailed);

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
