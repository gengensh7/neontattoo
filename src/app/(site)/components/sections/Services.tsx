import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { GalleryLightbox } from "../ui/GalleryLightbox";
import { GalleryMotion } from "../ui/GalleryMotion";
import { GalleryPrint } from "../ui/GalleryPrint";
import { Portfolio } from "./Portfolio";

const openingPhoto = {
  url: "/images/services-neon-tattoo-studio-1.webp",
  width: 960,
  height: 1280,
  alt: "Тату на плече цветы и бабочки в Кишиневе",
};

export const Services = () => (
  <section
    id="services"
    aria-labelledby="services-title"
    className="bg-background relative isolate scroll-mt-24 overflow-clip py-12 md:py-20"
  >
    <GalleryMotion>
      <GalleryLightbox
        id="portfolio-gallery"
        className="pswp-gallery"
        itemSelector="a[data-pswp-width]"
      >
        <div className="mx-auto grid max-w-384 items-center gap-y-7 px-[clamp(1.25rem,6vw,7rem)] md:grid-cols-[1.1fr_1fr] md:gap-x-7 lg:gap-x-16">
          <ScrollFloat>
            <h2
              id="services-title"
              className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 min-w-0 font-bold text-balance md:col-start-1 md:row-start-1 md:self-end"
            >
              Галерея татуировок
            </h2>
          </ScrollFloat>
          <GalleryPrint
            photo={openingPhoto}
            className="justify-self-center md:col-start-2 md:row-span-2 md:row-start-1"
          />
          <div className="text-text-secondary flex max-w-[53ch] flex-col items-start gap-4 text-base/relaxed md:col-start-1 md:row-start-2 md:self-start">
            <FadeContent>
              <p className="text-foreground text-lg/relaxed">
                Здесь представлены примеры татуировок, выполненных мастерами Neon Tattoo. Каждая
                работа создаётся индивидуально с учётом идеи, пожеланий и особенностей клиента, без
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
            <CustomLink className="mt-2" href="#portfolio" text="Перейти в галерею" />
          </div>
        </div>
        <Portfolio />
      </GalleryLightbox>
    </GalleryMotion>
  </section>
);
