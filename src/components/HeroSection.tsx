"use client";

import Image from "next/image";
import { ArrowDown, Play, Volume2 } from "lucide-react";

interface HeroSectionProps {
  badge: string;
  title: string;
  subtitle: string;
  releaseDate: string;
  catalogId: string;
  heroImage: string;
  heroImageAlt: string;
  onListenNow: () => void;
  onWatchTrailer: () => void;
}

export function HeroSection({
  badge,
  title,
  subtitle,
  releaseDate,
  catalogId,
  heroImage,
  heroImageAlt,
  onListenNow,
  onWatchTrailer,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-[#060608] pt-24 pb-14 sm:min-h-screen sm:pb-20"
    >
      {/* Full-bleed cinematic cover artwork */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          priority
          quality={92}
          sizes="100vw"
          className="animate-slow-drift object-cover object-center opacity-85"
        />
        {/* Multi-layered editorial obsidian vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/50 to-[#060608]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/85 via-[#060608]/25 to-transparent" />
        <div className="film-grain absolute inset-0 opacity-35 mix-blend-overlay" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          {/* Release Type Badge + Release Date */}
          <div className="animate-fade-up mb-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B27A]/40 bg-[#0D0E12]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D8B27A]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#ECD0A4] uppercase">
                {badge}
              </span>
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-[#A1A09B] uppercase">
              {releaseDate}
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#6C6B68] uppercase sm:inline">
              · {catalogId}
            </span>
          </div>

          {/* Monumental Release Title */}
          <h1 className="animate-fade-up-delay-1 font-serif text-5xl font-light tracking-[0.06em] text-[#F4F2ED] uppercase leading-[0.94] sm:text-7xl md:text-8xl lg:text-[7.25rem]">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up-delay-2 mt-5 max-w-xl font-serif text-xl font-normal italic tracking-wide text-[#D7D4CD] sm:mt-6 sm:text-2xl lg:text-[1.75rem]">
            {subtitle}
          </p>

          {/* Primary Actions */}
          <div className="animate-fade-up-delay-3 mt-9 flex flex-col gap-3.5 sm:mt-11 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={onListenNow}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#F4F2ED] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#060608] uppercase transition-all duration-300 hover:bg-[#ECD0A4] hover:shadow-[0_0_32px_rgba(216,178,122,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECD0A4]"
            >
              <Volume2 className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>LISTEN NOW</span>
            </button>

            <button
              type="button"
              onClick={onWatchTrailer}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full border border-white/25 bg-[#0D0E12]/65 px-7 py-3.5 text-xs font-medium tracking-[0.22em] text-[#F4F2ED] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#D8B27A]/70 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECD0A4]"
            >
              <Play className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:translate-x-0.5" />
              <span>WATCH TRAILER</span>
            </button>
          </div>
        </div>

        {/* Bottom Scroll Cue & Hairline Rule */}
        <div className="animate-fade-up-delay-4 mt-14 flex items-center justify-between border-t border-white/[0.09] pt-5 sm:mt-18">
          <a
            href="#media"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#A1A09B] uppercase transition-colors hover:text-[#ECD0A4]"
          >
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>Scroll to Experience</span>
          </a>

          <div className="hidden items-center gap-6 font-mono text-[11px] tracking-[0.2em] text-[#6C6B68] uppercase sm:flex">
            <span>2.39:1 ANAMORPHIC</span>
            <span>·</span>
            <span>STEREO / ATMOS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

