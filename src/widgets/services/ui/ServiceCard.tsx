import Image from "next/image";

import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import type { ServicePackage } from "@/entities/studio-catalog";
import { STUDIO_PHONE, STUDIO_PHONE_HREF, STUDIO_TELEGRAM_URL } from "@/lib/config";

export const ServiceCard = ({ price, title, service, photo }: ServicePackage) => (
  <article className="service-card relative origin-top perspective-distant">
    <div className="service-surface group/card text-card-foreground from-surface-raised via-card to-secondary border-primary/30 has-focus-visible:border-ring shadow-background/80 relative flex flex-col rounded-xl border bg-linear-135 shadow-2xl transform-3d md:flex-row">
      <div
        aria-hidden="true"
        className="service-reflection pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-xl opacity-0"
      >
        <div className="service-foil via-primary-hover/25 absolute -inset-1/2 bg-linear-115 from-transparent from-35% via-50% to-transparent to-55%" />
      </div>
      <div className="relative flex h-44 items-start px-5 py-4 transform-3d sm:h-52 sm:px-7 md:h-auto md:w-1/2 md:p-8 lg:p-10">
        <div className="bg-surface-raised absolute inset-0 overflow-hidden rounded-t-xl md:rounded-tr-none md:rounded-bl-xl">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1536px) 752px, (min-width: 768px) 50vw, 100vw"
            className="object-cover saturate-75"
            style={{ objectPosition: photo.position }}
          />
          <div
            aria-hidden="true"
            className="from-background/90 via-background/30 absolute inset-0 bg-linear-to-b to-transparent"
          />
        </div>
        <ScrollFloat playback="scene">
          <h3 className="text-foreground relative text-3xl leading-none font-medium tracking-tight text-balance transition-transform duration-200 md:text-4xl lg:text-6xl motion-safe:md:pointer-fine:group-hover/card:translate-z-2">
            {title}
          </h3>
        </ScrollFloat>
      </div>

      <div className="relative flex flex-col justify-center gap-4 p-5 transform-3d sm:px-7 md:w-1/2 md:gap-5 md:p-8 lg:gap-6 lg:p-12">
        <FadeContent playback="scene">
          <p className="text-primary flex items-baseline gap-2 whitespace-nowrap transition-transform duration-200 md:gap-3 motion-safe:md:pointer-fine:group-hover/card:translate-z-3">
            <span className="text-base md:text-lg">от</span>{" "}
            <span className="text-5xl leading-none font-light tracking-tight tabular-nums md:text-6xl lg:text-7xl">
              {price}
            </span>{" "}
            <span className="text-xl font-light md:text-2xl">лей</span>
          </p>
        </FadeContent>
        <ul className="text-text-secondary border-primary/20 marker:text-primary-strong flex list-disc flex-col gap-1 border-t pt-4 pl-4 text-base/snug md:gap-1.5 md:pt-5 md:leading-6">
          {service.map(item => (
            <FadeContent key={item} playback="scene">
              <li>{item}</li>
            </FadeContent>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2.5 transition-transform duration-200 motion-safe:md:pointer-fine:group-hover/card:translate-z-1">
          <CustomLink
            href={STUDIO_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            text="Telegram"
            variant="secondary"
            className="px-4 sm:px-5"
          />
          <CustomLink href={STUDIO_PHONE_HREF} text={STUDIO_PHONE} className="px-4 sm:px-5" />
        </div>
      </div>
    </div>
    <div
      aria-hidden="true"
      className="service-shade bg-background pointer-events-none absolute inset-0 rounded-xl opacity-0"
    />
  </article>
);
