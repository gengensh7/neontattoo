"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import { CustomLink } from "@/components/shared/CustomLink";
import { FadeContent, ScrollFloat } from "@/components/shared/TypographyMotion";
import { STUDIO_PHONE_HREF } from "@/lib/config";

import { useHeroScene } from "./model/useHeroScene";

export const Hero = ({ children }: { children: ReactNode }) => {
  const { storyRef, pinSpacerRef, stageRef, videoRef } = useHeroScene();

  return (
    <div ref={storyRef} className="ink-story bg-background text-foreground relative isolate">
      <noscript>
        <style>{`
          .ink-story-track { height: auto; }
          .ink-story-stage { position: relative; }
          .about-scene { margin-top: 0; }
          .about-scene-intro { min-height: auto; padding: 80px 0 64px; }
          .hero-actions { animation: none; }
        `}</style>
      </noscript>
      <div className="ink-story-track relative">
        <div ref={pinSpacerRef} className="h-full">
          <section
            ref={stageRef}
            className="ink-story-stage bg-background relative h-svh min-h-140 overflow-clip"
            aria-labelledby="hero-title"
          >
            <div
              className="ink-media pointer-events-none absolute aspect-square mix-blend-lighten"
              aria-hidden="true"
            >
              <Image
                src="/videos/koi-poster.webp"
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="(max-height: 559px) and (min-width: 768px) min(70svh, 42vw), (max-width: 1023px) min(100vw, 58svh), min(98svh, 78vw, 1060px)"
                className="absolute inset-0 size-full object-contain"
              />
              <video
                ref={videoRef}
                className="ink-media-video absolute inset-0 size-full object-contain opacity-0"
                width="1080"
                height="1080"
                muted
                playsInline
                preload="none"
                disablePictureInPicture
                tabIndex={-1}
                aria-hidden="true"
              />
            </div>

            <div className="hero-copy absolute top-1/4 left-(--scene-gutter) z-1">
              <ScrollFloat playback="intro">
                <h1 id="hero-title" className="hero-title">
                  <span data-float-text>Neon</span> <span data-float-text>Tattoo</span>
                  <span className="sr-only"> — тату-студия в Кишинёве</span>
                </h1>
              </ScrollFloat>
              <FadeContent playback="intro">
                <p className="hero-description text-text-secondary mt-4.5 max-w-90 lg:mt-8">
                  Тату-студия в Кишинёве.
                  <br />
                  Индивидуальные эскизы и обучение.
                </p>
              </FadeContent>
              <div className="hero-actions mt-6 flex flex-wrap items-center gap-4.5 lg:mt-7 lg:gap-6">
                <CustomLink
                  href={STUDIO_PHONE_HREF}
                  className="hero-booking min-h-13 px-6"
                  text="Обсудить идею"
                />
                <a
                  href="#portfolio"
                  className="hero-work-link pointer-fine:hover:text-primary-hover text-primary ease-control focus-visible:rounded-link inline-flex min-h-11 items-center justify-center text-sm/normal font-semibold transition-[color] duration-180"
                >
                  Наши работы
                </a>
              </div>
            </div>

            <FadeContent playback="scene">
              <p
                className="hero-scroll text-muted-foreground absolute bottom-9 left-(--scene-gutter) flex min-h-11 items-center text-xs/normal tracking-[0.02em]"
                data-hero-furniture
              >
                Индивидуальные татуировки в Кишинёве
              </p>
            </FadeContent>
            <FadeContent playback="scene">
              <p
                className="text-muted-foreground absolute right-(--scene-gutter) bottom-12.5 hidden gap-3 text-xs/normal lg:flex"
                data-hero-furniture
              >
                Татуировки <span aria-hidden="true">/</span> Пирсинг{" "}
                <span aria-hidden="true">/</span> Перманент
              </p>
            </FadeContent>
          </section>
        </div>
      </div>
      {children}
    </div>
  );
};
