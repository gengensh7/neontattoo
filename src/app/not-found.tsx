import type { Metadata } from "next";
import Image from "next/image";

import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";

export const metadata: Metadata = { title: "Страница не найдена — Neon Tattoo" };

export default function NotFound() {
  return (
    <main className="container flex min-h-svh flex-col justify-center gap-6 py-12 sm:gap-10 md:flex-row md:items-center lg:gap-16">
      <div
        aria-hidden="true"
        className="relative isolate flex h-44 items-center justify-center sm:h-60 md:order-last md:h-96 md:w-1/2 lg:h-112"
      >
        <span className="text-primary font-(family-name:--font-sedwick) text-9xl leading-none">
          404
        </span>
        <Image
          src="/images/ink-wave-4.webp"
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 1536px) 752px, (min-width: 768px) 50vw, 100vw"
          className="pointer-events-none mask-l-from-85% object-contain"
        />
      </div>

      <div className="flex flex-col items-start md:flex-1">
        <ScrollFloat playback="intro">
          <h1 className="font-headline text-display-compact leading-display-compact tracking-display text-shadow-display text-foreground lg:text-display lg:leading-display font-bold text-balance">
            <span className="sr-only">Ошибка 404. </span>
            <span data-float-text>Страница не найдена</span>
          </h1>
        </ScrollFloat>
        <FadeContent playback="intro">
          <p className="text-text-secondary mt-5 text-base/relaxed sm:text-lg/relaxed">
            Работы Neon Tattoo, цены и контакты студии вы найдёте на главной странице.
          </p>
        </FadeContent>
        <CustomLink href="/" text="Вернуться на главную" className="mt-7" />
      </div>
    </main>
  );
}
