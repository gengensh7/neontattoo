import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { coursePrograms } from "@/entities/studio-catalog";

import { CourseTimeline } from "./CourseTimeline";

export function CoursePrograms() {
  return (
    <CourseTimeline>
      {coursePrograms.map(({ title, priceEur, days, schedule, practice }) => (
        <li
          key={title}
          className="course-step group/step relative pl-7 not-last:pb-8 sm:pl-9 lg:not-last:pb-10"
        >
          <span
            aria-hidden="true"
            className="bg-primary-strong/50 absolute top-5 left-2 h-full w-0.5 -translate-x-1/2 group-last/step:hidden"
          />
          <span
            aria-hidden="true"
            className="course-stop bg-background border-primary-strong group-data-reached/step:bg-primary group-aria-[current=step]/step:ring-primary/20 absolute top-5 left-2 z-20 size-3 -translate-1/2 rounded-full border-2 group-aria-[current=step]/step:ring-4 motion-safe:transition-colors"
          />
          <div className="flex flex-col items-baseline gap-x-4 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-between">
            <ScrollFloat>
              <h4 className="text-2xl font-medium tracking-tight sm:text-3xl">{title}</h4>
            </ScrollFloat>
            <FadeContent>
              <p className="flex items-baseline gap-2 whitespace-nowrap tabular-nums">
                <strong className="text-primary text-2xl font-medium sm:text-3xl">
                  {priceEur} €
                </strong>
                <span className="text-muted-foreground">/ {days} дней</span>
              </p>
            </FadeContent>
          </div>
          <FadeContent>
            <p className="mt-4 font-medium">{schedule}</p>
          </FadeContent>
          <FadeContent>
            <p className="text-text-secondary mt-1.5 max-w-lg leading-relaxed text-pretty">
              {practice}
            </p>
          </FadeContent>
        </li>
      ))}
    </CourseTimeline>
  );
}
