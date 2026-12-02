export function createGlassMap(width: number, height: number): string | null {
  if (!width || !height) return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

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
  return canvas.toDataURL();
}
