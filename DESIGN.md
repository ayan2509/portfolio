---
name: Ayan — Portfolio
description: A flat LEGO-mosaic world on warm paper: one pink accent, condensed sans headings, serif italic for other people's voices.
colors:
  paper-100: "#F6F1E6"
  paper-200: "#EFE8D8"
  paper-300: "#E7DECB"
  ink-900: "#24262A"
  ink-700: "#57534B"
  ink-500: "#8A8478"
  night-900: "#161513"
  night-800: "#1F1E1B"
  night-700: "#2A2925"
  bone-100: "#EFE8D8"
  bone-300: "#A8A296"
  bone-500: "#77726A"
  pink-300: "oklch(0.72 0.17 0)"
  pink-500: "oklch(0.56 0.2 0)"
  pink-600: "oklch(0.5 0.2 0)"
  accent-body: "oklch(0.52 0.2 0)"
  brick-green: "oklch(0.62 0.11 180)"
  brick-orange: "oklch(0.72 0.16 52)"
  brick-pink: "oklch(0.65 0.2 0)"
  brick-yellow: "oklch(0.85 0.15 82)"
  brick-blue: "oklch(0.62 0.15 250)"
  brick-grey: "oklch(0.8 0.012 85)"
  data-1: "#2863AB"
  data-2: "#DC701C"
  data-3: "#008F7D"
  data-4: "#CD9C1F"
  data-5: "#346D26"
typography:
  hero-name:
    fontFamily: "'Big Shoulders Display', 'Instrument Sans', sans-serif"
    fontSize: "236px"
    fontWeight: 900
    lineHeight: 0.78
  display:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(3.85rem, 8.4vw, 7rem)"
    fontWeight: 700
    lineHeight: 0.8
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 80"
  cs-title:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 80"
  cs-statement:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.667vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  cs-section:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.667vw, 2rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 80"
  cs-stat:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.333vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead-landing:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  cs-lead:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1.3125rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  cs-subhead:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1.3125rem, 2vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  cs-quote:
    fontFamily: "'Fraunces', Georgia, serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  note:
    fontFamily: "'Fraunces', Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.25
  cs-intro:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  cs-card-title:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
  cs-body:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.417vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.6
  cs-body-s:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  cs-ref:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  cs-index:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontFeature: "'tnum'"
  cs-label:
    fontFamily: "'Instrument Sans', system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontFeature: "'tnum'"
rounded:
  s: "4px"
  m: "8px"
  pill: "999px"
components:
  shelf-spine:
    backgroundColor: "{colors.paper-100}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.s}"
    padding: "16px 12px 0"
    width: "clamp(96px, 8.5vw, 132px)"
  shelf-card-open:
    backgroundColor: "{colors.paper-100}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.s}"
    padding: "28px"
  shelf-all-spine:
    backgroundColor: "{colors.paper-100}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.s}"
    width: "clamp(96px, 8.5vw, 132px)"
  work-card:
    backgroundColor: "{colors.paper-100}"
    textColor: "{colors.ink-900}"
    rounded: "{rounded.m}"
    padding: "0 28px 28px"
  chip:
    textColor: "{colors.ink-700}"
    typography: "{typography.cs-label}"
    rounded: "{rounded.s}"
    padding: "4px 8px"
  text-link:
    textColor: "{colors.ink-900}"
    padding: "0 0 4px"
  nav-link:
    textColor: "{colors.ink-700}"
    rounded: "{rounded.pill}"
    padding: "7px 18px"
  icon-button:
    backgroundColor: "{colors.paper-100}"
    textColor: "{colors.ink-700}"
    rounded: "{rounded.pill}"
    size: "38px"
---

# Design System: Ayan — Portfolio

## Overview

**Creative North Star: "The Flat Brick Mosaic"**

The site is a LEGO mosaic seen from straight above. Studs are drawn as flat outline circles, bricks as coloured strokes, and the hero pictures as round 1×1 plates whose stud rings sit exactly on the background wall's rings. No faces of bricks are shown, and nothing is lit like a toy photograph. The material comes from the warm paper ground, the hairline rules and the square stud grid, never from bevels, gloss or perspective. The playfulness lives in a few places (the loader, the hero mosaic, the brick strokes on the Work shelf). Everything people read is quiet and editorial, so the case studies read as serious work.

**The site is dark only (December 2026).** The theme switch is gone and every page sets `data-theme="dark"`; the light values left in the tokens are unused. The palette is night and bone, and one pink accent. Type does the hierarchy. Condensed Instrument Sans carries the headings, regular Instrument Sans with pink 600 phrases carries the leads, Fraunces italic is reserved for other people's voices, and short labels are uppercase Instrument Sans 600.

All values live in `tokens/` (`colors.css`, `typography.css`, `spacing.css`, `motion.css`, `effects.css`, `base.css`), each linked directly from every page's `<head>` ahead of `styles.css` (no `@import` chain). Case studies add `case-study.css` and `case-study.js`.

**The code and this file are the source of truth.** The "Ayan Portfolio Type & Colour" design-system artifact in Claude Design is out of date. It still says case-study titles are pink (they are in the text colour) and that captions and labels are mono (there is no mono on the site: captions are Instrument Sans at 13px, dimmed, and labels are uppercase Instrument Sans 600). Where it disagrees with the code or this file, ignore it.

**Key Characteristics:**
- Flat LEGO: outline studs, brick-coloured strokes, tonal mosaic plates. No 3D bricks, isometric shading or toy-photo lighting in UI chrome.
- Warm paper ground, hairline borders, tonal surfaces. No decorative shadows.
- One pink accent, used for the things that are Ayan's voice or can be clicked.
- Condensed (80%), tightly tracked sans display titles. Regular-weight leads with pink 600 phrases.
- Full-width layout with a fluid gutter.
- One shared system: every page inherits the same tokens and shared layer.

## Colors

Warm, low-chroma neutrals carry almost everything. One saturated pink does the pointing.

### Primary
- **Brick Pink, accent** (`pink-500` in light mode, `pink-300` in dark mode): case-study titles at large sizes, the pink offset copy of the hero name, hover on large links (24px+, or 19px+ bold, such as the previous/next project names), focus rings, the underline of text links, the `·` between tags.
- **Small-text Pink** (`accent-body`, exposed as `--accent-text`): pink text under 24px (or under 19px bold). On paper, `pink-500` is 4.3:1 and this step is 5.0:1. It colours **bold phrases in lead text** (`.pr-lead strong`, weight 600), the highlighted span in the About and contact copy (the hero lines have none), `cs-index` numbers, and the hover colour of every small link (the default `a:hover`, the logo, text links and caption links).

### Neutral
- **Paper** (`paper-200`, `--bg`): the light page ground. **Paper Light** (`paper-100`, `--surface`) for cards, spines and figure frames. **Paper Deep** (`paper-300`, `--surface-sunken`) for wells and image placeholders.
- **Ink** (`ink-900`, `--text`): headings, leads and body. **Ink Muted** (`ink-700`, `--text-muted`): captions, sources, meta, eyebrows and card descriptions. **Ink Faint** (`ink-500`, `--text-faint`): placeholders, disabled states, hairlines and decorative marks only, never text a reader needs (see the Faint-Is-Not-Text Rule).
- **Night / Bone**: the dark-mode equivalents (`night-900` ground, `night-800` surface, `night-700` sunken; `bone-100` text, `bone-300` muted, `bone-500` faint).
- **Hairline** (`--border`: ink at 12% in light mode, bone at 12% in dark mode): every rule and card edge.

### Illustration and data (not UI)
- **Brick palette** (`brick-*`): the hero bricks, the mosaics and the **strokes** of the Work shelf spines and work cards. They are never text, data, fills or texture.
- **Data palette** (`data-1` … `data-5`, each with a re-stepped dark value in `tokens/colors.css`; `data-1` … `data-3` also have a `-text` step): case-study diagrams only. Use the slots in order, put a label on every coloured mark, and fill at 22% (`--data-tint`). A page may name up to two `--project-*` colours that point at data slots. Pink is deliberately absent.

### Named Rules
**The One Pink Rule.** Pink is the only accent. It marks Ayan's voice (bold lead phrases, the title offset) and what can be clicked. It is never a data colour, a background block or a decorative fill.

**The Pink Phrase Rule.** In a lead, `<strong>` is weight 600 in `--accent-text`: two or three short phrases per lead, pointing at the key idea. A neutral bold lead-in uses `<b>`. Bold in body copy stays in the text colour.

**The Stroke-not-Fill Rule.** Brick colours outline things (a 2px spine stroke, a 1px card border). They never fill a surface or colour a word.

## Typography

**Display / Body Font:** Instrument Sans (variable width 75–100, weight 400–700), with `system-ui` as fallback.
**Voice Font:** Fraunces, italic 400 only (optical size 9–144), with Georgia as fallback.
**Name Font:** Big Shoulders Display 900. It is used for the hero name only, and it is the one deliberate deviation.

**Three families, no mono.** Big Shoulders Display for the name only, Instrument Sans for everything Ayan says (titles, leads, body, captions, labels and numbers), Fraunces italic for other people's voices. IBM Plex Mono was removed in December 2026; labels and indices moved to Instrument Sans.

All three come from Google Fonts through one `<link rel="stylesheet">` in each page's `<head>` (no `@import` chain, so they load in parallel with `styles.css`). The URL and the loaded axes are recorded in `tokens/fonts.css`; change the link on every page at once. Only loaded weights may be used: Instrument Sans 400–700 (no 300), Fraunces italic 400. The embedded Practising Parity chat mockup uses `system-ui` as that product's own UI font, and the Battery Planner mockup keeps a monospace look through its own system stack (`--bp-mono`), not a webfont.

**Character:** one sans family does almost all the work and changes register through width and weight: condensed 700 (80% width, `--stretch-condensed`) for display titles, 700 at regular width for subheads, 400 for leads with pink 600 phrases, 400 for body. Fraunces italic is used only when someone other than Ayan is speaking. Labels are the same sans at 600, uppercase and tracked.

*Decision (typography critique, December 2026): Instrument Sans is kept. The lead is set at 400, the weight that actually renders; there is no 300.*

### Hierarchy (case studies: the `--cs-*` scale, desktop → mobile)
- **Title** (700, condensed, 72 → 44px, line-height 0.95): the project name in the hero. Text colour, one per page.
- **Statement** (700, 44 → 28px, 1.1): a pull statement closing an argument. At most one per section.
- **Section** (700, condensed, uppercase, 32 → 22px): the sticky section band title.
- **Stat** (700, 28 → 22px): a headline number or range, with units.
- **Lead** (`.pr-lead`: 400, emphasis 600 in pink, **24 → 21px**, 1.3, −0.015em): the opening paragraph of a section, about 36ch wide.
- **Subhead** (`.pr-subhead`: 700, **regular width**, 24 → 21px, 1.25) and **Quote** (`.pr-quote`: Fraunces italic 400, 24 → 20px, 1.3): the subhead is never smaller than the lead at any width; the three are told apart by weight and family. `.pr-rnd-t` and `.pr-next-v` share the subhead rule. Never put two of them side by side.
- **Intro** (400, 20 → 17px): the hero subtitle. **Card title** (700, 18 → 16px).
- **Body** (`.pr-p`: 400, **17 → 16px**, 1.6, `max-width: var(--pr-measure)` (36rem) in the shared layer). **Small body** (400, 15px, 1.5): card descriptions, lists, table cells, quote translations.
- **Reference** (Instrument Sans 400, 13px, 1.5, `--text-muted`): captions, sources, references, credits and links. They are sentences, so they are set in sans, small and dimmed.
- **Label** (Instrument Sans 600, 11px, uppercase, `--cs-tracking-label` 0.1em, tabular figures): eyebrows, meta keys, legends, chips, tags, years and the shelf's "Project themes": anything that heads a figure, card row or list (see the Sentence/Label Rule). One style everywhere, set through `--font-label`, `--weight-label` and `--cs-tracking-label`. 11px is the floor everywhere, inside SVG diagrams too.
- **Index** (the label style at 12px, pink, tabular figures): step, round and card numbers, so digits line up in a column.
- **Line height, one per role** (`--cs-leading-*`): body 1.6, small body and captions 1.5, lead and quote 1.3, subhead 1.25, display 1.1, title 0.95. A raw value is kept only for a one-line chip or badge on a fixed height (line-height 1–1.35).

### Hierarchy (landing and work pages: `--type-*`)
- **Hero name** (Big Shoulders Display 900, 236px; 150px on phones; 120px on short tablet screens; wider than 1440px it grows with the window, 300px at 1920, see the hero cube entry). It has a pink copy offset by 7px and sits on a cube that cycles Ayan / Designer / Strategist / Innovator.
- **Display L** (Instrument Sans 700, condensed, 62–112px, uppercase): the sticky section labels (WORK, ABOUT). **Display M** (44–68px, line-height 1.08, `--tracking-card-title` 0.01em): open shelf and work-card titles. **Display S** (32–46px): titles on the work-page archive.
- **Spine number / spine title**: derived from the spine width (76% and 15.9% of `--spine-w`), checked to fit every spine at 80% width with at least 2px to spare at 1280px.
- **Landing lead** (400, 26px, stepping down to 22 / 20 / 18, −0.015em): the hero body, About copy and contact rows. The pink phrase is `<span class="ds-phrase">` (600, `--accent-text`), the same values as `<strong>` in a case-study lead. The About section uses its original layout widths: a 560px portrait column between two equal copy columns. The copy is 26px from 1440px up and `--type-lead-s` (22px) from 1101 to 1439px; the portrait is scaled so the whole figure fits its column, never cropped.
- **Note** (Fraunces italic, 22px): the aside beside the section label.
- **Body L** 17px, **Body** 15px, **Button** 14px/600, **Label** 11px (`--type-caption`) in the shared label style. The footer line is a sentence, so it is a 13px caption.

### Named Rules
**The Other Voices Rule.** Serif italic means someone else is speaking: participant quotes (`.pr-quote`), the landing note and the loader's greeting. It is never used for headings, research questions or emphasis.

**The Pink Phrase Rule (type).** A lead's highlighted phrase is weight 600 in `--accent-text` on every page: `.ds-phrase` on the landing page, `<strong>` inside `.pr-lead`. Both read `--weight-emphasis` and `--tracking-lead`.

**The Scale-Only Rule.** Every `font-size` is a token (`--cs-*` on case studies, `--type-*` elsewhere). Don't add a size; use the nearest role. `scripts/check-design.js` enforces this, and a genuine exception carries a `ds-ignore: <reason>` comment.

**The Sentence/Label Rule.** A label heads something: a short line above a figure group, a card row, a list or a column is a label (`.pr-eyebrow`: uppercase Instrument Sans 600) whatever its length, e.g. "↓ Zoom: Year 1 · The pilot · 6 months" or "Design challenges when building a keyboard layout". A caption describes something: a sentence that explains an image or figure, its source, credit or link, is Instrument Sans at 13px, sentence case and dimmed (`.pr-cap`). The legal references on Practising Parity are caption type inside their chip outline, and never break inside the chip. A label that takes the caption slot adds `.pr-cap--label`.

**The Faint-Is-Not-Text Rule.** `--text-faint` (about 3:1 on paper, 3.8:1 on night) is never the colour of text a reader needs: legends, cohort labels, placeholders' file names, years and every other label use `--text-muted` (`--pr-dim`). Faint stays for hairlines, borders, fills and purely decorative marks. `scripts/check-design.js` fails any rule that colours label-size text or the label font with `--text-faint` / `--pr-faint`.

## Layout

- **Width:** full-width on every page. There is no max-width. (`--page-max` is set to `none` on the landing page, the work page and the case-study layer; the leftover `1440px` value in `tokens/spacing.css` is unused and is not a rule.)
- **Side margins:** fluid, from 20px on phones to 72px on wide screens (`--page-gutter: clamp(20px, 5vw, 72px)`), the same on every page. Sections and figures align to this gutter. They do not add their own max-width or centring.
- **Figures fill their column.** Images and diagrams take the full width of their column, without a max-width.
- **Case-study shell:** a sticky section band (title, hairline above and below), then a body. Content sits in a two-column split with a hairline between the columns (40/60; 60/40 for the closing section, 54/46 on short laptop screens). The inner padding is `clamp(20px, 4vw, 52px)`. Wide diagrams scroll inside their own frame on phones.
- **Breakpoints in use:** 640px (phone type steps, a tighter header), 767/768px (stacking cards lose their sticky stacking), 1100px (the hero and About stack), 1280px (the Work shelf turns on). Height queries at 800 / 760 / 700px tighten the shelf and the card stack.
- **Case-study breakpoints that stay** (`case-study.css`). Each one was tested against the set above. Moving it to the nearest of those widths changes the layout, so it keeps its own value:
  - **560px:** the hero meta and the step list go to one column.
  - **599 / 600px:** the breadcrumb in the section band hides, and the comparison table (`.pr-cmp-table`) turns into stacked rows.
  - **639px:** the four-up grid (`.pr-pr-grid`) goes to one column.
  - **900 / 901px:** the hero, the two-column splits, the Context and closing sections (the closing section's photo goes above its text), the activity and versus grids, and the round outcomes all stack.
  - **1023 / 1024px:** the round cards (`.pr-rnd`) and the four-up grid go side by side, and the photo rows go to one column below it.

  Two pairs sit one pixel apart: 599 next to the 600 query, and 639 next to the shared 640. They differ only at exactly 600px and 640px wide.

- **Large browser text (150% and 200%):** nothing is cut off at 320px or 390px. Grid columns use `minmax(0, 1fr)` and flex rows may wrap, so a column can shrink below its longest word; text in `main` takes `overflow-wrap: break-word`, so a word that cannot fit breaks instead of running off the screen. None of this changes the layout at the default text size. Below 600px a long section-band title may wrap. Diagram labels inside SVGs stop at their default size, so they stay inside the drawing; page zoom still scales them. Where a row must change shape only for enlarged text, use an `em` media query below any real phone width (`max-width: 15em` is 240px at the default size, 480px at 200%); `em` in media queries follows the browser's text setting.

**The Full-Bleed Rule.** Pages run edge to edge, with the fluid gutter as the only margin. A section never centres itself in a narrower box.

## Elevation & Depth

Flat by default. Depth comes from tonal steps (`bg` → `surface` → `surface-sunken`) and hairline borders. The sticky section bands sit on the page colour with a hairline, not a shadow.

### Shadow Vocabulary
Shadows are allowed **only where they show layering**, meaning one thing physically sits on top of another. They use one token, `--shadow-layer` (`tokens/effects.css`), apart from the one exception below, and every shadow takes one theme-aware colour, `--shadow-layer-color` (`tokens/colors.css`). Never write a raw shadow value.
- **Stacked work cards** (`--shadow-layer-up`, the same shadow cast upward, on each card after the first): a card slides over the one below.
- **The Sections button and its menu** (`.pr-fnav-btn`, `.pr-fnav-list` in `case-study.css`): they float over the page.

Nothing else gets a shadow: not the header, not cards, not thumbnails, not hover states.

**The one exception: printed matter resting on a surface.** `--shadow-contact`, a tight 1px contact shadow in the same `--shadow-layer-color`, not the lift of `--shadow-layer`, is kept for prints, paper or cut-outs shown lying flat on a surface. Nothing uses it at the moment: the Practising Parity "On the floor" images sit on plain mounts.

**Mockups are exempt.** Shadows inside an embedded product mockup (the Battery Planner iPad and its slider knob, the chat assistant's cards, input and language buttons) are the product's own UI and stay. So do outline-style inset shadows used as strokes (brick strokes, logo hairlines, keyboard bezels): they are borders, not shadows.

**The Layering-Only Rule.** A shadow has to answer "what is this on top of?" If nothing is underneath, use a hairline or a tonal step instead.

**The Flat Brick Rule.** Bricks and studs are drawn flat: outline circles and tonal round plates. The hero name cube is the only 3D transform, and it is a protected exception (see Intentional exceptions). Nothing else gets perspective, bevels or isometric shading.

## Shapes

- **Corners:** small and consistent. `s` (4px) for shelf spines, the open card, chips and media; `m` (8px) for stacking work cards. Pills (999px) for nav links. A circle for the theme icon button and the brick "stud" dot on work cards.
- **Borders:** 1px hairlines everywhere (`--hairline`). There are two thicker strokes: the 2px brick stroke on shelf spines and the 1.5px underline on text links.
- **Textures:** the stud grid (8px pitch, outline circles, `--stud-pattern`), the shelf's stud band, and diagonal stripes on missing-image placeholders.

## Components

### Work shelf (landing page, 1280px and up)
The signature component: a row of five book-like **brick spines**, driven by scroll, with exactly one open at a time.
- **Closed spine:** `--spine-w` wide (`clamp(96px, 8.5vw, 132px)`) on `--surface`, with a 2px stroke in that project's brick colour. The colours run green, blue, orange, yellow, pink for projects 01–05. Inside: a **large condensed number (01–05)** filling the spine, the title one word per line (line-height 1.3, `--tracking-card-title` 0.01em), the year in the label style, and a **neutral stud band** at the foot in the site's stud colour, never in the brick colour. The band fades out when the card opens, so the only studs on an open card are the picture's.
- **Open card:** the spine widens (flex-grow, 0.5s, `--ease-scene`) into the full project card, read top to bottom: number, a large title, a one-liner, the year, then at the foot theme chips, a "View project" text link, and the cover image bleeding to the stroke on the right. The body fades in about 40% of the way through the widening and fades out fast when the card closes.
- **"All projects" spine:** the same spine model, with a 1px `--border` stroke instead of a brick colour and an arrow in place of the number. It links to `work.html` and slides in at the end of the row when project 05 opens.
- **Missing cover:** a striped placeholder labelled "Image coming soon".
- Respects `prefers-reduced-motion` (no transitions).

### Stacking work cards (below 1280px)
The same five projects as cards that stick and stack while scrolling. Each card fully covers the previous one, at every window height. In landscape windows from 768px wide, the text sits on the left and the picture runs the card's full height on the right, as on the open shelf card; at 660px tall or less those cards scroll normally instead of sticking, so none covers text that hasn't been read. Each card has a hairline border in its brick colour, a strip with a brick dot and the project number, then the title, one-liner and year (the open shelf card's order), a condensed title, a one-liner, the theme chips under it, an arrow and a cover image. Below 768px the cards stop sticking and stack as a simple list with 16:10 images. The shelf markup is hidden whenever this layout is active, and the stack is the mobile view of the same content.

### Project hero (`.ch-hero` in `case-study.css`)
The project's number, name, intro and details on the left, its Work drawing on the right, on the page ground with no panel or photo. All five shelf projects use it (December 2026); Sales Innovation, which has no drawing, keeps `.pr-hero`.

- **Title:** Instrument Sans 700, condensed, in `--text-title` (`bone-200`, softer than body text on night so 165px letters don't glare), `clamp(3.25rem, min(8.6vw, 17.6svh), 11rem)`, letter-spacing 0.005em, line-height 0.94. About 165px on a 1920 screen.
- **Intro:** the landing hero's text style (`--type-lead`, 26px, 400, −0.015em), 22px below 1280 and 20px on phones.
- **Width and height:** the intro and details wrap to the width of the title's longest word. The hero fills the first screen, so the next section starts below it.
- **Details:** body size, line-height 1.65, 0.01em tracking, rows 14–28px apart. Items are spans with a wide-set muted dot (`<i>·</i>`) between them, and an item never splits over two lines. My role, Timeline, Context, Collaboration, in that order. "Collaboration" lists client and school together. A solo project says "Institution" instead.
- **A page sets** `--project` (its brick colour, used by the number and the drawing) and `data-mosaic` with `data-mosaic-shape="full"`.

### Stud-mosaic thumbnails (`components/brand/thumbMosaic.js`)
The Work section's cover pictures, in both the shelf and the stacking cards. All five projects have one.
- **Look:** the hero's own round plates (`makeTile` in `mosaic.js`) on the night ground in both themes, with faint background rings. Bone plus the project's brick colour, with two greys for support. No yellow light: lit areas are bone. In Practising Parity, blue belongs only to the voice that goes unheard; the building is bone, and the ministry's voice and the flag are grey. In Indic Keyboard, the bubbles and keys are dark grey and only the scripts are lit: yellow greetings, bone key letters. The typing dots are mid grey. In Crafting Conviviality, pink is only the wet paint, the brush tips and the pencil point; the tyre is dark grey, the hands bone, the loose tools mid grey.
- **Idea:** one main object or gesture and one human moment that carry the project's core idea, not its product.
- **Up to four drawings per project, chosen by the shape of the panel and not by the device:** `full` (99×124 studs), `narrow` (60×98), `tablet` (139×48), `phone` (73×46). The landing page no longer has a panel wide enough for `tablet`, so new projects don't need one. Powering Resilience has `full`, `narrow` and `phone`: the day side is a quarter-dome sky with the sun cut out of it, the night side is open dark with a crescent and stars. Practising Parity is the same building at every size, in two stud counts: `full`, and `small` (50×62) where the full one's studs would drop under 2.5px. Indic Keyboard is one phone (83×166, real phone proportions, in finer studs than the others so the keys can be small) with more or less empty room around it, and its lower half on phones. Its key letters are 5–6 studs wide, the smallest that still read. Crafting Conviviality uses the same finer studs (122×172), because the hands need them: `narrow` keeps one brush, the pencil and two tools, `phone` keeps no loose tools. No children are shown, only hands. The pitch is a whole number of device pixels (7px at 1920) and spare room is filled with more studs, so nothing is stretched.
- **Motion:** studs flip in once, from the centre, the first time the card comes into view, with the brick colour last (1.2s in all). Then they stay still. A drawing can give a tone its own `waves` origin, so Practising Parity's two ripples spread from their corners and slow to a stop. Under reduced motion the picture is simply there.
- **Use:** `<canvas class="thumb-mosaic" data-mosaic="…" role="img" aria-label="…">` inside the card's media box, which also takes `--mosaic`.

### Loader (landing page)
It plays on a first visit and on a reload, never when moving around the site: `html.no-loader`, set in the page's head, skips it after a click from another page or the browser's Back and Forward. The "A" on a project page returns to the homepage or All projects at the spot the visitor left (`lastList` / `returnTo` in sessionStorage; `case-study.js`).

The original behaviour, restyled with the current system. A faint flat stud wall fills the background (about 5% opacity) behind a typed "Hello" → "I am" greeting in **Fraunces italic** in the text colour. There is no progress bar. The loader then slides up off the screen (0.7s, `--ease-snap`) and the header fades in. The whole loader takes about 2.5s (the 1.6s clock the stud wall builds on, a short pause, the slide). Only "Loading" is announced to screen readers, not the typed words. Under reduced motion there is no loader: the page shows at once.

### Participant quote (`.pr-quote`, `case-study.css`)
**One style for every participant quote on every case study.** Only the size changes:
- `.pr-quote`: `cs-quote` (24 → 20px) in running sections, cards and the scorecard.
- `.pr-quote--feature`: `cs-statement` (44 → 28px), for a quote that is a page's featured figure on its own. Not used at the moment; the Practising Parity flyer quote uses the regular size.

Everything else is shared and fixed:
- `.pr-quote` never runs past `--pr-measure` (36rem). `.pr-quote-text`: Fraunces italic 400, line-height 1.3, in the text colour, start-aligned, `text-wrap: balance`.
- The credit sits directly under the quote, never pushed to the foot of a column.
- Quote marks are drawn, not typed: a pink serif “ hangs in the margin (so the words stay flush with the text around them) and a pink ” closes the quote. The parent needs a little left padding or gutter for the hanging mark.
- `.pr-quote-en`: the translation under the original, in roman Instrument Sans at `cs-body-s`, muted.
- An attribution by role, never by name, in a `<figcaption class="pr-cap">`.

```html
<figure class="pr-quote">            <!-- or put .pr-quote on the blockquote when there is no caption -->
  <blockquote>
    <p class="pr-quote-text" lang="nl">…</p>
    <p class="pr-quote-en">…</p>
  </blockquote>
  <figcaption class="pr-cap">Role, organisation</figcaption>
</figure>
```

A page may place a quote (grid row, padding, vertical centring) but never re-set its type.

### Pinned sideways rail (Practising Parity, "On the floor")
- **Desktop (1024px wide and 620px tall and up, motion not reduced):** the lead and the seven step cards pin under the section band (`top: 58px + 24px`), and scrolling down slides the cards sideways, one pixel across per pixel scrolled, before the page carries on. No counter, progress bar or scroll hint: readers scroll anyway. Left/Right arrow keys (with the rail focused) and sideways trackpad swipes move the page by one card.
- **Card:** a mount (`--surface`, hairline, image contained) whose height fills what the screen leaves (`--flp-img`), then the step number on its own line (label type in `--accent-text`), the title (`--cs-subhead`, 700), one short paragraph with two or so key phrases in `<b>` (600, `--pr-head`, never pink), and, for concept visuals, a label under the text: "Concept visual (Unsplash)" or "Concept visual – Generated with AI".
- **Fit:** the whole pinned block must fit the window at every size from 1024×640 up; on short screens the cards widen so the copy wraps less. Check a new step's copy length against 1280×720.
- **Below 1024px, very short windows, or reduced motion:** nothing pins; the cards stack.
- **Images:** 16:10 (step 07: 2000×1125), transparent background, no outer margin; the mount adds the padding. The largest image area is about 990×560 CSS px, so export at about 2000px wide.

### Subsection breadcrumb (site-wide default)
Every case study's sticky band title can read **SECTION / SUBSECTION** on one line: the section part unchanged, a faint 400 slash, and the subsection part at the same size, condensed width and uppercase, weight 500 in `--text-muted`. It crossfades (150ms, none under reduced motion), is hidden below 600px and is `aria-hidden`. A page with no named subsections (Crafting Conviviality, Sales Innovation) looks exactly as before.
- **The rule:** a section's opening content, everything before its first separator, never shows a breadcrumb. Only a named subsection (`data-sub="Name"`) that comes after a separator does, and it takes over when that separator reaches the bottom of the band. A section with no separator never shows one, and a `data-sub` in an opening is ignored.
- **The one separator:** `hr.pr-hr.pr-sub-rule` in `case-study.css`, a full-width line out through the body's gutters. Powering Resilience's `.pr-sec--top` blocks (a top border on a part of a section) also count, with the block's top edge as the trigger. No page keeps its own separator class.
- **Names come from the eyebrow they replace.** A subsection with a breadcrumb name loses that eyebrow; an opening eyebrow above a lead is removed without a name. Eyebrows that label a figure, list or data stay.

### Case-study building blocks (`case-study.css`)
The header, sticky section bands, the two-column split, leads, steps and rounds, photo rows, comparison tables, card groups (`.pr-vs`), outcome cards, the closing section (`.pr-sec--close`), next/previous project links, and the lightbox. Pages style only their own media and diagrams. They never re-set the shared layout, spacing or card sizes.

### Comparisons (`.pr-cmp-table`)
Two options compared on the same attributes are one table, never two boxes. Each label is set once, as a column header or row label. The argued-for column is emphasised (`.pr-cmp-em`): its header in `--accent-text` and its values in `--text`, the other column in `--pr-dim`. There are no icons in comparisons.
- **Desktop:** three columns (row label at about 0.7fr, min 120px, then the two values), with `--pr-line` hairlines between rows, none under the last. No boxes or backgrounds. Column headers use the label style; row labels are Instrument Sans 700 at `--cs-body`.
- **Phone (600px and below):** each attribute becomes a block: the row label, then one line per option, the short option name (label style, 96px) beside the value, the argued-for option first.
- **Markup:** a real `<table>` with explicit table roles, so screen readers read each value with its row label and column name.
- **In use:** Powering Resilience (Why not home batteries?) and Practising Parity (The mismatch). Crafting Conviviality's three photo cards (`.pr-vs`) describe three groups rather than compare options, so they stay cards.

### Text link
14px, weight 600, with a 1.5px pink underline, turning `--accent-text` on hover.
- **Touch targets:** at 640px and below, the logo, the header links, the Sections button, the previous/next links, the landing page's text links (See my work, See all work, Back to top), Practising Parity's source links, Everyday Allies' news clippings and Powering Resilience's day/night switch get an invisible hit area of at least 44px (an `::after`); how they look doesn't change. Where links are stacked with no gap (the Practising Parity sources), the area sits behind the links so a tap on a link's own text always reaches that link. The Battery Planner mockup keeps its own small buttons.
- **Arrows only where they carry direction:** ↗ for external links, ← / → for previous/next project links, and the All projects spine. Link labels otherwise carry none.

### Chips / tags
The label style (Instrument Sans 600, 11px, uppercase, 0.1em), muted, with a 1px hairline border, 4px corners and 4px × 8px padding. In inline tag lists they are separated by a pink `·`.

### Icons
Every icon on the site is a Pixelarticon (the free set, npm `pixelarticons`, MIT; licence in `licenses/pixelarticons-LICENSE.txt`), inline SVG with `fill="currentColor"` and `shape-rendering: crispEdges`. One shared rule, `svg.px` in `tokens/base.css` (loaded on every page), sets them at 24px; `.px--12` only for the stakeholder link arrows. The icons sit on a 24-unit grid, so any other size lands between pixels and blurs. Outside brick tiles they sit inline, with no circle or tinted background, or inside a diagram's existing shape at a fixed 24px (never a percentage of the shape). Every icon is a set icon used as drawn; no combination icons. The one exception is water, a drop drawn on the same grid in 2-unit strokes, because the set has none.
- **Brick tile (shared component):** `.pr-brick` with a `.pr-brick-studs` first child, in `case-study.css`. Used on the Powering Resilience stakeholder map, the Practising Parity channel scores and the Everyday Allies ecosystem map. A 48px tile, outlined (tile and both 12×6 studs) in a solid 2px line in the icon colour (`--pr-head`), so the tile line matches the icon's pixel weight, on the `--surface` fill, with the 24px icon centred. Pages add only their own placement; they never re-style the tile.
- **Powering Resilience:** water → drop (drawn), transport → `bus`, healthcare → `cross` (the outlined medical cross), finance → `euro`, communication → `cellular-signal-0`, backs up → `battery-full`. The stakeholder map's nodes are brick tiles.
- **Practising Parity:** the channel scores sit on brick tiles (Posters → `image`, People Partner → `users`, Voting station → `checkbox-on`, Quarterly session → `calendar-2`). The Implementation Plan tree keeps its circles (`reload`, `clock`, `file-text`), and the Legal & Ethical flow keeps its 44px squares (`pencil`, `check-double`, `scan-barcode`, `shapes`, `list-box`). The chatbot mockup keeps its own icons.
- **Everyday Allies:** the ecosystem map's channel nodes are brick tiles (Universities → `university`, Schools → `backpack`, Local hubs and public buildings → `building-community`, Corporates → `briefcase`); the vision film placeholder → `play`.
- **Indic Keyboard:** the video button (44px) and the centre flash use `play` / `pause`.
- **UI controls (every page):** theme toggle → `sun` / `moon`; Sections → `bulletlist` (the shared pill is 37px tall: 5.5px block padding around the 24px icon); lightbox close → `close`; the homepage email row → `copy` / `check` in a 24px box.
- **Exceptions:** mockups keep their own icons (the Battery Planner on Powering Resilience, the chatbot on Practising Parity). Diagram marks such as legend dots are drawings, not icons.

### Navigation
Logo left, the three links right, the last one's text on the page margin. Muted 15px links in pill hit-areas. On hover the link turns to the text colour on a `--border` tint. Phones show the same, with tighter links.

**Header behaviour: three on purpose.** The bar is the same everywhere (logo, nav, 68px), and those shared rules live once in `styles.css`. Each kind of page moves it differently and keeps only that behaviour in its own file:
- **Landing page:** fixed. It fades in when the loader finishes, and past the hero it slides away so the section label bar takes the top edge.
- **Case studies:** sits at the top with its hairline showing and scrolls away with the page, so the sticky section bands take the top edge (`case-study.css`).
- **Work page:** fixed, with the hairline appearing once the page scrolls.

### Favicon
The header logo as an icon: "A" in Instrument Sans 700, bone-100, with the full stop in pink-500 (#C92970), on a night-900 rounded square. `favicon.svg` (master), `favicon.ico` (16, 32, 48px) and `apple-touch-icon.png` (180px, square, no rounding) sit in the site root; every page links all three right after its `<title>`, with `../` from `projects/`.

### Footer
One line on the landing page and the work page: the credit in the reference style, and on the landing page a "Back to top" text link. Shared rules in `styles.css`; `.footer--ruled` adds the hairline above it on the landing page. Case studies end on their closing section and next/previous project links, with no footer.

## Do's and Don'ts

### Do:
- **Do** change a style once, in `tokens/` or the shared layer (`case-study.css`, or the landing page's shared rules), so every page inherits it. Never fix a style for one page.
- **Do** use only tokens for font size and colour, and run `node scripts/check-design.js` before shipping.
- **Do** set lead text with `.pr-lead` (`cs-lead`, 24px desktop, weight 400), with two or three bold phrases in pink at 600.
- **Do** set every participant quote with `.pr-quote` (original, then translation), changing only its size with `--feature`.
- **Do** set subheads with `.pr-subhead` (700, regular width), so they never read as a lead.
- **Do** set captions, sources, references and links in Instrument Sans at 13px, dimmed. Set short labels in the one label style; never add a second label face or tracking.
- **Do** keep bricks and studs flat: outline studs, brick strokes, tonal mosaic plates.
- **Do** blur every face in case-study photos before they go on the site, including adults and team members.

### Don't:
- **Don't** render LEGO as 3D (bevels, lit studs, isometric UI, perspective tilts), apart from the protected hero name cube.
- **Don't** add a shadow unless it shows one thing layered over another, and then only `--shadow-layer` (or `--shadow-contact` for printed matter resting on a surface).
- **Don't** give a hover effect to anything that can't be clicked. Step thumbnails, figures and cards that aren't links stay still under the pointer.
- **Don't** give a single page its own version of a shared component (quotes, cards, bands). Extend the shared one.
- **Don't** fill surfaces with brick colours, or use them for text.
- **Don't** use pink for data, background blocks or decoration. Don't introduce a second accent.
- **Don't** use AI-generated realistic images as case-study heroes.
- **Don't** colour text a reader needs with `--text-faint`. Use `--text-muted`.
- **Don't** ask for a font weight that isn't loaded (Instrument Sans 300, any Fraunces upright); the browser fakes or ignores it.
- **Don't** bring back a monospace face for labels or numbers. Tabular figures in Instrument Sans line numbers up.
- **Don't** go below 11px anywhere, including SVG diagram labels (scale them with `--svg-k`).
- **Don't** add a max-width or centring to a section, or narrow a figure inside its column.
- **Don't** replace a Work card's stud mosaic with a photo or render.

## Intentional exceptions

These are deliberate. Slop and pattern checks should not flag them.

- **Numbered project spines (01–05).** The large condensed numbers on the Work shelf spines are the shelf's identity, like the volume numbers on book spines. They are not decorative numbering.
- **Hero name cube: PROTECTED. DO NOT TOUCH.** The hero name rotates on a 3D cube (Ayan / Designer / Strategist / Innovator; `rotateX`, `preserve-3d` in `index.html`). It is a deliberate exception to "flat, not 3D". No command, audit, polish or redesign may change its markup, CSS, JS, font, size, motion or words unless Ayan explicitly asks for that specific change.
  - **Motion (as of December 2026):** five states, 0 Ayan → 1 Designer → 2 Strategist → 3 Innovator → 4 Ayan (the back). The hero pins for four 50vh steps, and one wheel gesture, swipe or key press (↓/↑, PageDown/PageUp, Space) moves exactly one state, with the same gesture model as the Work shelf (`createStepGestures` in `index.html`, shared by both), plus a stricter wheel rule for the hero only (`quietGap: 150`). Nothing during the 750ms lock can start a new wheel gesture. After it, a new gesture is a 150ms pause, a direction change, or a swipe rising out of a decayed tail: the tail has fallen to half its peak or less, then two rises in a row reach twice the recent floor and at least 6px above it. A momentum tail only falls and a mouse spin holds steady (whole notches never count as a rise), so one swipe or spin is one state, while a new swipe on top of a long tail still steps or releases, and the hero can't trap the page. The Work shelf uses the same rule with its own shorter lock (350ms). Both attach their gesture listeners only while live: the hero while its track is within 200px of the viewport, the shelf while it is the Work layout. The mosaic redraws only while its canvas is on screen and the tab is visible, and its clock pauses with it. Scroll position is the source of truth: a step jumps the page, and the cube then rolls there on its own clock (700ms, smoothstep); gestures are ignored until it lands. The mosaic changes with it. Down on state 4 and up on state 0 scroll normally, and nav and hash links jump straight past. Under reduced motion the face, line and mosaic swap instantly.
  - **Wider than 1440px (approved by Ayan, December 2026):** the name and the mosaic are sized from the window, in `@media (min-width: 1441px)` next to the hero rules in `index.html`. Nothing here applies at 1440px and below. To resize either one: px at 1920 / 19.2 = vw.
    - **Name:** `15.625vw` (300px at 1920), clamped to 236–560px, and never so large that AYAN comes within the gap guard (`clamp(142px, 7.4vw, 200px)`) of the portrait's shoulder or passes 0.42 × the hero's height on short windows. Letter spacing on `.hero-word` is `0.00333em` (+1px on AYAN at 300px; the other words keep the same proportion). The cube's perspective scales with it, `5.932 ×` the name size (1400px at 236px), so the cube turns the same at any size.
    - **Position:** 72px margins left and right (`--page-gutter`). The top of AYAN's letters sits on a line 23% down the mosaic's grid, just above the portrait's eyebrows. The space under the name is `0.24 ×` the name size; the body line and "See my work" keep their sizes (26px and 14px).
    - **Mosaic:** `44.27vw` (850px at 1920), at least 720px, and at most the hero's height minus 56px, so on short windows the hair stops just under the header. It stands on the hero's bottom edge. At these widths the canvas is drawn at about twice the screen's resolution, at the scale where a stud is a whole number of canvas pixels, so the grid is exactly the area's size (850px is 80 studs of 10.625px), not a step of 80px.
  - **Word alignment:** every word sits on the bottom of its face (`align-items: flex-end`), and the script nudges each one so its ink baseline plus its pink offset copy ends exactly where AYAN's does. The gap down to the body line is the same on all five states. Each word is also shifted sideways so its ink (not the pink offset) starts on the body line's left edge, allowing for the h1's perspective, which enlarges the face on show by P / (P − tz).
  - **Hero mosaic** (`components/brand/mosaic.js`): an 80×80 grid of round 1×1 plates (disc 0.49 × pitch, stud ring at the background ring's 0.3 × pitch), the dark-mode patch behind the portrait included. The grid is centred across `.hero-mosaic-area`, and its bottom row sits on the hero's bottom edge, in the stacked layout too. At 1440px and below a stud is a whole number of CSS pixels, so the grid steps in 80px; wider than that it is drawn at the area's exact size (see above). Strategist is a 4×4 patch of 16-stud squares, all at full strength with crisp edges; its squares are ink-700 and paper-300 in light mode, bone and ink-900 in dark mode (`PAL.darkBoard`), inside a one-stud frame (ink-500 in light mode, the darkArt mid tone in dark mode) so the board's edge reads against the background. The knight (0.70× the original, about 13.6 studs tall with its outline) fills most of one square. It is pink inside, and its own outermost ring of studs is ink-900 in light mode and the mid tone (#77726A) in dark mode, so it reads on both the black start square and the bone landing square; the ring is part of the shape, not studs added outside it. It is snapped to a stud sprite once and moved in whole-stud steps, so its studs never change while it moves. It hops an L leaving 2×2 pink dots, one every 4 studs; a one-stud pink ring just outside its landing square marks where it lands. The loader draws its own outline studs and doesn't share this tile.
  - **Body line:** one line per state, stacked in one grid cell so the box always holds the longest line at the current width and "See my work" never moves. The old line fades out and up (250ms) in the first half of the roll; the new one fades in from 8px below as the face lands. Screen readers get a visually hidden list of all five lines; the animated copy is `aria-hidden`.
- **Big Shoulders Display** for the hero name only, with its pink offset copy. It is the third font family, used in exactly one place, and it is part of the protected cube.
- **Embedded product mockups** (the Battery Planner, the chat assistant, the Indic Keyboard screens) keep their product's own type and colour, with an 11px floor. `check-design.js` skips them.
- **Indic Keyboard type hierarchy:** the detector's `flat-type-hierarchy` rule is ignored for `projects/indic-keyboard.html` (already in `.impeccable/config.json`).

## Open questions

1. **When the stacking cards are used.** The brief says the stacking cards are "reused on phones". In the code they are used below 1280px wide, so on tablets and small laptops too, and they lose their sticky stacking below 768px. Is that the intended split?
