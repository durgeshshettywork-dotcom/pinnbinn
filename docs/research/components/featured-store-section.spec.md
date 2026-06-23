# FeaturedStoreSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/FeaturedStoreSection.tsx`
- **Interaction model:** static + autoplay video
- **Extraction:** original at 1470px.

## Layout
- section: `pt-8 pb-16 md:pt-12 md:pb-24`, bg **#fff0eb** (rgb 255,240,235), height 548
- flex: `flex flex-col md:flex-row items-center` **justify-between gap-8 (32px)**
  - LEFT: **`max-w-md` (448px)** text column (x132) — narrower than RegularMarket's max-w-xl
  - RIGHT: `relative flex-shrink-0 flex-1` > `div.w-full max-w-[640px] md:max-w-[720px] mx-auto` > **`<video> featured-store.mp4`** `w-full h-auto object-contain`. autoplay/loop/muted/playsinline. Asset `public/videos/featured-store.mp4`.
  - **IMPORTANT:** the video file (1280×720) has **black side-bars baked in (207px / 16.17% each side)** + a "Veo" watermark in the right bar. Original crops them with `clip-path: inset(0px 120px 5px round 24px)`. We use a proportional **`inset(0px 16.6% 5px round 24px)`** (robust to render width; also crops the watermark). Caught by visual diff — numeric scan reported the box as a clean 16:9.

## Text column (exact)
- label "WHAT IS": 14px, weight 500, color **#eb301e** (red)
- h2: single span `font-playfair italic` "Featured Store?", 40px, weight 500, lineHeight 40, color #101828
- p: 16px, lineHeight 28, gray-600
- buttons:
  - "Explore Now": 16px, weight 500, white, padding **13px 24px**, bg **#eb301e** (red), radius **5px**
  - "Know More": 16px, weight 500, gray-600, transparent

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| right column | empty `flex-1` | `featured-store.mp4` video |
| flex justify / gap | normal / 48-80px | space-between / 32px |
| text col width | max-w-xl (576) | max-w-md (448) |
| h2 size/weight | 48/400 | 40/500 italic Playfair |
| Explore Now pad/radius | px-8 py-2.5 / lg | 13px 24px / 5px |
