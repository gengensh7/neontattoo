import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { coursePrograms } from "@/entities/studio-catalog";
import { STUDIO_PHONE_HREF } from "@/lib/config";

import { CoursePrograms } from "./ui/CoursePrograms";
import { CourseScene } from "./ui/CourseScene";

const courseIncludes = [
  "Профессиональное оборудование, расходные материалы и модели для практики.",
  "Обучающий журнал с конспектом курса.",
  "Именные печатные сертификаты на румынском и английском языках. По желанию добавим ещё один язык.",
  "Помощь в выборе оборудования, консультации и поддержка после обучения.",
];

export function Courses() {
  return (
    <section
      id="course"
      tabIndex={-1}
      aria-labelledby="course-title"
      className="container scroll-mt-24 pb-16 md:pb-24"
    >
      <CourseScene>
        <ScrollFloat>
          <h2
            id="course-title"
            className="text-foreground font-headline leading-display-compact tracking-display text-shadow-display md:text-display-compact lg:leading-display m-0 text-center text-5xl font-bold text-balance max-[374px]:text-4xl sm:text-7xl lg:text-7xl xl:text-8xl 2xl:text-9xl"
          >
            Курсы тату-мастера в Кишинёве
          </h2>
        </ScrollFloat>
      </CourseScene>

      <div className="flex flex-col gap-3 pt-5 md:flex-row md:items-baseline md:justify-between md:gap-12">
        <FadeContent>
          <p className="text-text-secondary text-base leading-relaxed text-pretty md:text-xl">
            Индивидуальное обучение татуировке с нуля. Под руководством мастера вы будете работать с
            живыми моделями, соберёте первые работы для портфолио и освоите техники для начала
            самостоятельной практики.
          </p>
        </FadeContent>
        <FadeContent>
          <p className="text-muted-foreground shrink-0 text-sm md:text-right">
            Стоимость обучения{" "}
            <strong className="text-primary ml-1 text-2xl font-medium tabular-nums md:mt-1 md:ml-0 md:block md:text-4xl">
              от {Math.min(...coursePrograms.map(program => program.priceEur))} €
            </strong>
          </p>
        </FadeContent>
      </div>

      <CoursePrograms />

      <div className="border-border mt-8 flex flex-col gap-6 border-t pt-6 md:mt-10 md:flex-row md:gap-10 md:pt-8">
        <div className="flex-1">
          <ScrollFloat>
            <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Как проходит обучение
            </h3>
          </ScrollFloat>
          <FadeContent>
            <p className="text-text-secondary mt-3 leading-relaxed">
              Мастер занимается с вами один на один, на русском языке. Программы подходят новичкам и
              начинающим мастерам. График гибкий, практическое занятие длится в среднем 3–6 часов.
            </p>
          </FadeContent>
          <FadeContent>
            <p className="text-text-secondary mt-2 leading-relaxed">
              На теории вы разберёте оборудование и анатомию кожи, правила гигиены, стерилизации и
              безопасности. Узнаете, как работать с клиентами и объяснять уход за татуировкой.
            </p>
          </FadeContent>
        </div>
        <div className="bg-accent-surface flex-1 rounded-xl p-5 sm:p-6">
          <ScrollFloat>
            <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
              Что входит в стоимость
            </h3>
          </ScrollFloat>
          <ul className="text-text-secondary marker:text-primary mt-3 list-disc space-y-1.5 pl-5 leading-relaxed">
            {courseIncludes.map(item => (
              <FadeContent key={item}>
                <li>{item}</li>
              </FadeContent>
            ))}
          </ul>
        </div>
      </div>
      <CustomLink className="mt-6" href={STUDIO_PHONE_HREF} text="Записаться на обучение" />
    </section>
  );
}
