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
      style={
        wave === undefined
          ? undefined
          : ({
              "--wave-offset": `${wave * 12}%`,
              "--wave-wide-offset": `${wave * 21}%`,
            } as CSSProperties)
      }
      className={cn(
        "relative aspect-4/5 perspective-midrange",
        wave === undefined
          ? "w-2/3 sm:w-80 lg:w-96 xl:w-112"
          : "w-2/3 motion-safe:left-(--wave-offset) motion-reduce:w-1/2 motion-reduce:p-2 sm:w-76 motion-safe:md:left-(--wave-wide-offset) motion-reduce:md:w-1/3 lg:w-80 xl:w-92 motion-reduce:xl:w-1/4",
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
              ? "(min-width: 1280px) 448px, (min-width: 1024px) 384px, (min-width: 640px) 320px, 67vw"
              : "(prefers-reduced-motion: reduce) and (min-width: 1280px) 25vw, (prefers-reduced-motion: reduce) and (min-width: 768px) 33vw, (prefers-reduced-motion: reduce) 50vw, (min-width: 1280px) 368px, (min-width: 1024px) 320px, (min-width: 640px) 304px, 67vw"
          }
          className="object-cover"
        />
      </a>
    </div>
  );
}
