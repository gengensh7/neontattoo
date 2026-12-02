import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { portfolioImages } from "@/entities/studio-catalog";

import { GalleryPrint } from "./GalleryPrint";

const works = portfolioImages.slice(1);

export const Portfolio = () => (
  <section
    id="portfolio"
    aria-labelledby="portfolio-title"
    tabIndex={-1}
    className="relative mt-16 scroll-mt-24 md:mt-24"
  >
    <div className="motion-safe:md:absolute motion-safe:md:top-0 motion-safe:md:left-0 motion-safe:md:h-1/3 motion-safe:md:w-2/5">
      <div className="motion-safe:md:sticky motion-safe:md:top-32">
        <ScrollFloat>
          <h2
            id="portfolio-title"
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 font-bold text-balance"
          >
            Рабочая галерея
          </h2>
        </ScrollFloat>
        <FadeContent>
          <p className="text-primary mt-3 text-base/relaxed">Красивые эскизы тату</p>
        </FadeContent>
      </div>
    </div>

    <div className="pointer-events-none relative mt-8 flex flex-col items-center gap-6 motion-reduce:flex-row motion-reduce:flex-wrap motion-reduce:gap-0 md:mt-0 md:py-24 motion-reduce:md:mt-8 motion-reduce:md:py-0">
      {works.map((photo, index) => (
        <GalleryPrint key={photo.url} photo={photo} wave={Math.sin(1.24 + index * 0.5)} />
      ))}
    </div>

    <section
      aria-labelledby="process-title"
      className="mt-12 md:mt-6 motion-safe:lg:absolute motion-safe:lg:right-0 motion-safe:lg:bottom-0 motion-safe:lg:mt-0 motion-safe:lg:h-1/3 motion-safe:lg:w-5/12"
    >
      <div className="motion-safe:lg:sticky motion-safe:lg:top-28">
        <ScrollFloat>
          <h2
            id="process-title"
            className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 font-bold text-balance"
          >
            О татуировке и процессе
          </h2>
        </ScrollFloat>
        <div className="text-text-secondary mt-6 flex flex-col items-start gap-4 text-base/relaxed">
          <FadeContent>
            <p>
              Татуировка, это результат совместной работы мастера и клиента. Важно учитывать не
              только идею, но и зону нанесения, форму тела, масштаб и долговечность изображения.
            </p>
          </FadeContent>
          <FadeContent>
            <p>
              Подготовка, подбор эскиза и корректное планирование позволяют получить
              сбалансированный результат, который сохраняет внешний вид со временем и гармонично
              смотрится на коже.
            </p>
          </FadeContent>
          <CustomLink
            className="mt-2"
            variant="secondary"
            href="#portfolio"
            text="Перейти в галерею"
          />
        </div>
      </div>
    </section>
  </section>
);
