// The cognitive-load counter (decision D112). It counts what the first screen of the Mockup holds, in a frame of the size
// LOAD_VIEW, so that the Summary can hold each count against the book's budget (packages/core/src/catalog/loadRules.ts).
import type { LoadCounts } from '@refraction/core';

const CONTROLS = 'a[href],a[role=link],button,input:not([type=hidden]),select,textarea,summary,[role=button]';
/** A fill counts as strong when its saturation is above this share and it covers more than FILL_AREA square pixels in view. */
const FILL_SATURATION = 0.5;
const FILL_AREA = 400;

/** Reads any CSS color as red, green, blue (0 to 255) and opacity (0 to 1), through one pixel of a canvas. */
function rgbaOf(value: string): [number, number, number, number] | null {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return null;
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = '#000';
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

/** The saturation of a color in the HSL model, from 0 to 1. */
function saturationOf([r, g, b]: readonly number[]): number {
  const max = Math.max(r ?? 0, g ?? 0, b ?? 0) / 255;
  const min = Math.min(r ?? 0, g ?? 0, b ?? 0) / 255;
  const light = (max + min) / 2;
  if (max === min) return 0;
  return (max - min) / (1 - Math.abs(2 * light - 1));
}

/** Counts the first screen of a document drawn in a window of `width` by `height` pixels. */
export function countLoad(doc: Document, width: number, height: number): LoadCounts {
  const view = doc.defaultView;
  if (!view) return { interactive: 0, filled: 0, words: 0, colors: 0, sizes: 0, fills: 0 };
  const visibleArea = (rect: DOMRect): number => Math.max(0, Math.min(rect.right, width) - Math.max(rect.left, 0)) * Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
  const shown = (element: Element): boolean => view.getComputedStyle(element).visibility !== 'hidden';

  const controls = [...doc.querySelectorAll(CONTROLS)].filter((element) => shown(element) && visibleArea(element.getBoundingClientRect()) > 0);
  const filled = controls.filter((element) => {
    if (element.tagName !== 'A' && element.tagName !== 'BUTTON') return false;
    const ground = rgbaOf(view.getComputedStyle(element).backgroundColor);
    return ground !== null && ground[3] > 0.5;
  }).length;

  let fills = 0;
  for (const element of doc.body.querySelectorAll('*')) {
    const area = visibleArea(element.getBoundingClientRect());
    if (area <= FILL_AREA || !shown(element)) continue;
    const ground = rgbaOf(view.getComputedStyle(element).backgroundColor);
    if (ground !== null && ground[3] > 0.5 && saturationOf(ground) > FILL_SATURATION) fills += 1;
  }

  let words = 0;
  const colors = new Set<string>();
  const sizes = new Set<number>();
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  const range = doc.createRange();
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const text = node.nodeValue ?? '';
    const parent = node.parentElement;
    if (text.trim() === '' || parent === null || !shown(parent)) continue;
    range.selectNodeContents(node);
    if (visibleArea(range.getBoundingClientRect()) === 0) continue;
    words += text.trim().split(/\s+/).length;
    const style = view.getComputedStyle(parent);
    colors.add(style.color);
    sizes.add(Math.round(Number.parseFloat(style.fontSize) * 2) / 2);
  }
  return { interactive: controls.length, filled, words, colors: colors.size, sizes: sizes.size, fills };
}
