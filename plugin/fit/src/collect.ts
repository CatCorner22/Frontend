// The functions that run inside the browser page. Playwright sends the source text of each function to the page, so each one stands alone:
// it may use nothing from this file except its own parts. The page's own text is read as data and returned as plain values.

export interface Reference {
  kind: string;
  /** The address as the receipt shows it: runs of white space made one space. */
  value: string;
  /** The address as the browser reads it (a style sheet's escapes decoded), for the decision "another site or not" (audit finding A1-08). */
  address: string;
}
export interface Drawn {
  kind: 'text' | 'text fill' | 'background' | 'border' | 'outline' | 'text stroke' | 'underline' | 'column rule' | 'marker' | 'placeholder' | 'caret' | 'accent';
  css: string;
  where: string;
}
export interface TextRead {
  where: string;
  foreground: string;
  /** Background layers, from the outermost to the one under the text, as computed CSS colors; null when the background cannot be read. */
  layers: string[] | null;
  /** Why the contrast of this text cannot be measured; empty when it can. */
  unmeasured: string;
  sizePx: number;
  weight: number;
  /** The element's own words, without the words of an element inside it, at most 400 characters. */
  own?: string;
  /**
   * The background layers as the colors alone give them, where `layers` is null because a box is partly transparent or a
   * gradient lies behind the text: opacity is left out, and a gradient of one color counts as that color. Null when even that
   * cannot be read. Used only to tell whether a text has the color of its ground (audit round of 2026-11-22, finding F-97).
   */
  nominal?: string[] | null;
  /**
   * Solid colors named in a multi-stop gradient behind the text, when that gradient is not one color. Used only to tell whether
   * the letters share a stop's color (attack before delivery, finding RC-01).
   */
  groundStops?: string[];
}
export interface Collected {
  references: Reference[];
  scripts: { inline: number; external: number };
  drawn: Drawn[];
  families: { family: string; where: string }[];
  radii: { value: string; where: string }[];
  texts: TextRead[];
  /** The text that a person can read in the window, one entry for each block of text: drawn at 6 pixels or more, not (nearly) transparent, and inside the window's width (campaign A2, finding J-7). A required text must stand inside one block. */
  shownLines: string[];
  /** Text that a `clip-path` or a mask may hide, one entry for each block; whether a person sees it, the program cannot tell (retest finding A2-V7). */
  clippedLines: string[];
  /** Elements with text, or form controls and pictures, that reach past an edge of the window where nothing lets a person scroll to them (finding J-18). */
  cutOff: string[];
  /** Frames and embedded objects (iframe, frame, object, embed). The program does not read what they draw (gate review, finding G-S06). */
  frames: number;
  /** Animations with an end that had not ended when the program read the page: the page may still change (finding G-S04). */
  pendingAnimations: number;
  /** Animations that never end and are running: the page keeps changing after the program stops reading (retest finding R-S05). */
  endlessAnimations: number;
  /** Timers inside SVG pictures (`set`, `animate`, `animateTransform`, `animateMotion`): they change the picture by the clock, and the browser's list of animations does not hold them (R-S05). */
  svgTimers: number;
  /** Drawn colors that a CSS filter changes before they reach the screen; they are counted as not measured (finding J-6). */
  filtered: number;
  /** Shapes that an inline picture takes from another file (`use` with an address before the `#`): not read (R-S07). */
  foreignShapes: number;
  /** Every `@font-face` rule of the page: the family that it names and where its letters come from (finding J-19). */
  fontFaces: { family: string; src: string }[];
  scrollWidth: number;
  clientWidth: number;
  /** The address of the page's first `<base href>`, against which a browser reads every other address; empty without one (finding A1-10). */
  baseHref: string;
}

export function collect(): Collected {
  const collapse = (text: string): string => text.replace(/\s+/g, ' ').trim();
  const where = (el: Element): string => {
    const cls = typeof el.className === 'string' && el.className.trim() !== '' ? `.${el.className.trim().split(/\s+/)[0] ?? ''}` : '';
    const own = collapse([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent ?? '').join(' '));
    // The cut counts whole characters, so it never leaves half of one (campaign A2, finding J-5).
    const chars = [...own];
    return `${el.tagName.toLowerCase()}${cls}${own === '' ? '' : ` "${chars.length > 40 ? `${chars.slice(0, 40).join('')}…` : own}"`}`;
  };
  // A browser reports a computed color in the form that the page wrote it: `rgb()` for the old forms, but `oklch()`, `lab()`, `color()`,
  // and others for the newer ones. The program can compare only `rgb()`, so a one-pixel canvas turns every other form into sRGB channels
  // (finding A1-03: before, such a color was skipped without a word). An `rgb()` value passes unchanged, so that it stays exact.
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgbOf = (css: string): string => {
    const text = css.trim();
    if (/^rgba?\(/i.test(text) || pen === null) return text;
    // A canvas that cannot read a color keeps its previous fill without a word. Two different previous fills tell the cases apart: a color
    // that the canvas reads gives the same fill after both; a color that it refuses stays unconverted, and the receipt counts it as not measured.
    pen.fillStyle = '#010203';
    pen.fillStyle = text;
    const first = pen.fillStyle;
    pen.fillStyle = '#040506';
    pen.fillStyle = text;
    if (pen.fillStyle !== first) return text;
    pen.clearRect(0, 0, 1, 1);
    pen.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = pen.getImageData(0, 0, 1, 1).data;
    return a === 255 ? `rgb(${String(r)}, ${String(g)}, ${String(b)})` : `rgba(${String(r)}, ${String(g)}, ${String(b)}, ${String(a / 255)})`;
  };
  /** A color in `rgb()` or `rgba()` with its alpha multiplied by `factor`; any other form passes unchanged. */
  const withAlpha = (css: string, factor: number): string => {
    if (!(factor < 1)) return css;
    const m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/.exec(css.trim());
    if (!m) return css;
    const alpha = m[4] === undefined ? 1 : m[5] === '%' ? Number(m[4]) / 100 : Number(m[4]);
    return `rgba(${m[1] ?? '0'}, ${m[2] ?? '0'}, ${m[3] ?? '0'}, ${String(Math.round(alpha * factor * 1000) / 1000)})`;
  };
  const alphaOf = (css: string): number => {
    const m = /^rgba?\(\s*[\d.]+[\s,]+[\d.]+[\s,]+[\d.]+(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(css.trim());
    if (!m) return 1;
    if (m[1] === undefined) return 1;
    return m[1].endsWith('%') ? Number.parseFloat(m[1]) / 100 : Number.parseFloat(m[1]);
  };

  // What the page refers to outside itself: anything that is not a data address or a place in the page.
  const references: Reference[] = [];
  const fontFaces: Collected['fontFaces'] = [];
  // The document and every open shadow root: a shadow root draws as the page does, and querySelectorAll does not enter it (A2-V4).
  const roots: (Document | ShadowRoot)[] = [document];
  for (let at = 0; at < roots.length; at++) for (const el of roots[at]!.querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  const every = (selector: string): Element[] => roots.flatMap((root) => [...root.querySelectorAll(selector)]);
  const outside = (value: string): boolean => {
    const t = value.trim().toLowerCase();
    return t !== '' && !t.startsWith('data:') && !t.startsWith('#') && !t.startsWith('about:blank');
  };
  // A style sheet may write a letter as an escape: `htt\70s:` is `https:` to the browser. Decoded before any decision.
  const unescapeCss = (text: string): string => text.replace(/\\([0-9a-fA-F]{1,6})[ \t\n\r\f]?|\\([^\n\r\f])/g, (_, hex: string | undefined, letter: string | undefined) => {
    if (hex === undefined) return letter ?? '';
    const code = Number.parseInt(hex, 16);
    return code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff) ? String.fromCodePoint(code) : '\ufffd';
  });
  const holders: [string, string][] = [['link', 'href'], ['script', 'src'], ['img', 'src'], ['source', 'src'], ['iframe', 'src'], ['video', 'src'], ['video', 'poster'], ['audio', 'src'], ['track', 'src'], ['embed', 'src'], ['object', 'data'], ['input', 'src'], ['form', 'action'], ['button', 'formaction'], ['input', 'formaction'], ['image', 'href'], ['image', 'xlink:href'], ['use', 'href'], ['use', 'xlink:href'], ['base', 'href']];
  for (const [tag, attribute] of holders) {
    for (const el of every(tag)) {
      const value = el.getAttribute(attribute) ?? '';
      // A `link` makes a browser fetch only for some kinds (`rel`): a canonical address or an alternate language names a place and
      // asks for nothing (attack before delivery, 2026-11-22). A style sheet is marked, because the page's look rests on it.
      const rel = tag === 'link' ? (el.getAttribute('rel') ?? '').toLowerCase() : '';
      if (tag === 'link' && !/\b(stylesheet|preload|modulepreload|prefetch|preconnect|dns-prefetch|prerender|icon|apple-touch-icon|mask-icon|manifest)\b/.test(rel)) continue;
      if (outside(value)) references.push({ kind: tag === 'link' && /\bstylesheet\b/.test(rel) ? 'link href, a style sheet' : `${tag} ${attribute}`, value: collapse(value), address: value });
    }
  }
  // A ping holds several addresses, separated by spaces.
  for (const el of every('a[ping], area[ping]')) for (const value of (el.getAttribute('ping') ?? '').split(/\s+/)) if (outside(value)) references.push({ kind: `${el.tagName.toLowerCase()} ping`, value: collapse(value), address: value });
  // A refresh holds a time, an optional ";" or ",", and then the address, with an optional "URL=" before it and optional
  // quotes around it. A browser follows every one of these forms (swarm finding A4-02: the form without "URL=" went unread).
  for (const el of every('meta[http-equiv]')) {
    if ((el.getAttribute('http-equiv') ?? '').toLowerCase() !== 'refresh') continue;
    let target = (el.getAttribute('content') ?? '').replace(/^\s*[\d.]*\s*[;,]?\s*/, '').replace(/^url\s*=\s*/i, '');
    const quote = target.startsWith('"') || target.startsWith("'") ? target.charAt(0) : '';
    if (quote !== '') target = target.slice(1).split(quote)[0] ?? '';
    target = target.trim();
    if (outside(target)) references.push({ kind: 'meta refresh', value: collapse(target), address: target });
  }
  for (const el of every('img[srcset], source[srcset]')) {
    for (const candidate of (el.getAttribute('srcset') ?? '').split(',')) {
      const value = candidate.trim().split(/\s+/)[0] ?? '';
      if (outside(value)) references.push({ kind: `${el.tagName.toLowerCase()} srcset`, value, address: value });
    }
  }
  // The escapes are decoded first, so that neither an address nor the word `url` itself can hide behind one, and function names
  // are read in any letter case, as a browser reads them (finding A1-11).
  const fromCss = (css: string, kind: string): void => {
    const add = (raw: string, as: string): void => { if (outside(raw)) references.push({ kind: as, value: collapse(raw), address: raw }); };
    const text = unescapeCss(css);
    for (const m of text.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) add(m[2] ?? '', kind);
    for (const m of text.matchAll(/@import\s+(?:url\(\s*)?(['"])(.*?)\1/gi)) add(m[2] ?? '', 'css import');
    for (const m of text.matchAll(/image-set\(([^)]*)\)/gi)) for (const quoted of (m[1] ?? '').matchAll(/(['"])(.*?)\1/g)) add(quoted[2] ?? '', kind);
  };
  for (const style of every('style')) fromCss(style.textContent ?? '', 'css url');
  for (const el of every('[style]')) fromCss(el.getAttribute('style') ?? '', 'css url');
  // A rule that a script adds (`insertRule`, `adoptedStyleSheets`) stands in no style text; the browser's own sheets hold it (finding A1-11).
  // Every style sheet: the document's, each shadow root's, and every sheet that an @import rule brings in (retest finding A2-V2).
  const sheets: CSSStyleSheet[] = roots.flatMap((root) => [...root.styleSheets, ...root.adoptedStyleSheets]);
  for (let at = 0; at < sheets.length && at < 500; at++) {
    let rules: CSSRuleList;
    try {
      rules = sheets[at]!.cssRules;
    } catch {
      continue;
    }
    const walk = (list: CSSRuleList): void => {
      for (const rule of list) {
        fromCss(rule.cssText, 'css url');
        if (rule.type === 3 && (rule as CSSImportRule).styleSheet) sheets.push((rule as CSSImportRule).styleSheet!);
        else if (rule.type === 5) {
          const style = (rule as CSSFontFaceRule).style;
          fontFaces.push({ family: style.getPropertyValue('font-family').trim().replace(/^["']|["']$/g, ''), src: style.getPropertyValue('src') });
        } else if ('cssRules' in rule) {
          try {
            walk((rule as CSSGroupingRule).cssRules);
          } catch {
            // A rule whose inner rules cannot be read holds nothing that the page can use either.
          }
        }
      }
    };
    walk(rules);
  }

  const scripts = { inline: 0, external: 0 };
  for (const script of every('script')) {
    if (script.hasAttribute('src')) scripts.external++;
    else scripts.inline++;
  }

  const drawn: Drawn[] = [];
  let filtered = 0;
  let foreignShapes = 0;
  const families: Collected['families'] = [];
  const radii: Collected['radii'] = [];
  const texts: TextRead[] = [];
  // The canvas behind every box is white, unless the page asks for a dark color scheme only (finding A3-01 of the swarm of
  // 2026-12-08). The program reads with a light preference, so a scheme that also offers `light` keeps the canvas white.
  // The canvas behind every box without a color: the browser's own answer, from the system color `Canvas` under the scheme that the
  // page asked for. Reading the page's `color-scheme` tag here missed forms that the browser honors (an empty tag first, a CSS comment
  // or escape in its content; security review SEC-R1). The probe exists only while its color is read.
  const probe = document.createElement('div');
  probe.style.setProperty('color', 'Canvas', 'important');
  document.documentElement.append(probe);
  const canvasColor = getComputedStyle(probe).color.replace(/\s+/g, '');
  probe.remove();
  const darkCanvas = canvasColor !== 'rgb(255,255,255)';
  const DARK_CANVAS = 'the browser draws the page on a canvas that is not white, because the page asks for dark mode only (its color-scheme), and no box behind the text has a background color of its own; give the page’s body a background color from the Vision to make the text measurable';
  const skip = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'NOSCRIPT', 'HEAD', 'TITLE', 'META', 'LINK', 'BASE']);
  const corners = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'] as const;
  const sides = [['borderTopWidth', 'borderTopStyle', 'borderTopColor'], ['borderRightWidth', 'borderRightStyle', 'borderRightColor'], ['borderBottomWidth', 'borderBottomStyle', 'borderBottomColor'], ['borderLeftWidth', 'borderLeftStyle', 'borderLeftColor']] as const;

  // The fill, the stroke and the corners of one shape of an inline SVG picture. `placed` is the element that stands where the
  // shape is drawn: the shape itself, or the `use` that draws it.
  const paints = (shape: Element, ss: CSSStyleDeclaration, placed: Element, label: string, recolored: boolean): void => {
    // A paint that names a gradient or a pattern of the page is not compared (the receipt says so of every gradient). A paint
    // that names one which is not there draws the color written after it: that color is read (finding F-101).
    const colorOf = (paint: string): string => {
      if (paint === 'none') return '';
      const ref = /^url\(\s*["']?#([^"')]*)["']?\s*\)\s*(.*)$/.exec(paint);
      if (ref === null) return paint.startsWith('url(') ? '' : paint;
      const scope = placed.getRootNode();
      const server = scope instanceof Document || scope instanceof ShadowRoot ? scope.getElementById(ref[1] ?? '') : null;
      const there = server !== null && ['lineargradient', 'radialgradient', 'pattern'].includes(server.localName.toLowerCase());
      return there || (ref[2] ?? '') === '' || ref[2] === 'none' ? '' : (ref[2] ?? '');
    };
    // The paint's own opacity joins the color's alpha, so a half-transparent fill is listed as partly transparent (audit branch, finding CX-02).
    const fill = colorOf(ss.fill);
    const stroke = colorOf(ss.stroke);
    if (fill !== '' && Number.parseFloat(ss.fillOpacity) > 0) add('background', withAlpha(rgbOf(fill), Number.parseFloat(ss.fillOpacity)), label, recolored);
    if (stroke !== '' && Number.parseFloat(ss.strokeWidth) > 0 && Number.parseFloat(ss.strokeOpacity) > 0) add('border', withAlpha(rgbOf(stroke), Number.parseFloat(ss.strokeOpacity)), label, recolored);
    // A rectangle of the picture has corners of its own (`rx`, `ry`): they are compared as a box's corners are (the rest of
    // finding G-S08). One of the two alone rounds both directions, as the browser draws it. The picture's own scale (a
    // `viewBox`, a `transform`) changes the size on the screen, so the corner is compared as drawn (finding F-102).
    // A rectangle drawn smaller than 24 pixels is a stroke of an icon, not a box of the design: its corner is not compared.
    // An outline-only rectangle in a picture marked aria-hidden (or role=img) is the same, at any size (RC-05 remainder).
    const size = (shape === placed ? shape : placed).getBoundingClientRect();
    const outlineOnly = ss.fill === 'none' || Number.parseFloat(ss.fillOpacity) === 0;
    const decorativePicture = shape.closest('[aria-hidden="true"], [role="img"]') !== null;
    if (shape instanceof SVGRectElement && (ss.fill !== 'none' || ss.stroke !== 'none') && Math.min(size.width, size.height) >= 24 && !(outlineOnly && decorativePicture)) {
      const corners = ss as unknown as { rx?: string; ry?: string };
      const matrix = placed instanceof SVGGraphicsElement ? placed.getScreenCTM() : null;
      let scale = [matrix ? Math.hypot(matrix.a, matrix.b) : 1, matrix ? Math.hypot(matrix.c, matrix.d) : 1];
      // A shape that a `use` draws from a `symbol` (or a picture) with a `viewBox` of its own takes the scale of that reference:
      // the size at which the `use` is drawn against the size that the `viewBox` names (an icon sprite).
      const frame = placed !== shape ? shape.closest('symbol, svg') : null;
      const view = frame instanceof SVGSymbolElement || frame instanceof SVGSVGElement ? frame.viewBox.baseVal : null;
      if (view && view.width > 0 && view.height > 0) {
        const box = placed.getBoundingClientRect();
        const fit = Math.min(box.width / view.width, box.height / view.height);
        if (fit > 0) scale = [fit, fit];
      } else {
        // A transform of a box around the picture changes the screen size of everything in it, of an HTML box too, and a box's corner
        // is compared as its style writes it: only the picture's own scale counts here.
        let outer: SVGSVGElement | null = placed instanceof SVGSVGElement ? placed : (placed as SVGElement).ownerSVGElement;
        while (outer?.ownerSVGElement) outer = outer.ownerSVGElement;
        const drawn = outer ? outer.getBoundingClientRect().width : 0;
        const laid = outer ? outer.clientWidth : 0;
        if (drawn > 0 && laid > 0 && Math.abs(drawn / laid - 1) > 0.001) scale = scale.map((part) => part / (drawn / laid));
      }
      const seen = new Set<string>();
      [corners.rx ?? '', corners.ry ?? ''].forEach((part, at) => {
        if (part === '' || part === 'auto' || part === '0px' || part === '0') return;
        const px = /^([\d.]+)px$/.exec(part);
        const value = px ? `${String(Math.round(Number(px[1]) * (scale[at] ?? 1) * 100) / 100)}px` : part;
        if (!seen.has(value)) { seen.add(value); radii.push({ value, where: label }); }
      });
    }
  };

  // A filter on an element, or on any box around it, changes every color that it draws (finding J-6). Memo by element.
  const filterMemo = new Map<Element, boolean>();
  const isFiltered = (el: Element | null): boolean => {
    if (el === null) return false;
    const known = filterMemo.get(el);
    if (known !== undefined) return known;
    const value = getComputedStyle(el).filter !== 'none' || isFiltered(el.parentElement);
    filterMemo.set(el, value);
    return value;
  };
  // How opaque an element is drawn, all the boxes around it together (finding J-7).
  const opacityMemo = new Map<Element, number>();
  const seenOpacity = (el: Element | null): number => {
    if (el === null) return 1;
    const known = opacityMemo.get(el);
    if (known !== undefined) return known;
    const value = Number.parseFloat(getComputedStyle(el).opacity) * seenOpacity(el.parentElement);
    opacityMemo.set(el, value);
    return value;
  };
  const viewWidth = document.documentElement.clientWidth;
  // A box between the element and the page that scrolls sideways: a person can scroll to the element. A box that hides or clips
  // what overflows lets no person reach it, so that is a cut, not an exception (retest finding A2-V1).
  const clippedOnPurpose = (el: Element): boolean => {
    for (let up = el.parentElement; up && up !== document.body && up !== document.documentElement; up = up.parentElement) if (['auto', 'scroll'].includes(getComputedStyle(up).overflowX)) return true;
    return false;
  };
  const cutOff: string[] = [];
  const add = (kind: Drawn['kind'], css: string, where: string, recolored: boolean): void => {
    if (alphaOf(css) === 0) return;
    if (recolored) filtered++;
    else drawn.push({ kind, css, where });
  };
  // The colors, edges, and corners of one box: an element, or one of its pseudo-elements.
  const box = (cs: CSSStyleDeclaration, label: string, withText: boolean, recolored: boolean, picture: boolean): void => {
    const fill = rgbOf(cs.backgroundColor);
    const fillShown = alphaOf(fill) > 0;
    add('background', fill, label, recolored);
    let edgeShown = false;
    for (const [width, style, color] of sides) {
      if (Number.parseFloat(cs[width]) > 0 && cs[style] !== 'none' && cs[style] !== 'hidden' && alphaOf(rgbOf(cs[color])) > 0) {
        add('border', rgbOf(cs[color]), label, recolored);
        edgeShown = true;
      }
    }
    if (cs.outlineStyle !== 'none' && Number.parseFloat(cs.outlineWidth) > 0) add('outline', rgbOf(cs.outlineColor), label, recolored);
    if (fillShown || edgeShown || picture) {
      const seen = new Set<string>();
      for (const corner of corners) for (const part of cs[corner].split(/\s+/)) if (part !== '0px' && part !== '0' && !seen.has(part)) { seen.add(part); radii.push({ value: part, where: label }); }
    }
    if (!withText) return;
    add('text', rgbOf(cs.color), label, recolored);
    // The fill paints the letters when it is set apart from the color (retest finding A2-V3).
    const letters = rgbOf(cs.webkitTextFillColor);
    if (letters !== rgbOf(cs.color)) add('text fill', letters, label, recolored);
    if (Number.parseFloat(cs.webkitTextStrokeWidth) > 0) add('text stroke', rgbOf(cs.webkitTextStrokeColor), label, recolored);
    const family = (cs.fontFamily.match(/^\s*(?:"([^"]*)"|'([^']*)'|([^,]*))/) ?? []).slice(1).find((part) => part !== undefined) ?? '';
    families.push({ family: family.trim(), where: label });
  };

  for (const el of [...(document.body ? [document.body] : []), ...every('body *'), ...roots.slice(1).flatMap((root) => [...root.querySelectorAll('*')])]) {
    if (skip.has(el.tagName) || el.getClientRects().length === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility !== 'visible') continue;
    const label = where(el);
    // A form field draws its value as text, though it holds no text node (retest finding R-S07).
    // A drop-down list draws the words of its shown option (the rest of retest finding R-S07).
    // A send or reset button, a date or time field, and a file field draw words of the browser's own with no value; an option and a
    // group of options draw the words of their `label` (audit round of 2026-11-22, finding F-103).
    const ownWords = el instanceof HTMLInputElement && ['submit', 'reset', 'date', 'time', 'datetime-local', 'month', 'week', 'file'].includes(el.type);
    const listWords = (el instanceof HTMLSelectElement && ([...el.options].some((option) => option.text.trim() !== '' || option.label.trim() !== '') || [...el.querySelectorAll('optgroup')].some((group) => (group.getAttribute('label') ?? '').trim() !== ''))) || ((el instanceof HTMLOptionElement || el instanceof HTMLOptGroupElement) && (el.getAttribute('label') ?? '').trim() !== '');
    const fieldText = ownWords || listWords || (el instanceof HTMLInputElement && !['hidden', 'checkbox', 'radio', 'range', 'color', 'file', 'image'].includes(el.type) && el.value !== '') || (el instanceof HTMLTextAreaElement && el.value !== '');
    const hasText = fieldText || [...el.childNodes].some((n) => n.nodeType === 3 && (n.textContent ?? '').trim() !== '');
    const recolored = isFiltered(el);
    // A box that changes the colors of what lies under it: a backdrop filter other than a blur or more saturation, or a blend mode.
    // The program reads each element's own colors, so what a visitor sees there is not what it read (retest finding R-S06).
    const backdrop = (cs.backdropFilter || (cs as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || 'none').toLowerCase();
    if ((backdrop !== 'none' && backdrop.replace(/\b(blur|saturate)\([^)]*\)/g, '').trim() !== '') || cs.mixBlendMode !== 'normal') filtered++;
    // A shape or a text of an inline SVG picture paints with `fill` and `stroke` (finding G-S08).
    // A shape that a picture draws by reference (`use`): the shape itself stands where nothing is drawn, so it is read here (R-S07).
    if (el instanceof SVGUseElement) {
      const href = (el.getAttribute('href') ?? el.getAttribute('xlink:href') ?? '').trim();
      // A shape from another file (`shapes.svg#name`): the program stops every request, so it does not know what a visitor's browser
      // draws there; it counts the shape as not measured (the rest of retest finding R-S07).
      if (href !== '' && !href.startsWith('#')) foreignShapes++;
      // The shapes that the reference draws: the named shape and what stands inside it, and what a `use` among them names in turn.
      // Past 400 shapes, or 8 references deep, the program stops and counts the picture as not measured (audit round of
      // 2026-11-22, finding F-101).
      const scope = el.getRootNode();
      const named = (ref: string): Element | null => (ref.startsWith('#') && ref.length > 1 && (scope instanceof Document || scope instanceof ShadowRoot) ? scope.getElementById(ref.slice(1)) : null);
      const shapes: Element[] = [];
      let past = false;
      const gather = (target: Element | null, depth: number): void => {
        for (const shape of target ? [target, ...target.querySelectorAll('*')] : []) {
          if (shapes.length >= 400 || depth > 8) { past = true; return; }
          if (shape instanceof SVGUseElement) {
            const inner = (shape.getAttribute('href') ?? shape.getAttribute('xlink:href') ?? '').trim();
            if (inner !== '' && !inner.startsWith('#')) foreignShapes++;
            gather(named(inner), depth + 1);
          } else shapes.push(shape);
        }
      };
      gather(named(href), 0);
      if (past) foreignShapes++;
      for (const shape of shapes) {
        if (!(shape instanceof SVGGeometryElement || shape instanceof SVGTextContentElement)) continue;
        const ss = getComputedStyle(shape);
        paints(shape, ss, el, label, recolored);
        // A text that the reference draws: its typeface is compared; its contrast is not read, because the program does not work
        // out where the reference places it.
        if (shape instanceof SVGTextContentElement && [...shape.childNodes].some((n) => n.nodeType === 3 && (n.textContent ?? '').trim() !== '') && (ss.fill !== 'none' || ss.stroke !== 'none')) {
          const family = (ss.fontFamily.match(/^\s*(?:"([^"]*)"|'([^']*)'|([^,]*))/) ?? []).slice(1).find((part) => part !== undefined) ?? '';
          const words = where(shape);
          families.push({ family: family.trim(), where: words });
          texts.push({ where: words, foreground: rgbOf(ss.color), layers: null, unmeasured: 'a picture draws the text by reference', sizePx: Number.parseFloat(ss.fontSize), weight: Number.parseInt(ss.fontWeight, 10) || 400 });
        }
      }
      continue;
    }
    if (el instanceof SVGGeometryElement || el instanceof SVGTextContentElement) {
      paints(el, cs, el, label, recolored);
      // A text that the picture draws (`text`, `tspan`) is a text of the page: its typeface is compared, and its contrast is read
      // from its fill against the boxes around the picture (automatic reviewer of pull request 16, finding 2).
      if (el instanceof SVGTextContentElement && hasText && (cs.fill !== 'none' || cs.stroke !== 'none')) {
        const family = (cs.fontFamily.match(/^\s*(?:"([^"]*)"|'([^']*)'|([^,]*))/) ?? []).slice(1).find((part) => part !== undefined) ?? '';
        families.push({ family: family.trim(), where: label });
        // The outermost picture: a picture inside a picture shares its shapes (audit round of 2026-11-22, finding F-70).
        let picture = el.ownerSVGElement;
        while (picture?.ownerSVGElement) picture = picture.ownerSVGElement;
        const paint = cs.fill === 'none' || cs.fill.startsWith('url(') ? '' : withAlpha(rgbOf(cs.fill), Number.parseFloat(cs.fillOpacity));
        let unmeasured = '';
        const layers: string[] = [];
        if (paint === '' || alphaOf(paint) < 1) unmeasured = cs.fill.startsWith('url(') ? 'the text is filled by an image or a gradient' : 'the text or a box around it is drawn partly transparent';
        if (unmeasured === '' && cs.stroke !== 'none' && Number.parseFloat(cs.strokeWidth) > 0) unmeasured = 'the letters are drawn as an outline';
        if (unmeasured === '' && recolored) unmeasured = 'a filter changes how the text is drawn';
        // The program does not work out which shape of the picture lies behind the letters.
        if (unmeasured === '' && picture !== null && picture.querySelector('rect, circle, ellipse, path, polygon, polyline, line, image, use, foreignObject') !== null) unmeasured = 'a shape of the same picture may lie behind the text';
        let grounded = false;
        for (let up: Element | null = el; up && unmeasured === ''; up = up.parentElement) {
          const style = getComputedStyle(up);
          if (Number.parseFloat(style.opacity) < 1) { unmeasured = 'the text or a box around it is drawn partly transparent'; break; }
          if (up instanceof SVGElement && up !== picture) continue;
          if (style.backgroundImage !== 'none') { unmeasured = 'an image or a gradient lies behind the text'; break; }
          const behind = rgbOf(style.backgroundColor);
          const a = alphaOf(behind);
          if (a > 0) layers.unshift(behind);
          if (a === 1) { grounded = true; break; }
        }
        if (unmeasured === '' && !grounded && darkCanvas) unmeasured = DARK_CANVAS;
        texts.push({ where: label, foreground: paint === '' ? rgbOf(cs.color) : paint, layers: unmeasured === '' ? layers : null, unmeasured, sizePx: Number.parseFloat(cs.fontSize), weight: Number.parseInt(cs.fontWeight, 10) || 400 });
      }
      continue;
    }
    box(cs, label, hasText, recolored, el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'CANVAS');
    // Other paint that the page draws (audit branch, M6 gate review, finding S8-02).
    if (cs.textDecorationLine !== 'none' && (el.textContent ?? '').trim() !== '') add('underline', rgbOf(cs.textDecorationColor), label, recolored);
    if (cs.columnRuleStyle !== 'none' && cs.columnRuleStyle !== 'hidden' && Number.parseFloat(cs.columnRuleWidth) > 0 && (cs.columnCount !== 'auto' || cs.columnWidth !== 'auto')) add('column rule', rgbOf(cs.columnRuleColor), label, recolored);
    if (cs.display === 'list-item' && cs.listStyleType !== 'none') add('marker', rgbOf(getComputedStyle(el, '::marker').color), label, recolored);
    if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && (el.getAttribute('placeholder') ?? '') !== '') add('placeholder', rgbOf(getComputedStyle(el, '::placeholder').color), label, recolored);
    if (cs.caretColor !== 'auto' && (['INPUT', 'TEXTAREA'].includes(el.tagName) || (el as HTMLElement).isContentEditable)) add('caret', rgbOf(cs.caretColor), label, recolored);
    if (cs.accentColor !== 'auto' && ['INPUT', 'PROGRESS', 'METER'].includes(el.tagName)) add('accent', rgbOf(cs.accentColor), label, recolored);
    // Pseudo-elements draw too: a decoration, or words that stand in for the page's own (finding J-6).
    for (const pseudo of ['::before', '::after'] as const) {
      const ps = getComputedStyle(el, pseudo);
      if (ps.content === 'none' || ps.content === 'normal' || ps.display === 'none' || ps.visibility !== 'visible') continue;
      box(ps, `${label}${pseudo}`, !/^(""|''|url\(.*\))$/.test(ps.content), recolored, false);
    }
    // The first letter and the first line take their own colors and typefaces (retest finding A2-V5).
    // Each is read only where it differs from its element, so that the element is not counted three times.
    if (hasText) {
      for (const pseudo of ['::first-letter', '::first-line'] as const) {
        const ps = getComputedStyle(el, pseudo);
        if (ps.color !== cs.color || ps.webkitTextFillColor !== cs.webkitTextFillColor || ps.fontFamily !== cs.fontFamily || ps.backgroundColor !== 'rgba(0, 0, 0, 0)' || ps.borderTopStyle !== 'none') box(ps, `${label}${pseudo}`, true, recolored, false);
      }
    }
    if (hasText || ['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'IMG'].includes(el.tagName)) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > viewWidth + 1 || (r.left < -1 && r.right > 1)) && !clippedOnPurpose(el)) cutOff.push(label);
    }

    if (!hasText) continue;
    // The browser paints the letters with the text fill color where a rule sets one; it equals `color` where none does (finding F-97).
    const fillColor = rgbOf(cs.webkitTextFillColor);
    const textColor = alphaOf(rgbOf(cs.color)) === 0 || alphaOf(fillColor) === 0 ? rgbOf(cs.color) : fillColor;
    let unmeasured = '';
    const layers: string[] = [];
    const groundStops: string[] = [];
    // A positioned box that a style rule draws before or after the content, under the letters: its fill is the ground the eye
    // sees, and it is no ancestor background (attack before delivery, finding RC-02). Only a box that overlaps the letters counts
    // (Codex review of pull request 31): a decorative accent beside or outside the text is not its ground.
    const underlayOf = (up: Element): { image: boolean; colors: string[]; solid: boolean } => {
      const colors: string[] = [];
      let solid = false;
      let image = false;
      const textBox = el.getBoundingClientRect();
      const side = (start: number, end: number, length: number, whole: number): [number, number] => {
        const from = Number.isFinite(start) ? start : Number.isFinite(end) && Number.isFinite(length) ? whole - end - length : 0;
        const to = Number.isFinite(length) ? from + length : Number.isFinite(end) ? whole - end : whole;
        return [from, to];
      };
      for (const pseudo of ['::before', '::after'] as const) {
        const ps = getComputedStyle(up, pseudo);
        if (ps.content === 'none' || ps.content === 'normal' || ps.display === 'none' || ps.visibility !== 'visible') continue;
        if (ps.position !== 'absolute' && ps.position !== 'fixed') continue;
        const z = ps.zIndex === 'auto' ? 0 : Number.parseInt(ps.zIndex, 10);
        // A box drawn after the content with a non-negative order lies over the letters; only underlays belong here.
        if (pseudo === '::after' && z >= 0) continue;
        if (pseudo === '::before' && z > 0) continue;
        if (Number.parseFloat(ps.opacity) * seenOpacity(up) < 0.5) continue;
        const own = up.getBoundingClientRect();
        const frame = ps.position === 'fixed'
          ? { left: 0, top: 0, width: document.documentElement.clientWidth, height: window.innerHeight }
          : { left: own.left, top: own.top, width: own.width, height: own.height };
        const [x0, x1] = side(Number.parseFloat(ps.left), Number.parseFloat(ps.right), Number.parseFloat(ps.width), frame.width);
        const [y0, y1] = side(Number.parseFloat(ps.top), Number.parseFloat(ps.bottom), Number.parseFloat(ps.height), frame.height);
        if (x1 - x0 < 1 || y1 - y0 < 1) continue;
        const box = { left: frame.left + x0, top: frame.top + y0, right: frame.left + x1, bottom: frame.top + y1 };
        if (box.right <= textBox.left || box.left >= textBox.right || box.bottom <= textBox.top || box.top >= textBox.bottom) continue;
        if (ps.backgroundImage !== 'none') {
          if (/url\(|image-set\(|element\(/i.test(ps.backgroundImage)) { image = true; continue; }
          const named = ps.backgroundImage.match(/rgba?\([^)]*\)/g) ?? [];
          if (named.length === 0) { image = true; continue; }
          if (new Set(named).size !== 1) {
            for (const namedColor of named) {
              const stop = rgbOf(namedColor);
              if (alphaOf(stop) > 0) groundStops.push(stop);
            }
            image = true;
            continue;
          }
          const one = rgbOf(named[0] ?? '');
          if (alphaOf(one) > 0) colors.push(one);
          if (alphaOf(one) === 1) solid = true;
        }
        const behind = rgbOf(ps.backgroundColor);
        if (alphaOf(behind) > 0) colors.push(behind);
        if (alphaOf(behind) === 1) solid = true;
      }
      return { image, colors, solid };
    };
    // Letters drawn as an outline: the stroke paints them, and the fill may be the background's own color (finding G-T01).
    if (Number.parseFloat(cs.webkitTextStrokeWidth) > 0) unmeasured = 'the letters are drawn as an outline';
    if (unmeasured === '' && (alphaOf(textColor) === 0 || alphaOf(fillColor) === 0 || cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text')) unmeasured = 'the text is filled by an image or a gradient';
    if (unmeasured === '' && recolored) unmeasured = 'a filter changes how the text is drawn';
    let grounded = false;
    for (let up: Element | null = el; up && unmeasured === ''; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (Number.parseFloat(style.opacity) < 1) { unmeasured = 'the text or a box around it is drawn partly transparent'; break; }
      const underlay = underlayOf(up);
      if (underlay.image) { unmeasured = 'an image or a gradient lies behind the text'; break; }
      for (const color of underlay.colors) layers.unshift(color);
      if (underlay.solid) { grounded = true; break; }
      if (style.backgroundImage !== 'none') { unmeasured = 'an image or a gradient lies behind the text'; break; }
      const behind = rgbOf(style.backgroundColor);
      const a = alphaOf(behind);
      if (a > 0) layers.unshift(behind);
      if (a === 1) { grounded = true; break; }
    }
    if (unmeasured === '' && !grounded && darkCanvas) unmeasured = DARK_CANVAS;
    // Where a partly transparent box or a gradient stopped the reading, the colors alone still say whether the text has the color
    // of its ground: opacity never sets a text apart from its ground, and a gradient of one color is that color (finding F-97).
    let nominal: string[] | null | undefined;
    if (unmeasured === 'the text or a box around it is drawn partly transparent' || unmeasured === 'an image or a gradient lies behind the text') {
      nominal = [];
      for (let up: Element | null = el; up && nominal !== null; up = up.parentElement) {
        const style = getComputedStyle(up);
        let solid = false;
        const underlay = underlayOf(up);
        // One-color underlays join the nominal stack; multi-stop or picture underlays leave nominal unread (stops may already sit in groundStops).
        if (underlay.image && underlay.colors.length === 0) { nominal = null; break; }
        for (const color of underlay.colors) nominal.unshift(color);
        if (underlay.solid) solid = true;
        if (style.backgroundImage !== 'none') {
          const colors = style.backgroundImage.match(/rgba?\([^)]*\)/g) ?? [];
          if (/url\(|image-set\(|element\(/i.test(style.backgroundImage) || colors.length === 0) { nominal = null; break; }
          if (new Set(colors).size !== 1) {
            for (const namedColor of colors) {
              const stop = rgbOf(namedColor);
              if (alphaOf(stop) > 0) groundStops.push(stop);
            }
            nominal = null;
            break;
          }
          const one = rgbOf(colors[0] ?? '');
          if (alphaOf(one) > 0) nominal.unshift(one);
          solid = alphaOf(one) === 1;
        }
        const behind = rgbOf(style.backgroundColor);
        if (!solid && alphaOf(behind) > 0) nominal.unshift(behind);
        if (solid || alphaOf(behind) === 1) break;
      }
    }
    const own = collapse([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent ?? '').join(' ')).slice(0, 400);
    const uniqueStops = [...new Set(groundStops)];
    texts.push({ where: label, foreground: textColor, layers: unmeasured === '' ? layers : null, unmeasured, sizePx: Number.parseFloat(cs.fontSize), weight: Number.parseInt(cs.fontWeight, 10) || 400, ...(own !== '' ? { own } : {}), ...(nominal !== undefined ? { nominal } : {}), ...(uniqueStops.length > 0 ? { groundStops: uniqueStops } : {}) });
  }

  // The text that a person can read in this window (finding J-7). innerText counts text at size 0, at opacity 0, and outside the window.
  // The text nodes of one block (the nearest box that is not inline) make one line: a headline with a marked word inside it is one line, and
  // the end of a tag line and the start of the headline are two.
  const shown = new Map<Element, string[]>();
  const clipped = new Map<Element, string[]>();
  const blockOf = (el: Element): Element => {
    let up = el;
    while (up.parentElement && getComputedStyle(up).display.startsWith('inline') && !getComputedStyle(up).display.startsWith('inline-')) up = up.parentElement;
    // The lines of one heading, paragraph, link or button are one text, also where each line is a box of its own (attack before
    // delivery, 2026-11-22).
    return up.closest('h1, h2, h3, h4, h5, h6, p, a, button, label, li, dt, dd') ?? up;
  };
  // Letters drawn in a transparent color are not read, unless a gradient fills them through the text (retest finding A2-V6).
  const fillsThroughText = (el: Element | null): boolean => {
    for (let up = el; up; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (style.backgroundClip === 'text' || style.webkitBackgroundClip === 'text') return true;
    }
    return false;
  };
  // A clip-path or a mask on a box around a text may hide it; the program cannot tell how much (retest finding A2-V7).
  const underClip = (el: Element | null): boolean => {
    for (let up = el; up; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (style.clipPath !== 'none' || (style.maskImage !== '' && style.maskImage !== 'none') || (style.webkitMaskImage !== '' && style.webkitMaskImage !== 'none')) return true;
    }
    return false;
  };
  // True when a box around the text hides what overflows it and leaves nothing of the text inside.
  // A box that scrolls (`auto`, `scroll`) cuts nothing away in the direction in which a visitor can scroll it: the visitor reaches the
  // text by scrolling the box. Such a box with no room at all in that direction shows nothing and still cuts (automatic reviewer of
  // pull request 16, finding 1).
  const scrolls = (value: string): boolean => value === 'auto' || value === 'scroll';
  const cutAway = (host: Element, r: DOMRect): boolean => {
    let left = r.left;
    let right = r.right;
    let top = r.top;
    let bottom = r.bottom;
    // A box clips only what it contains for layout. A text placed with `absolute` is contained by the nearest positioned box (or a
    // box with a transform), and a text placed with `fixed` by the window (or a box with a transform): a box between the text and
    // that box does not clip it, whatever its overflow (second re-audit of the repair run, 2026-11-22).
    let skipping: '' | 'absolute' | 'fixed' = '';
    for (let up: Element | null = host; up && up !== document.documentElement; up = up.parentElement) {
      const style = getComputedStyle(up);
      const holds = style.transform !== 'none' || style.filter !== 'none' || style.perspective !== 'none' || style.contain.includes('paint') || style.contain.includes('layout') || style.contain === 'strict' || style.contain === 'content';
      if (skipping === 'absolute' && (style.position !== 'static' || holds)) skipping = '';
      if (skipping === 'fixed' && holds) skipping = '';
      const clips = skipping === '';
      if (style.position === 'absolute') skipping = 'absolute';
      if (style.position === 'fixed') skipping = 'fixed';
      if (!clips) continue;
      if (style.overflowX === 'visible' && style.overflowY === 'visible') continue;
      const box = up.getBoundingClientRect();
      // In a direction in which the box scrolls, the visitor can bring the text to any place inside the box: from here upward the
      // text stands where the box stands. That holds only for the part of the text that lies inside what the box scrolls over:
      // a text placed before the start of that area (above it, or to the side from which the box does not scroll) is reached by
      // no scrolling (audit round of 2026-11-22, findings F-67 and F-98).
      if (scrolls(style.overflowX) && up.clientWidth >= 1) {
        const start = getComputedStyle(up).direction === 'rtl' ? up.clientWidth - up.scrollWidth : 0;
        const from = left - box.left - up.clientLeft + up.scrollLeft;
        const to = right - box.left - up.clientLeft + up.scrollLeft;
        if (Math.min(to, start + up.scrollWidth) - Math.max(from, start) < 1) return true;
        left = box.left; right = box.right;
      }
      else if (style.overflowX !== 'visible') { left = Math.max(left, box.left); right = Math.min(right, box.right); }
      if (scrolls(style.overflowY) && up.clientHeight >= 1) {
        const from = top - box.top - up.clientTop + up.scrollTop;
        const to = bottom - box.top - up.clientTop + up.scrollTop;
        if (Math.min(to, up.scrollHeight) - Math.max(from, 0) < 1) return true;
        top = box.top; bottom = box.bottom;
      }
      else if (style.overflowY !== 'visible') { top = Math.max(top, box.top); bottom = Math.min(bottom, box.bottom); }
      if (right - left < 1 || bottom - top < 1) return true;
    }
    return false;
  };
  // Boxes that `elementFromPoint` cannot report: a positioned, filled box that takes no clicks, and a positioned, filled box that a
  // style rule draws before or after an element's content.
  const silentCovers: Element[] = [];
  const drawnCovers: { owner: Element; before: boolean; fixed: boolean; z: number; left: number; top: number; right: number; bottom: number; width: number; height: number }[] = [];
  for (const el of every('*')) {
    if (el.getClientRects().length === 0 && el !== document.body && el !== document.documentElement) continue;
    const style = getComputedStyle(el);
    if (style.position !== 'static' && style.pointerEvents === 'none' && style.visibility === 'visible' && alphaOf(rgbOf(style.backgroundColor)) >= 0.5 && seenOpacity(el) >= 0.5) silentCovers.push(el);
    for (const pseudo of ['::before', '::after']) {
      const ps = getComputedStyle(el, pseudo);
      if (ps.content === 'none' || ps.content === 'normal' || ps.display === 'none' || ps.visibility !== 'visible') continue;
      if (ps.position !== 'fixed' && ps.position !== 'absolute') continue;
      const z = ps.zIndex === 'auto' ? 0 : Number.parseInt(ps.zIndex, 10);
      if (z < 0 || alphaOf(rgbOf(ps.backgroundColor)) < 0.5 || Number.parseFloat(ps.opacity) * seenOpacity(el) < 0.5) continue;
      // A value that the browser does not give in pixels ("auto") is NaN here; the area is worked out when it is needed.
      drawnCovers.push({ owner: el, before: pseudo === '::before', fixed: ps.position === 'fixed', z, left: Number.parseFloat(ps.left), top: Number.parseFloat(ps.top), right: Number.parseFloat(ps.right), bottom: Number.parseFloat(ps.bottom), width: Number.parseFloat(ps.width), height: Number.parseFloat(ps.height) });
    }
  }
  // True when, with the text scrolled into the window, the box on top at the text's middle is neither the text's own box nor one around or inside it.
  // The boxes around a text that a visitor can scroll, each with the place to which it is scrolled now.
  const scrollBoxes = (host: Element): { box: Element; left: number; top: number }[] => {
    const found: { box: Element; left: number; top: number }[] = [];
    for (let up = host.parentElement; up && up !== document.body && up !== document.documentElement; up = up.parentElement) {
      const style = getComputedStyle(up);
      if ((scrolls(style.overflowX) && up.scrollWidth > up.clientWidth) || (scrolls(style.overflowY) && up.scrollHeight > up.clientHeight)) found.push({ box: up, left: up.scrollLeft, top: up.scrollTop });
    }
    return found;
  };
  const covered = (host: Element, range: Range): boolean => {
    // A text inside a box that scrolls is judged where the visitor reads it: scrolled into its box. The boxes go back afterwards.
    const boxes = scrollBoxes(host);
    if (boxes.length === 0) return coveredInPlace(host, range);
    host.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    const result = coveredInPlace(host, range);
    for (const { box, left, top } of boxes) box.scrollTo({ left, top, behavior: 'instant' });
    return result;
  };
  const coveredInPlace = (host: Element, range: Range): boolean => {
    const before = range.getBoundingClientRect();
    window.scrollTo(0, Math.max(0, before.top + window.scrollY - 300));
    const r = range.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2, 0), document.documentElement.clientWidth - 1);
    const y = r.top + r.height / 2;
    if (y < 0 || y >= window.innerHeight) return false;
    const top = document.elementFromPoint(x, y);
    if (top !== null && top !== host && !host.contains(top) && !top.contains(host)) return true;
    // `elementFromPoint` does not see a box that takes no clicks (`pointer-events: none`), and it reports a box that a style rule
    // draws (`::before`, `::after`) as the element that owns it. Both can lie over the text (retest finding R-S04).
    const inside = (b: { left: number; top: number; right: number; bottom: number }): boolean => x >= b.left && x < b.right && y >= b.top && y < b.bottom;
    for (const cover of silentCovers) if (cover !== host && !cover.contains(host) && !host.contains(cover) && inside(cover.getBoundingClientRect())) return true;
    for (const cover of drawnCovers) {
      if (cover.owner !== host && !cover.owner.contains(host)) continue;
      // The text lies over the drawn box when a box between the text and the owner is positioned higher; at the same height, a box
      // drawn before the content lies under it, and a box drawn after it lies over it.
      let above = false;
      for (let up: Element | null = host; up && up !== cover.owner; up = up.parentElement) {
        const style = getComputedStyle(up);
        if (style.position === 'static') continue;
        const z = style.zIndex === 'auto' ? 0 : Number.parseInt(style.zIndex, 10);
        if (z > cover.z || (z === cover.z && cover.before)) { above = true; break; }
      }
      if (above) continue;
      // The box that the drawn box is placed in: the window for a fixed one, the owner's own box otherwise (an approximation).
      const own = cover.owner.getBoundingClientRect();
      const frame = cover.fixed ? { left: 0, top: 0, width: document.documentElement.clientWidth, height: window.innerHeight } : { left: own.left, top: own.top, width: own.width, height: own.height };
      // One side: from its start, its end, and its length, whichever the browser gave; a side without a start and an end starts at 0.
      const side = (start: number, end: number, length: number, whole: number): [number, number] => {
        const from = Number.isFinite(start) ? start : Number.isFinite(end) && Number.isFinite(length) ? whole - end - length : 0;
        const to = Number.isFinite(length) ? from + length : Number.isFinite(end) ? whole - end : whole;
        return [from, to];
      };
      const [x0, x1] = side(cover.left, cover.right, cover.width, frame.width);
      const [y0, y1] = side(cover.top, cover.bottom, cover.height, frame.height);
      if (x1 - x0 >= 1 && y1 - y0 >= 1 && inside({ left: frame.left + x0, top: frame.top + y0, right: frame.left + x1, bottom: frame.top + y1 })) return true;
    }
    return false;
  };
  // The text stands behind the box that holds it: a negative z-index puts it under the fill of a box around it, unless that box
  // starts a stacking order of its own (retest finding R-S04). The page's own background (body, html) is always behind.
  const behindOwnBox = (host: Element): boolean => {
    let sunk: Element | null = null;
    for (let up: Element | null = host; up && up !== document.body && up !== document.documentElement; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (sunk === null) {
        if (style.position !== 'static' && style.zIndex !== 'auto' && Number.parseInt(style.zIndex, 10) < 0) sunk = up;
        continue;
      }
      if (alphaOf(rgbOf(style.backgroundColor)) >= 0.5 || style.backgroundImage !== 'none') return true;
      if ((style.position !== 'static' && style.zIndex !== 'auto') || Number.parseFloat(style.opacity) < 1 || style.transform !== 'none' || style.isolation === 'isolate' || style.filter !== 'none') return false;
    }
    return false;
  };
  // The text's box shows its back, and the page hides the back of a box (retest finding R-S04).
  const turnedAway = (host: Element): boolean => {
    for (let up: Element | null = host; up && up !== document.documentElement; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (style.backfaceVisibility !== 'hidden' || style.transform === 'none') continue;
      const m = new DOMMatrix(style.transform);
      if (m.m11 * m.m22 - m.m12 * m.m21 < 0) return true;
    }
    return false;
  };
  // A line break, and the edge of a box inside the text's block, part two words as a space does. Walk to the previous text
  // inside the same block so a break before a marked word (`<br><mark>…`) still counts (RC-05 remainder).
  const blockish = (display: string): boolean => display === 'block' || display === 'flex' || display === 'grid' || display === 'table' || display === 'list-item' || display.startsWith('flow');
  const brokenBefore = (from: Node, block: Element): boolean => {
    let cur: Node | null = from;
    let crossed = false;
    while (cur) {
      if (cur.previousSibling) {
        cur = cur.previousSibling;
        while (cur.nodeType === 1 && cur.lastChild) {
          if (cur instanceof Element && cur !== block && blockish(getComputedStyle(cur).display)) crossed = true;
          cur = cur.lastChild;
        }
      } else {
        cur = cur.parentNode;
        if (cur === null || cur === block || !(cur instanceof Node) || !block.contains(cur)) return false;
        continue;
      }
      if (cur.nodeName === 'BR') return true;
      if (cur.nodeType === 3) {
        if ((cur.textContent ?? '').trim() === '') continue;
        return crossed;
      }
      if (cur instanceof Element && cur !== block && blockish(getComputedStyle(cur).display)) crossed = true;
    }
    return false;
  };
  for (const root of [document.body ?? document.documentElement, ...roots.slice(1)]) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const value = node.textContent ?? '';
      const host = node.parentElement;
      if (host === null || host.closest('script, style, template, noscript, title') !== null) continue;
      // White space between two inline elements is a space between their words: a headline whose words each stand in an element of
      // their own keeps its spaces (second re-audit of the repair run, 2026-11-22).
      if (value.trim() === '') {
        if (value !== '') for (const lines of [shown, clipped]) lines.get(blockOf(host))?.push(' ');
        continue;
      }
      const hs = getComputedStyle(host);
      const opacity = seenOpacity(host);
      if (hs.visibility !== 'visible' || Number.parseFloat(hs.fontSize) < 6 || opacity < 0.1) continue;
      if (alphaOf(rgbOf(hs.webkitTextFillColor)) === 0 && !fillsThroughText(host)) continue;
      // Dots, circles, or squares drawn in place of the letters: no person reads the text (retest finding R-S04).
      const security = (hs as unknown as { webkitTextSecurity?: string }).webkitTextSecurity;
      if (security !== undefined && security !== '' && security !== 'none') continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      // Drawn less than 6 pixels tall (a transform or a zoom shrinks the letters whatever their font size): no person reads it.
      if (r.width <= 0 || r.height < 6 || r.right <= 0 || r.left >= viewWidth) continue;
      // Above the top of the page, where no person can scroll, or cut away by a box that hides what overflows it (finding G-S03).
      if (r.bottom + window.scrollY <= 0 || cutAway(host, r)) continue;
      // A faint text, and a text that another box covers, may not be readable: not measured, never "found" (finding G-S03).
      const unsure = underClip(host) || opacity < 0.5 || behindOwnBox(host) || turnedAway(host) || (root === (document.body ?? document.documentElement) && covered(host, range));
      const into = unsure ? clipped : shown;
      const block = blockOf(host);
      const broken = brokenBefore(node, block) || (host !== block && getComputedStyle(host).display === 'block');
      into.set(block, [...(into.get(block) ?? []), broken ? ` ${value}` : value]);
    }
  }

  window.scrollTo(0, 0);
  const pendingAnimations = document.getAnimations().filter((a) => a.effect !== null && a.effect.getComputedTiming().endTime !== Infinity && a.playState !== 'finished' && a.playState !== 'idle').length;
  const endlessAnimations = document.getAnimations().filter((a) => a.effect !== null && a.effect.getComputedTiming().endTime === Infinity && a.playState !== 'finished' && a.playState !== 'idle').length;
  const svgTimers = every('set, animate, animateTransform, animateMotion').filter((el) => el.namespaceURI === 'http://www.w3.org/2000/svg').length;
  const root = document.documentElement;
  return { references, scripts, drawn, families, radii, texts, shownLines: [...shown.values()].map((parts) => collapse(parts.join(''))).filter((line) => line !== ''), clippedLines: [...clipped.values()].map((parts) => collapse(parts.join(''))).filter((line) => line !== ''), cutOff, frames: every('iframe, frame, object, embed').length, pendingAnimations, endlessAnimations, svgTimers, filtered, foreignShapes, fontFaces, scrollWidth: root.scrollWidth, clientWidth: root.clientWidth, baseHref: document.querySelector('base[href]')?.getAttribute('href') ?? '' };
}

/**
 * The media conditions that the page's style rules and pictures name, each as the browser writes it: the conditions of `@media`
 * rules (also inside other rules), of `@import` rules, of `link`, `style`, and `source` elements, in the page and in every open
 * shadow root. A condition says under which window, screen, or setting a part of the design shows; the program reads the page
 * under a few of them only (finding G-S05). Runs in the page; it must stand alone.
 */
export function mediaConditions(): string[] {
  const found = new Set<string>();
  // Where the page holds more than the program reads (a condition of more than 2,000 characters, more than 200,000 style rules,
  // more than 5,000 conditions, more than 2,000 shadow roots), the list gains this entry, which no Mockup holds: the page then
  // counts as not measured, so that a condition past a limit cannot hide (audit round of 2026-11-22, findings F-68 and F-99).
  const PAST_LIMIT = '(more style rules or conditions than the program reads)';
  const note = (text: string | null | undefined): void => {
    const clean = (text ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (clean.length > 2000) found.add(PAST_LIMIT);
    else if (clean !== '' && clean !== 'all') found.add(clean);
  };
  let budget = 200_000;
  const walk = (rules: CSSRuleList, depth = 0): void => {
    for (const rule of rules) {
      if (budget-- <= 0) { found.add(PAST_LIMIT); return; }
      if (rule instanceof CSSMediaRule) note(rule.media.mediaText);
      if (rule instanceof CSSImportRule) {
        note(rule.media.mediaText);
        // The rules of an imported style sheet are rules of the page.
        try {
          if (rule.styleSheet && depth < 20) walk(rule.styleSheet.cssRules, depth + 1);
          else if (rule.styleSheet) found.add(PAST_LIMIT);
        } catch {
          // A style sheet of another site: the program stops such a request, so the sheet holds no rule.
        }
      }
      const inner = (rule as { cssRules?: CSSRuleList }).cssRules;
      if (inner) walk(inner, depth);
    }
  };
  const sheets = (root: Document | ShadowRoot): void => {
    for (const sheet of [...root.styleSheets, ...root.adoptedStyleSheets]) {
      note(sheet.media.mediaText);
      try {
        walk(sheet.cssRules);
      } catch {
        // A style sheet of another site: the program stops such a request, so the sheet holds no rule.
      }
    }
    for (const el of root.querySelectorAll('source[media], link[media], style[media]')) note(el.getAttribute('media'));
  };
  const roots: (Document | ShadowRoot)[] = [document];
  for (let at = 0; at < roots.length && at < 2000; at++) for (const el of roots[at]!.querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  if (roots.length > 2000) found.add(PAST_LIMIT);
  for (const root of roots.slice(0, 2000)) sheets(root);
  if (found.size > 5000) return [PAST_LIMIT, ...[...found].sort().slice(0, 5000)];
  return [...found].sort();
}

/** The three texts that the Brief requires, as the Mockup shows them: the business name, the headline, and the primary action. */
export function readBrief(): { business: string; headline: string; primaryAction: string } {
  const text = (selector: string): string => (document.querySelector<HTMLElement>(selector)?.innerText ?? '').replace(/\s+/g, ' ').trim();
  return { business: text('.brand'), headline: text('h1'), primaryAction: text('.btn-primary') };
}
