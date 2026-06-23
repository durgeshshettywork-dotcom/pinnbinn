type StoreType = "Featured Store" | "Regular Market";

interface Creator {
  user: string;
  avatar: string;
  works: [string, string];
  store: StoreType;
}

// 5 creator cards in a horizontal drag-scroll row (matches original)
const creators: Creator[] = [
  {
    user: "rovinfain",
    avatar: "photo-1472099645785-5658abf4ff4e",
    works: ["photo-1618005182384-a83a8bd57fbe", "photo-1579783902614-a3fb3927b6a5"],
    store: "Featured Store",
  },
  {
    user: "rovinfain",
    avatar: "photo-1438761681033-6461ffad8d80",
    // 2nd work is 404 on the original too — substitute a working local image
    works: ["photo-1633356122544-f134324a6cee", "photo-1502086223501-7ea6ecd79368"],
    store: "Regular Market",
  },
  {
    user: "rovinfain",
    avatar: "photo-1500648767791-00dcc994a43e",
    works: ["photo-1620641788421-7a1c342ea42e", "photo-1605721911519-3dfeb3be25e7"],
    store: "Featured Store",
  },
  {
    user: "rovinfain",
    avatar: "photo-1507003211169-0a1dd7228f2d",
    works: ["photo-1618172193763-c511deb635ca", "photo-1547891654-e66ed7ebb968"],
    store: "Regular Market",
  },
  {
    user: "rovinfain",
    avatar: "photo-1534528741775-53994a69daeb",
    works: ["photo-1558618666-fcd25c85cd64", "photo-1611162617213-7d7a39e9b1d7"],
    store: "Featured Store",
  },
];

export function TopCreatorsSection() {
  return (
    <section className="py-24 bg-[#f5f0e8]">
      <div className="container mx-auto px-4">
        <span className="block text-center text-[14px] font-medium uppercase text-[#eb301e] mb-2">
          TOP CREATORS
        </span>
        <h2 className="font-display text-[36px] font-bold text-[#101828] text-center mb-4">
          Meet <em className="font-playfair italic">Our Creators</em>
        </h2>
        <p className="text-gray-600 text-[16px] leading-7 max-w-xl mx-auto text-center mb-12">
          Immerse yourself in the boundless realm of Imbot1010, where human ingenuity converges with AI
          brilliance. Your journey with us is a continuous exploration of design without limits. Join the
          revolution.
        </p>

        {/* Horizontal manual drag-scroll row */}
        <div className="flex gap-6 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {creators.map((c, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-stretch bg-white rounded-[16px] w-[345px] h-[148px]"
            >
              {/* Left: avatar + username */}
              <div className="flex flex-col items-center justify-center w-[140px]">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-[#e8f0ff]">
                  <img
                    src={`/images/${c.avatar}.jpeg`}
                    alt={c.user}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-gray-500 mt-3">@{c.user}</span>
              </div>

              {/* Right: 2 work thumbnails + store label */}
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="flex gap-1">
                  {c.works.map((w, j) => (
                    <div key={j} className="w-20 h-20 rounded-md overflow-hidden">
                      <img
                        src={`/images/${w}.jpeg`}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span
                  className={`font-playfair italic text-base mt-3 ${
                    c.store === "Featured Store" ? "text-[#eb301e]" : "text-[#1274eb]"
                  }`}
                >
                  {c.store}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
