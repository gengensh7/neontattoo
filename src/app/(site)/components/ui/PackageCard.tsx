import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

type PackageCardProps = {
  price: number;
  title: string;
  service: string[];
};

export const PackageCard = ({ price, title, service }: PackageCardProps) => {
  return (
    <div className="bg-card text-card-foreground border-border hover:border-primary-strong focus-within:border-primary flex flex-col overflow-hidden rounded-xl border transition-colors duration-200">
      <div className="bg-surface-raised py-8 text-center">
        <FadeContent>
          <p className="text-4xl font-bold tabular-nums">от {price} лей</p>
        </FadeContent>
      </div>

      <div className="border-b px-6 py-4">
        <ScrollFloat>
          <h3 className="text-center text-xl font-semibold">{title}</h3>
        </ScrollFloat>
      </div>

      <div className="grow px-6 py-6">
        <ul className="text-text-secondary space-y-3">
          {service.map((item, index) => (
            <li key={index} className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="bg-primary-strong size-1.5 shrink-0 rounded-full"
              />
              <FadeContent>
                <span>{item}</span>
              </FadeContent>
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
