# TeamSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/TeamSection.tsx` (default export)
- **Interaction model:** static (decorative collage image)
- **Extraction:** original at 1470px.

## Layout (centered)
- section: `py-24` (96px 0), bg white, height 920
- label "TEAM": 14px, weight 500, red #eb301e, centered
- h2 "Grow and Thrive with Our Team": **40px, weight 700**, base **Playfair Display italic** ("Grow", "Thrive", "Our Team"), with "and"/"with" wrapped as **Public Sans normal weight 400**. color #101828.
- subtitle: "Join us and make a real impact. Together, we're building the future. Your next big opportunity starts here." — 16px, gray-600, lineHeight 24.
- image: **`team.png`** (downloaded, 968×841, aspect 1.15), rendered ~624 wide, centered (`flex justify-center`), `h-auto object-contain`. Asset `public/images/team.png`.

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| image | team-collage.png at max-w-3xl (768) | **team.png** at ~624 wide |
| h2 weight | 400 | **700** |
| h2 structure | Bricolage base + Playfair em for styled words | **Playfair italic base + Public Sans spans for and/with** |
| h2 size | text-4xl/5xl (48) | 40px |
