export function RegularMarketSection() {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-[#e1e9fc]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: text content */}
          <div className="max-w-xl">
            <span className="block text-[14px] font-medium uppercase text-[#1274eb] leading-[14px]">
              WHAT IS
            </span>
            <h2 className="mt-2 text-[40px] leading-[40px] text-[#101828]">
              <span className="font-playfair italic font-medium">Regular Market?</span>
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
            <div className="mt-8 flex items-center gap-6">
              <button className="bg-[#3b82f6] hover:bg-[#1274eb] text-white rounded-[5px] px-6 py-[13px] text-[16px] font-medium transition-colors">
                Explore Now
              </button>
              <a
                href="#"
                className="text-[16px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Know More
              </a>
            </div>
          </div>

          {/* Right: autoplay video (matches original) */}
          <div className="relative">
            <div className="w-full max-w-[512px] md:max-w-[576px]">
              <video
                className="w-full h-auto object-contain"
                src="/videos/regular-market.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
