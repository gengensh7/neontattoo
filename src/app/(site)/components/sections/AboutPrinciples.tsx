"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

const principles = [
  {
    number: "01",
    title: "Наш подход",
    description:
      "Мы работаем с идеями, а не шаблонами. Каждый проект начинается с диалога и понимания того, что действительно подходит именно вам.",
  },
  {
    number: "02",
    title: "Опыт и практика",
    description:
      "За нашими работами стоит реальный опыт, уверенная техника и постоянное развитие в современных стилях татуировки.",
  },
  {
    number: "03",
    title: "Честная стоимость",
    description:
      "Мы предлагаем понятные и обоснованные цены без скрытых доплат, вы заранее понимаете результат и стоимость работы.",
  },
  {
    number: "04",
    title: "Внимание к деталям",
    description:
      "Форма, композиция, линии и пропорции, мы уделяем внимание мелочам, которые в итоге создают цельную и гармоничную работу.",
  },
];

export function AboutPrinciples() {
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

  return (
    <div
      ref={storyRef}
      className="group border-primary-strong/50 mx-auto mt-14 max-w-360 border-t pt-8 md:mt-20 md:grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:items-start md:gap-12 lg:mt-24 lg:gap-[8.33%] lg:pt-12"
    >
      <div className="contents md:top-28 md:block group-data-story-ready:md:[@media(min-height:30rem)]:sticky">
        <ScrollFloat>
          <h3 className="text-foreground max-w-[17ch] text-3xl/tight font-medium tracking-tight text-balance lg:text-4xl/tight xl:text-5xl/tight">
            <span data-float-text>Каждый проект начинается</span>{" "}
            <span data-float-text className="text-primary whitespace-nowrap">
              с вашей идеи.
            </span>
          </h3>
        </ScrollFloat>

        <div className="bg-background top-22 z-10 mt-4 hidden py-3 group-data-story-ready:block md:mt-9 md:max-w-72 md:p-0 group-data-story-ready:max-md:[@media(min-height:24rem)]:sticky">
          <div className="bg-border h-0.5 overflow-hidden rounded-full" aria-hidden="true">
            <div ref={fillRef} className="bg-primary h-full origin-left rounded-full" />
          </div>
          <ol
            ref={stepsRef}
            role="list"
            aria-label="Этапы"
            className="mt-3 grid grid-cols-4 gap-2.5 text-sm font-medium md:mt-5 md:grid-cols-1 md:gap-3"
          >
            {principles.map(({ number, title }) => (
              <li
                key={number}
                className="text-muted-foreground aria-[current=step]:text-primary grid grid-cols-[2ch_1fr] items-baseline gap-4 tabular-nums transition-colors duration-200 aria-[current=step]:font-bold"
              >
                <span aria-hidden="true">{number}</span>
                <span className="max-md:sr-only">{title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ol ref={trackRef} role="list" className="relative mt-8 md:mt-0">
        {principles.map(({ number, title, description }) => (
          <li
            key={number}
            data-chapter
            className="group/chapter border-border data-active:border-primary-strong/50 grid grid-cols-[2ch_minmax(0,1fr)] items-baseline gap-4 border-t pt-6 pb-8 first:border-t-0 first:pt-0 last:pb-0 motion-safe:transition-colors md:gap-6 md:pt-8 md:pb-10"
          >
            <span
              aria-hidden="true"
              className="text-muted-foreground group-data-active/chapter:text-primary text-sm font-medium tabular-nums group-data-active/chapter:font-bold motion-safe:transition-colors"
            >
              {number}
            </span>
            <div>
              <ScrollFloat>
                <h4 className="text-foreground text-2xl/tight font-semibold tracking-tight lg:text-3xl/tight">
                  {title}
                </h4>
              </ScrollFloat>
              <FadeContent>
                <p className="text-text-secondary mt-3 max-w-[44ch] text-base/relaxed lg:text-lg/relaxed">
                  {description}
                </p>
              </FadeContent>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
