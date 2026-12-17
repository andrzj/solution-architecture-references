---
name: Solution Architecture References
description: A reference desk for system-design decisions.
colors:
  signal-blue: "#1d4ed8"
  signal-fill: "#3b82f6"
  signal-deep: "#1e40af"
  signal-wash: "#eff6ff"
  signal-tint: "#dbeafe"
  signal-ink: "#1e3a8a"
  index-violet: "#8b5cf6"
  index-wash: "#f5f3ff"
  index-ink: "#5b21b6"
  paper: "#f8fafc"
  paper-band: "#f1f5f9"
  surface: "#ffffff"
  ink: "#1e293b"
  ink-muted: "#334155"
  ink-faint: "#475569"
  hairline: "#e2e8f0"
  hairline-strong: "#cbd5e1"
  clear-green: "#22c55e"
  clear-ink: "#166534"
  caution-amber: "#f59e0b"
  stop-red: "#ef4444"
  stop-ink: "#991b1b"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "3.125rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
  code:
    fontFamily: "SF Mono, Fira Code, Cascadia Code, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  "2xl": "1.5rem"
  full: "9999px"
spacing:
  "1": "0.5rem"
  "2": "1rem"
  "3": "1.5rem"
  "4": "2rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0.45rem 0.75rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-deep}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: "44px"
  button-quiet:
    backgroundColor: "{colors.paper-band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.45rem 0.75rem"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "44px"
  search-field:
    backgroundColor: "{colors.paper-band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem 0.5rem 2.5rem"
    height: "44px"
  search-field-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "44px"
  badge-signal:
    backgroundColor: "{colors.signal-tint}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.full}"
    padding: "0.2rem 0.625rem"
  category-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1.25rem"
  icon-button:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    width: "44px"
    height: "44px"
  icon-button-hover:
    backgroundColor: "{colors.paper-band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    width: "44px"
    height: "44px"
---

# Design System: Solution Architecture References

## Overview

**Creative North Star: "The Reference Desk"**

SA References is a desk you open to look something up and close when the decision is made. The page is paper and a white reading surface, the type is a plain system sans, and the only decoration that earns its place is the mark that tells you where you are. Color indexes the library. It does not sell it.

The same scan order on every pattern article is the visual contract: a reader who knows one article knows the next. Search sits in the header, the category list stays in a quiet rail, and the article keeps a 68-character measure. Light is the default. Dark is the same desk with the lamp off, remapping the same roles rather than introducing a second palette.

What this is not: a product shell, a course landing, or a marketing page. There is no account chrome, no hero statistic, and no second display typeface. The radial wash behind the library title and the two-stop gradient on the SA mark are the only gradients.

**Key Characteristics:**

- Paper ground (#f8fafc) with a white surface for cards and articles
- Signal Blue for links, focus, and the current place; Index Violet for the architecture accent
- Cards sit flat until hover or focus, then take one soft lift
- Article prose holds a 68ch measure
- Category color is an 8px dot, not a card fill

## Colors

A cool paper palette. Signal Blue does the wayfinding. Index Violet marks the architecture shelf. Status colors appear only on decision marks.

### Primary

- **Signal Blue** (#1d4ed8): Links, the keyboard focus ring, the search caret, and the start of the SA mark. This is the color of "you can go here."
- **Signal Fill** (#3b82f6): The active rail bar, the category-dot fallback, and the primary diagram accent.
- **Signal Deep** (#1e40af): Hover for links and for the primary demo control.
- **Signal Wash** (#eff6ff): The library title wash, blockquotes, and the active rail background.
- **Signal Tint** (#dbeafe): Badge fill and text selection.
- **Signal Ink** (#1e3a8a): Text on Signal badges and the active contents link in the light theme.

### Secondary

- **Index Violet** (#8b5cf6): The architecture-styles accent, pressed demo borders, and the second voice of the palette.
- **Index Wash** (#f5f3ff): The pressed demo control background.
- **Index Ink** (#5b21b6): Inline code in the light theme, and the accent badge.

### Neutral

- **Paper** (#f8fafc): The page background.
- **Paper Band** (#f1f5f9): The search field, quiet controls, table headers, and inline code chips.
- **Surface** (#ffffff): Cards, the header sheet, panels, and diagram canvases.
- **Ink** (#1e293b): Headings and the body element.
- **Ink Muted** (#334155): Descriptions, article prose, and the resting rail.
- **Ink Faint** (#475569): Meta lines, placeholders, and section labels.
- **Hairline** (#e2e8f0): The default border and divider.
- **Hairline Strong** (#cbd5e1): Hovered card borders and quiet control outlines.
- **Clear Green** (#22c55e): Pros, success callouts, and the success badge.
- **Clear Ink** (#166534): The rule under When to use, and that contents link. It is dark enough to read as text.
- **Caution Amber** (#f59e0b): Warning callouts and the warning badge.
- **Stop Red** (#ef4444): Cons, danger callouts, and the danger badge.
- **Stop Ink** (#991b1b): The rule under When not to use and Common failure modes, and those contents links.

The dark theme remaps those roles: Paper #0b1120, Paper Band #0f172a, Surface #1e293b, Ink #e2e8f0, Ink Muted #cbd5e1, Ink Faint #94a3b8, Hairline #334155, Hairline Strong #475569, Signal Fill #60a5fa, Signal Blue links #93c5fd, Signal Deep #bfdbfe, Signal Wash #172033, Signal Tint #1e3a5f, Index Violet #a78bfa, Index Wash #1e1b4b, Clear Green #4ade80, Caution Amber #fbbf24, Stop Red #f87171. Clear Ink and Stop Ink use those same dark greens and reds (#4ade80 and #f87171). Inline code becomes #c4b5fd. Active rail and contents text becomes #bfdbfe.

Category dots, set on each card with its own color: Foundations #3b82f6, Architecture Styles #8b5cf6, Distributed #6366f1, Communication #0ea5e9, Reliability #f59e0b, Scalability #06b6d4, API #10b981, Integration #f97316, Data #f59e0b, Search #ec4899, Security #ef4444, Observability #8b5cf6, Deployment #84cc16, Cloud #0ea5e9, Platform #10b981, AI/ML #f43f5e, Antipatterns #f97316, Decisions #64748b.

### Named Rules

**The Index Dot Rule.** A category color is an 8px circle before the title. The card face stays Surface.

**The One Blue Rule.** Ordinary links, focus, and the current location use Signal Blue. Index Violet does not replace it.

**The Decision Color Rule.** When to use carries Clear Ink. When not to use and common failure modes carry Stop Ink. The decision checklist carries Signal Blue. The heading words stay Ink. A 2px rule under the heading, and the contents link, carry the color.

## Typography

**Body font:** -apple-system, BlinkMacSystemFont, Inter, Segoe UI, system-ui, sans-serif. A neutral reading face, with no display cut.

**Label-mono:** SF Mono, Fira Code, Cascadia Code, Consolas, monospace. Inline code, diagram source, and the demo log.

### Hierarchy

- **Display** (800, up to 3.125rem, line-height 1.1, tracking -0.04em): The library title only. It scales from 1.75rem.
- **Headline** (800, up to 2.5rem, line-height 1.2, tracking -0.03em): The article title and the base page heading. The article title scales from 1.75rem.
- **Title** (700, 1.5rem, line-height 1.3, tracking -0.02em): Article and library section headings. A hairline sits under an article heading, and the four decision headings use a 2px semantic rule instead. A plain h2 outside those scopes stays at 1.875rem.
- **Body** (400, 1rem, line-height 1.7): The page default. Article paragraphs loosen to 1.75 and use Ink Muted inside 68ch. Card descriptions step down to 0.875rem / 1.55.
- **Label** (700, 0.7rem, tracking 0.1em, uppercase): Rail headings. Contents and related-panel labels use the same treatment at 0.75rem.

## Layout

The library is a sticky header (60px) over a rail (260px) and a reading column. The site stops at 1400px. The article column stops at 860px, and its prose stops at 68ch. An article is a reading column plus a 260px contents rail, with a gap of clamp(1.5rem, 3vw, 3rem).

Category cards use tracks of at least 17rem. Article cards use tracks of at least 17.5rem. Both grids gap at 1rem. The main column pads 2.5rem 2.5rem 4rem. The centered container pads 1.5rem on the sides. Repeated steps under that are 0.5rem, 1rem, 1.5rem, and 2rem, with 1.25rem as the card inset.

At 1200px the four-step intro becomes two columns. At 1100px the contents rail leaves the side and sits above the article. At 900px the category rail becomes a drawer, min(280px, 90vw), and the main padding drops to 1.5rem 1.25rem 3rem. At 640px the header wraps, search takes the full row, and the header height becomes 7rem so in-page anchors clear it.

## Elevation & Depth

Depth is tonal first. Paper, Paper Band, and Surface do most of the separation. A clickable card has no shadow at rest. The pointer, or keyboard focus, brings one soft lift. An article card also rises 1px. That rise is the only translation.

**Shadow Vocabulary**

- **Resting hairline** (none): Cards, callouts, and the contents panel. A 1px hairline is the edge.
- **Soft lift** (`0 4px 12px -1px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)`): Hover and focus on category cards, article cards, and previous/next links. Diagram frames and architecture demos also hold this shadow at rest, because they are figures rather than controls.
- **Overlay** (`0 10px 28px -3px rgba(15, 23, 42, 0.1), 0 4px 10px -2px rgba(15, 23, 42, 0.05)`): The search results panel and the open mobile drawer.
- **Contact** (`0 1px 2px 0 rgba(15, 23, 42, 0.04)`): The small shadow token. It is not the card treatment.

The header is a frosted surface, rgba(255, 255, 255, 0.9) with a 12px blur, and a hairline along the bottom. In the dark theme the frost is rgba(30, 41, 59, 0.92), and the three shadows switch to black at 0.3, 0.35, and 0.4.

### Named Rules

**The Lift on Arrival Rule.** A card is flat until the pointer or focus arrives. Then it takes the soft lift. Only the article card translates, and only by 1px. Reduced motion removes that translation.

## Shapes

Corners follow the job. Code chips use 0.375rem. Controls, the SA mark, and the skip link use 0.5rem. Cards, callouts, panels, and the search results use 0.75rem. Diagram frames use 1rem. Search and badges are pills (9999px).

Borders are a 1px hairline. The active rail item adds a 3px Signal Fill bar on the left, with a 2px radius on the outer corners. A blockquote keeps a square left edge and a 0.5rem radius on the right, with a 3px Signal Fill rule. The SA mark is 32px, with a 0.5rem radius and a 135deg gradient from Signal Blue (#1d4ed8) to #6d28d9.

## Components

### Instruction band

The "How to use this library" block is the one washed region on the home page. Signal Wash fill, Signal Tint border, 0.75rem radius, and the existing ink for the four steps. It is the same recipe as an info callout, used once, so the catalog below stays paper and white cards.

### Decision heading

Four article headings keep Ink type and replace the hairline with a 2px rule. When to use uses Clear Ink. When not to use and Common failure modes use Stop Ink. The decision checklist uses Signal Blue. The matching contents links use the same colors until that section is the current one, when the link returns to Signal Ink. Reading progress is Signal Blue alone.

### Search

A pill field in the header. Paper Band fill, hairline border, 44px tall, 0.875rem type, with the icon inset 2.5rem from the left. Focus turns the fill to Surface and sets the border and a 2px ring to Signal Blue, offset 2px. The results panel is a Surface sheet with the overlay shadow, a 0.75rem radius, and a Signal Wash row on hover or focus.

### Icon button

The theme control and the menu button are 44px squares with 0.5rem corners and no border. Ink Muted at rest, Paper Band and Ink on hover. The menu icon is three 18 by 2px bars.

### Sidebar link

A full-width row, 0.875rem, Ink Muted, padded 0.4rem 1.25rem, with square corners. Hover and focus use Paper Band and Ink. The active row is Signal Wash, Signal Ink, weight 600, plus the 3px bar. In the drawer, the row grows to a 44px minimum.

### Category card

Surface, hairline, 0.75rem radius, 1.25rem padding, stacked on a 0.75rem gap. The title is 1.05rem at weight 700, with the index dot. The description is 0.875rem Ink Muted. Hover and focus add the soft lift and recolor the border to that card's category color. The card does not move.

### Article card

The same face as a category card. Hover adds the soft lift, a 1px rise, and a Hairline Strong border. The title turns Signal Blue. A trailing arrow moves 3px and takes Signal Fill.

### Badge

A pill, 0.7rem at weight 600, tracking 0.04em, padded 0.2rem 0.625rem. Signal, violet, muted, clear, caution, and stop each pair a pale fill with a darker ink. The signal and muted badges also keep a 0.5px border.

### Callout

A row with a 0.75rem radius, 1.125rem 1.25rem padding, and a 0.875rem gap. Info uses Signal Wash. Success, warning, and danger mix 10% of the status color into the fill and 25% into the border. The label is 0.875rem at weight 700. The body is the same size at 85% opacity.

### Checklist

A borderless list. Hairlines separate the rows. The row is 0.9rem Ink. The checkbox is 1.15rem with a Signal Blue accent, and the label wraps beside it.

### Contents

A Surface panel with a hairline, a 0.75rem radius, and 1.125rem padding. The label uses the uppercase label treatment at 0.75rem. Links are 0.825rem with a 0.375rem radius, and the current link is Signal Wash with Signal Ink. Below 1100px the panel becomes a 44px disclosure.

### Demo control

The signature control, on architecture-style articles. Quiet buttons are Paper Band with a Hairline Strong border, a 0.5rem radius, 0.875rem type at weight 600, and at least 44px tall. The first action is solid Signal Blue with white type, and it deepens to Signal Deep on hover and when pressed. A pressed toggle takes Index Wash, an Index Violet border, and an underline. Reset is an underlined text button with no border. Focus uses a 2px Index Violet ring, offset 2px.

### Diagram frame

A figure, not a control. It has a 1rem radius, a hairline, the soft lift at rest, and a gradient from Surface through Paper Band to Signal Wash. The source is mono at 0.78rem. The text fallback is a disclosure on a dashed hairline.

## Do's and Don'ts

### Do:

- **Do** set links and the default focus ring in Signal Blue (#1d4ed8), 2px solid, with a 3px offset.
- **Do** keep article prose at 1rem with a 1.75 line-height inside 68ch, on Paper or Surface.
- **Do** leave cards flat, and apply the soft lift only on hover or focus.
- **Do** keep category color to the 8px index dot and the hover border.
- **Do** keep search, the theme control, the menu button, drawer links, and demo controls at least 44px.
- **Do** drop the article-card translation when the reader prefers reduced motion.
- **Do** mark When to use, When not to use, Common failure modes, and the decision checklist with Clear Ink, Stop Ink, or Signal Blue.

### Don't:

- **Don't** fill a category or article card with its category color.
- **Don't** use Index Violet (#8b5cf6) for ordinary links or the default focus ring.
- **Don't** rest a clickable card on a shadow. The soft lift is the hover state.
- **Don't** add a second display typeface, a hero statistic, or account chrome around an article.
- **Don't** put the overlay shadow on a resting card. It belongs to the search panel and the open drawer.
- **Don't** color the other article headings, and don't run Index Violet through the reading progress.
