"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ContactLink } from "@/components/shared/ContactLink";
import { FadeContent } from "@/components/shared/TypographyMotion";
import { STUDIO_MAP_URL } from "@/lib/config";

const studioCoords: [number, number] = [47.0200287, 28.8473541];

export default function NeonMap() {
  const container = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    const element = container.current;
    const content = popup.current;
    if (!element || !content) return;

    let disposed = false;
    let removeMap: (() => void) | undefined;
    const observer = new IntersectionObserver(
      async entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        setStatus("loading");
        try {
          const { mountMap } = await import("./mountMap");
          if (disposed) return;
          removeMap = mountMap(
            element,
            studioCoords,
            content.cloneNode(true) as HTMLElement,
            hasTiles => {
              if (!disposed) setStatus(hasTiles ? "ready" : "error");
            }
          );
        } catch {
          if (!disposed) setStatus("error");
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(element);

    return () => {
      disposed = true;
      observer.disconnect();
      removeMap?.();
    };
  }, []);

  return (
    <figure className="min-w-0 md:flex-1">
      <div className="contacts-map-stage perspective-distant">
        <div className="contacts-map-plate border-primary-strong/50 bg-surface-raised shadow-background/60 relative isolate overflow-hidden rounded-xl border p-1 shadow-xl">
          <div
            className="bg-secondary relative h-112 overflow-hidden rounded-lg md:h-108 xl:h-116"
            aria-busy={status === "loading"}
          >
            <div
              ref={container}
              role="region"
              aria-label="Карта студии Neon Tattoo на улице Тигина, 65"
              inert={status !== "ready"}
              className="contacts-map bg-secondary! text-foreground! h-full w-full [font-family:inherit]!"
            />
            {status !== "ready" && (
              <div
                className="bg-secondary text-text-secondary absolute inset-0 z-1000 grid place-items-center p-6 text-center text-sm"
                role="status"
              >
                {status === "error"
                  ? "Не удалось загрузить карту"
                  : status === "loading"
                    ? "Загружаем карту…"
                    : "Кишинёв, ул. Тигина, 65"}
              </div>
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 sm:mt-3">
        <FadeContent>
          <span className="text-muted-foreground font-mono text-xs tracking-wide tabular-nums">
            {studioCoords[0].toFixed(5)}° N · {studioCoords[1].toFixed(5)}° E
          </span>
        </FadeContent>
        <ContactLink
          href={STUDIO_MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          text="Открыть в Google Maps"
          className="inline-flex min-h-11 items-center text-sm"
        />
      </figcaption>
      <div hidden>
        <div
          ref={popup}
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 flex flex-col items-start p-4 pb-2 motion-safe:duration-200"
        >
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              width={40}
              height={40}
              className="size-10 shrink-0 grayscale sepia-35"
              alt=""
            />
            <strong className="text-foreground text-lg/5 font-medium tracking-tight">
              Neon Tattoo
            </strong>
          </div>
          <span className="text-text-secondary mt-2 text-sm/5">
            Индивидуальные эскизы и обучение.
          </span>
          <address className="border-primary/25 text-foreground mt-3 w-full border-t pt-2 text-sm/5 not-italic">
            ул. Тигина, 65
            <br />
            Кишинёв, MD-2001
          </address>
          <ContactLink
            href={STUDIO_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            text="Открыть в Google Maps"
            className="inline-flex min-h-11 items-center text-sm"
          />
        </div>
      </div>
    </figure>
  );
}
