"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  studioName: string;
  catalogId: string;
  onListenClick: () => void;
}

const NAV_LINKS = [
  { label: "Experience", href: "#media" },
  { label: "About", href: "#about" },
  { label: "Credits", href: "#credits" },
  { label: "Listen", href: "#platforms" },
];

export function Navbar({ studioName, catalogId, onListenClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-white/[0.08] bg-[#060608]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-[#060608]/80 via-[#060608]/35 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D8B27A]/50 transition-colors duration-300 group-hover:border-[#ECD0A4]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8B27A] transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span className="font-mono text-xs tracking-[0.26em] text-[#F4F2ED] uppercase">
            {studioName}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs tracking-[0.18em] text-[#A1A09B] uppercase transition-colors duration-300 hover:text-[#F4F2ED]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Right Action */}
        <div className="hidden items-center gap-5 md:flex">
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#6C6B68] lg:inline">
            {catalogId}
          </span>
          <button
            type="button"
            onClick={onListenClick}
            className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#F4F2ED] uppercase transition-all duration-300 hover:border-[#D8B27A]/70 hover:bg-[#D8B27A]/10 hover:text-[#ECD0A4]"
          >
            Play Audio
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F4F2ED] transition-colors hover:border-white/25 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#060608]/95 px-6 py-6 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="border-b border-white/[0.06] pb-3 text-sm tracking-[0.2em] text-[#D7D4CD] uppercase transition-colors hover:text-[#ECD0A4]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onListenClick();
              }}
              className="mt-2 w-full cursor-pointer rounded-full border border-[#D8B27A]/50 bg-[#D8B27A]/15 py-3 font-mono text-xs tracking-[0.2em] text-[#ECD0A4] uppercase transition-colors hover:bg-[#D8B27A]/25"
            >
              Listen Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

