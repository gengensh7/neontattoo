import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import PortfolioGallery from "../ui/PortfolioGallery";
import { portfolioImages } from "./mocks/mocks";

export const Portfolio = () => {
  return (
    <section id="portfolio" className="flex scroll-mt-24 flex-col gap-10 pt-16 md:gap-15 md:pt-24">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <ScrollFloat>
            <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
              Рабочая галерея
            </h2>
          </ScrollFloat>
          <FadeContent>
            <p className="text-muted-foreground">Красивые эскизы тату</p>
          </FadeContent>
        </div>
      </div>
      <PortfolioGallery
        galleryID="portfolio-gallery"
        images={portfolioImages}
        className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4"
      />
    </section>
  );
};
