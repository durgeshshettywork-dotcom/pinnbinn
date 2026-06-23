# Header Specification (re-extracted from live original, same-viewport numeric diff)

## Overview
- **Target file:** `src/components/Header.tsx`
- **Interaction model:** static, fixed at top (no scroll-state change). Mobile hamburger < md.
- **Extraction:** clone + original side-by-side at identical width (1470px), `getComputedStyle()` per skill.

## Computed Styles (exact values from getComputedStyle on ORIGINAL)

### Header root
- position: fixed; top:0 left:0 right:0; zIndex: 50
- padding: 8px 32px; height: 64px
- background: white @ 50%; backdropFilter: `blur(24px) saturate(1.5)`

### Content wrapper (MISSING in clone — must add)
- `mx-auto w-full max-w-[1590px]` caps + centers content on wide screens, then flex row `items-center justify-between`.

### Logo
- displayed **173×51** (height ≈ 51px, width auto). `logo.png` (384×114) shares the aspect ratio → `h-[51px] w-auto`.

### Nav links (`gap: 32px`)
- fontSize **14px**, fontWeight **500**
- inactive color **#8b8b8b** (rgb 139,139,139, gray)
- active ("Company") color **#101828** (navy), weight **500** — distinguished by COLOR only, not weight

### Buttons (both: fontSize 14px, weight 500, padding 8px 20px, borderRadius 6px)
- **Login:** transparent bg, color #101828, border `1px solid #101828`
- **Join Us:** bg **#101828**, color #fff, no border

### Brand dark color
- **#101828** (rgb 16,24,40) — the site's navy, NOT `#171717`. Used on active nav, Login, Join Us.

## Diff vs CLONE (all fixed in this segment)
| Property | Clone (wrong) | Original (target) |
|---|---|---|
| content max-width | none | `max-w-[1590px] mx-auto` |
| logo height | 32px | 51px |
| nav link size | 16px | 14px |
| nav link weight | 400 | 500 |
| nav inactive color | #171717 | #8b8b8b |
| active link | #171717, w600 | #101828, w500 |
| nav gap | 24px (gap-6) | 32px (gap-8) |
| button size | 16px | 14px |
| button padding | 8px 24px (px-6) | 8px 20px (px-5) |
| button radius | 5px | 6px (rounded-md) |
| dark color | #171717 | #101828 |

## States & Behaviors
- Nav link hover: gray → navy `#101828` (transition-colors 200ms).

## Text Content (verbatim)
- Nav: QRM · QFS · Company (active) · Contributors · Pricing · Help · More
- Buttons: Login · Join Us

## Responsive
- < md: nav + buttons hidden, hamburger shown; mobile menu mirrors the same link/button styles.
