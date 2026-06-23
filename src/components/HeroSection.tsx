export function HeroSection() {
  return (
    <section className="pt-20 bg-white overflow-hidden">
      {/* Text block */}
      <div className="text-center py-12 md:py-16 px-4">
        <h1 className="font-display font-normal text-[40px] leading-none text-gray-900 mb-4">
          Beyond Imagination
        </h1>
        <p className="font-playfair italic font-semibold text-[40px] leading-none text-gray-900 mb-8">
          &ldquo;AI-Infused Images for the Modern Creator.&rdquo;
        </p>

        {/* CTA button */}
        <div className="relative flex justify-center items-center h-12 w-96 mx-auto">
          <a
            href="#"
            className="bg-[#eb301e] text-white rounded-[5px] py-2.5 px-8 text-base font-medium transition-colors duration-500 hover:bg-[#cc2a18]"
          >
            Start Exploring
          </a>
        </div>
      </div>

      {/* Marquee strip — image is width-fit, height auto (matches original; no zoom) */}
      <div className="w-full overflow-hidden max-h-[500px]">
        <div className="marquee flex items-start">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="relative h-[1280px] w-[112rem] mx-4 shrink-0 rounded-xl overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero_strip.png"
                alt="Hero Strip"
                className="block w-full h-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
