export default function TeamSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 text-center">
        <span className="text-[14px] font-medium uppercase text-[#eb301e] mb-2 block">
          TEAM
        </span>
        <h2 className="font-playfair italic font-bold text-[40px] leading-tight text-[#101828] mb-4">
          Grow <span className="font-sans not-italic font-normal">and</span> Thrive{" "}
          <span className="font-sans not-italic font-normal">with</span> Our Team
        </h2>
        <p className="text-gray-600 text-[16px] leading-6 mb-12 max-w-lg mx-auto">
          Join us and make a real impact. Together, we&apos;re building the
          future. Your next big opportunity starts here.
        </p>

        {/* Bubble collage — real team.png asset from the site */}
        <div className="flex justify-center items-center">
          <img
            src="/images/team.png"
            alt="Our team"
            className="w-full max-w-[624px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}
