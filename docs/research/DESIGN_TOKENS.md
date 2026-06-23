# Design Tokens — dev.pinnbinn.com/common

## Fonts

| Variable | Font | Usage |
|----------|------|-------|
| `--font-sans` / `--font-public-sans` | Public Sans | Body text, nav, labels, paragraphs |
| `--font-display` / `--font-bricolage` | Bricolage Grotesque | Headings (h1, h2, h3) |
| `--font-playfair` | Playfair Display | Italic subtitles, decorative italic headings |

### Typography Scale
- Body: 16px / 24px, weight 400, Public Sans
- Nav links: 16px, weight 400–500, Public Sans
- H1 (hero): 40px / 40px, weight 400, Bricolage Grotesque
- H2 (sections): 40px–48px, weight 400–500, Bricolage Grotesque
- H2 italic (sections): Playfair Display, italic
- Section labels (eyebrow): 14px, uppercase, tracking-wider, red or brand color, weight 500
- Paragraph: 16px / 26px, weight 400, Public Sans, color #6b7280

## Colors

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| Body text | `rgb(23, 23, 23)` | Primary text color |
| Brand red | `rgb(235, 48, 30)` | Primary CTA buttons, active nav, labels |
| Section blue bg | `rgb(225, 233, 252)` = `#e1e9fc` | Regular Market section background |
| Section peach bg | `rgb(255, 240, 235)` = `#fff0eb` | Featured Store / Top Creators background |
| Blue button | `rgb(59, 130, 246)` = `#3b82f6` | "Explore Now" blue button |
| Dark footer | `#111111` / near-black | Footer bottom background |
| Dark blue | `#1a3a8f` approx | News/Blog section background |
| Card bg light | `rgb(245, 245, 245)` approx | Creator card backgrounds |
| White | `#ffffff` | Default section backgrounds |
| Gray text | `rgb(107, 114, 128)` | Secondary/body text |
| Border | `rgb(229, 231, 235)` | Section dividers |

## Buttons

### Primary Red CTA
- Background: `rgb(235, 48, 30)`
- Text: white, 16px, font-medium
- Border-radius: 5px
- Padding: `10px 32px`
- Hover: `rgb(220, 38, 20)` (darker red)
- Transition: colors 500ms

### Blue CTA ("Explore Now")
- Background: `rgb(59, 130, 246)`
- Text: white, 16px
- Border-radius: 8px
- Padding: `10px 28px`

### Outline ("Login")
- Background: transparent / white
- Border: 1px solid `rgb(23, 23, 23)`
- Text: `rgb(23, 23, 23)`, 16px
- Border-radius: 5px
- Padding: `8px 24px`

### Dark solid ("Join Us")
- Background: `rgb(23, 23, 23)`
- Text: white
- Border-radius: 5px
- Padding: `8px 24px`

## Spacing Scale
Tailwind standard: 4px base unit
- Section vertical padding: `py-16` (64px) to `py-24` (96px)
- Container max-width: `container mx-auto px-4` (Tailwind default ~1280px)
- Section label margin-bottom: 8px
- Heading margin-bottom: 16px–24px

## Border Radii
- Buttons: 5px
- Cards: 12px–16px
- Gallery images: varies (circle, rounded-xl, hexagon via clip-path)
- Input fields: 8px

## Shadows
- Header: none (uses blur instead)
- Cards: subtle, `0 2px 8px rgba(0,0,0,0.08)`

## Header
- Position: fixed, full-width
- Height: 64px
- Background: `rgba(255,255,255,0.5)` + `backdrop-filter: blur(24px) saturate(1.5)`
- Padding: `8px 32px`
- Logo height: ~40px
