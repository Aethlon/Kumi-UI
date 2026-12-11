/*
 * Pure colour helpers for the theme builder.
 *
 * Carried over from ColorStudio.tsx (the OKLab conversion, parsing and
 * contrast maths) and the previous Create.tsx (hex normalising and HSL
 * ramp building) so the builder never re-derives colour science inline.
 * Everything here is framework-free and side-effect-free.
 */

export type Rgb = { r: number; g: number; b: number }
export type Lab = { l: number; a: number; b: number }

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Trim, accept an optional leading "#", expand 3-digit hex. Null when invalid. */
export function normalizeHex(input: string): string | null {
  const t = input.trim().replace(/^#/, "")
  if (/^[0-9a-fA-F]{3}$/.test(t)) {
    return `#${t
      .split("")
      .map((c) => c + c)
      .join("")}`.toLowerCase()
  }
  if (/^[0-9a-fA-F]{6}$/.test(t)) return `#${t.toLowerCase()}`
  return null
}

export function parseHexColor(raw: string): Rgb | null {
  const hex = normalizeHex(raw)
  if (!hex) return null
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  }
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const part = (n: number) =>
    Math.round(Math.min(255, Math.max(0, n)))
      .toString(16)
      .padStart(2, "0")
  return `#${part(r)}${part(g)}${part(b)}`
}

/** sRGB -> OKLab (Björn Ottosson). Same constants as ColorStudio. */
export function rgbToLab({ r, g, b }: Rgb): Lab {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  const lr = lin(r)
  const lg = lin(g)
  const lb = lin(b)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  return {
    l: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  }
}

/** OKLab -> sRGB. Same constants as ColorStudio. */
export function labToRgb({ l, a, b }: Lab): Rgb {
  const lp = l + 0.3963377774 * a + 0.2158037573 * b
  const mp = l - 0.1055613458 * a - 0.0638541728 * b
  const sp = l - 0.0894841775 * a - 1.2914855480 * b
  const lc = lp ** 3
  const mc = mp ** 3
  const sc = sp ** 3
  const gamma = (c: number) => {
    const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
    return Math.round(clamp01(v) * 255)
  }
  return {
    r: gamma(4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc),
    g: gamma(-1.2705686306 * lc + 2.6097574011 * mc - 0.3417835727 * sc),
    b: gamma(-0.0041960863 * lc - 0.7034186147 * mc + 1.7076147010 * sc),
  }
}

export function labDistance(a: Lab, b: Lab): number {
  return Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b)
}

/** Relative luminance (WCAG). */
export function luminance({ r, g, b }: Rgb): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export function contrastGrade(ratio: number): string {
  if (ratio >= 7) return "AAA"
  if (ratio >= 4.5) return "AA"
  if (ratio >= 3) return "AA large"
  return "Below AA"
}

/** Blend two hex colours in sRGB. t = weight of `a` (0..1). */
export function mixHex(aHex: string, bHex: string, t: number): string {
  const a = parseHexColor(aHex)
  const b = parseHexColor(bHex)
  if (!a || !b) return aHex
  const w = clamp01(t)
  return rgbToHex({
    r: a.r * w + b.r * (1 - w),
    g: a.g * w + b.g * (1 - w),
    b: a.b * w + b.b * (1 - w),
  })
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const rgb = parseHexColor(hex)
  if (!rgb) return { h: 0, s: 0, l: 0 }
  const r = rgb.r / 255
  const g = rgb.g / 255
  const b = rgb.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return { h: 0, s: 0, l }
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = 0
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60
  else if (max === g) h = ((b - r) / d + 2) * 60
  else h = ((r - g) / d + 4) * 60
  return { h, s, l }
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] =
    hue < 60
      ? [c, x, 0]
      : hue < 120
        ? [x, c, 0]
        : hue < 180
          ? [0, c, x]
          : hue < 240
            ? [0, x, c]
            : hue < 300
              ? [x, 0, c]
              : [c, 0, x]
  return rgbToHex({ r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 })
}
