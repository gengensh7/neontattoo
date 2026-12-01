import { CustomLink } from "@/components/site-ui/CustomLink";

export const Course = () => {
  return (
    <section id="course" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container flex flex-col gap-10">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
            Курсы тату
          </h2>
          <p className="text-muted-foreground">курсы тату мастера в Кишинёве</p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <div className="bg-card border-border flex flex-col gap-4 rounded-xl border p-4 sm:p-6">
              <h3 className="text-xl font-bold">Курс обучения искусству татуировки</h3>
              <span className="text-primary text-3xl font-bold tabular-nums">450 €</span>
              <p className="text-lg">
                <strong>Длительность:</strong> 7 дней (один теоретический и шесть практических)
              </p>
              <p>
                Идеально подходит для начинающих тату-мастеров. Интенсивный практический курс с
                индивидуальным подходом к каждому ученику.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold">Главные преимущества курса:</h3>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-3 pl-5">
                <li>
                  <span>Практика с первого дня все уроки выполняются на живых моделях</span>
                </li>
                <li>
                  <span>Полное обеспечение материалами и оборудованием</span>
                </li>
                <li>
                  <span>Поддержка после окончания курса и помощь в подборе инструментов</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Что вы получите на курсе:</h3>

            <div className="flex flex-col gap-2">
              <h4 className="flex items-center text-lg font-semibold">
                <span className="text-primary bg-surface-raised mr-3 flex size-8 shrink-0 items-center justify-center rounded-full">
                  1
                </span>
                Теоретический день
              </h4>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-2 pl-8 sm:pl-12">
                <li>Основы ухода за татуировками</li>
                <li>Оборудование для татуировки: выбор и использование</li>
                <li>Стерилизация и гигиена в тату-студии</li>
                <li>Основы анатомии кожи и техники безопасности</li>
              </ul>
            </div>

            <div className="mb-8">
              <h4 className="mb-4 flex items-center text-lg font-semibold">
                <span className="text-primary bg-surface-raised mr-3 flex size-8 shrink-0 items-center justify-center rounded-full">
                  6
                </span>
                Практических дней
              </h4>
              <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-2 pl-8 sm:pl-12">
                <li>Основы нанесения контуров</li>
                <li>Техники создания теней и градиентов</li>
                <li>Закраски и работа с плотностью цвета</li>
                <li>Работа с цветными пигментами</li>
                <li>Все уроки выполняются на реальных моделях</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="bg-accent-surface border-border flex flex-col gap-4 rounded-xl border p-6">
            <h4 className="text-lg font-bold">Дополнительные бонусы:</h4>
            <ul className="text-text-secondary marker:text-primary flex list-disc flex-col gap-3 pl-5">
              <li>Подарок: обучающий журнал с полным конспектом курса</li>
              <li>
                Диплом в печатном и электронном виде (румынский, английский и по желанию ещё один
                язык)
              </li>
              <li>Всё оборудование и материалы предоставим, но можно приносить и своё</li>
              <li>Помощь в подборе инструментов после курса и постоянная поддержка</li>
            </ul>
          </div>

          <CustomLink
            href="tel:+37379146506"
            className="mx-auto w-fit"
            text="Записаться +37379146506"
          />
          <p className="text-muted-foreground text-center">
            Остались вопросы? Свяжитесь с нами через контакты выше
          </p>
        </div>
      </div>
    </section>
  );
};
