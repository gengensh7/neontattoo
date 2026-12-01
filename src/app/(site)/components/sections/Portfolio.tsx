import PortfolioGallery from "../ui/PortfolioGallery";
import { portfolioImages } from "./mocks/mocks";

export const Portfolio = () => {
  return (
    <section id="portfolio" className="flex scroll-mt-24 flex-col gap-10 pt-16 md:gap-15 md:pt-24">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <h2 className="text-4xl font-semibold uppercase md:text-6xl">Рабочая галерея</h2>
          <p className="text-muted-foreground">Красивые эскизы тату</p>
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
