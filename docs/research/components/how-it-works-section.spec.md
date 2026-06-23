# HowItWorksSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/HowItWorksSection.tsx` (default export)
- **Interaction model:** static + autoplay video
- **Extraction:** original at 1470px.

## Layout
- section: `pt-? / py` `pt-8 pb-16 md:pt-12 md:pb-24`... actually padding 48px 0 96px → `pt-12 pb-24` equiv; bg white. height 548.
- flex: `flex flex-col md:flex-row items-center` **justify-between gap-8 (32px)**
  - LEFT: `max-w-md` (448px) text column
  - RIGHT: `relative flex-shrink-0 flex-1` > `div.w-full max-w-[640px] md:max-w-[720px] mx-auto` > **`<video> how-it-works.mp4`** `w-full h-auto object-contain` (square 719×719, **NO clip-path** — white bg blends). autoplay/loop/muted/playsinline.

## Text column
- label "HOW IT WORKS": 14px, weight 500, color #eb301e (red)
- h2 "How both are different?": 40px, weight 500, "How both are " normal + em "**different?**" Playfair italic; color #101828
- 2 paragraphs, 16px, lineHeight 28, gray-600:
  - P1: "Immerse yourself in the boundless realm of Imbot1010, where human ingenuity converges with AI brilliance. Your journey with us is a continuous exploration of design without limits. Join the revolution. Your canvas awaits, and the future of creativity is in your hands."
  - P2: "Welcome to Imbot1010 – where the extraordinary is just the beginning. Your journey with us is a continuous exploration of design without limits. Join the revolution. Your canvas awaits, and the future of creativity is in your hands. Welcome to Imbot1010 – where the extraordinary is just the beginning."

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| right side | gradient panel + comparison card | `how-it-works.mp4` video |
| layout | items-start gap-12/20 | items-center justify-between gap-8 |
| text content | mock comparison | label + h2 + 2 real paragraphs |
