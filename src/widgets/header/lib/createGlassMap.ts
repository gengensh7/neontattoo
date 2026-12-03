export function createGlassMap(width: number, height: number): string {
  const radius = Math.min(width, height) / 2;
  const edge = radius * 0.07;

  // The gradients encode displacement. Neutral gray keeps the center of the capsule still.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <linearGradient id="horizontal" x1="100%" x2="0%">
        <stop stop-color="red" stop-opacity="0"/><stop offset="1" stop-color="red"/>
      </linearGradient>
      <linearGradient id="vertical" x2="0%" y2="100%">
        <stop stop-color="blue" stop-opacity="0"/><stop offset="1" stop-color="blue"/>
      </linearGradient>
      <filter id="soften" filterUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
    </defs>
    <rect width="100%" height="100%" fill="black"/>
    <rect width="100%" height="100%" rx="${radius}" fill="url(#horizontal)"/>
    <rect width="100%" height="100%" rx="${radius}" fill="url(#vertical)" style="mix-blend-mode:difference"/>
    <rect x="${edge}" y="${edge}" width="${width - 2 * edge}" height="${height - 2 * edge}"
      rx="${radius - edge}" fill="gray" fill-opacity="0.93" filter="url(#soften)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
