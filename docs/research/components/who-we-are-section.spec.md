# WhoWeAreSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/WhoWeAreSection.tsx`
- **Interaction model:** static
- **Extraction:** original at 1470px.

## Layout (from original DOM walk)
- section: `pt-8 pb-16 md:pt-12 md:pb-24 bg-white`, imgN 0
- container: `container mx-auto px-4`
- flex: `flex flex-col md:flex-row items-center justify-center`, **gap 80px (gap-20)**
  - LEFT child: `relative flex-shrink-0` > `div.w-80 h-80 md:w-96 md:h-96` > **`<video>` `dog.mp4`** (autoplay/loop/muted/playsinline, `object-contain`, `clip-path: inset(0 0 12px)`). NOT empty — it's an autoplay AI video (lazy-loaded, which is why early scans showed it blank). Asset: `public/videos/dog.mp4`.
  - RIGHT child: `max-w-xl` (576px) text block

## Text block children (exact computed)
- **span "WHO WE ARE?"** (block): 14px, weight **500**, color **#eb301e**, lineHeight 14px, letterSpacing **normal** (no tracking), margin 0
- **h2 "What is ImBOT?"**: 40px, weight **500**, lineHeight **40px**, color **#101828** (navy), marginTop **8px**, marginBottom 0; font-display (Bricolage)
  - **em "ImBOT?"** (includes the "?"): italic, **Playfair Display**, weight 500, 40px
- **p**: 16px, weight 400, lineHeight **28px**, color `lab(35.6337 -1.58697 -10.8425)` = Tailwind `text-gray-600`, marginTop **24px**

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| left column | `flex-1` empty | fixed `w-96 h-96` empty square, `flex-shrink-0` |
| flex justify | normal | center |
| label tracking | 0.7px | normal (none) |
| label marginBottom | 8px | 0 (h2 has mt-2 instead) |
| h2 size | 48px | 40px |
| h2 weight | 400 | 500 |
| h2 lineHeight | 48px | 40px |
| h2 marginBottom | 24px | 0 (uses mt-2 / p mt-6) |
| p lineHeight | 26px | 28px |
| em "ImBOT" | "?" outside em | "ImBOT?" all italic |

Colors already matched (h2 navy, p gray-600, label red).

## Text (verbatim, 571 chars) — unchanged from current component.
