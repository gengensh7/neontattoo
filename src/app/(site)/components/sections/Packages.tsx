import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

import { PackageCard } from "../ui/PackageCard";
import { packages } from "./mocks/mocks";

export const Packages = () => {
  return (
    <section
      id="packages"
      className="container flex scroll-mt-24 flex-col gap-10 py-16 md:gap-15 md:py-24"
    >
      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <ScrollFloat>
            <h2 className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 max-w-full font-bold text-balance">
              Наши услуги
            </h2>
          </ScrollFloat>
          <FadeContent>
            <p className="text-muted-foreground">тату услуги в Кишиневе</p>
          </FadeContent>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {packages.map((item, index) => (
          <PackageCard key={index} {...item} />
        ))}
      </div>
    </section>
  );
};
