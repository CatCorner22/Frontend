// Shared helpers for the unit tests. The contrast math here is written a second time on purpose:
// the tests measure the emitted colors with their own arithmetic, so a fault in `src/color.ts` cannot hide itself.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DEFAULT_PARAMS, DIRECTIONS, STEPS, resolvePatch, type DesignParams, type Direction, type MeasuredPair, type Skin } from '../src/index.js';

/** Absolute path of a file given relative to the repository root. */
export const repoPath = (relative: string): string => fileURLToPath(new URL(`../../../${relative}`, import.meta.url));
export const repoFileExists = (relative: string): boolean => existsSync(repoPath(relative));
export const fixture = (name: string): unknown => JSON.parse(readFileSync(fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url)), 'utf8'));

type Rgb = [number, number, number];

export function hexToRgb(hex: string): Rgb {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) throw new Error(`not a hex color: ${hex}`);
  return [parseInt(m[1]!, 16) / 255, parseInt(m[2]!, 16) / 255, parseInt(m[3]!, 16) / 255];
}

/** WCAG 2.x relative luminance of sRGB channels in 0..1. */
export function luminance([r, g, b]: Rgb): number {
  const lin = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const over = (fg: Rgb, alpha: number, bg: Rgb): Rgb => [fg[0] * alpha + bg[0] * (1 - alpha), fg[1] * alpha + bg[1] * (1 - alpha), fg[2] * alpha + bg[2] * (1 - alpha)];

/** Contrast of `fg` drawn at `alpha` over `bg`, against `bg`. */
export function contrastHex(fg: string, bg: string, alpha = 1): number {
  const b = hexToRgb(bg);
  return ratio(luminance(over(hexToRgb(fg), alpha, b)), luminance(b));
}

/** Contrast of solid `fg` against a wash of `wash` at `alpha` over `bg`. */
export function contrastOnWashHex(fg: string, wash: string, alpha: number, bg: string): number {
  return ratio(luminance(hexToRgb(fg)), luminance(over(hexToRgb(wash), alpha, hexToRgb(bg))));
}

/** Measure one reported pair again, from the emitted hex colors alone. */
export function remeasure(pair: MeasuredPair, hex: Record<string, string>): number {
  const fg = hex[pair.fgToken];
  const bg = hex[pair.bgToken];
  if (!fg || !bg) throw new Error(`pair ${pair.id} names a token that was not emitted`);
  if (pair.kind === 'wash') {
    const ground = hex['--hero-bg'];
    if (!ground) throw new Error('no --hero-bg token');
    return contrastOnWashHex(fg, bg, pair.alpha, ground);
  }
  return contrastHex(fg, bg, pair.alpha);
}

export interface NamedDesign {
  label: string;
  params: DesignParams;
}

/** A broad set of designs: the plain start, every Direction, and every Option applied to the plain start and to four contrasting Directions. */
export function everyDesign(): NamedDesign[] {
  const out: NamedDesign[] = [{ label: 'plain start', params: DEFAULT_PARAMS }];
  for (const d of DIRECTIONS) out.push({ label: `Direction ${d.id}`, params: d.params });
  const bases: NamedDesign[] = [
    { label: 'plain', params: DEFAULT_PARAMS },
    ...['midnight-aurora', 'poster-block', 'cobalt-wash', 'control-room'].map((id) => ({ label: id, params: DIRECTIONS.find((d) => d.id === id)!.params })),
  ];
  for (const base of bases) {
    for (const step of STEPS) {
      for (const option of step.options) out.push({ label: `${base.label} + ${step.id}:${option.id}`, params: { ...base.params, ...resolvePatch(option, base.params) } });
    }
  }
  return out;
}

/** Every string inside a JSON-like value, depth first. */
export function allStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(allStrings);
  return [];
}

/**
 * Named values kept for export and for builders even when the Mockup never reads them (finding T6-12 / backlog E5).
 * A new unused name outside this list fails the unit test.
 */
export const UNUSED_BY_MOCKUP: Readonly<Record<string, string>> = {
  '--card-surface': 'semantic alias; the Mockup draws --card-bg',
  '--btn-fill': 'semantic alias; the Mockup draws --btn-bg',
  '--btn-label': 'semantic alias; the Mockup draws --btn-color',
  '--marker-ink': 'semantic alias; the Mockup draws --marker',
  '--on-accent': 'role color for DESIGN.md and theme.css',
  '--accent-soft': 'role color for theme.css',
  '--action': 'role color for DESIGN.md',
  '--on-action': 'role color for DESIGN.md',
  '--space-20': 'spacing step for builders; the Mockup tops out at --space-16',
  '--space-24': 'spacing step for builders',
  '--space-32': 'spacing step for builders',
  '--text-4xl': 'scale ceiling used when deriving --text-display',
  '--ease-in-out': 'motion curve; the Mockup uses --ease-out only',
  '--font-mono': 'typewriter face for builders; the Mockup uses --font-numeric when numerals are mono',
};

const VAR_REF = /var\((--[a-z0-9-]+)/g;

/** Every token name that a stylesheet reads, including names reached only through other token values. */
export function tokenNamesUsedByStylesheet(
  stylesheet: string,
  tokens: Readonly<Record<string, string>>,
): Set<string> {
  const used = new Set([...stylesheet.matchAll(VAR_REF)].map((m) => m[1]!));
  let grew = true;
  while (grew) {
    grew = false;
    for (const name of [...used]) {
      const value = tokens[name];
      if (!value) continue;
      for (const ref of value.matchAll(VAR_REF)) {
        const next = ref[1]!;
        if (tokens[next] !== undefined && !used.has(next)) {
          used.add(next);
          grew = true;
        }
      }
    }
  }
  return used;
}

/**
 * Token names that `deriveTokens` emits and that neither the Mockup stylesheet nor the allowlist accounts for.
 * Empty when every unused name is intentional (T6-12).
 */
export function unexpectedUnusedTokens(
  tokens: Readonly<Record<string, string>>,
  stylesheet: string,
  allowed: Readonly<Record<string, string>> = UNUSED_BY_MOCKUP,
): string[] {
  const used = tokenNamesUsedByStylesheet(stylesheet, tokens);
  return Object.keys(tokens).filter((name) => !used.has(name) && allowed[name] === undefined).sort();
}

/**
 * True when a Direction may offer a Skin: the Skin's color must show, and the Skin's text must be true of what is drawn
 * (review of 2026-11-14, findings DT-01 and U5-03). A unit test holds every listed pair to this rule.
 * - The Direction paints its main color on something large (a button, a band). A "quiet" Direction uses it for small marks
 *   only, so another color would change almost nothing a person can see.
 * - The main color is vivid enough to be told from gray, unless the Skin sets how vivid it is.
 * - Red-orange turns brown when dark, so "Ember" needs a main color that is neither dark nor dull.
 * - "Indigo dye" is a quiet blue only on a light page with a main color that is not light.
 * - A fade needs a page that can carry the Skin's second color.
 */
export function skinFits(direction: Direction, skin: Skin): boolean {
  const p = direction.params;
  if (p.colorStrategy === 'quiet') return false;
  if (skin.accentChroma === undefined && p.accentChroma < 0.1) return false;
  if (skin.id === 'ember' && (p.accentLightness < 0.45 || p.accentChroma < 0.13)) return false;
  if (skin.id === 'indigo' && (p.theme !== 'light' || p.accentLightness > 0.55)) return false;
  if (skin.accent2Hue !== null && p.colorStrategy !== 'duo' && p.colorStrategy !== 'single-accent') return false;
  return true;
}

/** The CSS value that a token of `tokensJson` stands for: the way back, used to prove that the two files agree. */
export function cssValueOfToken(token: { $type: string; $value: unknown }): string {
  const value = token.$value as Record<string, unknown> & unknown[];
  switch (token.$type) {
    case 'color': {
      const color = token.$value as { components: number[]; alpha?: number; hex: string };
      if (color.alpha === undefined) return color.hex;
      return `rgb(${[1, 3, 5].map((at) => parseInt(color.hex.slice(at, at + 2), 16)).join(' ')} / ${color.alpha})`;
    }
    case 'dimension':
    case 'duration':
      return `${String(value['value'])}${String(value['unit'])}`;
    case 'cubicBezier':
      return `cubic-bezier(${(token.$value as number[]).join(', ')})`;
    case 'fontFamily':
      return (token.$value as string[]).map((family) => (/\s/.test(family) ? `"${family}"` : family)).join(', ');
    default:
      return String(token.$value);
  }
}
