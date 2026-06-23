# CollectionSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/CollectionSection.tsx`
- **Interaction model:** static (hover reveals 3-dot menu)
- **Extraction:** original at 1470px.

## Layout
- Header row: label "COLLECTION" (red) + h2 "Get inspiration by *Collection!*" (Collection! = Playfair italic) + "View All" outline button.
- grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6` (24px), **4 cards** (294px each).

## Card (294×370)
- `group cursor-pointer`
- composite image area: `w-full overflow-hidden bg-white` **294×302**, **`clip-path: url(#collectionCardClip)`** (same squircle path as #categoryCardClip), **NO shadow, NO border-radius**.
  - inner: `flex flex-col h-full w-full gap-[0.5px]`
    - row 1: `flex-1 overflow-hidden` (294×151) → 1 image `w-full h-full object-cover`
    - row 2: `flex-1 flex gap-[0.5px]` (294×151) → 2 images side by side (each `w-1/2 h-full object-cover`)
  - = **3 images, 50/50 vertical split** (1 top full-width + 2 bottom half-width)
- footer row: `flex items-center justify-between mt-4 px-1` → crown icon + title (left), 3-dot menu (right, opacity-0 group-hover:opacity-100)
- count: `<p class="text-sm text-gray-500 px-1 mt-1">{count} Resources`

## Cards (title → 3 image ids)
1. Mothers Day → 1589571894960, 1544005313, 1531983412531
2. Independence Day India → 1532375810709, 1524492412937, 1587474260584
3. Mothers Day → 1518709766631, 1515488042361, 1489824904134
4. Characters → 1506794778202, 1534528741775, 1507003211169
(all 107 Resources)

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| composite shape | `rounded-xl` | `clip-path: url(#collectionCardClip)` (squircle) |
| vertical split | 60/40 (flex-[3]/flex-[2]) | **50/50 (flex-1/flex-1)** |
| composite height | h-[300px] | 302px |
