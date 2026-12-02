"use client";

import { useRef } from "react";

import { CustomLink } from "@/components/shared/CustomLink";
import { STUDIO_PHONE_HREF } from "@/lib/config";

import { useHeaderAnimation } from "./model/useHeaderAnimation";
import { useHeaderGlass } from "./model/useHeaderGlass";
import { GlassFilter } from "./ui/GlassFilter";
import { Hamburger } from "./ui/Hamburger";
import { Logo } from "./ui/Logo";
import { Navigation } from "./ui/Navigation";

export const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  useHeaderAnimation(headerRef);
  const { barRef, mapRef } = useHeaderGlass(headerRef);

  return (
    <header
      ref={headerRef}
      className="site-header pointer-events-none fixed inset-x-0 top-0 z-50"
      data-docked="false"
    >
      <GlassFilter mapRef={mapRef} />
      <div
        ref={barRef}
        className="site-header-bar pointer-events-auto relative container h-24 w-full p-0"
      >
        <div
          className="site-header-glass absolute inset-0 overflow-hidden border border-transparent opacity-0"
          aria-hidden="true"
        />
        <div className="text-foreground relative flex h-full items-center justify-between gap-5 px-5 max-lg:px-3.5 [@media(max-width:480px)]:px-3">
          <Logo />
          <Navigation />
          <div className="flex items-center gap-2.5">
            <CustomLink href={STUDIO_PHONE_HREF} className="max-md:hidden" text="Записаться" />
            <Hamburger />
          </div>
        </div>
      </div>
    </header>
  );
};
