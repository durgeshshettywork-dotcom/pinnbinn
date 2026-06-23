# ContactSection Specification

## Overview
- **Target file:** `src/components/ContactSection.tsx`
- **Interaction model:** Static (click links to pages — mock href="#")

## DOM Structure
```
<section class="py-16 md:py-24 bg-white">
  <div class="max-w-2xl mx-auto px-4 text-center mb-12">
    <span class="text-sm font-medium uppercase tracking-wider text-red-500 mb-2 block">
      CONTACT US
    </span>
    <h2 class="font-display text-4xl md:text-6xl font-normal">
      Do you have any <em class="font-playfair italic">Queries?</em>
    </h2>
  </div>

  <div class="max-w-2xl mx-auto px-4">
    <!-- Three rows with dividers -->
    <a href="#" class="flex items-center justify-between py-5 border-t border-gray-200 group hover:opacity-70 transition-opacity">
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          <MailIcon class="w-5 h-5 text-gray-600" />
        </div>
        <span class="font-medium text-gray-900 text-base">Mail Us</span>
      </div>
      <ArrowRightIcon class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
    </a>

    <a href="#" class="flex items-center justify-between py-5 border-t border-gray-200 group hover:opacity-70 transition-opacity">
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          <TicketIcon class="w-5 h-5 text-gray-600" />
        </div>
        <span class="font-medium text-gray-900 text-base">Submit a Ticket</span>
      </div>
      <ArrowRightIcon class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
    </a>

    <a href="#" class="flex items-center justify-between py-5 border-t border-b border-gray-200 group hover:opacity-70 transition-opacity">
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
          <SupportIcon class="w-5 h-5 text-gray-600" />
        </div>
        <span class="font-medium text-gray-900 text-base">Get Support</span>
      </div>
      <ArrowRightIcon class="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
    </a>
  </div>
</section>
```

## Computed Styles

### Section
- backgroundColor: rgb(255,255,255)
- padding: 64px 0

### Label
- color: rgb(235,48,30), fontSize: 14px, uppercase, tracking-wider

### H2
- fontFamily: "Bricolage Grotesque"
- fontSize: 40px (md: 60px)
- fontWeight: 400
- textAlign: center
- color: rgb(23,23,23)

### H2 em italic "Queries?"
- fontFamily: "Playfair Display", italic

### Row link
- display: flex
- alignItems: center
- justifyContent: space-between
- paddingTop: 20px, paddingBottom: 20px
- borderTop: 1px solid rgb(229,231,235) [border-gray-200]
- cursor: pointer
- hover: opacity 0.7, transition 200ms

### Icon box
- width: 40px, height: 40px
- borderRadius: 8px
- backgroundColor: rgb(243,244,246) [gray-100]
- display: flex, alignItems: center, justifyContent: center

### Row icons (use Lucide):
- Mail Us: `Mail` icon
- Submit a Ticket: `FileText` icon
- Get Support: `Clock` or `HeadphonesIcon` icon

### Row text
- fontFamily: "Public Sans"
- fontSize: 16px
- fontWeight: 500
- color: rgb(23,23,23)

### Arrow icon
- color: rgb(156,163,175) [gray-400]
- Hover: translateX(4px), transition 200ms

## Text Content (verbatim)
- Label: CONTACT US
- H2: Do you have any Queries?
- Row 1: Mail Us
- Row 2: Submit a Ticket
- Row 3: Get Support

## Responsive
- All widths: single column, max-width 672px (max-w-2xl) centered
