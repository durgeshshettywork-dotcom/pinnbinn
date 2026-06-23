# RegularMarketSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/RegularMarketSection.tsx`
- **Interaction model:** static + autoplay video
- **Extraction:** original at 1470px.

## Layout
- section: `pt-8 pb-16 md:pt-12 md:pb-24`, bg **#e1e9fc** (rgb 225,233,252), height 548
- flex: `flex flex-col md:flex-row items-center` **justify-between gap-8 (32px)**
  - LEFT: `max-w-xl` (576px) text column (x132)
  - RIGHT: `relative` > `div.w-full max-w-[512px] md:max-w-[576px]` > **`<video> regular-market.mp4`** `w-full h-auto object-contain` (renders 576×461, NO clip-path). autoplay/loop/muted/playsinline. Asset `public/videos/regular-market.mp4`.

## Text column (exact)
- label "WHAT IS": 14px, weight 500, color **#1274eb** (rgb 18,116,235 — brighter blue, NOT blue-500), no tracking
- h2: single span `font-playfair italic` "Regular Market?", 40px, weight 500, lineHeight 40px, color **#101828**
- p: 16px, lineHeight 28px, color gray-600 (`lab(35.6337 -1.58697 -10.8425)`)
- buttons row:
  - "Explore Now": 16px, weight 500, white, padding **13px 24px**, bg **#3b82f6** (blue-500), radius **5px**
  - "Know More": 16px, weight 500, color gray-600, transparent (no border)

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| right column | empty `flex-1` | `regular-market.mp4` video |
| flex justify / gap | normal / 48-80px | space-between / 32px |
| h2 size/weight/lh | 48/400/48 | 40/500/40 |
| label color | blue-500 #3b82f6 | **#1274eb** |
| Explore Now pad/radius | px-7 py-2.5 / lg | 13px 24px / 5px |
| Know More color | gray-900 | gray-600 |

bg, h2 navy, p gray-600 already matched.
