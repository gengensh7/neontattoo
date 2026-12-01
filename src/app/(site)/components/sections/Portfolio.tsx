import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { GalleryPrint } from "../ui/GalleryPrint";
import { portfolioImages } from "./mocks/mocks";

const works = [
  ...portfolioImages,
  {
    url: "/images/services-neon-tattoo-studio-2.webp",
    width: 961,
    height: 1280,
    alt: "Тату ангела на теле от Neon Tattoo в Кишинёве",
  },
];

export const Portfolio = () => (
  <div id="portfolio" className="@container relative mx-auto mt-16 max-w-384 scroll-mt-24 md:mt-24">
    <div className="px-[clamp(1.25rem,6vw,7rem)] motion-safe:md:absolute motion-safe:md:inset-y-0 motion-safe:md:left-[6%] motion-safe:md:h-[34%] motion-safe:md:w-[40%] motion-safe:md:px-0">
      <div className="motion-safe:md:sticky motion-safe:md:top-[max(7rem,31svh)]">
        <ScrollFloat>
          <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
            Рабочая галерея
          </h2>
        </ScrollFloat>
        <FadeContent>
          <p className="text-primary mt-3 text-base/relaxed">Красивые эскизы тату</p>
        </FadeContent>
      </div>
    </div>

    <div className="pointer-events-none relative mt-8 flex flex-col items-center gap-3 motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-4 motion-reduce:px-[clamp(1.25rem,6vw,7rem)] md:mt-0 md:py-[12svh] motion-reduce:md:mt-8 motion-reduce:md:grid-cols-3 motion-reduce:md:py-0 motion-reduce:xl:grid-cols-4 [@media(scripting:enabled)_and_(prefers-reduced-motion:no-preference)]:-space-y-12">
      {works.map((photo, index) => (
        <GalleryPrint key={photo.url} photo={photo} wave={Math.sin(1.24 + index * 0.5)} />
      ))}
    </div>

    <div className="mx-auto mt-12 px-[clamp(1.25rem,6vw,7rem)] md:mt-6 motion-safe:lg:absolute motion-safe:lg:right-[6%] motion-safe:lg:bottom-0 motion-safe:lg:mt-0 motion-safe:lg:h-[32%] motion-safe:lg:w-[47%] motion-safe:lg:px-0">
      <div className="motion-safe:lg:sticky motion-safe:lg:top-28">
        <ScrollFloat>
          <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
            О татуировке и процессе
          </h2>
        </ScrollFloat>
        <div className="text-text-secondary mt-6 flex max-w-[51ch] flex-col items-start gap-4 text-base/relaxed">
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
    </div>
  </div>
);
