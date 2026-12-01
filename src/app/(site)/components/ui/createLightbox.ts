import "photoswipe/style.css";

import PhotoSwipe from "photoswipe";
import PhotoSwipeLightbox from "photoswipe/lightbox";

export function createLightbox(gallery: HTMLDivElement, itemSelector: string) {
  return new PhotoSwipeLightbox({ gallery, children: itemSelector, pswpModule: PhotoSwipe });
}
