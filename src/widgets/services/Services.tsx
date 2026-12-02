import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { servicePackages } from "@/entities/studio-catalog";

import { ServiceCard } from "./ui/ServiceCard";
import { ServiceStack } from "./ui/ServiceStack";

export const Services = () => (
  <section
    id="packages"
    tabIndex={-1}
    aria-labelledby="packages-title"
    className="relative isolate container flex scroll-mt-24 flex-col gap-7 overflow-y-clip pt-16 pb-10 md:gap-10 md:pt-24 md:pb-14"
  >
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <ScrollFloat>
        <h2
          id="packages-title"
          className="text-foreground font-headline text-display-compact leading-display-compact tracking-display text-shadow-display lg:text-display lg:leading-display wide-low:text-display-low wide-short:text-display-short wide-short:leading-display-short m-0 font-bold text-balance"
        >
          Наши услуги
        </h2>
      </ScrollFloat>
      <FadeContent>
        <p className="text-muted-foreground text-sm md:text-base">тату услуги в Кишиневе</p>
      </FadeContent>
    </div>
    <ServiceStack titles={servicePackages.map(item => item.title)}>
      {servicePackages.map(item => (
        <ServiceCard key={item.title} {...item} />
      ))}
    </ServiceStack>
  </section>
);
