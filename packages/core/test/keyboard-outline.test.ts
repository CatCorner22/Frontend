// The Step "Keyboard outline" (SPEC.md section 2.38, decision D119, feature F047): how the page shows the control that the
// keyboard is on. The tests hold the three Options, the 3-to-1 guarantee of every band on every built-in design, the default's
// sameness with the outline that every design drew before the Step, saved files without the new value, and the craft rule.
import { describe, expect, it } from 'vitest';
import {
  CRAFT_RULES, DEFAULT_PARAMS, DIRECTIONS, FOCUS_STYLES, MOCKUP_FOCUSES, PARAM_VALUES, SAMPLE_CONTENT, SKINS, STEPS,
  createProject, deriveTokens, designMd, findStep, generateDirections, makeOwnDirection, ownDirectionsFile, parseProject, pick, readOwnDirections, renderSmallBusiness, skinParams, skinsOf, visionMd,
  type DesignParams, type Project,
} from '../src/index.js';
import { contrastHex } from './helpers.js';

const STEP_ID = 'keyboard-outline';
const step = () => findStep(STEP_ID)!;
const WHITE = '#ffffff';
/** A darker color stands farther from white. */
const darker = (a: string, b: string): boolean => contrastHex(a, WHITE) > contrastHex(b, WHITE);

/** Every built-in Direction, and every Skin of each, as a design. */
function builtInDesigns(): { label: string; params: DesignParams }[] {
  const out: { label: string; params: DesignParams }[] = [{ label: 'plain start', params: DEFAULT_PARAMS }];
  for (const d of DIRECTIONS) {
    out.push({ label: d.id, params: d.params });
    for (const skin of skinsOf(d)) out.push({ label: `${d.id} with the Skin ${skin.id}`, params: skinParams(d, skin) });
  }
  return out;
}

const mockup = (params: DesignParams, focus: (typeof MOCKUP_FOCUSES)[number] = 'top'): string =>
  renderSmallBusiness({ params, tokens: deriveTokens(params, 'advise').css, content: SAMPLE_CONTENT, focus, still: true, links: 'inert' });
const sheetOf = (html: string): string => html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
const focusRule = () => CRAFT_RULES.find((r) => r.id === 'focus-ring')!;
const PROFILES = ['off', 'advise', 'enforce'] as const;
/** A gray has three nearly equal channels: the spread between its largest and its smallest channel, from 0 to 255. */
const spread = (hex: string): number => {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return Math.max(...channels) - Math.min(...channels);
};
/** A short fingerprint of a text (FNV-1a, 32 bits), to pin a long output without storing it. */
const fnv = (text: string): string => {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
};

describe('the Step "Keyboard outline": its Catalog record (SPEC.md section 2.38)', () => {
  it('stands after "Motion" as the last Step, in the stage "Look and feel", and owns the one value focusStyle', () => {
    expect(STEPS.at(-1)!.id).toBe(STEP_ID);
    expect(STEPS.at(-2)!.id).toBe('motion');
    expect(STEPS).toHaveLength(24);
    const s = step();
    expect(s.name).toBe('Keyboard outline');
    expect(s.stage).toBe('feel');
    expect(s.owns).toEqual(['focusStyle']);
    for (const other of STEPS) if (other.id !== STEP_ID) expect(other.owns, other.id).not.toContain('focusStyle');
  });

  it('offers three Options, each setting one focus style, with the outline in the main color as the default', () => {
    const s = step();
    expect(FOCUS_STYLES).toEqual(['main-color', 'gray', 'yellow-black']);
    expect(PARAM_VALUES.focusStyle).toEqual(FOCUS_STYLES);
    expect(s.options.map((o) => o.id)).toEqual(['main-color', 'gray', 'yellow-black']);
    expect(s.options.map((o) => o.label)).toEqual(['Outline in the main color', 'Outline in gray', 'Yellow and black']);
    for (const option of s.options) expect(option.patch, option.id).toEqual({ focusStyle: option.id });
    expect(s.defaultOptionId).toBe('main-color');
    expect(DEFAULT_PARAMS.focusStyle).toBe('main-color');
    // Every Direction starts with today's outline.
    for (const d of DIRECTIONS) expect(d.params.focusStyle, d.id).toBe('main-color');
  });

  it('carries plain words, its sources, an evidence grade and a review date (hard rule 5)', () => {
    const s = step();
    for (const text of [s.title, s.teach, s.variable]) expect(text.length).toBeGreaterThan(10);
    for (const option of s.options) for (const text of [option.what, option.chooseWhen, option.risk]) expect(text.length, option.id).toBeGreaterThan(10);
    const files = s.sources.map((source) => source.record);
    expect(files).toContain('docs/research/04-best-human-built-frontends.md');
    expect(files).toContain('docs/research/data/exemplar-tokens.json');
    expect(files).toContain('docs/knowledge/kb-reference-review.json');
    // The figure of 3 to 1 on the main screen comes from the record on use by people with disabilities (review of 2026-12-20).
    expect(files).toContain('docs/research/12a-accessibility.md');
    expect(s.evidence).toBe('expert-opinion');
    expect(s.reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('names the control by what the keyboard does, never "in use", which on this screen marks the Option that the design uses (review of 2026-12-20)', () => {
    const s = step();
    const texts = [s.title, s.teach, s.variable, ...s.sources.map((source) => source.text), ...s.options.flatMap((o) => [o.what, o.chooseWhen, o.risk ?? ''])];
    for (const text of texts) expect(text).not.toMatch(/control in use/);
    expect(s.teach).toContain('the control that the keyboard is on');
    // A click leaves no outline on a button or a link; a text field shows it whenever it takes typing (security review, note 6).
    expect(s.teach).toMatch(/text field shows it whenever it takes typing/);
    // No raw color code on screen (first-time-user review, finding 6).
    for (const text of texts) expect(text).not.toMatch(/oklch\(/);
  });

  it('keeps each Option’s three texts short enough for the description box above the cards (first-time-user review, finding 5)', () => {
    // The browser test measures the box itself; this bound keeps the texts near the length of the other Steps' longest.
    for (const option of step().options) expect(`${option.what} ${option.chooseWhen} ${option.risk ?? ''}`.length, option.id).toBeLessThanOrEqual(300);
  });

  it('shows its pictures in the region that draws the outline on a button, a link and a form field, at close range', () => {
    expect(MOCKUP_FOCUSES).toContain('keyboard');
    const s = step();
    expect(s.focus).toBe('keyboard');
    // A close-up, as on the Step "Button style": at a whole page's width the outline shrank to a third of a pixel on a card.
    expect(s.thumb?.width).toBeLessThanOrEqual(320);
    expect(s.thumb?.note).toMatch(/press the Tab key/);
  });
});

describe('the Step "Keyboard outline": every band stands 3 to 1 from what it touches, on every built-in design', () => {
  const designs = builtInDesigns();

  it('covers the plain start, every Direction and every Skin of each, once each', () => {
    const skins = DIRECTIONS.reduce((n, d) => n + skinsOf(d).length, 0);
    expect(skins).toBeGreaterThan(SKINS.length);
    expect(designs).toHaveLength(1 + DIRECTIONS.length + skins);
    expect(new Set(designs.map((d) => d.label)).size).toBe(designs.length);
  });

  for (const style of FOCUS_STYLES) {
    it(`"${style}": the outline stands 3 to 1 from the page, the boxes, the left column of links and the first screen, in every profile`, () => {
      for (const d of designs) {
        for (const profile of ['off', 'advise', 'enforce'] as const) {
          const params: DesignParams = { ...d.params, focusStyle: style };
          const t = deriveTokens(params, profile);
          const label = `${d.label} (${profile})`;
          expect(contrastHex(t.hex['--focus']!, t.hex['--bg']!), `${label}: page`).toBeGreaterThanOrEqual(3);
          expect(contrastHex(t.hex['--focus']!, t.hex['--card-surface']!), `${label}: boxes`).toBeGreaterThanOrEqual(3);
          if (params.nav === 'side-rail') expect(contrastHex(t.hex['--focus']!, t.hex['--surface-2']!), `${label}: left column`).toBeGreaterThanOrEqual(3);
          expect(contrastHex(t.hex['--focus-hero']!, t.hex['--hero-bg']!), `${label}: first screen`).toBeGreaterThanOrEqual(3);
        }
      }
    });
  }

  it('"yellow-black": the two bands stand 3 to 1 from each other, and the outer band is the one that contrasts more with what it touches, in every profile', () => {
    let painted = 0;
    for (const d of designs) {
      for (const profile of PROFILES) {
        const params: DesignParams = { ...d.params, focusStyle: 'yellow-black' };
        const t = deriveTokens(params, profile);
        const label = `${d.label} (${profile})`;
        expect(contrastHex(t.hex['--focus']!, t.hex['--focus-inner']!), `${label}: the two bands`).toBeGreaterThanOrEqual(3);
        expect(contrastHex(t.hex['--focus-hero']!, t.hex['--focus-hero-inner']!), `${label}: the two bands on the first screen`).toBeGreaterThanOrEqual(3);
        const light = params.theme === 'light';
        expect(darker(t.hex['--focus']!, t.hex['--focus-inner']!), `${label}: the outer band on a ${params.theme} page`).toBe(light);
        if (params.colorStrategy === 'color-block') {
          // A first screen painted in the main color picks its own outer band, the one that contrasts more with that screen.
          painted++;
          const hero = t.hex['--hero-bg']!;
          expect(contrastHex(t.hex['--focus-hero']!, hero), `${label}: the outer band on the first screen`).toBeGreaterThanOrEqual(contrastHex(t.hex['--focus-hero-inner']!, hero));
        }
      }
    }
    expect(painted).toBeGreaterThan(0);
  });

  it('"yellow-black": the colors are the same in every design and every profile: one yellow and one near-black', () => {
    const bands = new Set<string>();
    for (const d of designs) {
      for (const profile of PROFILES) {
        const t = deriveTokens({ ...d.params, focusStyle: 'yellow-black' }, profile);
        for (const key of ['--focus', '--focus-inner', '--focus-hero', '--focus-hero-inner']) bands.add(t.hex[key]!);
      }
    }
    expect(bands.size).toBe(2);
  });

  it('"gray": the outline is a true gray on every built-in design, in every profile, and differs from the outline in the main color (decision D119, amended)', () => {
    for (const d of designs) {
      for (const profile of PROFILES) {
        const t = deriveTokens({ ...d.params, focusStyle: 'gray' }, profile);
        // A faint trace of the page's tint at most: before the amendment, 23 designs drew a teal or a brown "gray".
        expect(spread(t.hex['--focus']!), `${d.label} (${profile}): ${t.hex['--focus']!}`).toBeLessThan(24);
      }
    }
    const gray = deriveTokens({ ...DEFAULT_PARAMS, focusStyle: 'gray' }, 'advise').hex['--focus']!;
    const main = deriveTokens(DEFAULT_PARAMS, 'advise').hex['--focus']!;
    expect(gray).not.toBe(main);
    expect(spread(main)).toBeGreaterThan(100);
  });

  it('"gray": the outline follows the small labels when the setting “Include, and fix colors” repairs them', () => {
    const params: DesignParams = { ...DEFAULT_PARAMS, contrast: 0, focusStyle: 'gray' };
    const advise = deriveTokens(params, 'advise').hex;
    const enforce = deriveTokens(params, 'enforce').hex;
    // The repair darkens the small labels at the lowest text contrast on a light page...
    expect(darker(enforce['--text-muted']!, advise['--text-muted']!)).toBe(true);
    // ...and the gray outline darkens with them, instead of keeping the lighter gray that it took before the repair.
    expect(darker(enforce['--focus']!, advise['--focus']!)).toBe(true);
  });

  it('writes the two inner bands as values only for "yellow-black"', () => {
    for (const style of FOCUS_STYLES) {
      const css = deriveTokens({ ...DEFAULT_PARAMS, focusStyle: style }, 'advise').css;
      expect('--focus-inner' in css, style).toBe(style === 'yellow-black');
      expect('--focus-hero-inner' in css, style).toBe(style === 'yellow-black');
    }
  });
});

describe('the Step "Keyboard outline": the Mockup and the craft rule', () => {
  it('draws the second band only for "yellow-black", and keeps the outline itself on outline (a forced-colors setting deletes shadows)', () => {
    for (const style of FOCUS_STYLES) {
      const sheet = sheetOf(mockup({ ...DEFAULT_PARAMS, focusStyle: style }));
      expect(sheet, style).toContain(':focus-visible { outline: var(--focus-w) solid var(--focus); outline-offset: 2px; }');
      expect(sheet.includes('var(--focus-inner)'), style).toBe(style === 'yellow-black');
      expect(sheet.includes('var(--focus-hero-inner)'), style).toBe(style === 'yellow-black');
    }
  });

  it('draws the sample of three controls only in the region "keyboard"', () => {
    for (const focus of MOCKUP_FOCUSES) {
      const html = mockup(DEFAULT_PARAMS, focus);
      expect(html.includes('keyboard-demo'), focus).toBe(focus === 'keyboard');
    }
    const html = mockup(DEFAULT_PARAMS, 'keyboard');
    const sample = html.slice(html.indexOf('<section class="block keyboard-demo"'), html.indexOf('</section>', html.indexOf('keyboard-demo')));
    expect(sample).toContain('class="btn btn-primary in-use"');
    expect(sample).toContain('class="link in-use"');
    expect(sample).toMatch(/<input [^>]*class="in-use"/);
    // A caption says what the strip is: the exported page holds none of it (first-time-user review, finding 10).
    expect(sample).toContain('Three controls of the sample website, side by side.');
    // The sample is drawn with the outline as long as no control of the page has focus. Once the keyboard (or a click) reaches
    // any control, the skip link included, the page's own rules take over, so that one outline follows the Tab key
    // (first-time-user review, finding 1; Cursor Bugbot on pull request 61, finding KO-BOT-1).
    const sheet = sheetOf(html);
    expect(sheet).toContain('body:not(:focus-within) .keyboard-demo .in-use { outline: var(--focus-w) solid var(--focus); outline-offset: 2px; }');
    // No rule draws the sample's outlines unconditionally: none starts with the sample's own selector.
    expect(sheet).not.toMatch(/(^|[\n}])\s*\.keyboard-demo[^{,]*\.in-use \{/);
    // The phone's main button that stays in view does not draw over the sample (review of the reviewer subagent, gap 4).
    expect(sheet).toContain('body[data-focus="keyboard"] .sticky-call { display: none !important; }');
    const bands = sheetOf(mockup({ ...DEFAULT_PARAMS, focusStyle: 'yellow-black' }, 'keyboard'));
    expect(bands).toContain('body:not(:focus-within) .keyboard-demo .in-use { box-shadow: 0 0 0 2px var(--focus-inner) !important; }');
    expect(bands).not.toMatch(/(^|[\n}])\s*\.keyboard-demo[^{,]*\.in-use \{/);
  });

  it('the craft rule holds on the Mockup of every Option, and for "yellow-black" it names and checks the second band', () => {
    const rule = focusRule();
    for (const style of FOCUS_STYLES) {
      const params: DesignParams = { ...DEFAULT_PARAMS, focusStyle: style };
      const tokens = deriveTokens(params, 'advise').css;
      const sheet = sheetOf(mockup(params));
      expect(rule.holds(sheet, tokens), style).toBe(true);
      const instruction = rule.instruction(params, tokens);
      expect(instruction.includes('second band'), style).toBe(style === 'yellow-black');
    }
    // The instruction for the default stays word for word what every Vision said before the Step.
    expect(rule.instruction(DEFAULT_PARAMS, deriveTokens(DEFAULT_PARAMS, 'advise').css)).toMatch(/^Style `:focus-visible`, never plain `:focus`, with a solid outline of at least 2 px \(3 px here\) and an offset of 2 px, in a color that stands at least 3 to 1 from every surface it is drawn on\. On a text field the offset is 0/);
    // A style sheet without the second band does not pass for "yellow-black".
    const params: DesignParams = { ...DEFAULT_PARAMS, focusStyle: 'yellow-black' };
    const tokens = deriveTokens(params, 'advise').css;
    const withoutBand = sheetOf(mockup(params)).split('\n').filter((line) => !line.includes('var(--focus-inner)')).join('\n');
    expect(rule.holds(withoutBand, tokens)).toBe(false);
  });

  it('for "yellow-black", the instruction says once what a text field draws: the 2-pixel gap and the inner band in place of the halo', () => {
    const rule = focusRule();
    const params: DesignParams = { ...DEFAULT_PARAMS, focusStyle: 'yellow-black' };
    const tokens = deriveTokens(params, 'advise').css;
    const instruction = rule.instruction(params, tokens);
    // Two opposite sentences about text fields stood here before (first-time-user review, finding 7; security review, note 4).
    expect(instruction.match(/On a text field/g)).toHaveLength(1);
    expect(instruction).not.toContain('the offset is 0');
    expect(instruction).toContain('takes the place of the soft halo');
    // The line "In this design" names the second band too (first-time-user review, finding 8).
    expect(rule.now(params, tokens)).toMatch(/second band of 2 pixels/);
    expect(rule.now(DEFAULT_PARAMS, deriveTokens(DEFAULT_PARAMS, 'advise').css)).toBe('The ring is 3 pixels thick.');
  });

  it('the craft rule cites the records behind the figure of 3 to 1 and behind the forced-colors setting, and says that a click on a text field shows the ring', () => {
    const rule = focusRule();
    const records = rule.sources.map((source) => source.record);
    expect(records).toContain('docs/research/12a-accessibility.md');
    expect(records).toContain('docs/knowledge/kb-reference-review.json');
    // The old sentence called the figure of 3 to 1 the Studio's own; record 12a holds it (first-time-user review, finding 4).
    for (const source of rule.sources) expect(source.text).not.toMatch(/figure of 3 to 1 are this Studio’s own/);
    expect(rule.what).toMatch(/text field/);
  });

  it('DESIGN.md names the inner band only for "yellow-black", so that a design with one band keeps its file letter for letter', () => {
    const plain = designMd(createProject('One band'));
    expect(plain).not.toContain('focus-inner');
    const two = designMd(pick(createProject('Two bands'), STEP_ID, 'yellow-black', '2026-12-20T10:00:00.000Z'));
    const inner = deriveTokens({ ...DEFAULT_PARAMS, focusStyle: 'yellow-black' }, 'advise').hex['--focus-inner']!;
    expect(two).toContain(`  focus-inner: "${inner}"`);
  });
});

describe('the Step "Keyboard outline": files saved before the Step', () => {
  const without = (record: Record<string, unknown>): Record<string, unknown> => {
    const { focusStyle: _gone, ...rest } = record;
    return rest;
  };

  it('opens a project file without focusStyle with the default, says nothing, and keeps the rest', () => {
    const project: Project = createProject('Saved last month');
    const file = JSON.parse(JSON.stringify(project)) as Record<string, any>;
    file['params'] = without(file['params']);
    file['base'] = without(file['base']);
    const result = parseProject(file);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.params.focusStyle).toBe('main-color');
    expect(result.project.base.focusStyle).toBe('main-color');
    expect(result.project).toEqual(project);
    expect(result.migratedFrom).toBeNull();
    expect(result.notes).toEqual([]);
  });

  it('still refuses a focus style that is not in the list', () => {
    const file = JSON.parse(JSON.stringify(createProject('Odd'))) as Record<string, any>;
    file['params']['focusStyle'] = 'blinking';
    const result = parseProject(file);
    expect(result.ok).toBe(false);
  });

  it('keeps an own Direction that was saved without focusStyle, with the default', () => {
    const made = makeOwnDirection({ id: 'own-abc123', name: 'Mine', mood: '', bestFor: '', risk: '', params: DEFAULT_PARAMS, madeAt: '2026-11-20T10:00:00.000Z' }, []);
    expect(made.ok).toBe(true);
    if (!made.ok) return;
    const file = JSON.parse(JSON.stringify(ownDirectionsFile([made.direction]))) as Record<string, any>;
    file['directions'][0]['params'] = without(file['directions'][0]['params']);
    const read = readOwnDirections(file, []);
    expect(read.ok).toBe(true);
    if (!read.ok) return;
    // The note that every read gives, and none that says an entry was left out.
    expect(read.notes).toEqual(['Added 1 Direction of your own.']);
    expect(read.added.map((d) => d.params)).toEqual([DEFAULT_PARAMS]);
  });
});

describe('the Step "Keyboard outline": the Vision', () => {
  it('lists the Step in section 2 as 2.24, and its heading counts 24 Steps', () => {
    const md = visionMd(createProject('Count'));
    expect(md).toContain('## 2. The Decisions (0 of 24 Steps decided)');
    expect(md).toContain('### 2.24 Keyboard outline');
    expect(md).toContain('- Studio settings: `focusStyle: main-color`');
  });

  it('records a picked Option in 2.24 with its Studio setting, and the picked design values differ from the default', () => {
    const picked = pick(createProject('Picked'), STEP_ID, 'gray', '2026-12-20T10:00:00.000Z');
    const md = visionMd(picked);
    const section = md.slice(md.indexOf('### 2.24 Keyboard outline'), md.indexOf('## 3.'));
    expect(section).toContain('- Decision: picked “Outline in gray”.');
    expect(section).toContain('- Studio settings: `focusStyle: gray`');
    expect(md).toContain('## 2. The Decisions (1 of 24 Steps decided)');
    expect(deriveTokens(picked.params, 'advise').css['--focus']).not.toBe(deriveTokens(DEFAULT_PARAMS, 'advise').css['--focus']);
  });
});

describe('the Step "Keyboard outline": the Direction generator', () => {
  it('keeps the outline in the main color in every Direction that it makes', () => {
    for (let seed = 1; seed <= 60; seed++) for (const d of generateDirections(seed, 6)) expect(d.params.focusStyle, `seed ${String(seed)}: ${d.name}`).toBe('main-color');
  });

  it('draws no number for the Step, so that it makes the same Directions as before the Step', () => {
    // The fingerprint of 30 generated Directions (seeds 1, 2, 3, 20261113 and 20261114, six each), without the new value. The
    // core of commit 61f4843, the last one before the Step, gives 224cbfbc; a generator that draws one more number gives another.
    const out: unknown[] = [];
    for (const seed of [1, 2, 3, 20261113, 20261114]) {
      for (const d of generateDirections(seed, 6)) {
        const { focusStyle: _kept, ...rest } = d.params;
        out.push({ id: d.id, name: d.name, params: rest });
      }
    }
    expect(out).toHaveLength(30);
    expect(fnv(JSON.stringify(out))).toBe('224cbfbc');
  });
});
