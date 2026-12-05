import type { PlatformLink, ReleaseConfig } from "@/config/release";
import { PlatformIcon } from "@/components/PlatformsSection";

interface FooterProps {
  studio: ReleaseConfig["studio"];
  platforms: PlatformLink[];
  releaseTitle: string;
}

export function Footer({ studio, platforms, releaseTitle }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050507] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Studio Branding */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#D8B27A]/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8B27A]" />
              </span>
              <span className="font-mono text-xs tracking-[0.26em] text-[#F4F2ED] uppercase">
                {studio.name}
              </span>
            </div>
            <p className="mt-3 font-serif text-lg italic text-[#A1A09B]">
              {studio.tagline}
            </p>
            <p className="mt-1.5 font-mono text-[11px] tracking-[0.18em] text-[#6C6B68] uppercase">
              {studio.location}
            </p>
          </div>

          {/* Social Links & Press Contact */}
          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex items-center gap-3">
              {platforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${studio.name} on ${platform.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#A1A09B] transition-all duration-300 hover:border-[#D8B27A]/50 hover:text-[#ECD0A4]"
                >
                  <PlatformIcon id={platform.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${studio.email}`}
              className="font-mono text-xs tracking-[0.16em] text-[#A1A09B] transition-colors hover:text-[#ECD0A4]"
            >
              {studio.email}
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 font-mono text-[11px] tracking-[0.16em] text-[#6C6B68] uppercase sm:flex-row sm:items-center">
          <p>
            &copy; {studio.copyrightYear} {studio.name}. All rights reserved.
          </p>
          <p>{releaseTitle} — Official Release Edition</p>
        </div>
      </div>
    </footer>
  );
}

