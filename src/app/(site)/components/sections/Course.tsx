import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { CourseScene } from "../ui/CourseScene";
import { CourseTimeline } from "../ui/CourseTimeline";

const courseSteps = [
  {
    title: "Теория",
    duration: "1 день",
    topics: [
      "Основы ухода за татуировками",
      "Выбор и использование тату-оборудования",
      "Стерилизация и гигиена в тату-студии",
      "Анатомия кожи и техника безопасности",
    ],
  },
  {
    title: "Практика",
    duration: "6 дней",
    lead: "Практика с первого дня. Все занятия проходят на живых моделях.",
    topics: [
      "Основы нанесения контуров",
      "Техники создания теней и градиентов",
      "Закрашивание и работа с плотностью цвета",
      "Работа с цветными пигментами",
    ],
    note: "Студия полностью обеспечивает вас материалами и оборудованием. Можно принести свои.",
  },
  {
    title: "Диплом",
    lead: "Вы получите диплом в печатном и электронном виде.",
    note: "На румынском и английском языках и, по желанию, ещё на одном языке.",
  },
  {
    title: "Бонусы",
    lead: "Обучающий журнал в подарок. В нём собран полный конспект курса.",
    note: "После курса поможем подобрать инструменты и продолжим вас поддерживать.",
  },
];

export function Course() {
  return (
    <section
      id="course"
      aria-labelledby="course-title"
      className="container scroll-mt-24 pb-16 md:pb-24"
    >
      <CourseScene>
        <ScrollFloat>
          <h2
            id="course-title"
            aria-label="Курсы тату"
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 flex w-full items-center justify-center gap-x-2 gap-y-1 font-bold group-data-[expanding=stacked]/course:flex-col sm:gap-x-5 lg:gap-x-8"
          >
            <span className="course-word shrink-0">
              <span data-float-text>Курсы</span>
            </span>{" "}
            <span
              aria-hidden="true"
              className="course-aperture hidden h-8 w-12 min-w-0 group-data-expanding/course:block group-data-[expanding=stacked]/course:h-12 group-data-[expanding=stacked]/course:w-24 sm:h-12 sm:w-20 lg:h-16 lg:w-28"
            />
            <span className="course-word shrink-0">
              <span data-float-text>тату</span>
            </span>
          </h2>
        </ScrollFloat>
      </CourseScene>

      <div className="border-border mt-10 flex flex-col gap-8 border-y py-8 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-12 md:py-12">
        <div className="flex flex-1 flex-col gap-4">
          <ScrollFloat>
            <h3 className="text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-5xl">
              Курс обучения искусству татуировки
            </h3>
          </ScrollFloat>
          <FadeContent>
            <p className="text-text-secondary leading-relaxed md:text-lg">
              Для начинающих тату-мастеров. Интенсивный практический курс с индивидуальным подходом
              к каждому ученику.
            </p>
          </FadeContent>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-5 sm:gap-x-16 lg:gap-x-20">
          <div>
            <FadeContent>
              <dt className="text-muted-foreground text-sm">Стоимость курса</dt>
            </FadeContent>
            <FadeContent>
              <dd className="text-primary mt-1 text-4xl font-medium tracking-tight tabular-nums lg:text-6xl">
                450 €
              </dd>
            </FadeContent>
          </div>
          <div>
            <FadeContent>
              <dt className="text-muted-foreground text-sm">Длительность</dt>
            </FadeContent>
            <FadeContent>
              <dd className="mt-1 text-4xl font-medium tracking-tight tabular-nums lg:text-6xl">
                7 дней
              </dd>
            </FadeContent>
          </div>
        </dl>
      </div>

      <CourseTimeline>
        {courseSteps.map(({ title, duration, lead, topics, note }, index) => (
          <li
            key={title}
            className="course-step group/step relative pl-8 not-last:pb-12 sm:pl-12 md:not-last:pb-16"
          >
            <span
              aria-hidden="true"
              className="bg-primary-strong/50 absolute top-7 left-2 h-full w-0.5 -translate-x-1/2 group-last/step:hidden sm:top-9"
            />
            <span
              aria-hidden="true"
              className="course-stop bg-background border-primary-strong group-data-reached/step:bg-primary group-aria-[current=step]/step:ring-primary/20 absolute top-7 left-2 z-20 size-3 -translate-1/2 rounded-full border-2 group-aria-[current=step]/step:ring-4 motion-safe:transition-colors sm:top-9"
            />
            <div className="border-border flex flex-wrap items-baseline justify-between gap-x-4 border-t pt-3">
              <ScrollFloat>
                <h4 className="flex items-baseline gap-4 text-2xl font-medium tracking-tight sm:gap-6 sm:text-3xl xl:text-4xl">
                  <span
                    aria-hidden="true"
                    data-float-text
                    className="text-muted-foreground group-aria-[current=step]/step:text-primary text-5xl leading-none font-light tracking-tighter tabular-nums motion-safe:transition-colors sm:text-7xl xl:text-8xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>{" "}
                  <span data-float-text>{title}</span>
                </h4>
              </ScrollFloat>
              {duration && (
                <FadeContent>
                  <p className="text-primary text-sm font-medium whitespace-nowrap sm:text-base">
                    {duration}
                  </p>
                </FadeContent>
              )}
            </div>
            <div className="group-last/step:bg-accent-surface mt-4 flex flex-col gap-4 group-last/step:rounded-xl group-last/step:p-5 sm:mt-5 sm:group-last/step:p-6">
              {lead && (
                <FadeContent>
                  <p className="text-lg leading-snug text-pretty md:text-xl">{lead}</p>
                </FadeContent>
              )}
              {topics && (
                <ul className="text-text-secondary marker:text-primary list-disc space-y-2 pl-5 leading-relaxed">
                  {topics.map(topic => (
                    <FadeContent key={topic}>
                      <li>{topic}</li>
                    </FadeContent>
                  ))}
                </ul>
              )}
              {note && (
                <FadeContent>
                  <p className="text-text-secondary leading-relaxed">{note}</p>
                </FadeContent>
              )}
            </div>
          </li>
        ))}
      </CourseTimeline>

      <div className="border-border mt-10 flex flex-wrap items-center justify-between gap-5 border-t pt-6 md:mt-12">
        <FadeContent>
          <p className="text-text-secondary">Остались вопросы? Позвоните в студию.</p>
        </FadeContent>
        <CustomLink href="tel:+37379146506" text="Записаться на курс +373 79 146 506" />
      </div>
    </section>
  );
}
