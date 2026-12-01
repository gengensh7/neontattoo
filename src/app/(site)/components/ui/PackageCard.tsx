import { CustomLink } from "@/components/site-ui/CustomLink";

type PackageCardProps = {
  price: number;
  title: string;
  service: string[];
};

export const PackageCard = ({ price, title, service }: PackageCardProps) => {
  return (
    <div className="bg-card text-card-foreground border-border hover:border-primary-strong focus-within:border-primary flex flex-col overflow-hidden rounded-xl border transition-colors duration-200">
      <div className="bg-surface-raised py-8 text-center">
        <p className="text-4xl font-bold tabular-nums">от {price} лей</p>
      </div>

      <div className="border-b px-6 py-4">
        <h3 className="text-center text-xl font-semibold">{title}</h3>
      </div>

      <div className="grow px-6 py-6">
        <ul className="text-text-secondary space-y-3">
          {service.map((item, index) => (
            <li key={index} className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="bg-primary-strong size-1.5 shrink-0 rounded-full"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 px-6 pb-6">
        <CustomLink
          href="https://t.me/Trinkonfox"
          className="w-full"
          target="_blank"
          rel="noreferrer noopener"
          text="Telegram"
          variant="secondary"
        />

        <CustomLink href="tel:+37379146506" className="w-full" text="+37379146506" />
      </div>
    </div>
  );
};
