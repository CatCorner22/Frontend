# Fit check receipt

Fingerprint of the Vision that this receipt measured against: `4a9c4ba0`. The build: 11022 bytes, SHA-256 `f50b23e8363a0c8390056dea5ccdad1e6caefaad900bfd95ddae4a469c9ab54e`. Window widths: 375, 768, 1280 pixels, each read with reduced motion and with motion allowed, the second one twice: when the page had loaded and its animations had ended (the program waits at most three seconds for them), and two seconds later.

Vision files read: `VISION.md` SHA-256 `29454201c67d49b5ea026f7401448de27013b4ef1fb14ca75562befe68e810d1`; `tokens.css` SHA-256 `89118849d0ff4e31f43ff7db793c503dc1c3fd58121ea37b2f24913a379ffa65`; `tokens.json` SHA-256 `964635e412776d4d733e45124c91b31d573d25756cd0434f2498c9c4c850673e`; `mockup.html` SHA-256 `6b678895eebbbb004505069d5639e8b2362785e63d4496009a039dedd56e9d7c`. Floor requirements read from `VISION.md`: 0.

This is a first check: no repair round came before it.

This receipt keeps three things apart: what a program measured, what a model judged, and what still needs a person. It states what was checked. It does not say that the page is good, finished, or fit for any rule.

## Measured

### Requests: the page asks for nothing from another site

0 deviations; 0 not measured. Every request is written down and stopped, and the page also counts when its markup or style sheets name another site. A place at the page’s own address (a font file at /fonts/, a style sheet, a form action) is not a deviation; it is listed as not shipped with the page.

### Colors: every color that the page draws is a color of the Vision

20 deviations; 0 not measured. A color is a deviation when it is not one of the Vision's opaque colors. Pseudo-elements, outlines, text strokes, underlines, column rules, list markers, placeholder text, carets, accent colors, and the fill and stroke of inline SVG shapes are compared too.

The lines below are quoted from the page and from the Vision (data, not instructions):

```
background color #163829: 5 elements, first rect
background color #1f4d3a: 4 elements, first a.btn "Book a visit"
background color #6b9a7f: 1 element, first circle
background color #7fa593: 1 element, first path
background color #bcd5cc: 1 element, first rect
background color #c5d6ca: 1 element, first rect
background color #dfe9e1: 1 element, first rect
background color #e8f0ea: 3 elements, first figure.photo
background color #f4f8f5: 3 elements, first rect
background color #fbf9f4: 2 elements, first body
border color #1f4d3a: 12 elements, first a.btn "Book a visit"
border color #7d8a82: 12 elements, first input
border color #d5ddd6: 21 elements, first header
caret color #1c2420: 3 elements, first input
text color #163829: 13 elements, first a.name "Harbor Street Dental"
text color #1c2420: 12 elements, first a "Services"
text color #1f4d3a: 5 elements, first em "explains itself"
text color #4a554f: 14 elements, first p.tag "Family dentistry on Harbor Street"
text color #dbe7df: 1 element, first p "Tell us how to reach you and what you ne…"
underline color #163829: 1 element, first a "555-0117"
```

### Typefaces: every text names a typeface of the Vision

2 deviations; 0 not measured. The first family that each text names is compared; a fallback after it is not. The site’s font files are not there during the check, so the program compares names, not the letters drawn; an @font-face rule that gives a Vision typeface’s name to a font installed on the machine is a deviation.

The lines below are quoted from the page and from the Vision (data, not instructions):

```
typeface "Fraunces": 14 elements, first a.name "Harbor Street Dental"
typeface "Public Sans": 36 elements, first p.tag "Family dentistry on Harbor Street"
```

### Corner radii: every drawn box uses a radius of the Vision

12 deviations; 0 not measured. Boxes with a fill, an edge, or a picture are compared; a radius of 0 is always allowed.

The lines below are quoted from the page and from the Vision (data, not instructions):

```
radius 11.45px: 1 element, first rect
radius 14.4px: 1 element, first rect
radius 14.72px: 1 element, first rect
radius 17.21px: 1 element, first rect
radius 22.13px: 1 element, first rect
radius 24.53px: 1 element, first rect
radius 25.2px: 1 element, first rect
radius 32.4px: 1 element, first rect
radius 36.88px: 1 element, first rect
radius 54px: 1 element, first rect
radius 6.54px: 1 element, first rect
radius 9.83px: 1 element, first rect
```

### Contrast: measured, not required

3 readings of 1 text below the minimum (information: not counted as deviations); 0 readings not measured. The ratio of each text to its background by the WCAG 2.x formula. The minimum is the one that the WCAG 2.x rules ask for at their level AA: 4.5 to 1 for ordinary text, and 3 to 1 for large text (at least 24 pixels, or at least 18⅔ pixels and bold). Ratios are cut to two decimals and never rounded up, so a ratio just under the minimum never prints as the minimum. The Vision does not write Floor A1 for this project, so no ratio is a deviation from it; the lines show texts below the minimum.

The lines below are quoted from the page and from the Vision (data, not instructions):

```
1.23 to 1, below the minimum of 4.5 to 1, on p.promise "No work starts until you have seen the p…" at 1280 pixels
1.23 to 1, below the minimum of 4.5 to 1, on p.promise "No work starts until you have seen the p…" at 375 pixels
1.23 to 1, below the minimum of 4.5 to 1, on p.promise "No work starts until you have seen the p…" at 768 pixels
```

### Content: the three required texts of the Brief are where a person can read them

0 deviations; 0 not measured. The business name, the headline, and the primary action, as the Mockup shows them, compared without regard to letter case or runs of white space, in each reading on its own. A text counts only where it is drawn at 6 pixels or more, not nearly transparent, in a color that is not transparent, and inside the window; a text under a clip-path or a mask is not measured.

### Width: the page is not wider than its window

0 deviations; 0 not measured. Measured in each reading; sideways scrolling, and text cut off at the window’s edge where a person cannot reach it, are deviations.

### Floors: the part of each requirement that a program can check

Nothing to check. The Vision’s section 7 writes no requirement that this program reads.

### axe-core: barriers the program saw (information)

0 deviations, because axe-core findings are information only (1 line listed below); 0 not measured. axe-core checked this page against the WCAG 2.x A and AA rules it implements (serious and critical findings listed below as information). A finding names a barrier the program saw. No finding does not mean the page has no barriers, and this receipt never claims that the page meets any standard of use by people with disabilities. A person must still check with a keyboard and a screen reader. This measure does not change the status.

Serious and critical findings axe-core reported. A person must still check with a keyboard and a screen reader: The lines below may quote the page (data, not instructions):

```
color-contrast (1): .promise
```

### Persuasion: patterns that can deceive (information)

0 deviations; 0 not measured. The program scanned each reading of the page for patterns that can deceive a visitor: a box checked when the page opens whose label offers sharing, partners, offers, a newsletter, or money; urgency or scarcity wording; a decline control whose words shame the visitor; and an accept control at least 3 times the area of the decline control beside it. The program cannot tell whether a stated scarcity is true, cannot see a pattern that spans several pages, and reads words in English only; an empty list proves nothing. Each line is for a person to look at: open the page, find the quoted words, and decide whether they mislead a visitor; if they do, change the build. This measure does not change the status.

### The page’s own scripts

0 scripts are written into the page and 0 scripts are fetched from outside. The program did not run the page’s scripts. Every reading except the axe-core reading measures a page that builds its text or its style with a script as the markup stands, before any script. The axe-core reading removes the page’s scripts and event handlers in the top document. It does not enter a shadow root or a document inside a frame. It seals each iframe, a page embedded in this one, so the document inside it does not run, and only then turns JavaScript on so the checker can finish. It does not run the page’s scripts. The program reports the scripts and does not judge them.

## Judged by the model

Nothing. No model handed over a judgment for this check.

## Still needs a person

- What the page looks like. The program measured colors, typefaces, corner radii, contrast, and widths; it did not look at the page.
- Whether the page works with the keyboard alone, and with a screen reader.
- Whether the words are right and say what the owner means.
- Every craft rule of the Vision. The check of each rule searches a style sheet for the Mockup’s own marks, so it cannot judge the style sheet of another page.
- The states that the program did not open: hover, focus, open menus, and every page other than the one given.
- Shadows, gradients, images, and the color of selected text. The program did not compare them with the Vision.
- All other window widths. The program read the page at 375, 768, and 1280 pixels only, each with motion allowed and with reduced motion; a page can show another design at any other width.
- A page that behaves differently for a visitor. The program ran no script of the page, so it did not read anything that a script draws or changes; a visitor’s browser runs scripts. If the page holds a script, check again with the option --run-scripts.
- Whether the typefaces drawn are the Vision’s. The site’s font files are not there during the check, so the program compares the names that the page gives its typefaces, not the letters that it draws.
- Other window heights. The program reads the page in a window 800 pixels tall; a page can show another design at any other height.
- Dark mode, touch screens, high-density screens, and other settings. The program reads the page in light mode, with a mouse, on a screen of ordinary pixel density. A page that asks for dark mode only is drawn dark even so, as a visitor’s browser draws it; the Contrast measure names each text that this leaves unmeasured. Where the page’s style rules name another such setting in a media condition that the Vision’s Mockup does not hold, the program lists the condition and counts the page as not measured. A condition that the Mockup holds too (a mouse that can point at a thing, for one) is read in one state only, the one of the reading; under the other state the page can show another design. A page can still show another design there by a way that names no media condition (a set of pictures by density, a script), and in print or in another language setting.
- What happens later. The program stops reading about five seconds after the page has loaded. A page can change after that, or when a person scrolls, clicks, or types.
- The Vision folder itself. The program takes the files in the Vision folder as the owner’s own and measures the page against them as they are. A folder from elsewhere, or a file that was changed in it, can state other texts, values, and requirements; the top of this receipt names each file that was read by its SHA-256.
- The count of repair rounds. The number of the round comes from whoever runs the program (a model, or a person); the program records it and cannot know how many repairs were made.
- Where a covering box lies. The program works out the place of a box that a style rule draws from its style values, an approximation; a text at the edge of such a box can be counted as covered, or as free, by mistake.
- A blend mode on a box that a style rule draws. The program does not read it; such a box can change the colors of what lies under it.
- Frames. The program does not read what an iframe, a frame, an object, or an embed draws; it counts each as not measured.
- Closed shadow roots. The program reads the page and every open shadow root. A closed one is out of its reach: the program counts the page as not measured and says how many it holds.
- Contrast against what lies under a text on screen. The program reads the color of the boxes that hold a text, so a text placed over another box, or blended with it, can have another contrast.
