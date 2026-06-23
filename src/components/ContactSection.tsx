export default function ContactSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-2xl mx-auto px-4 text-center mb-12">
        <span className="text-[12px] font-semibold uppercase tracking-wider text-[#eb301e] mb-2 block">
          CONTACT US
        </span>
        <h2 className="font-display text-[48px] font-bold leading-tight text-[#101828]">
          Do you have any <em className="font-playfair italic">Queries?</em>
        </h2>
      </div>

      <div className="max-w-2xl mx-auto px-4">
        {/* Mail Us */}
        <a
          href="#"
          className="flex items-center justify-between py-5 border-t border-gray-200 group hover:opacity-70 transition-opacity cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <span className="font-medium text-gray-900 text-base">Mail Us</span>
          </div>
          <svg
            className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        {/* Submit a Ticket */}
        <a
          href="#"
          className="flex items-center justify-between py-5 border-t border-gray-200 group hover:opacity-70 transition-opacity cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
              </svg>
            </div>
            <span className="font-medium text-gray-900 text-base">Submit a Ticket</span>
          </div>
          <svg
            className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        {/* Get Support */}
        <a
          href="#"
          className="flex items-center justify-between py-5 border-t border-gray-200 border-b border-gray-200 group hover:opacity-70 transition-opacity cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <span className="font-medium text-gray-900 text-base">Get Support</span>
          </div>
          <svg
            className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
