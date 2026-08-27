import type { ColorToken } from "../types";

type Rgb = { r: number; g: number; b: number };

function rgbToHex({ r, g, b }: Rgb): string {
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / d + 2) * 60;
  else h = ((rn - gn) / d + 4) * 60;
  return { h, s, l };
}

function hslToRgb(h: number, s: number, l: number): Rgb {
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = (t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const hn = h / 360;
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255),
  };
}

/** Loads an image (data URI or URL) and returns its most frequent, non-transparent colors. */
export async function extractDominantColors(src: string, count = 6): Promise<string[]> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    el.src = src;
  });

  const size = 64;
  const scale = Math.min(1, size / Math.max(img.width, img.height, 1));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Canvas indisponível neste navegador.");
  ctx.drawImage(img, 0, 0, w, h);

  const { data } = ctx.getImageData(0, 0, w, h);
  const buckets = new Map<string, { r: number; g: number; b: number; n: number }>();
  const STEP = 24;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 200) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const { s, l } = rgbToHsl({ r, g, b });
    if (l < 0.04 || l > 0.97) continue; // skip near-black/near-white noise pixels
    if (s < 0.06 && (l < 0.15 || l > 0.85)) continue; // skip washed-out edges
    const key = `${Math.round(r / STEP)}-${Math.round(g / STEP)}-${Math.round(b / STEP)}`;
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.r += r;
      bucket.g += g;
      bucket.b += b;
      bucket.n += 1;
    } else {
      buckets.set(key, { r, g, b, n: 1 });
    }
  }

  const ranked = Array.from(buckets.values())
    .map((v) => ({ r: Math.round(v.r / v.n), g: Math.round(v.g / v.n), b: Math.round(v.b / v.n), n: v.n }))
    .sort((a, b) => b.n - a.n);

  const picked: Rgb[] = [];
  for (const c of ranked) {
    if (picked.length >= count) break;
    const tooClose = picked.some((p) => {
      const dr = p.r - c.r;
      const dg = p.g - c.g;
      const db = p.b - c.b;
      return Math.sqrt(dr * dr + dg * dg + db * db) < 28;
    });
    if (!tooClose) picked.push({ r: c.r, g: c.g, b: c.b });
  }

  if (picked.length === 0) throw new Error("Não encontrei cores suficientes nessa imagem.");
  return picked.map(rgbToHex);
}

/**
 * Maps a small set of extracted swatches onto the site's 8 semantic color
 * slots (dark backgrounds, accent, light sections), synthesizing any shade
 * that the source image didn't provide enough variety for.
 */
export function suggestPalette(base: ColorToken[], swatches: string[]): ColorToken[] {
  const rgbs = swatches.map((hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b, ...rgbToHsl({ r, g, b }) };
  });

  const byLightness = [...rgbs].sort((a, b) => a.l - b.l);
  const darkest = byLightness[0];
  const lightest = byLightness[byLightness.length - 1];
  const accent =
    [...rgbs].sort((a, b) => b.s - a.s)[0] ?? darkest;

  const shade = (from: Rgb, targetL: number, satBoost = 0) => {
    const hsl = rgbToHsl(from);
    return rgbToHex(hslToRgb(hsl.h, Math.min(1, hsl.s + satBoost), targetL));
  };

  const accentHsl = rgbToHsl(accent);
  const accentHex = rgbToHex(hslToRgb(accentHsl.h, Math.max(accentHsl.s, 0.55), 0.72));
  const accentStrongHex = rgbToHex(hslToRgb(accentHsl.h, Math.max(accentHsl.s, 0.6), 0.62));

  const values: Record<string, string> = {
    "ink-950": shade(darkest, 0.05),
    "ink-900": shade(darkest, 0.08),
    "ink-850": shade(darkest, 0.11),
    "ink-800": shade(darkest, 0.14),
    "lime-400": accentHex,
    "lime-500": accentStrongHex,
    cream: shade(lightest, 0.94),
    paper: shade(lightest, 0.98),
  };

  return base.map((token) => ({ ...token, value: values[token.key] ?? token.value }));
}
