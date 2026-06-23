# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Interaction model:** Static links + newsletter form (mock submit)

## Structure: Two Parts
1. **Footer Upper**: white bg, logo + copyright + social icons + decorative illustration
2. **Footer Bottom**: dark bg, columns of links + newsletter

## DOM Structure
```
<footer>

  <!-- UPPER FOOTER: white with illustration -->
  <div class="bg-white pt-8">
    <div class="container mx-auto px-4 flex items-center justify-between pb-6">
      <!-- Logo -->
      <img src="/images/logo.png" alt="PinnBinn" class="h-10" />
      <!-- Copyright -->
      <span class="text-sm text-gray-600">Copyright © 2024</span>
      <!-- Social icons -->
      <div class="flex items-center gap-4">
        <a href="#"><FacebookIcon class="w-5 h-5 text-gray-900" /></a>
        <a href="#"><InstagramIcon class="w-5 h-5 text-gray-900" /></a>
        <a href="#"><TwitterXIcon class="w-5 h-5 text-gray-900" /></a>
        <a href="#"><PinterestIcon class="w-5 h-5 text-gray-900" /></a>
        <a href="#"><LinkedinIcon class="w-5 h-5 text-gray-900" /></a>
        <a href="#"><YoutubeIcon class="w-5 h-5 text-gray-900" /></a>
      </div>
    </div>
    <!-- Decorative illustration strip -->
    <div class="w-full overflow-hidden h-32">
      <img src="/images/footer_illustration.png" alt="" class="w-full object-cover object-bottom" />
    </div>
  </div>

  <!-- BOTTOM FOOTER: dark background -->
  <div class="bg-gray-950 text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">

        <!-- DISCOVER -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">DISCOVER</h4>
          <ul class="space-y-3">
            <li><a class="text-sm text-gray-300 hover:text-white">Home</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">About Us</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Explore</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Contact Us</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Blog</a></li>
          </ul>
        </div>

        <!-- PRICING -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">PRICING</h4>
          <ul class="space-y-3">
            <li><a class="text-sm text-gray-300 hover:text-white">Premium</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Free</a></li>
          </ul>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 mt-6">SUPPORT</h4>
          <ul class="space-y-3">
            <li><a class="text-sm text-gray-300 hover:text-white">FAQ</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Contact</a></li>
          </ul>
        </div>

        <!-- LEGAL -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">LEGAL</h4>
          <ul class="space-y-3">
            <li><a class="text-sm text-gray-300 hover:text-white">Terms of use</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Privacy Policy</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">License Agreement</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Copyright Information</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">India</a></li>
          </ul>
        </div>

        <!-- JOIN US -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">JOIN US</h4>
          <ul class="space-y-3">
            <li><a class="text-sm text-gray-300 hover:text-white">Join Us</a></li>
            <li><a class="text-sm text-gray-300 hover:text-white">Become a Contributor</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="md:col-span-1">
          <div class="bg-gray-900 rounded-xl p-5">
            <h4 class="font-display font-medium text-white text-lg mb-4">
              Subscribe to <em class="font-playfair italic">News Letter</em>
            </h4>
            <input
              type="email"
              placeholder="Enter your email"
              class="w-full bg-white rounded-lg px-4 py-2.5 text-gray-900 text-sm mb-3 border-0 outline-0"
            />
            <div class="flex justify-end">
              <button class="bg-red-500 hover:bg-red-600 text-white rounded-lg px-5 py-2 text-sm font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom bar -->
      <div class="border-t border-gray-800 pt-6 text-center">
        <span class="text-xs text-gray-500">Copyright © 2023 Imbot</span>
      </div>
    </div>
  </div>

</footer>
```

## Computed Styles

### Footer upper
- backgroundColor: rgb(255,255,255)
- Logo height: 40px

### Social icons
- size: 20px
- color: rgb(23,23,23)
- gap: 16px between icons
- hover: opacity 0.6

### Illustration strip
- height: ~128px
- The illustration is a colorful flat design of trees, plants, mountains, and a small car
- File: download from site as `public/images/footer_illustration.png`

### Footer bottom
- backgroundColor: rgb(17,17,17) or similar very dark [#111111 approx]
- color: rgb(229,231,235) [gray-200 approx] for links
- padding: 48px 0

### Column headers
- fontSize: 12px
- fontWeight: 600
- textTransform: uppercase
- letterSpacing: wider
- color: rgb(107,114,128) [gray-500 approx]
- marginBottom: 16px

### Column links
- fontSize: 14px
- color: rgb(209,213,219) [gray-300]
- hover: color white

### Newsletter box
- backgroundColor: rgb(31,31,31) or bg-gray-900
- borderRadius: 12px
- padding: 20px

### Newsletter heading
- fontFamily: "Bricolage Grotesque"
- fontSize: 18px
- fontWeight: 500
- color: white

### Email input
- backgroundColor: white
- borderRadius: 8px
- padding: 10px 16px
- fontSize: 14px
- color: rgb(23,23,23)

### Subscribe button
- backgroundColor: rgb(235,48,30)
- color: white
- borderRadius: 8px
- padding: 8px 20px
- fontSize: 14px

## Text Content (verbatim)
- Copyright upper: "Copyright © 2024"
- DISCOVER: Home, About Us, Explore, Contact Us, Blog
- PRICING: Premium, Free
- SUPPORT: FAQ, Contact
- LEGAL: Terms of use, Privacy Policy, License Agreement, Copyright Information, India
- JOIN US: Join Us, Become a Contributor
- Newsletter title: "Subscribe to News Letter"
- Newsletter placeholder: "Enter your email"
- Newsletter button: Subscribe
- Copyright lower: "Copyright © 2023 Imbot"

## Icons needed (Lucide React)
- Facebook → `Facebook`
- Instagram → `Instagram`
- Twitter/X → `Twitter`
- Pinterest → `Pin` or custom SVG
- LinkedIn → `Linkedin`
- YouTube → `Youtube`
