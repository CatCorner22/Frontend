// The scan for patterns that can deceive (decision D112; notes in docs/research/book-frontend-everything-ix.md, chapter 25c).
// It runs inside the page, so it uses nothing from outside its own body. Each line is information for a person: the scan cannot
// tell whether a stated scarcity is true, and it sees one page, so no line counts as a deviation and an empty list proves nothing.

/** Lists, for a person to look at, the places of the page that match a pattern that can deceive. At most 50 lines. */
export function scanDark(): string[] {
  const QUOTE_MAX = 80;
  const LINES_MAX = 50;
  const AREA_RATIO = 3;
  const quote = (text: string): string => {
    const flat = text.replace(/\s+/g, ' ').trim();
    return flat.length > QUOTE_MAX ? `${flat.slice(0, QUOTE_MAX)}…` : flat;
  };
  const lines = new Set<string>();
  const add = (line: string): void => {
    if (lines.size < LINES_MAX) lines.add(line);
  };

  // A box checked before the visitor chooses, for sharing, partners, offers, a newsletter, or money.
  const offers = /share|partner|offer|newsletter|[$€£¥]/i;
  for (const box of document.querySelectorAll('input[type=checkbox]')) {
    if (!(box instanceof HTMLInputElement) || !box.defaultChecked) continue;
    const label = box.closest('label')?.textContent ?? (box.id ? document.querySelector(`label[for="${CSS.escape(box.id)}"]`)?.textContent : '') ?? '';
    if (offers.test(label)) add(`A box is checked when the page opens: “${quote(label)}”; a visitor must choose to opt in.`);
  }

  // Urgency or scarcity wording, read from each text of the page.
  const urgency = /\b(only \d+ left|hurry|offer ends|ends (soon|today|tonight)|last chance|selling fast|limited time|while (stocks|supplies) last)\b/i;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const text = node.nodeValue ?? '';
    const parent = node.parentElement?.tagName ?? '';
    if (parent === 'SCRIPT' || parent === 'STYLE' || parent === 'NOSCRIPT' || parent === 'TEMPLATE') continue;
    if (urgency.test(text)) add(`Urgency or scarcity wording: “${quote(text)}”; a person must check that it is true.`);
  }

  // Controls: a decline that shames, and an accept control far larger than the decline beside it.
  const CONTROLS = 'button, a[href], [role=button], input[type=submit], input[type=button]';
  const controls = [...document.querySelectorAll(CONTROLS)];
  const nameOf = (element: Element): string => (element instanceof HTMLInputElement ? element.value : element.textContent ?? '').replace(/\s+/g, ' ').trim();
  const areaOf = (element: Element): number => {
    const rect = element.getBoundingClientRect();
    return rect.width * rect.height;
  };
  const shaming = /^(no,? thanks?,? i\b|i don['’]t want|no,? i (don['’]t|do not) (want|like|need)|i['’]d rather (not|pay))/i;
  const decline = /^(no(,? thanks?| thank you)?[.!]?$|no,? thanks?\b|not now|decline|skip( for now)?$|cancel$|maybe later|reject( all)?$)/i;
  for (const control of controls) {
    const name = nameOf(control);
    if (shaming.test(name)) add(`A decline control shames the visitor for declining: “${quote(name)}”.`);
    if (!decline.test(name)) continue;
    const small = areaOf(control);
    if (small <= 0) continue;
    // The nearest group that holds another control, never the whole page: a link far away is not the accept control.
    let group = control.parentElement;
    let others: Element[] = [];
    while (group !== null && group !== document.body) {
      // A control with no area is hidden, so it stands beside nothing (Bugbot finding on pull request 48).
      others = [...group.querySelectorAll(CONTROLS)].filter((other) => other !== control && areaOf(other) > 0);
      if (others.length > 0) break;
      group = group.parentElement;
    }
    if (others.length === 0) continue;
    // The control beside the decline is the nearest one, not the largest of the group (Bugbot finding on pull request 48).
    const own = control.getBoundingClientRect();
    const distance = (other: Element): number => {
      const rect = other.getBoundingClientRect();
      return Math.hypot(rect.left + rect.width / 2 - (own.left + own.width / 2), rect.top + rect.height / 2 - (own.top + own.height / 2));
    };
    const beside = others.reduce((best, other) => (distance(other) < distance(best) ? other : best));
    const ratio = areaOf(beside) / small;
    if (ratio >= AREA_RATIO) add(`An accept control is ${String(Math.round(ratio))} times the area of the decline control beside it: “${quote(nameOf(beside))}” and “${quote(name)}”.`);
  }
  return [...lines].sort();
}
