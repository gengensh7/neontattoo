import { useEffect, useRef, useState } from "react";

import { STUDIO_COORDINATES } from "@/lib/config";

export function useStudioMap() {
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
          const { mountMap } = await import("../lib/mountMap");
          if (disposed) return;
          removeMap = mountMap(
            element,
            STUDIO_COORDINATES,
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

  return { container, popup, status };
}
