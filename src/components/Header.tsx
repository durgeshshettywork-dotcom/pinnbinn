"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: "QRM", href: "#" },
  { label: "QFS", href: "#" },
  { label: "Company", href: "#", active: true },
  { label: "Contributors", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Help", href: "#" },
  { label: "More", href: "#" },
];

const linkClass = (active?: boolean) =>
  cn(
    "text-[14px] font-medium transition-colors duration-200",
    active
      ? "text-[#101828]"
      : "text-[#8b8b8b] hover:text-[#101828]"
  );

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/50 backdrop-blur-xl backdrop-saturate-150 px-4 py-2 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1590px]">
        <div className="flex h-12 items-center justify-between">
          {/* Logo — real asset */}
          <Link href="/" className="flex items-center shrink-0">
            <img src="/images/logo.png" alt="PINNBINN" className="h-[51px] w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
            style={{ fontFamily: "var(--font-public-sans)" }}
          >
            {NAV_LINKS.map(({ label, href, active }) => (
              <a
                key={label}
                href={href}
                className={linkClass(active)}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop buttons */}
          <div
            className="hidden md:flex items-center gap-3"
            style={{ fontFamily: "var(--font-public-sans)" }}
          >
            <a
              href="/login"
              className="border border-[#101828] rounded-[6px] px-5 py-2 text-[14px] font-medium text-[#101828] bg-transparent transition-colors duration-200 hover:bg-[#101828]/5"
            >
              Login
            </a>
            <a
              href="/join"
              className="bg-[#101828] text-white rounded-[6px] px-5 py-2 text-[14px] font-medium transition-colors duration-200 hover:bg-[#1d2840]"
            >
              Join Us
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[#101828]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            className="md:hidden flex flex-col gap-4 pt-4 pb-6 border-t border-[rgb(229,231,235)] mt-2"
            aria-label="Mobile navigation"
            style={{ fontFamily: "var(--font-public-sans)" }}
          >
            {NAV_LINKS.map(({ label, href, active }) => (
              <a
                key={label}
                href={href}
                className={linkClass(active)}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="/login"
                className="border border-[#101828] rounded-[6px] px-5 py-2 text-[14px] font-medium text-[#101828] bg-transparent text-center transition-colors duration-200 hover:bg-[#101828]/5"
              >
                Login
              </a>
              <a
                href="/join"
                className="bg-[#101828] text-white rounded-[6px] px-5 py-2 text-[14px] font-medium text-center transition-colors duration-200 hover:bg-[#1d2840]"
              >
                Join Us
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
