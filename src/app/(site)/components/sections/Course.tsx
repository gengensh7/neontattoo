import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { CourseScene } from "../ui/CourseScene";
import { CourseTimeline } from "../ui/CourseTimeline";
import { coursePrograms } from "./mocks/mocks";

const courseIncludes = [
  "Профессиональное оборудование, расходные материалы и модели для практики.",
  "Обучающий журнал с конспектом курса.",
  "Именные печатные сертификаты на румынском и английском языках. По желанию добавим ещё один язык.",
  "Помощь в выборе оборудования, консультации и поддержка после обучения.",
];

export function Course() {
  return (
    <section
      id="course"
      tabIndex={-1}
      aria-labelledby="course-title"
      className="container scroll-mt-24 pb-16 md:pb-24"
    >
      <CourseScene
        intro={
          <div className="flex flex-col gap-3 pt-5 md:flex-row md:items-baseline md:justify-between md:gap-12">
            <FadeContent>
              <p className="text-text-secondary text-base leading-relaxed text-pretty md:text-xl">
                Индивидуальное обучение татуировке с нуля. Под руководством мастера вы будете
                работать с живыми моделями, соберёте первые работы для портфолио и освоите техники
                для начала самостоятельной практики.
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
        }
      >
        <ScrollFloat>
          <h2
            id="course-title"
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 w-full text-center font-bold text-balance group-data-expanding/course:flex group-data-expanding/course:items-center group-data-expanding/course:justify-center group-data-expanding/course:gap-2 group-data-[expanding=stacked]/course:flex-col sm:group-data-expanding/course:gap-4"
          >
            <span className="course-word min-w-0">
              <span data-float-text>Курсы</span>
            </span>{" "}
            <span
              aria-hidden="true"
              className="course-aperture hidden h-10 w-20 shrink-0 group-data-expanding/course:block sm:h-14 sm:w-24"
            />
            <span className="course-word min-w-0 group-data-[expanding=inline]/course:text-left">
              <span data-float-text className="whitespace-nowrap">
                тату-мастера
              </span>{" "}
              <span data-float-text className="group-data-expanding/course:block">
                в Кишинёве
              </span>
            </span>
          </h2>
        </ScrollFloat>
      </CourseScene>

      <CourseTimeline>
        {coursePrograms.map(({ title, priceEur, days, schedule, practice }) => (
          <li key={title} className="course-step group/step relative pl-7 not-last:pb-6 sm:pl-9">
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
              <p className="mt-2 font-medium">{schedule}</p>
            </FadeContent>
            <FadeContent>
              <p className="text-text-secondary mt-1 leading-relaxed text-pretty">{practice}</p>
            </FadeContent>
          </li>
        ))}
      </CourseTimeline>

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
      <CustomLink className="mt-6" href="tel:+37379146506" text="Записаться на обучение" />
    </section>
  );
}
