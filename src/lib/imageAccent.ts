// Picks an accent colour that resembles an image, for tinting the blog cards.
// Runs in the browser on the already-loaded <img>, downscaled to a tiny canvas,
// so it costs well under a millisecond per card and needs no extra download.

const SIZE = 24;
// Below this average saturation the image reads as greyscale; we return a cool silver instead
const GREY_THRESHOLD = 0.12;
export const NEUTRAL_ACCENT = "hsl(215 16% 74%)";

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h /= 6;
  return [h * 360, s, l];
}

/** Pure part: RGBA pixels in, CSS colour out. Vivid, mid-tone pixels count most. */
export function pickAccent(pixels: Uint8ClampedArray): string {
  let x = 0;
  let y = 0;
  let weightSum = 0;
  let satSum = 0;
  let count = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3]! < 128) continue; // skip transparent
    const [h, s, l] = rgbToHsl(pixels[i]!, pixels[i + 1]!, pixels[i + 2]!);
    count++;
    satSum += s;
    // favour saturated pixels that are neither near-black nor near-white
    const weight = s * s * (1 - Math.abs(l - 0.5) * 1.6);
    if (weight <= 0) continue;
    // hue is circular, so average it as a vector
    x += Math.cos((h * Math.PI) / 180) * weight;
    y += Math.sin((h * Math.PI) / 180) * weight;
    weightSum += weight;
  }

  if (count === 0 || weightSum === 0 || satSum / count < GREY_THRESHOLD) return NEUTRAL_ACCENT;

  const hue = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  // fixed saturation/lightness so every accent reads well on the dark page
  return `hsl(${Math.round(hue)} 70% 68%)`;
}

export function accentFromImage(img: HTMLImageElement): string | null {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
    return pickAccent(ctx.getImageData(0, 0, SIZE, SIZE).data);
  } catch {
    // a cross-origin image would taint the canvas; keep the default look
    return null;
  }
}
