// The line counter (decisions D112 and D113). A paragraph limit in `ch` is counted with the digit 0, which is wider than an
// average letter, so a limit of 65 drew lines of up to 86 characters. This counter reads the lines as the browser drew them.

/** A drawn line holds at most this many characters before it counts as too long (WCAG 2.x success criterion 1.4.8, level AAA). */
export const LINE_CHARACTERS_MAX = 80;
/** The counter reads at most this many characters of a page; the rest is not read, and `cut` says so. */
export const LINE_CHARACTERS_READ = 60000;

export interface LineCount {
  /** The number of characters on the longest drawn line. */
  longest: number;
  /** The number of drawn lines that hold more than the limit. */
  over: number;
  /** The number of drawn lines counted. */
  lines: number;
  /** True when the page held more characters than the counter reads. */
  cut: boolean;
}

/**
 * Counts the characters of each drawn line of running text. It runs inside the page, so it uses nothing from outside its own body.
 * A line is the run of letters of one block that stand on the same height; a letter that stands at or below the bottom of the line
 * before it starts a new line. Controls, scripts, styles and pictures are not running text and are skipped.
 */
export function readLines(limit: number, read: number): LineCount {
  const skip = new Set(['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'OPTION', 'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG']);
  const lengths: number[] = [];
  const state = new Map<Element, { bottom: number; right: number; text: string }>();
  const close = (block: Element): void => {
    const line = state.get(block);
    if (line) {
      const length = line.text.trim().length;
      if (length > 0) lengths.push(length);
    }
  };
  let seen = 0;
  let cut = false;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const text = node.nodeValue ?? '';
    if (text.trim() === '') continue;
    let block: Element | null = null;
    let skipped = false;
    // Text that no visitor sees is not running text: hidden by `visibility` (which the parent inherits), or inside a box that
    // clips it away, such as a box for screen readers only (Codex finding on pull request 48).
    if (node.parentElement !== null && getComputedStyle(node.parentElement).visibility !== 'visible') continue;
    for (let at = node.parentElement; at !== null; at = at.parentElement) {
      const style = getComputedStyle(at);
      if (skip.has(at.tagName.toUpperCase())) {
        skipped = true;
        break;
      }
      const box = at.getBoundingClientRect();
      const clips = style.overflow !== 'visible' || style.clip !== 'auto' || style.clipPath !== 'none';
      if (clips && (box.width <= 1 || box.height <= 1)) {
        skipped = true;
        break;
      }
      if (block === null && !style.display.startsWith('inline')) block = at;
    }
    if (skipped || block === null) continue;
    for (let index = 0; index < text.length; index += 1) {
      if (seen >= read) {
        cut = true;
        break;
      }
      seen += 1;
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0) continue;
      const line = state.get(block);
      // A new line starts below the line before it, or back at the left: in a heading with tight line spacing, the boxes of
      // two wrapped lines overlap, so the height alone would join them (Bugbot finding on pull request 48).
      if (!line || rect.top >= line.bottom - 1 || (rect.left < line.right - 1 && rect.top > line.bottom - rect.height)) {
        close(block);
        state.set(block, { bottom: rect.bottom, right: rect.right, text: text.charAt(index) });
      } else {
        line.text += text.charAt(index);
        line.bottom = Math.max(line.bottom, rect.bottom);
        line.right = rect.right;
      }
    }
    if (cut) break;
  }
  for (const block of state.keys()) close(block);
  return { longest: lengths.reduce((a, b) => Math.max(a, b), 0), over: lengths.filter((n) => n > limit).length, lines: lengths.length, cut };
}
