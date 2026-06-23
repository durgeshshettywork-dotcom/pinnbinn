export default function HowItWorksSection() {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: text content */}
          <div className="max-w-md">
            <span className="block text-[14px] font-medium uppercase text-[#eb301e] leading-[14px]">
              HOW IT WORKS
            </span>
            <h2 className="mt-2 font-display text-[40px] font-medium leading-[40px] text-[#101828]">
              How both are <em className="font-playfair italic">different?</em>
            </h2>
            <p className="mt-6 text-[16px] font-normal leading-[28px] text-gray-600">
              Immerse yourself in the boundless realm of Imbot1010, where human ingenuity converges
              with AI brilliance. Your journey with us is a continuous exploration of design without
              limits. Join the revolution. Your canvas awaits, and the future of creativity is in
              your hands.
            </p>
            <p className="mt-4 text-[16px] font-normal leading-[28px] text-gray-600">
              Welcome to Imbot1010 – where the extraordinary is just the beginning. Your journey
              with us is a continuous exploration of design without limits. Join the revolution.
              Your canvas awaits, and the future of creativity is in your hands. Welcome to
              Imbot1010 – where the extraordinary is just the beginning.
            </p>
          </div>

          {/* Right: autoplay video — overflows the row instead of expanding it (matches original) */}
          <div className="relative flex-shrink-0 flex-1 self-center min-h-[1px]">
            <div className="md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full max-w-[640px] md:max-w-[720px] mx-auto">
              <video
                className="w-full h-auto object-contain"
                src="/videos/how-it-works.mp4"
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
