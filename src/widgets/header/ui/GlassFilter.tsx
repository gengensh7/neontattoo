import type { Ref } from "react";

export function GlassFilter({ mapRef }: { mapRef: Ref<SVGFEImageElement> }) {
  return (
    <svg className="absolute size-0 overflow-hidden" aria-hidden="true" focusable="false">
      <filter
        id="nav-glass"
        x="0%"
        y="0%"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage ref={mapRef} width="100%" height="100%" preserveAspectRatio="none" result="map" />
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
  );
}
