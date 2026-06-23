# Page Topology — dev.pinnbinn.com/common

## URL
https://dev.pinnbinn.com/common

## Overall Layout
- Single-column page, max-width with `container mx-auto px-4` inside sections
- Fixed header overlays all content (z-50)
- Body background: white (`#ffffff`)
- Scroll: standard browser scroll, no Lenis/smooth scroll detected

## Section Order (top → bottom)

| # | Name | Background | Height | Component File |
|---|------|-----------|--------|----------------|
| 0 | Header | white/50 + backdrop blur | 64px fixed | `Header.tsx` |
| 1 | Hero | white | 884px | `HeroSection.tsx` |
| 2 | Who We Are | white | ~528px | `WhoWeAreSection.tsx` |
| 3 | Regular Market | `#e1e9fc` (blue) | ~548px | `RegularMarketSection.tsx` |
| 4 | Categories | white | ~400px | `CategoriesSection.tsx` |
| 5 | Featured Store | `#fff0eb` (peach) | ~520px | `FeaturedStoreSection.tsx` |
| 6 | Collection | white | ~700px | `CollectionSection.tsx` |
| 7 | How It Works | white | ~580px | `HowItWorksSection.tsx` |
| 8 | Team Collage | white | ~700px | `TeamSection.tsx` |
| 9 | Top Creators | `#fff0eb` (peach) | ~500px | `TopCreatorsSection.tsx` |
| 10 | News/Blog | dark blue `#1a3a8f` | ~450px | `NewsBlogSection.tsx` |
| 11 | Join Team | white | ~600px | `JoinTeamSection.tsx` |
| 12 | Contact Us | white | ~500px | `ContactSection.tsx` |
| 13 | Footer Upper | white | ~200px | `FooterUpper.tsx` |
| 14 | Footer Bottom | dark `#111111` | ~350px | `FooterBottom.tsx` |

## Sticky/Fixed Elements
- Header: `position: fixed; top: 0; left: 0; right: 0; z-index: 50; background: rgba(255,255,255,0.5); backdrop-filter: blur(24px) saturate(1.5)`

## Z-Index Layers
- 50: Header
- 10: Section overlays
- 1: Normal content

## Notes
- Hero section has an animated marquee strip (infinite scroll left) with `hero_strip.png`
- Top Creators section has left/right arrow navigation (carousel)
- News/Blog section has dot indicators (slider)
- Team section has a floating bubble/collage of circular images
