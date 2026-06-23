// Each collection card shows a 3-image composite (1 top full-width + 2 bottom half-width), 50/50 split
const collections = [
  {
    title: "Mothers Day",
    count: 107,
    images: [
      "photo-1589571894960-20bbe2828d0a",
      "photo-1544005313-94ddf0286df2",
      "photo-1531983412531-1f49a365ffed",
    ],
  },
  {
    title: "Independence Day India",
    count: 107,
    images: [
      "photo-1532375810709-75b1da00537c",
      "photo-1524492412937-b28074a5d7da",
      "photo-1587474260584-136574528ed5",
    ],
  },
  {
    title: "Mothers Day",
    count: 107,
    images: [
      "photo-1518709766631-a6a7f45921c3",
      "photo-1515488042361-ee00e0ddd4e4",
      "photo-1489824904134-891ab64532f1",
    ],
  },
  {
    title: "Characters",
    count: 107,
    images: [
      "photo-1506794778202-cad84cf45f1d",
      "photo-1534528741775-53994a69daeb",
      "photo-1507003211169-0a1dd7228f2d",
    ],
  },
];

export function CollectionSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      {/* Squircle clip shape used by each card composite (matches original #collectionCardClip) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="collectionCardClip" clipPathUnits="objectBoundingBox">
            <path d="M0.83606 1H0.16389C0.0865 1 0.02172 0.93784 0.01406 0.85626C0.00295 0.73772 0.00005 0.59245 0 0.50326C-0.00005 0.41251 0.00295 0.26416 0.01417 0.1439C0.02177 0.06221 0.0866 0 0.16405 0H0.83595C0.9134 0 0.97823 0.06221 0.98583 0.1439C0.997 0.26416 1.00005 0.37931 1 0.50326C0.99995 0.62505 0.99705 0.73772 0.98593 0.85626C0.97829 0.9379 0.9135 1 0.83611 1H0.83606Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-[#eb301e] mb-2 block">
              COLLECTION
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-normal text-gray-900">
              Get inspiration by{" "}
              <em className="font-playfair italic">Collection!</em>
            </h2>
          </div>
          <button className="border border-gray-300 rounded-lg px-5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors">
            View All
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col, i) => (
            <div key={i} className="group cursor-pointer">
              {/* 3-image composite: 1 top full-width, 2 bottom half-width (50/50) */}
              <div
                className="w-full h-[302px] overflow-hidden bg-white"
                style={{ clipPath: "url(#collectionCardClip)" }}
              >
                <div className="flex flex-col h-full w-full gap-[0.5px]">
                  <div className="flex-1 min-h-0 overflow-hidden">
                    <img
                      src={`/images/col-${col.images[0]}.jpeg`}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-h-0 flex gap-[0.5px]">
                    <img
                      src={`/images/col-${col.images[1]}.jpeg`}
                      alt=""
                      className="w-1/2 h-full object-cover"
                    />
                    <img
                      src={`/images/col-${col.images[2]}.jpeg`}
                      alt=""
                      className="w-1/2 h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Card footer */}
              <div className="flex items-center justify-between mt-4 px-1">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-yellow-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm0 2h14v2H5v-2z" />
                  </svg>
                  <span className="font-medium text-sm text-gray-900">
                    {col.title}
                  </span>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="5" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="19" cy="12" r="1.5" />
                  </svg>
                </button>
              </div>
              <p className="text-sm text-gray-500 px-1 mt-1">
                {col.count} Resources
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
