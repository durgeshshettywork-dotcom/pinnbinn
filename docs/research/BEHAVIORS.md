# Behaviors — dev.pinnbinn.com/common

## Interaction Sweep Results

### Header
- **Scroll behavior**: Header is always visible (fixed), no scroll-triggered style change detected
- **Interaction model**: Static (always visible, no state change)
- **Background**: Semi-transparent white with backdrop blur at all scroll positions

### Hero Section
- **Marquee strip**: Animated horizontal scroll (CSS `animation: marquee 30s linear infinite`)
  - Contains 8 copies of `hero_strip.png` (1792×1280 image, wide composite strip)
  - Marquee container: `w-full overflow-hidden max-h-[500px]`
  - The strip images are placed side by side and the animation scrolls them left continuously
  - Hover pauses animation
- **Interaction model**: Time-driven (CSS animation), no clicks

### Navigation
- **Active link**: "Company" nav item is bold/highlighted (current page)
- **Hover states**: Nav links have subtle color change on hover
- **Dropdowns**: "More" item may have dropdown (not explored — out of scope)

### Top Creators Carousel
- **Interaction model**: Click-driven (left/right arrow buttons)
- **Has**: Previous/Next arrow buttons at sides
- **Cards show**: profile photo + @username + 2 work thumbnails + store type label
- **Transition**: Slide/fade between states

### News/Blog Slider
- **Interaction model**: Click-driven dot indicators (5 dots visible)
- **Layout**: White card on left (text), full-height image on right
- **Has**: 5 slide dots at bottom-left of card

### Collection Cards
- **Interaction model**: Static display with hover (three-dot menu appears)
- **Cards**: 4 wide cards in a row, each with composite image + title + resource count

### Contact Section
- **Interaction model**: Click-driven (each row links to a page)
- **Rows**: Mail Us, Submit a Ticket, Get Support — each with icon, text, arrow

### Footer Newsletter
- **Interaction model**: Form submit (out of scope for clone — mock it)

## Scroll Behavior
- No scroll snapping detected
- No IntersectionObserver-driven scroll animations observed
- No Lenis/Locomotive Scroll detected

## Hover States
- Nav links: color change (no underline)
- Buttons: background darkens (red: 500ms transition)
- Collection cards: three-dot menu appears top-right
- Creator cards: hover highlight subtle
- Footer links: color change

## Responsive Breakpoints (observed)
- Mobile: 390px — single column, reduced padding
- Tablet: 768px — `md:` classes active
- Desktop: 1440px — full layout with side-by-side columns
