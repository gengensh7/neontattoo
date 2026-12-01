"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { type ReactNode, useLayoutEffect, useRef } from "react";

const VIDEO_FPS = 25;
const LAST_FRAME = 249;

export const Hero = ({ children }: { children: ReactNode }) => {
  const storyRef = useRef<HTMLDivElement>(null);
  const pinSpacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const story = storyRef.current;
    const stage = stageRef.current;
    const pinSpacer = pinSpacerRef.current;
    const video = videoRef.current;
    if (!story || !stage || !pinSpacer || !video) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add(
      {
        animate: "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
        reduce: "(prefers-reduced-motion: reduce), (max-height: 559px)",
      },
      context => {
        if (!context.conditions?.animate) return;

        const media = story.querySelector<HTMLElement>(".ink-media");
        const copy = story.querySelector<HTMLElement>(".hero-copy");
        const furniture = story.querySelectorAll<HTMLElement>("[data-hero-furniture]");
        const reveals = story.querySelectorAll<HTMLElement>("[data-about-reveal]");
        const playhead = { frame: 0 };
        let seekFrame = 0;
        let disposed = false;

        // Finish a pending decode before seeking again, always to the latest frame.
        // This prevents rapid direction changes from starving the video decoder.
        const seek = () => {
          seekFrame = 0;
          if (disposed || document.hidden || video.readyState < 2 || video.seeking) return;
          const time = Math.min(
            Math.round(playhead.frame) / VIDEO_FPS,
            video.duration - 1 / VIDEO_FPS
          );
          if (Number.isFinite(time) && Math.abs(video.currentTime - time) >= 0.5 / VIDEO_FPS) {
            video.currentTime = Math.max(0, time);
          }
        };
        const requestSeek = () => {
          if (!disposed && !seekFrame) seekFrame = requestAnimationFrame(seek);
        };
        const onReady = () => {
          story.dataset.media = "ready";
          requestSeek();
        };
        const onError = () => {
          story.dataset.media = "fallback";
        };

        video.addEventListener("loadeddata", onReady);
        video.addEventListener("seeked", requestSeek);
        video.addEventListener("error", onError);
        document.addEventListener("visibilitychange", requestSeek);

        // The optimized first frame remains underneath during loading and seeking.
        // Reduced motion never downloads the video.
        video.src = "/videos/koi-scroll.mp4";
        video.preload = "auto";
        video.load();
        story.dataset.motion = "enhanced";

        const scene = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "koi-story",
            trigger: story.querySelector(".ink-story__track"),
            start: "top top",
            end: () =>
              `+=${story.querySelector<HTMLElement>(".ink-story__track")!.clientHeight - stage.clientHeight}`,
            pin: stage,
            // Keep the animated subtree attached during hydration and refresh.
            pinSpacer,
            pinSpacing: false,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        scene
          .addLabel("ink", 0)
          .addLabel("transformation", 0.08)
          .addLabel("koi", 0.5)
          .addLabel("handoff", 0.62)
          .to(playhead, { frame: LAST_FRAME, duration: 0.86, onUpdate: requestSeek }, "ink")
          .to(copy, { autoAlpha: 0, y: -48, duration: 0.22 }, "transformation")
          .to(furniture, { autoAlpha: 0, duration: 0.12 }, "transformation")
          .to(
            media,
            {
              x: () => (window.innerWidth >= 1024 ? -window.innerWidth * 0.11 : 0),
              y: () => (window.innerWidth >= 1024 ? 0 : stage.clientHeight * 0.16),
              duration: 0.4,
              ease: "power1.inOut",
            },
            0.18
          )
          .to(
            media,
            {
              scale: () => (window.innerWidth >= 1024 ? 0.74 : 0.82),
              x: () => (window.innerWidth >= 1024 ? window.innerWidth * 0.14 : 0),
              duration: 0.3,
              ease: "power1.inOut",
            },
            "koi"
          )
          .to(
            media,
            { y: () => stage.clientHeight * 0.54, duration: 0.42, ease: "power1.inOut" },
            0.58
          )
          .fromTo(
            reveals,
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.08 },
            "handoff"
          )
          .to(media, { autoAlpha: 0, duration: 0.24 }, 0.64);

        // Honor an anchor or a restored scroll position before the first seek.
        scene.scrollTrigger?.refresh();
        requestSeek();

        return () => {
          disposed = true;
          cancelAnimationFrame(seekFrame);
          video.removeEventListener("loadeddata", onReady);
          video.removeEventListener("seeked", requestSeek);
          video.removeEventListener("error", onError);
          document.removeEventListener("visibilitychange", requestSeek);
          video.pause();
          video.removeAttribute("src");
          video.load();
          delete story.dataset.motion;
          delete story.dataset.media;
        };
      },
      story
    );

    return () => motion.revert();
  }, []);

  return (
    <div ref={storyRef} className="ink-story">
      <noscript>
        <style>{`
          .ink-story__track { height: auto; }
          .ink-story__stage { position: relative; }
          .about-scene { margin-top: 0; }
          .about-scene__intro { min-height: auto; padding: 80px 0 64px; }
          .hero-copy [data-hero-intro] { animation: none; }
        `}</style>
      </noscript>
      <div className="ink-story__track">
        <div ref={pinSpacerRef} className="ink-story__pin">
          <section
            ref={stageRef}
            className="hero-shell ink-story__stage"
            aria-labelledby="hero-title"
          >
            <div className="ink-media" aria-hidden="true">
              <Image
                src="/videos/koi-poster.webp"
                alt=""
                fill
                preload
                sizes="(max-width: 767px) 100vw, (max-width: 1200px) 78vw, 1060px"
                className="ink-media__poster"
              />
              <video
                ref={videoRef}
                className="ink-media__video"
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

            <div className="hero-copy">
              <h1 id="hero-title" className="hero-title sedwick" data-hero-intro>
                <span>Neon</span> <span>Tattoo</span>
                <span className="sr-only"> — тату-студия в Кишинёве</span>
              </h1>
              <p className="hero-description" data-hero-intro>
                Тату-студия в Кишинёве.
                <br />
                Индивидуальные эскизы и обучение.
              </p>
              <div className="hero-actions" data-hero-intro>
                <a href="tel:+37379146506" className="booking-button hero-booking">
                  Обсудить идею
                </a>
                <a href="#portfolio" className="hero-work-link">
                  Наши работы
                </a>
              </div>
            </div>

            <p className="hero-scroll" data-hero-furniture>
              Индивидуальные татуировки в Кишинёве
            </p>
            <p className="hero-disciplines" data-hero-furniture>
              Татуировки <span aria-hidden="true">/</span> Пирсинг <span aria-hidden="true">/</span>{" "}
              Перманент
            </p>
          </section>
        </div>
      </div>
      {children}
    </div>
  );
};
