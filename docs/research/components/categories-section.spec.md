# CategoriesSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/CategoriesSection.tsx`
- **Interaction model:** **auto-scrolling left (JS `scrollLeft` via requestAnimationFrame)** + manual scroll (`overflow-x-auto`). Pauses when tab hidden (rAF throttles). Strip is **full-bleed** (full viewport width, directly in `relative w-full`, NOT inside the centered container). Heading stays centered in container.
- **Extraction:** original at 1470px.

## Heading
- "Download unlimited Free content Everyday on Regular Market"
- **font: Public Sans** (NOT Bricolage/display), 30px, weight 400, lineHeight 36px, centered
- "Regular Market" = `<em>` **italic, Public Sans** (NOT Playfair — inherits body font, just italic)

## Strip
- `flex gap-6 md:gap-8 (32px desktop) overflow-x-auto` scrollbar hidden, py-2
- **40 cards = 20 unique ×2** (duplicated for length)

## Card (228×209) — rounded via SVG clip-path + drop-shadow (NOT border-radius)
- outer: `flex-shrink-0 flex flex-col items-center`
- image wrapper: `w-[200px] h-[151px] md:w-[228px] md:h-[172px]` with **`filter: drop-shadow(0 1px 2px rgba(0,0,0,0.04)) drop-shadow(0 10px 18px rgba(0,0,0,0.18))`**
  - inner: `overflow-hidden bg-gray-100` with **`clip-path: url(#categoryCardClip)`** (SVG clipPath, objectBoundingBox squircle path — defined once in the section)
    - img: `w-full h-full object-cover`
- label: `<span class="mt-4 text-[15px] text-center">` color **#364153**, weight 400, marginTop 16px
- NOTE: border-radius is 0 on every element — the rounded shape is the SVG clip-path; the shadow is a double drop-shadow filter. (Caught by visual diff after numeric scan reported radius 0.)

## 20 cards (label → image id, in order)
1 Mothers Day → photo-1589571894960-20bbe2828d0a
2 Space → photo-1451187580459-43490279c0fa
3 Animal → photo-1474511320723-9a56873571b7 (**404 — broken on original too; render gray box**)
4 Modern Human → photo-1507003211169-0a1dd7228f2d
5 Cars → photo-1583121274602-3e2820c69888
6 Flowers → photo-1490750967868-88aa4486c946
7 Nature → photo-1441974231531-c6227db76b6e
8 Abstract → photo-1567095761054-7a02e69e5c43
9 Portrait → photo-1544005313-94ddf0286df2
10 Architecture → photo-1487958449943-2429e8be8625
11 Food → photo-1504674900247-0877df9cc836
12 Travel → photo-1488085061387-422e29b40080
13 Fashion → photo-1483985988355-763728e1935b
14 Technology → photo-1518770660439-4636190af475
15 Sports → photo-1461896836934-ffe607ba8211
16 Music → photo-1511671782779-c97d3d27a1d4
17 Ocean → photo-1505118380757-91f5f5632de0
18 Mountains → photo-1464822759023-fed622ff2c3b
19 Festivals → photo-1533174072545-7a4b6ad7a6c3
20 Vintage → photo-1502086223501-7ea6ecd79368

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| card labels | none | category name span (mt-4, 15px, #364153, centered) |
| image radius | rounded-2xl (18px) | 0 (square) |
| heading font | Bricolage | Public Sans |
| em font | Playfair italic | Public Sans italic |
