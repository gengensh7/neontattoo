import "photoswipe/style.css";

import PhotoSwipe from "photoswipe";
import PhotoSwipeLightbox from "photoswipe/lightbox";

export function createLightbox(gallery: HTMLDivElement, itemSelector: string) {
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: itemSelector,
    pswpModule: PhotoSwipe,
    closeTitle: "Закрыть галерею",
    zoomTitle: "Изменить масштаб",
    arrowPrevTitle: "Предыдущее фото",
    arrowNextTitle: "Следующее фото",
    errorMsg: "Не удалось загрузить фото.",
  });
  lightbox.on("afterInit", () => {
    const dialog = lightbox.pswp?.element;
    dialog?.setAttribute("aria-label", "Фотографии студии Neon Tattoo");
    dialog?.setAttribute("aria-modal", "true");
  });
  return lightbox;
}
