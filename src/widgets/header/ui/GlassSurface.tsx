import { Fragment } from "react";

import { useHeaderGlass } from "../model/useHeaderGlass";

// The rounded Glass Surface filter from React Bits, tuned for the height of the header.
// https://reactbits.dev/components/glass-surface (license in public/licenses/react-bits.txt)
const channels = [
  { color: "red", scale: -140, matrix: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { color: "green", scale: -137, matrix: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" },
  { color: "blue", scale: -134, matrix: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" },
];

export function GlassSurface() {
  const { surfaceRef, mapRef } = useHeaderGlass();

  return (
    <div
      ref={surfaceRef}
      className="site-header-glass pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0"
      aria-hidden="true"
    >
      {/* The percentage-sized feImage needs the same SVG viewport as the backdrop. */}
      <svg className="absolute inset-0 size-full opacity-0" focusable="false">
        <defs>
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
            {channels.map(({ color, scale, matrix }) => (
              <Fragment key={color}>
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="map"
                  scale={scale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
                <feColorMatrix type="matrix" values={matrix} result={color} />
              </Fragment>
            ))}
            <feBlend in="red" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue" mode="screen" />
            <feGaussianBlur stdDeviation="0.7" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
