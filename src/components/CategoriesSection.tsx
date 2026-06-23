"use client";

import { useEffect, useRef } from "react";

// Free-content showcase — full-bleed auto-scrolling strip of labeled image cards (matches original)
const categories: { label: string; img: string | null }[] = [
  { label: "Mothers Day", img: "photo-1589571894960-20bbe2828d0a" },
  { label: "Space", img: "photo-1451187580459-43490279c0fa" },
  { label: "Animal", img: null }, // 404 on original too — gray box
  { label: "Modern Human", img: "photo-1507003211169-0a1dd7228f2d" },
  { label: "Cars", img: "photo-1583121274602-3e2820c69888" },
  { label: "Flowers", img: "photo-1490750967868-88aa4486c946" },
  { label: "Nature", img: "photo-1441974231531-c6227db76b6e" },
  { label: "Abstract", img: "photo-1567095761054-7a02e69e5c43" },
  { label: "Portrait", img: "photo-1544005313-94ddf0286df2" },
  { label: "Architecture", img: "photo-1487958449943-2429e8be8625" },
  { label: "Food", img: "photo-1504674900247-0877df9cc836" },
  { label: "Travel", img: "photo-1488085061387-422e29b40080" },
  { label: "Fashion", img: "photo-1483985988355-763728e1935b" },
  { label: "Technology", img: "photo-1518770660439-4636190af475" },
  { label: "Sports", img: "photo-1461896836934-ffe607ba8211" },
  { label: "Music", img: "photo-1511671782779-c97d3d27a1d4" },
  { label: "Ocean", img: "photo-1505118380757-91f5f5632de0" },
  { label: "Mountains", img: "photo-1464822759023-fed622ff2c3b" },
  { label: "Festivals", img: "photo-1533174072545-7a4b6ad7a6c3" },
  { label: "Vintage", img: "photo-1502086223501-7ea6ecd79368" },
];

// Duplicated so the auto-scroll loops seamlessly at half-width
const strip = [...categories, ...categories];

const CARD_SHADOW =
  "drop-shadow(0 1px 2px rgba(0,0,0,0.04)) drop-shadow(0 10px 18px rgba(0,0,0,0.18))";
const SCROLL_SPEED = 0.6; // px per frame (slow leftward slide)

export function CategoriesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      el.scrollLeft += SCROLL_SPEED;
      const half = el.scrollWidth / 2;
      if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="py-16 md:py-20 bg-white">
      {/* Squircle clip shape used by each card image (matches original #categoryCardClip) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="categoryCardClip" clipPathUnits="objectBoundingBox">
            <path d="M0.83606 1H0.16389C0.0865 1 0.02172 0.93784 0.01406 0.85626C0.00295 0.73772 0.00005 0.59245 0 0.50326C-0.00005 0.41251 0.00295 0.26416 0.01417 0.1439C0.02177 0.06221 0.0866 0 0.16405 0H0.83595C0.9134 0 0.97823 0.06221 0.98583 0.1439C0.997 0.26416 1.00005 0.37931 1 0.50326C0.99995 0.62505 0.99705 0.73772 0.98593 0.85626C0.97829 0.9379 0.9135 1 0.83611 1H0.83606Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Heading — centered in container */}
      <div className="container mx-auto">
        <h2 className="text-[30px] font-normal leading-9 text-center text-[#171717] mb-10 md:mb-12 px-4">
          Download unlimited Free content Everyday on{" "}
          <em className="italic">Regular Market</em>
        </h2>
      </div>

      {/* Strip — full-bleed, auto-scrolling */}
      <div className="relative w-full">
        <div
          ref={ref}
          className="flex gap-6 md:gap-8 overflow-x-auto py-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {strip.map((cat, i) => (
            <div key={i} className="flex-shrink-0 flex flex-col items-center">
              <div
                className="w-[200px] h-[151px] md:w-[228px] md:h-[172px]"
                style={{ filter: CARD_SHADOW }}
              >
                <div
                  className="w-full h-full overflow-hidden bg-gray-100"
                  style={{ clipPath: "url(#categoryCardClip)" }}
                >
                  {cat.img && (
                    <img
                      src={`/images/${cat.img}.jpeg`}
                      alt={cat.label}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
              <span className="mt-4 text-[15px] text-center text-[#364153]">
                {cat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
