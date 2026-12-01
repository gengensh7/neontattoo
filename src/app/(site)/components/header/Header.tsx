"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { CustomLink } from "@/components/site-ui/CustomLink";

import { Hamburger } from "./ui/Hamburger";
import { Logo } from "./ui/Logo";
import { Navigation } from "./ui/Navigation";

// Encode the normal of the capsule's bevel as an SVG displacement map.
function updateGlassMap(bar: HTMLElement, image: SVGFEImageElement) {
  const { width: barWidth, height: barHeight } = bar.getBoundingClientRect();
  const width = Math.round(barWidth);
  const height = Math.round(barHeight);
  if (!width || !height) return false;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return false;

  const pixels = context.createImageData(width, height);
  const radius = height / 2;
  const bevel = Math.min(14, radius);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - Math.max(radius, Math.min(width - radius, x));
      const dy = y - radius;
      const distance = Math.hypot(dx, dy);
      const depth = radius - distance;
      const strength =
        depth >= 0 && depth < bevel && distance > 0 ? Math.pow(1 - depth / bevel, 2) : 0;
      const index = (y * width + x) * 4;
      pixels.data[index] = 128 + (distance ? (dx / distance) * strength * 127 : 0);
      pixels.data[index + 1] = 128 + (distance ? (dy / distance) * strength * 127 : 0);
      pixels.data[index + 2] = 128;
      pixels.data[index + 3] = 255;
    }
  }

  context.putImageData(pixels, 0, 0);
  image.setAttribute("href", canvas.toDataURL());
  return true;
}

export const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(header, {
        opacity: 0,
        y: -12,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });

    let docked = false;
    let initialized = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const nextDocked = window.scrollY > 32;
      if (nextDocked !== docked || !initialized) {
        docked = nextDocked;
        header.dataset.docked = String(docked);
      }
      initialized = true;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      motion.revert();
    };
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const bar = barRef.current;
    const map = mapRef.current;
    if (
      !header ||
      !bar ||
      !map ||
      typeof ResizeObserver === "undefined" ||
      !window.CSS?.supports("backdrop-filter", 'url("#nav-glass")')
    )
      return;

    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      if (updateGlassMap(bar, map)) header.dataset.refractive = "true";
    };
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });

    update();
    observer.observe(bar);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="site-header pointer-events-none fixed inset-x-0 top-0 z-50"
      data-docked="false"
    >
      <svg className="absolute size-0 overflow-hidden" aria-hidden="true" focusable="false">
        <filter
          id="nav-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={mapRef}
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale="28"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
      </svg>
      <div
        ref={barRef}
        className="site-header__bar pointer-events-auto relative container h-24 w-full p-0"
      >
        <div
          className="site-header__glass absolute inset-0 overflow-hidden border border-transparent opacity-0"
          aria-hidden="true"
        />
        <div className="text-foreground relative flex h-full items-center justify-between gap-5 px-5 max-lg:px-3.5 [@media(max-width:480px)]:px-3">
          <Logo />
          <Navigation />
          <div className="flex items-center gap-2.5">
            <CustomLink href="tel:+37379146506" className="max-md:hidden" text="Записаться" />
            <Hamburger />
          </div>
        </div>
      </div>
    </header>
  );
};
