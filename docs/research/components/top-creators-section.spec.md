# TopCreatorsSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/TopCreatorsSection.tsx` (named export)
- **Interaction model:** manual horizontal drag-scroll (`overflow-x-auto`, NO auto-scroll — scrollLeft stays 0)
- **Extraction:** original at 1470px.

## Layout
- section: `py-24`, bg **#f5f0e8** (rgb 245,240,232 — warm cream, NOT #fff0eb peach)
- header centered: label "TOP CREATORS" (14px/500/red), h2 "Meet *Our Creators*" (**36px, weight 700**; "Meet" font-display, "Our Creators" Playfair italic), subtitle (16px gray-600)
- strip: `flex gap-6 (24px) overflow-x-auto`, 5 cards

## Card (345×148, rounded 16px, bg white) — HORIZONTAL
- `flex items-stretch`
- LEFT col (140px, `flex flex-col items-center justify-center`): avatar `w-20 h-20 rounded-full bg-#e8f0ff` (img object-cover) + username `text-sm text-gray-500 mt-3` (@rovinfain)
- RIGHT col (205px): `flex gap-1` row of two `w-20 h-20 rounded-md` work thumbs (img object-cover) + store label `font-playfair italic text-base mt-3` (red #eb301e for Featured Store / blue for Regular Market)

## Creators (5, all @rovinfain)
1 avatar 1472099645785, works[1618005182384,1579783902614] — Featured Store
2 avatar 1438761681033, works[1633356122544, **1614729939124=404→substitute 1502086223501**] — Regular Market
3 avatar 1500648767791, works[1620641788421,1605721911519] — Featured Store
4 avatar 1507003211169, works[1618172193763,1547891654] — Regular Market
5 avatar 1534528741775, works[1558618666,1611162617213] — Featured Store

## Diff vs CLONE (fixed)
| Property | Clone (wrong) | Original |
|---|---|---|
| section bg | #fff0eb peach | **#f5f0e8 cream** |
| h2 | 40/500 "Meet Our Creators" | **36/700, "Our Creators" Playfair italic** |
| card | w-72 (288), avatar 64, works 80×56 | **345×148, avatar-col + works-col, 80px avatar, 80×80 works** |
| store label | text-sm | **Playfair italic 16px** |
