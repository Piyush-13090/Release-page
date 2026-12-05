"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Film, Play } from "lucide-react";
import { getYouTubeEmbedUrl } from "@/lib/media";

interface VideoPlayerProps {
  youtubeUrl: string;
  title: string;
  caption: string;
  posterUrl: string;
  posterAlt: string;
  activateTrigger: number;
}

export function VideoPlayer({
  youtubeUrl,
  title,
  caption,
  posterUrl,
  posterAlt,
  activateTrigger,
}: VideoPlayerProps) {
  const [isActivated, setIsActivated] = useState(false);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const lastTriggerRef = useRef(activateTrigger);

  useEffect(() => {
    if (activateTrigger === lastTriggerRef.current) return;
    lastTriggerRef.current = activateTrigger;
    setIsActivated(true);
  }, [activateTrigger]);

  const embedUrl = useMemo(
    () => getYouTubeEmbedUrl(youtubeUrl, isActivated),
    [youtubeUrl, isActivated]
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0C10] shadow-2xl">
      {/* Cinema Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Film className="h-3.5 w-3.5 text-[#D8B27A]" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#F4F2ED] uppercase">
            {title}
          </span>
        </div>
        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#A1A09B] uppercase transition-colors hover:text-[#ECD0A4]"
        >
          <span>Open on YouTube</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* 16:9 Cinema Stage */}
      <div className="relative aspect-video w-full bg-[#050507]">
        {!embedUrl ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="font-serif text-2xl text-[#F4F2ED]">
              Trailer Stream Unavailable
            </p>
            <p className="max-w-md text-xs text-[#A1A09B]">
              The configured YouTube URL could not be parsed. Verify{" "}
              <code className="font-mono text-[#ECD0A4]">media.youtubeUrl</code>{" "}
              in your release configuration.
            </p>
          </div>
        ) : !isActivated ? (
          <button
            type="button"
            onClick={() => setIsActivated(true)}
            aria-label={`Play ${title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus:outline-none"
          >
            <Image
              src={posterUrl}
              alt={posterAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/35 to-[#060608]/30 transition-opacity duration-300 group-hover:opacity-85" />

            {/* Center Play Medallion */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#ECD0A4]/60 bg-[#060608]/75 text-[#F4F2ED] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#ECD0A4] group-hover:bg-[#D8B27A] group-hover:text-[#060608] sm:h-20 sm:w-20">
                <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#ECD0A4] uppercase">
                Watch Official Trailer
              </span>
            </div>
          </button>
        ) : (
          <>
            {!isIframeLoaded && (
              <div
                aria-label="Loading trailer"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#08090C]"
              >
                <div className="h-8 w-8 animate-spin rounded-full border border-white/15 border-t-[#D8B27A]" />
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#A1A09B] uppercase">
                  Loading Cinema Stream
                </span>
              </div>
            )}
            <iframe
              src={embedUrl}
              title={title}
              onLoad={() => setIsIframeLoaded(true)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className={`h-full w-full border-0 transition-opacity duration-500 ${
                isIframeLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        )}
      </div>

      {/* Caption Bar */}
      <div className="border-t border-white/[0.06] bg-[#090A0E] px-5 py-3 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#8E8D88]">
          {caption}
        </p>
      </div>
    </div>
  );
}

