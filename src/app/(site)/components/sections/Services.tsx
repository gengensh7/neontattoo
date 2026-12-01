import Image from "next/image";

import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

export const Services = () => {
  return (
    <section
      id="services"
      className="grid w-full scroll-mt-20 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
      aria-labelledby="services-title"
    >
      <div className="col-span-full container py-16 text-center md:py-24">
        <ScrollFloat>
          <h2
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance"
            id="services-title"
          >
            Галерея татуировок
          </h2>
        </ScrollFloat>
      </div>
      <div className="relative min-h-177.5 w-full">
        <Image
          src="/images/services-neon-tattoo-studio-1.webp"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="h-full w-full object-cover"
          alt="Тату на плече цветы и бабочки в Кишиневе"
        />
      </div>

      <div className="bg-secondary text-text-secondary flex flex-col gap-10 px-4 py-15 sm:px-8 sm:py-25">
        <FadeContent>
          <p>
            Здесь представлены примеры татуировок, выполненных мастерами Neon Tattoo. Каждая работа
            создаётся индивидуально с учётом идеи, пожеланий и особенностей клиента, без
            использования шаблонных решений.
          </p>
        </FadeContent>
        <FadeContent>
          <p>
            Мы оцениваем проект целиком, а не по сеансам или почасовой ставке. Фиксированная
            стоимость за всю работу позволяет сосредоточиться на результате и получить желаемый
            образ без затягивания процесса.
          </p>
        </FadeContent>
        <FadeContent>
          <p>
            Галерея отражает наш подход, уровень исполнения и внимание к деталям на каждом этапе
            работы.
          </p>
        </FadeContent>
        <CustomLink
          variant="secondary"
          className="active:text-primary-active w-fit"
          href="#portfolio"
          text="Перейти в галерею"
        />
      </div>

      <div className="relative min-h-177.5 w-full sm:col-span-2 xl:col-span-1">
        <Image
          src="/images/services-neon-tattoo-studio-2.webp"
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          alt="Тату ангела на теле от Neon Tattoo в Кишинёве"
        />
      </div>
      <div className="bg-secondary text-text-secondary col-span-full flex flex-col gap-10 px-4 py-15 sm:px-8 sm:py-25 xl:hidden">
        <ScrollFloat>
          <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
            О татуировке и процессе
          </h2>
        </ScrollFloat>
        <FadeContent>
          <p>
            Татуировка, это результат совместной работы мастера и клиента. Важно учитывать не только
            идею, но и зону нанесения, форму тела, масштаб и долговечность изображения.
          </p>
        </FadeContent>
        <FadeContent>
          <p>
            Подготовка, подбор эскиза и корректное планирование позволяют получить сбалансированный
            результат, который сохраняет внешний вид со временем и гармонично смотрится на коже.
          </p>
        </FadeContent>
        <CustomLink
          variant="secondary"
          className="active:text-primary-active w-fit"
          href="#portfolio"
          text="Перейти в галерею"
        />
      </div>
    </section>
  );
};
