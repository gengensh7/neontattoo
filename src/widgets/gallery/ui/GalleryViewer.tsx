"use client";

import type PhotoSwipeLightbox from "photoswipe/lightbox";
import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";

import { useGalleryScroll } from "../model/useGalleryScroll";

const itemSelector = "a[data-pswp-width]";

export function GalleryViewer({ children }: { children: ReactNode }) {
  const root = useGalleryScroll();
  const lightbox = useRef<PhotoSwipeLightbox | null>(null);

  useEffect(() => {
    return () => lightbox.current?.destroy();
  }, []);

  async function open(event: MouseEvent<HTMLDivElement>) {
    const gallery = event.currentTarget;
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>(itemSelector)
        : null;
    if (
      !link ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    const index = Array.from(gallery.querySelectorAll(itemSelector)).indexOf(link);
    const point = event.clientX || event.clientY ? { x: event.clientX, y: event.clientY } : null;

    try {
      const { createLightbox } = await import("../lib/createLightbox");
      if (!gallery.isConnected) return;
      lightbox.current ??= createLightbox(gallery, itemSelector);
      lightbox.current.loadAndOpen(index, { gallery }, point);
    } catch {
      if (gallery.isConnected) window.location.assign(link.href);
    }
  }

  return (
    <div ref={root}>
      <div id="portfolio-gallery" className="pswp-gallery container" onClick={open}>
        {children}
      </div>
    </div>
  );
}
