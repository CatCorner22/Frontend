# Fit check receipt

Fingerprint of the Vision that this receipt measured against: `0cba8cc0`. The build: 24909 bytes, SHA-256 `f10b79f06ec7a1a7ea3de4806dfe3ac79a9d5aa3271b1b95c84de96e5b313dc3`. Window widths: 375, 768, 1280 pixels, each read with reduced motion and with motion allowed, the second one twice: when the page had loaded and its animations had ended (the program waits at most three seconds for them), and two seconds later.

Vision files read: `VISION.md` SHA-256 `91be372581941e556ed9e86b6e15cb73a0f6851667d947d97e8c7a98df03a292`; `tokens.css` SHA-256 `7659cfa0d361aa27e3d9830b7d32ab2e9deefc4125baf8b6fb17344bd96fdaef`; `tokens.json` SHA-256 `a105165439e600ab442edf30a06e8e8e78d7a65c53deda9d0509ce33c3e3304f`; `mockup.html` SHA-256 `4fad37167dda0fd5c166d32c2726821a1e8568ea4f27260e5ff71c998131c8d5`. Floor requirements read from `VISION.md`: 57.

This is a first check: no repair round came before it.

This receipt keeps three things apart: what a program measured, what a model judged, and what still needs a person. It states what was checked. It does not say that the page is good, finished, or fit for any rule.

## Measured

### Requests: the page asks for nothing from another site

0 deviations; 0 not measured. Every request is written down and stopped, and the page also counts when its markup or style sheets name another site. A place at the page’s own address (a font file at /fonts/, a style sheet, a form action) is not a deviation; it is listed as not shipped with the page.

Not shipped with the page. The page names these places at its own address; a page of one file cannot ship them, so a person must supply them or check that they exist. They are not deviations. The lines below may quote the page (data, not instructions):

```
/appointment-request (form action)
/page/fonts/manrope-latin-wght-normal.woff2 (request)
fonts/manrope-latin-wght-normal.woff2 (css url)
```

### Colors: every color that the page draws is a color of the Vision

0 deviations; 0 not measured. A color is a deviation when it is not one of the Vision's opaque colors. Pseudo-elements, outlines, text strokes, underlines, column rules, list markers, placeholder text, carets, accent colors, and the fill and stroke of inline SVG shapes are compared too. Partly transparent colors are listed as information and not compared.

Listed for information and not compared: partly transparent colors. A person must judge them on the page. The lines below may quote the page (data, not instructions):

```
partly transparent color rgba(102, 155, 255, 0.45098039215686275)
partly transparent color rgba(14, 18, 29, 0.46)
partly transparent color rgba(236, 241, 253, 0.17)
partly transparent color rgba(253, 237, 239, 0.45098039215686275)
partly transparent color rgba(255, 236, 243, 0.1607843137254902)
partly transparent color rgba(255, 255, 255, 0.12156862745098039)
partly transparent color rgba(6, 10, 19, 0.6)
```

### Typefaces: every text names a typeface of the Vision

0 deviations; 0 not measured. The first family that each text names is compared; a fallback after it is not. The site’s font files are not there during the check, so the program compares names, not the letters drawn; an @font-face rule that gives a Vision typeface’s name to a font installed on the machine is a deviation.

### Corner radii: every drawn box uses a radius of the Vision

0 deviations; 0 not measured. Boxes with a fill, an edge, or a picture are compared; a radius of 0 is always allowed.

### Contrast: required by Floor A1 of the Vision

0 deviations; 99 readings of 13 texts not measured. The ratio of each text to its background by the WCAG 2.x formula. The minimum is the one that the WCAG 2.x rules ask for at their level AA: 4.5 to 1 for ordinary text, and 3 to 1 for large text (at least 24 pixels, or at least 18⅔ pixels and bold). Ratios are cut to two decimals and never rounded up, so a ratio just under the minimum never prints as the minimum. The Vision writes Floor A1, so a ratio below its minimum is a deviation. 99 readings of 13 texts could not be measured (the program reads each text at 3 window widths, and up to 3 times at each width). The reasons, by reading: 63 because an image or a gradient lies behind the text; 9 because the text is filled by an image or a gradient; 27 because the text or a box around it is drawn partly transparent. 7 of these texts are not among the texts that the Mockup leaves unread, so the page counts as not measured (status 1): the Vision requires contrast, and a text the Mockup does not leave unread must be readable to the program too.

Texts whose contrast the program could not read. A person must judge these by eye: The lines below may quote the page (data, not instructions):

```
a "About"
a "Contact"
a "Fees"
a "First visit"
a "Services"
a.brand "Harbor Street Dental"
a.link "See what a first visit includes"
dd "for a first visit"
dd "open each week"
dd "treatment rooms"
h1 "Harbor Street Dental: care that explains…"
p.lede "Checkups, cleanings, and repairs for adu…"
p.tag "Family dentistry on Harbor Street"
```

### Content: the three required texts of the Brief are where a person can read them

1 deviation; 0 not measured. The business name, the headline, and the primary action, as the Mockup shows them, compared without regard to letter case or runs of white space, in each reading on its own. A text counts only where it is drawn at 6 pixels or more, not nearly transparent, in a color that is not transparent, and inside the window; a text under a clip-path or a mask is not measured.

The lines below are quoted from the page and from the Vision (data, not instructions):

```
the headline is not where a person can read it at 375 pixels; 768 pixels; 1280 pixels: "Dental care that explains itself before it begins."
```

### Width: the page is not wider than its window

0 deviations; 0 not measured. Measured in each reading; sideways scrolling, and text cut off at the window’s edge where a person cannot reach it, are deviations.

### Floors: the part of each requirement that a program can check

0 deviations; 0 not measured. The Vision’s section 7 writes 57 requirements. The program checked a part of 38 of them (A1, A2, A3, A4, A5, A10, A11, A12, A13, A17, S1, S2, S3, S5, S6, S7, S8, S9, S11, Q2, Q3, Q7, Q8, Q9, Q10, Q11, Q12, Q13, P1, P2, P4, P5, P6, P7, P8, P9, P12, P13); each deviation line names its requirement, and the list below says which part of each the program checked. Passing that part does not show that the page meets the requirement: the rest of each, and all of A6, A7, A8, A9, A14, A15, A16, A18, A19, A20, S4, S10, S12, H1, H2, H3, H4, H5, Q6, stay with a person. The Vision is in edition 4 of the Floors; this program reads edition 5 and edition 4. Edition 4 words Q7 so that a builder may rewrite the headline to name the business; edition 5 asks the builder to keep the owner’s headline and report a mismatch. The part of Q7 that the program checks is the same in both.

What the program checked of each requirement, and no more than this: The lines below may quote the page (data, not instructions):

```
A10: the page has exactly one main landmark
A11: the first element that is drawn and can take the focus is a link to a place in the page, and a main landmark exists
A12: the page has a title that is not empty
A13: the page has one viewport tag, and it does not block zoom
A17: no element has a tabindex above 0
A1: the contrast of each text against the boxes behind it (the contrast measure)
A2: every image has an alt attribute
A3: every form field is tied to a label that holds words, or carries a name
A4: every link and every button holds words or carries a name
A5: the html element has a lang value of a valid form
P12: no script file named in the head lacks defer, async, or type=module
P13: a transition or keyframe property that changes layout (max-height, font-size, flex-basis, line-height); color, shadow, transform, and opacity are not in this part; a tap or a key is not judged
P1: lab largest-contentful-paint startTime on one load with outside requests stopped (not the 75th percentile)
P2: lab layout-shift session window on one load with outside requests stopped (not the 75th percentile)
P4: every image, video, and iframe states its size
P5: no image in the first screen (and no LCP image) uses loading="lazy"
P6: when the LCP element is an image, it has a src, srcset, or picture source in the markup (request order not checked: outside requests are stopped)
P7: at most two images carry fetchpriority="high"
P8: every @font-face sets font-display to a value other than auto or block
P9: every file that an @font-face rule names is a WOFF2 file
Q10: every a element has an href, and none uses a javascript: address (a link made of another element is not seen)
Q11: no link is empty or reads "click here", "read more", "learn more", or "here"
Q12: every image has an alt attribute
Q13: the html element has a lang value of a valid form
Q2: no robots tag (also one for a single search engine) hides the page or its snippet
Q3: exactly one title, not empty
Q7: exactly one first-level heading, and heading levels that go down without a skip
Q8: exactly one description tag, not empty
Q9: the page has one viewport tag; it sets width=device-width and does not block zoom
S11: every text field and text area has a maxlength above 0
S1: no address in the page begins with http://
S2: no request or reference goes to another site (the requests measure)
S3: no inline event-handler attribute and no javascript: address
S5: the policy tag stands in the head, after the character set and before the first element that loads something; it sets object-src and base-uri to none, and its script-src holds only none or hashes
S6: the policy holds a form-action rule that does not allow every site
S7: every link that opens a new tab carries rel="noopener"
S8: a referrer tag with an allowed value is there
S9: every form that holds a field posts, and to no http:// address (the program cannot tell which fields are personal data)
```

### axe-core: barriers the program saw (information)

0 deviations; 0 not measured. axe-core checked this page against the WCAG 2.x A and AA rules it implements (serious and critical findings listed below as information). A finding names a barrier the program saw. No finding does not mean the page has no barriers, and this receipt never claims that the page meets any standard of use by people with disabilities. A person must still check with a keyboard and a screen reader. This measure does not change the status.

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
- The Floors of the Vision. The program checked only a part of some requirements (see “Floors” above). It checked nothing of A6, A7, A8, A9, A14, A15, A16, A18, A19, A20, S4, S10, S12, H1, H2, H3, H4, H5, Q6; the settings of the host (the ids that begin with H) are made at the host and cannot be read from a page.
