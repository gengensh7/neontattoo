"use client";

import Image from "next/image";
import type { Ref } from "react";

export function CourseProgramArt({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-40 shrink-0 select-none sm:w-48 lg:w-full lg:max-w-80 lg:px-4 lg:pt-9 lg:pb-6 xl:max-w-96 xl:pt-10"
    >
      <div ref={ref}>
        <Image
          src="/images/liquid-splash-3.webp"
          width={1536}
          height={1024}
          alt=""
          sizes="(min-width: 1280px) 352px, (min-width: 1024px) 288px, (min-width: 640px) 192px, 160px"
          className="h-auto w-full"
          onError={event => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
      </div>
    </div>
  );
}
