export function WhoWeAreSection() {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
          {/* Left: autoplay decorative video (matches original) */}
          <div className="relative flex-shrink-0">
            <div className="w-80 h-80 md:w-96 md:h-96">
              <video
                className="w-full h-full object-contain"
                style={{ clipPath: "inset(0 0 12px)" }}
                src="/videos/dog.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>

          {/* Right: text content */}
          <div className="max-w-xl">
            <span className="block text-[14px] font-medium uppercase text-[#eb301e] leading-[14px]">
              WHO WE ARE?
            </span>
            <h2 className="mt-2 font-display text-[40px] font-medium leading-[40px] text-[#101828]">
              What is <em className="font-playfair italic">ImBOT?</em>
            </h2>
            <p className="mt-6 text-[16px] font-normal leading-[28px] text-gray-600">
              Immerse yourself in the boundless realm of Imbot1010, where human ingenuity converges
              with AI brilliance. Your journey with us is a continuous exploration of design without
              limits. Join the revolution. Your canvas awaits, and the future of creativity is in
              your hands. Welcome to Imbot1010 – where the extraordinary is just the beginning.
              Your journey with us is a continuous exploration of design without limits. Join the
              revolution. Your canvas awaits, and the future of creativity is in your hands. Welcome
              to Imbot1010 – where the extraordinary is just the beginning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
