"use client";

import { useState } from "react";
import Image from "next/image";

export function NewsBlogSection() {
  const [active, setActive] = useState(1);

  return (
    <section className="py-16 md:py-24 bg-[#0b4a9e]">
      <div className="container mx-auto px-4">
        {/* Card */}
        <div className="rounded-2xl overflow-hidden flex flex-col md:flex-row">
          {/* Left panel */}
          <div className="flex-1 bg-white p-10 md:p-14 flex flex-col justify-between">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#eb301e] mb-4 block">
                NEWS/ BLOGS/ TIPS &amp; TRICKS
              </span>
              <h2 className="font-display text-[36px] font-bold leading-tight text-[#101828] mb-6">
                Get inspiration by
                <br />
                <em className="font-playfair italic">Collection!</em>
              </h2>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-4">By ImBot&nbsp;&nbsp;April 1, 2024</p>
              <div className="flex gap-2 items-center">
                {[0, 1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={
                      active === i
                        ? "w-2.5 h-2.5 rounded-full bg-[#eb301e]"
                        : "w-2 h-2 rounded-full bg-gray-300"
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="flex-1 md:w-1/2 min-h-[400px] relative">
            <Image
              src="/images/news.png"
              alt="News blog featured image"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
