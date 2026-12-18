---
version: alpha
name: "Frontend Focus design 0cba8cc0"
description: "One design from Frontend Focus Studio. VISION.md is the instruction; tokens.css holds every value."
colors:
  primary: "#679cff"
  on-primary: "#0b0f18"
  secondary: "#679cff"
  on-secondary: "#0b0f18"
  background: "#060a13"
  surface: "#0e121d"
  surface-muted: "#171c26"
  card: "#0e121d"
  text: "#ecf1fd"
  text-muted: "#a7aebb"
  link: "#679cff"
  button: "#679cff"
  on-button: "#0b0f18"
  border: "rgb(236 241 253 / 0.17)"
  border-strong: "#5a6270"
  focus: "#679cff"
typography:
  display:
    fontFamily: "Manrope Variable"
    fontSize: 4.6526rem
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.034em
  headline-md:
    fontFamily: "Manrope Variable"
    fontSize: 2.5155rem
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.034em
  headline-sm:
    fontFamily: "Manrope Variable"
    fontSize: 1.8496rem
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: -0.034em
  body-lg:
    fontFamily: "Manrope Variable"
    fontSize: 1.36rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: "Manrope Variable"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Manrope Variable"
    fontSize: 0.89rem
    fontWeight: 400
    lineHeight: 1.55
  label-sm:
    fontFamily: "Manrope Variable"
    fontSize: 0.78rem
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "7px"
  md: "14px"
  lg: "21px"
spacing:
  space-1: 0.275rem
  space-2: 0.55rem
  space-3: 0.825rem
  space-4: 1.1rem
  space-6: 1.65rem
  space-8: 2.2rem
  space-12: 3.3rem
  space-16: 4.4rem
  page-max: 68rem
components:
  button-primary:
    backgroundColor: "{colors.button}"
    textColor: "{colors.on-button}"
    rounded: "{rounded.md}"
    height: 2.75rem
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 2.75rem
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
  page-muted-text:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-muted}"
  link:
    backgroundColor: "{colors.background}"
    textColor: "{colors.link}"
  band:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
  badge-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  badge-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
---

# The design, in the DESIGN.md format

## Overview

A dark page with one main color and soft clouds of color behind the first screen. This file is one file of a Vision from Frontend Focus Studio. `VISION.md` is the instruction and decides where two files differ; `tokens.css` holds every value of the design, also those that this format has no place for; `mockup.html` is the reference page.

Fingerprint of the design values: `0cba8cc0`. Every file of this Vision carries the same eight characters; where one differs, the files do not belong together.

## Colors

The page is dark. The colors below are written as the reference page draws them.

- **Primary (#679cff):** the one color that people remember. Use it where the Step “Amount of color” puts it: one color on buttons and highlights (Buttons and highlights use the main color; one band of the page carries a soft tint).
- **Background (#060a13) and text (#ecf1fd):** the page and its reading text. Muted text is #a7aebb.
- **Button (#679cff) with its label (#0b0f18):** the main button. The Studio measured this pair.
- **Link (#679cff):** links in running text, always underlined.
- **Borders:** rgb(236 241 253 / 0.17) for quiet lines; #5a6270 for the edge of a form field.

## Typography

Headings are set in Manrope Variable, reading text in Manrope Variable. `FONTS.md` says how to ship them. The largest headline grows with the window; this file gives its largest size, and `tokens.css` holds the exact rule under `--text-display`.

## Layout

The page is at most 68rem wide. Spacing follows the named steps in `tokens.css` (`--space-1` to `--space-32`); use no spacing that is not one of them.

- Menu: links in a left column (A fixed column on the left holds the name and the links; content scrolls beside it).
- First screen: headline left (Headline, short paragraph, and buttons, aligned to the left edge).
- List of services: one large box, smaller boxes beside it (One large box with a photo, and smaller boxes beside it, like the compartments of a lunch box).

## Elevation & Depth

Boxes stand apart from the page like this: frosted glass (See-through boxes that blur what is behind them, with a bright top edge. The menu stays in view and frosts over the page). The exact shadows and edges are in `tokens.css` (`--card-shadow`, `--card-border`); this format has no place for a shadow.

## Shapes

Buttons and fields are rounded by 14px, boxes by 21px, small marks by 7px. A field of several lines inside a box is never rounder than the box.

## Components

- **Main button:** the button color with its label color, 2.75rem tall at least, rounded as above. On press and on focus it behaves as section 4 of `VISION.md` says.
- **Field:** the surface color, the strong border, the same rounding and least height as the button.
- **Card:** the card color, rounded as a box.

## Do's and Don'ts

- Do use the names in `tokens.css`; do not write a raw color, size, or spacing into a component.
- Do build to match `mockup.html`, and compare your page with it before you report.
- Don't load a font, a script, or a style sheet from another site.
- Don't mark anything by color alone: a link is underlined, and an error has a mark and words.
- Don't drift toward “Name left, links right” or “Name centered, links below” or “Links centered, button right” on “Menu (navigation)”: the owner saw them and chose otherwise.
- Don't drift toward “Square corners” or “Barely rounded (3 px)” or “Slightly rounded (8 px)” or “Fully round (pill shape)” on “Corners”: the owner saw them and chose otherwise.
