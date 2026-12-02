"use client";

import type { ReactNode } from "react";

import { useServiceStack } from "../model/useServiceStack";

export function ServiceStack({ children, titles }: { children: ReactNode; titles: string[] }) {
  const { spacerRef, stageRef, viewportRef, progressRef } = useServiceStack();

  return (
    <div ref={spacerRef} className="w-full">
      <div ref={stageRef} className="relative w-full">
        <div ref={viewportRef} className="relative py-2">
          <div className="relative flex flex-col gap-8 md:gap-14">{children}</div>
        </div>
        <div ref={progressRef} className="w-full pt-2 md:pt-4">
          <div aria-hidden="true" className="bg-primary/20 h-0.5">
            <div className="service-progress-fill bg-primary h-full origin-left" />
          </div>
          <ol
            aria-label="Услуги по порядку"
            className="flex flex-col gap-y-2 pt-3 md:flex-row md:pt-4"
          >
            {titles.map((title, index) => (
              <li
                key={title}
                className="text-muted-foreground aria-[current=step]:text-primary flex items-baseline gap-2 pr-2 text-sm leading-tight transition-colors duration-200 aria-[current=step]:font-semibold motion-reduce:transition-none md:w-1/4 md:text-base"
              >
                <span className="text-xs tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                {title}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
