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
          <h2 className="text-4xl font-semibold uppercase md:text-6xl">Наши Услуги</h2>
          <p className="text-muted-foreground">тату услуги в Кишиневе</p>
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
