import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

export const Course = () => {
  return (
    <section id="course" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container flex flex-col gap-10">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <ScrollFloat>
            <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
              Курсы тату
            </h2>
          </ScrollFloat>
          <FadeContent>
            <p className="text-muted-foreground">курсы тату мастера в Кишинёве</p>
          </FadeContent>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <div className="bg-card border-border flex flex-col gap-4 rounded-xl border p-4 sm:p-6">
              <ScrollFloat>
                <h3 className="text-xl font-bold">Курс обучения искусству татуировки</h3>
              </ScrollFloat>
              <FadeContent>
                <span className="text-primary text-3xl font-bold tabular-nums">450 €</span>
              </FadeContent>
              <FadeContent>
                <p className="text-lg">
                  <strong>Длительность:</strong> 7 дней (один теоретический и шесть практических)
                </p>
              </FadeContent>
              <FadeContent>
                <p>
                  Идеально подходит для начинающих тату-мастеров. Интенсивный практический курс с
                  индивидуальным подходом к каждому ученику.
                </p>
              </FadeContent>
            </div>

            <div className="flex flex-col gap-4">
              <ScrollFloat>
                <h3 className="text-xl font-bold">Главные преимущества курса:</h3>
              </ScrollFloat>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-3 pl-5">
                <FadeContent>
                  <li>
                    <span>Практика с первого дня все уроки выполняются на живых моделях</span>
                  </li>
                </FadeContent>
                <FadeContent>
                  <li>
                    <span>Полное обеспечение материалами и оборудованием</span>
                  </li>
                </FadeContent>
                <FadeContent>
                  <li>
                    <span>Поддержка после окончания курса и помощь в подборе инструментов</span>
                  </li>
                </FadeContent>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <ScrollFloat>
              <h3 className="text-xl font-bold">Что вы получите на курсе:</h3>
            </ScrollFloat>

            <div className="flex flex-col gap-2">
              <ScrollFloat>
                <h4 className="flex items-center text-lg font-semibold">
                  <span className="text-primary bg-surface-raised mr-3 flex size-8 shrink-0 items-center justify-center rounded-full">
                    1
                  </span>
                  <span data-float-text>Теоретический день</span>
                </h4>
              </ScrollFloat>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-2 pl-8 sm:pl-12">
                <FadeContent>
                  <li>Основы ухода за татуировками</li>
                </FadeContent>
                <FadeContent>
                  <li>Оборудование для татуировки: выбор и использование</li>
                </FadeContent>
                <FadeContent>
                  <li>Стерилизация и гигиена в тату-студии</li>
                </FadeContent>
                <FadeContent>
                  <li>Основы анатомии кожи и техники безопасности</li>
                </FadeContent>
              </ul>
            </div>

            <div className="mb-8">
              <ScrollFloat>
                <h4 className="mb-4 flex items-center text-lg font-semibold">
                  <span className="text-primary bg-surface-raised mr-3 flex size-8 shrink-0 items-center justify-center rounded-full">
                    6
                  </span>
                  <span data-float-text>Практических дней</span>
                </h4>
              </ScrollFloat>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-2 pl-8 sm:pl-12">
                <FadeContent>
                  <li>Основы нанесения контуров</li>
                </FadeContent>
                <FadeContent>
                  <li>Техники создания теней и градиентов</li>
                </FadeContent>
                <FadeContent>
                  <li>Закраски и работа с плотностью цвета</li>
                </FadeContent>
                <FadeContent>
                  <li>Работа с цветными пигментами</li>
                </FadeContent>
                <FadeContent>
                  <li>Все уроки выполняются на реальных моделях</li>
                </FadeContent>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="bg-accent-surface border-border flex flex-col gap-4 rounded-xl border p-6">
            <ScrollFloat>
              <h4 className="text-lg font-bold">Дополнительные бонусы:</h4>
            </ScrollFloat>
            <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-3 pl-5">
              <FadeContent>
                <li>Подарок: обучающий журнал с полным конспектом курса</li>
              </FadeContent>
              <FadeContent>
                <li>
                  Диплом в печатном и электронном виде (румынский, английский и по желанию ещё один
                  язык)
                </li>
              </FadeContent>
              <FadeContent>
                <li>Всё оборудование и материалы предоставим, но можно приносить и своё</li>
              </FadeContent>
              <FadeContent>
                <li>Помощь в подборе инструментов после курса и постоянная поддержка</li>
              </FadeContent>
            </ul>
          </div>

          <CustomLink
            href="tel:+37379146506"
            className="mx-auto w-fit"
            text="Записаться +37379146506"
          />
          <FadeContent>
            <p className="text-muted-foreground text-center">
              Остались вопросы? Свяжитесь с нами через контакты выше
            </p>
          </FadeContent>
        </div>
      </div>
    </section>
  );
};
