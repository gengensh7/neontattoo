import Image from "next/image";
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

type StudioPhoto = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

type Props = {
  photo: StudioPhoto;
  className?: string;
  wave?: number;
};

export function GalleryPrint({ photo, wave, className }: Props) {
  return (
    <div
      data-gallery-frame
      style={wave === undefined ? undefined : ({ "--wave": wave } as CSSProperties)}
      className={cn(
        "relative aspect-4/5 perspective-[900px]",
        wave === undefined
          ? "w-[min(68vw,29rem)] md:w-[clamp(19.5rem,36vw,29rem)]"
          : "w-full motion-safe:w-[min(67vw,23rem)] motion-safe:translate-x-[calc(var(--wave)*12cqw)] motion-safe:md:w-[clamp(18.75rem,26vw,23rem)] motion-safe:md:translate-x-[calc(var(--wave)*21cqw)]",
        className
      )}
    >
      <a
        href={photo.url}
        data-pswp-width={photo.width}
        data-pswp-height={photo.height}
        data-cropped="true"
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-image bg-secondary pointer-events-auto relative block size-full cursor-zoom-in focus-visible:transform-none!"
      >
        <Image
          src={photo.url}
          alt={photo.alt}
          fill
          sizes={
            wave === undefined
              ? "(min-width: 768px) clamp(312px, 36vw, 464px), 68vw"
              : "(prefers-reduced-motion: reduce) and (min-width: 1280px) 22vw, (prefers-reduced-motion: reduce) and (min-width: 768px) 29vw, (prefers-reduced-motion: reduce) 46vw, (min-width: 768px) clamp(300px, 26vw, 368px), 67vw"
          }
          className="object-cover"
        />
      </a>
    </div>
  );
}
