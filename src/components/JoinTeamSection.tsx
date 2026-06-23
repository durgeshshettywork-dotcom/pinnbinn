export default function JoinTeamSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <span className="text-sm font-medium uppercase tracking-wider text-[#eb301e] mb-2 block text-center">
          TEAM
        </span>
        <h2 className="font-display text-[36px] font-bold text-[#101828] text-center mb-12">
          Join <em className="font-playfair italic">Our Team!</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 — Become A Contributor */}
          <div className="rounded-[24px] p-8 md:p-10 bg-[#dce7ff]">
            <h3 className="font-display text-[30px] font-bold text-[#0f62c9] mb-3">
              Become A Contributor
            </h3>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              A subscription-based marketplace where users browse and download thousands of creative assets offered.
            </p>
            <button className="bg-[#0f62c9] hover:bg-[#0d539f] text-white rounded-[6px] px-6 py-2.5 text-[14px] font-medium transition-colors mb-8">
              Join Us
            </button>
            {/* Illustration — real asset from the site */}
            <div className="bg-white/60 rounded-xl p-5">
              <img src="/images/rm.png" alt="Regular Market" className="w-full h-auto" />
            </div>
          </div>

          {/* Card 2 — Open A Store */}
          <div className="rounded-[24px] p-8 md:p-10 bg-[#ffe1dc]">
            <h3 className="font-display text-[30px] font-bold text-[#eb301e] mb-3">
              Open A Store
            </h3>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Your personal shop inside M-Bot, upload your products, set your own prices, and sell directly to customers.
            </p>
            <button className="bg-[#eb301e] hover:bg-[#cc2a18] text-white rounded-[6px] px-6 py-2.5 text-[14px] font-medium transition-colors duration-500 mb-8">
              Join Us
            </button>
            {/* Illustration — real asset from the site */}
            <div className="bg-white/60 rounded-xl p-5">
              <img src="/images/fs.png" alt="Featured Store" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
