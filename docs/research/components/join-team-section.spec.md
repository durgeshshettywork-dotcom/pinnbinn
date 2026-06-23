# JoinTeamSection Specification

## Overview
- **Target file:** `src/components/JoinTeamSection.tsx`
- **Interaction model:** Static (two CTA cards)

## DOM Structure
```
<section class="py-16 md:py-24 bg-white">
  <div class="container mx-auto px-4">

    <!-- Header (centered) -->
    <div class="text-center mb-12">
      <span class="text-sm font-medium uppercase tracking-wider text-red-500 mb-2 block">
        TEAM
      </span>
      <h2 class="font-display text-4xl md:text-5xl font-normal">
        Join <em class="font-playfair italic">Our Team!</em>
      </h2>
    </div>

    <!-- Two-column cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <!-- Card 1: Become A Contributor (blue bg) -->
      <div class="rounded-2xl p-8 md:p-10" style="background: rgb(225,233,252)">
        <h3 class="font-display text-2xl md:text-3xl font-medium text-blue-600 mb-3">
          Become A Contributor
        </h3>
        <p class="text-gray-600 text-base leading-relaxed mb-6">
          A subscription-based marketplace where users browse and download thousands of creative assets offered.
        </p>
        <button class="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-6 py-2.5 font-medium mb-8">
          Join Us
        </button>
        <!-- Illustration: people cluster + "Regular Market" label + blue arrow -->
        <div class="rounded-xl overflow-hidden bg-white/50 p-4">
          <div class="flex items-center gap-4">
            <!-- people avatars cluster -->
            <div class="flex -space-x-2">
              {avatars.map(a => <img class="w-10 h-10 rounded-full border-2 border-white" />)}
            </div>
            <em class="font-playfair italic text-blue-500 text-xl font-semibold">Regular Market</em>
            <!-- blue "enter" arrow icon -->
            <div class="text-blue-500 text-2xl">↩</div>
          </div>
        </div>
      </div>

      <!-- Card 2: Open A Store (peach bg) -->
      <div class="rounded-2xl p-8 md:p-10" style="background: rgb(255,240,235)">
        <h3 class="font-display text-2xl md:text-3xl font-medium text-red-500 mb-3">
          Open A Store
        </h3>
        <p class="text-gray-600 text-base leading-relaxed mb-6">
          Your personal shop inside M-Bot, upload your products, set your own prices, and sell directly to customers.
        </p>
        <button class="bg-red-500 hover:bg-red-600 text-white rounded-[5px] px-6 py-2.5 font-medium mb-8">
          Join Us
        </button>
        <!-- Illustration: store/mall illustration + "Featured Store" + red arrow -->
        <div class="rounded-xl overflow-hidden bg-white/50 p-4">
          <div class="flex items-center gap-4">
            <!-- store/mall illustration -->
            <img class="w-24 h-16 object-contain" />
            <em class="font-playfair italic text-red-400 text-xl font-semibold">Featured Store</em>
            <!-- red "enter" arrow icon -->
            <div class="text-red-500 text-2xl">↩</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
```

## Computed Styles

### Section
- backgroundColor: rgb(255,255,255)
- padding: 64px 0

### Section label
- color: rgb(235,48,30), fontSize: 14px, uppercase

### H2
- fontFamily: "Bricolage Grotesque"
- fontSize: 40px, fontWeight: 400

### H2 italic em
- fontFamily: "Playfair Display", italic

### Card 1 container
- backgroundColor: rgb(225,233,252) [blue bg]
- borderRadius: 16px
- padding: 40px (md: 48px)

### Card 1 heading "Become A Contributor"
- fontFamily: "Bricolage Grotesque"
- fontSize: 24px (md: 30px)
- fontWeight: 500
- color: rgb(37,99,235) [blue-600]

### Card 1 "Join Us" button
- backgroundColor: rgb(59,130,246) [blue-500]
- color: white
- borderRadius: 8px
- padding: 10px 24px
- fontWeight: 500

### Card 2 container
- backgroundColor: rgb(255,240,235) [peach bg]
- borderRadius: 16px

### Card 2 heading "Open A Store"
- fontFamily: "Bricolage Grotesque"
- fontSize: 24px (md: 30px)
- fontWeight: 500
- color: rgb(239,68,68) [red-500]

### Card 2 "Join Us" button
- backgroundColor: rgb(235,48,30)
- borderRadius: 5px

### Inner illustration panels
- backgroundColor: rgba(255,255,255,0.5) [bg-white/50]
- borderRadius: 12px
- padding: 16px

### "Regular Market" italic label (in illustration)
- fontFamily: "Playfair Display", italic
- fontSize: 20px, fontWeight: 600
- color: rgb(59,130,246) [blue]

### "Featured Store" italic label (in illustration)
- fontFamily: "Playfair Display", italic
- fontSize: 20px, fontWeight: 600
- color: rgb(239,68,68) [red-400 approx]

## Text Content (verbatim)
- Label: TEAM
- H2: Join Our Team!
- Card 1: "Become A Contributor" / "A subscription-based marketplace where users browse and download thousands of creative assets offered." / "Join Us" / "Regular Market"
- Card 2: "Open A Store" / "Your personal shop inside M-Bot, upload your products, set your own prices, and sell directly to customers." / "Join Us" / "Featured Store"

## Responsive
- Desktop: 2-column grid
- Mobile: 1-column stack
