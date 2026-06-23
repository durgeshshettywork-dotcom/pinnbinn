# NewsBlogSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/NewsBlogSection.tsx` (client — dot slider state)
- **Interaction model:** click dots (5), default active = index 1 (2nd dot red)
- **Extraction:** original at 1470px.

## Layout
- section: `py-24`, bg **#0b4a9e** (rgb 11,74,158 — NOT #1a3caa)
- rounded card (`rounded-2xl overflow-hidden`) spanning the container: LEFT white panel (text) + RIGHT image panel.
- LEFT panel (white, padded):
  - label "NEWS/ BLOGS/ TIPS & TRICKS": **12px, weight 600**, red #eb301e
  - h2 "Get inspiration by *Collection!*": **36px, weight 700**, "Get inspiration by" font-display + "Collection!" Playfair italic; color #101828
  - byline "By ImBot April 1, 2024" (gray)
  - 5 dots: active (index 1) red #eb301e, inactive light (`lab(85.1 -0.6 -3.7)` ≈ light blue-gray)
- RIGHT panel: **`news.png`** (576×370), object-cover, fills the right half with rounded right corners.

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| section bg | #1a3caa | **#0b4a9e** |
| label | text-sm (14) / medium (500) | **12px / 600** |
| h2 | text-3xl/4xl (48) / normal (400) | **36px / 700** |
| image | (already news.png) | news.png ✓ |
