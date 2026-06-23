# HeroSection Specification (re-extracted, same-viewport diff)

## Overview
- **Target file:** `src/components/HeroSection.tsx` (+ `src/app/globals.css` `.marquee`)
- **Interaction model:** time-driven (CSS marquee, infinite horizontal scroll)
- **Extraction:** original at 1470px, images loaded.

## Text block
- H1 "Beyond Imagination" — font-display, ~40px.
- P subtitle — Playfair italic, semibold, ~40px, **wrapped in quotes**: `"AI-Infused Images for the Modern Creator."`
- CTA: red `#eb301e` "Start Exploring" button, rounded ~5px.

## Marquee strip — THE FIX
Numeric facts from the ORIGINAL (`.marquee` + strip imgs):
- **Strip image:** `hero_strip.png`, natural **1597×387**, renders **1792×434** → width = `112rem` (1792px), height = **AUTO (434px)**, top-aligned. `object-cover` present but height auto so it does NOT crop.
- **Copies:** 8 imgs.
- **Per-copy wrapper:** `relative h-[1280px] w-[112rem] mx-4 shrink-0 rounded-xl overflow-hidden` (margin 16px each side, radius 12px). Wrapper 1280 tall but img only 434 → rest empty.
- **Clip container:** `overflow-hidden max-h-[500px]`, height 500. Shows top 500px → 434px image + ~66px empty below.
- **marquee element:** `display:flex; align-items:flex-start`; `animation: marquee-scroll 5s linear infinite`.
- **Keyframes:** `@keyframes marquee-scroll { 0% { transform: translate(0); } 100% { transform: translate(-50%); } }`

## Diff vs CLONE (the bug)
| Property | Clone (wrong) | Original (target) |
|---|---|---|
| strip img sizing | `fill` + `object-cover` into 1792×**1280** (zoom 3.3×) | width `112rem`, **height auto (434px)**, top-aligned |
| animation | `marquee` **30s** | `marquee-scroll` **5s** linear |

## Fix
- `HeroSection.tsx`: per-copy wrapper stays `relative h-[1280px] w-[112rem] mx-4 shrink-0 rounded-xl overflow-hidden`; the img becomes a plain `<img className="w-full h-auto block">` (no `fill`, no object-cover). 8 copies. Clip stays `max-h-[500px]`.
- `globals.css`: `.marquee` animation duration **5s** (from 30s); keep `translateX(-50%)`.

## States
- Hover: keep `.marquee:hover { animation-play-state: paused }` (already present).
