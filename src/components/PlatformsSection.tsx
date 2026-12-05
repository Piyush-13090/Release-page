import { ArrowUpRight } from "lucide-react";
import type { PlatformLink } from "@/config/release";

interface PlatformsSectionProps {
  platforms: PlatformLink[];
}

export function PlatformIcon({ id, className = "h-5 w-5" }: { id: PlatformLink["id"]; className?: string }) {
  switch (id) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      );
    case "apple-music":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
  }
}

export function PlatformsSection({ platforms }: PlatformsSectionProps) {
  return (
    <section
      id="platforms"
      className="relative border-t border-white/[0.06] bg-[#08090C] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#D8B27A] uppercase">
              04 / Listen &amp; Watch Everywhere
            </span>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-wide text-[#F4F2ED] sm:text-5xl">
              Available Across Platforms
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#A1A09B]">
            Experience the release in Spatial Audio, lossless stereo, or 4K cinema presentation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0E12] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D8B27A]/50 hover:bg-[#12131A]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F4F2ED] transition-colors duration-300 group-hover:border-[#D8B27A]/50 group-hover:text-[#ECD0A4]">
                  <PlatformIcon id={platform.id} className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6C6B68] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ECD0A4]" />
              </div>

              <div className="mt-10">
                <h3 className="font-serif text-2xl font-normal tracking-wide text-[#F4F2ED]">
                  {platform.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#8E8D88]">
                  {platform.handle}
                </p>
                <span className="mt-5 inline-block font-mono text-[10px] tracking-[0.22em] text-[#D8B27A] uppercase transition-colors group-hover:text-[#ECD0A4]">
                  {platform.cta}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

