# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two readers, equal weight.

A solution architect opens an article during a design review to compare options and leave with a decision. An engineer opens the same article during implementation to find practical notes and failure modes.

## Product Purpose

Solution Architecture References (SA References) is a curated library of system-design practice: patterns, principles, trade-offs, and implementation guidance. It exists so those two readers can look up a problem, compare options in one place, and leave with a decision or an implementation caution. Success is that lookup, not an account, a course, or a product funnel.

## Positioning

Every pattern article uses the same twelve-section decision contract, including when not to use the pattern and how it fails. A blog, a vendor doc, or a course cannot truthfully claim that one scan order across the library.

## Operating Context

Readers search or browse by category, then read one article. Pattern articles are the working surface. Decision guides cover common forks. Templates (ADR, RFC, runbook, and others) are documents to take away. Diagrams and the glossary sit with those guides.

The site is published as static files, including on GitHub Pages. Category editorial work does not rewrite decision guides, templates, diagrams, or the glossary.

## Capabilities and Constraints

The library is plain static HTML, CSS, and JavaScript. There is no build step. Open `index.html` or serve the folder with any static file server.

Pattern articles share twelve sections in this order: what it is, why it exists, when to use, when not to use, typical architecture, pros and cons, implementation notes, common failure modes, decision checklist, example use cases, related patterns, further reading. What it is leads with a plain-language definition. When to use and when not to use are lists. Implementation notes stay practical.

Writing is English and technical. Fictional company names stay out of the article until Example use cases. Short generic illustrations are fine earlier. Named illustrative scenarios in that section are labeled as illustrations. Case studies name real, documented public systems only.

The site is a reference library. It does not add accounts, login, or a product brand around the articles.

Confirmed capabilities already on the site: category browse, article search, a table of contents, light and dark theme, reading progress, Mermaid diagrams with a text fallback, and interactive demos on the architecture-styles articles.

Undecided: no accessibility standard has been chosen. No contributor process beyond the public GitHub repository was confirmed. The footer calls the library community-maintained.

## Brand Commitments

The public name is Solution Architecture References. The nav mark is SA References. The voice is plain technical English.

## Evidence on Hand

The library itself: category articles, decision guides, templates, the diagram library, and the glossary. The article contract is `docs/TEMPLATE.md`. There are no testimonials, pricing pages, or press quotes to reuse. Do not invent them.

## Product Principles

- The architect and the engineer read the same article. The decision and the failure modes stay together.
- Every pattern article scans in the same order, so a comparison does not depend on which topic you opened.
- Teaching stays generic until Example use cases.
- The library stays a reference. No accounts and no product shell around the articles.
- Ship as static HTML that can be opened locally or hosted as files.
