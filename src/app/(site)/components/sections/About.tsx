import Image from "next/image";

import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { AboutIntro } from "./AboutIntro";

const principles = [
  {
    title: "Наш подход",
    description:
      "Мы работаем с идеями, а не шаблонами. Каждый проект начинается с диалога и понимания того, что действительно подходит именно вам.",
  },
  {
    title: "Опыт и практика",
    description:
      "За нашими работами стоит реальный опыт, уверенная техника и постоянное развитие в современных стилях татуировки.",
  },
  {
    title: "Честная стоимость",
    description:
      "Мы предлагаем понятные и обоснованные цены без скрытых доплат, вы заранее понимаете результат и стоимость работы.",
  },
  {
    title: "Внимание к деталям",
    description:
      "Форма, композиция, линии и пропорции, мы уделяем внимание мелочам, которые в итоге создают цельную и гармоничную работу.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="about-scene relative z-2 scroll-mt-24 px-(--scene-gutter) pb-20 lg:pb-32"
      aria-labelledby="about-title"
    >
      <AboutIntro>
        <div
          className="relative z-10 md:col-span-7 md:col-start-1 md:row-start-1 md:self-center lg:pb-16"
          data-about-handoff
        >
          <ScrollFloat playback="scene">
            <h2
              id="about-title"
              className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-min font-bold text-balance"
            >
              <span className="inline-block align-top" data-float-text>
                Наши
              </span>{" "}
              <span className="inline-block align-top" data-float-text>
                преимущества
              </span>
            </h2>
          </ScrollFloat>
          <FadeContent playback="scene">
            <p className="text-text-secondary mt-5 max-w-[31ch] text-lg/relaxed lg:mt-8 lg:text-xl/relaxed">
              Тату-салон Neon Tattoo в Кишинёве, индивидуальные эскизы и обучение.
            </p>
          </FadeContent>
        </div>

        <div className="about-portraits relative isolate ml-auto aspect-square w-full max-w-144 md:col-span-5 md:col-end-13 md:row-start-1 md:max-w-none lg:col-span-6 lg:col-end-13">
          <div className="about-print-main bg-secondary absolute top-0 right-0 aspect-4/5 w-[71%] overflow-hidden rounded-lg">
            <Image
              src="/images/about-neon-tattoo-studio-1.webp"
              alt="Девушка с тату на плече и руке"
              fill
              sizes="(min-width: 1660px) 512px, (min-width: 1024px) 32vw, (min-width: 768px) 27vw, (min-width: 640px) 410px, 64vw"
              className="object-cover"
            />
          </div>
          <div
            className="about-ink pointer-events-none absolute top-[18%] left-[9%] z-1 w-[38%] -rotate-12 select-none"
            aria-hidden="true"
          >
            <Image
              src="/images/liquid-swirl-1.webp"
              alt=""
              width={1024}
              height={1536}
              sizes="(min-width: 1660px) 275px, (min-width: 1024px) 17vw, (min-width: 768px) 14vw, (min-width: 640px) 220px, 35vw"
              className="block h-auto w-full"
            />
          </div>
          <div className="about-print-detail border-background bg-secondary absolute bottom-0 left-0 z-2 aspect-square w-[46%] overflow-hidden rounded-lg border-4 lg:left-[3%] lg:border-6">
            <Image
              src="/images/about-neon-tattoo-studio-2.webp"
              alt="Мужчина с тату на груди"
              fill
              sizes="(min-width: 1660px) 332px, (min-width: 1024px) 21vw, (min-width: 768px) 17vw, (min-width: 640px) 265px, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </AboutIntro>

      <div className="border-primary-strong/50 mx-auto mt-14 grid max-w-360 gap-9 border-t pt-8 md:mt-20 md:gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-0 lg:pt-12">
        <FadeContent>
          <p className="text-foreground max-w-[17ch] text-3xl/tight font-medium tracking-tight text-balance md:text-4xl/tight lg:col-span-4 lg:pr-8 xl:text-5xl/tight">
            Каждый проект начинается{" "}
            <span className="text-primary whitespace-nowrap">с вашей идеи.</span>
          </p>
        </FadeContent>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:col-span-7 lg:col-end-13">
          {principles.map(({ title, description }) => (
            <div key={title}>
              <ScrollFloat>
                <h3 className="text-foreground text-xl/tight font-semibold tracking-tight md:text-2xl/tight">
                  {title}
                </h3>
              </ScrollFloat>
              <FadeContent>
                <p className="text-text-secondary mt-3 max-w-[44ch] text-base/relaxed lg:text-lg/relaxed">
                  {description}
                </p>
              </FadeContent>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
