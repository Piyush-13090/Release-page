"use client";

import type { ReleaseConfig } from "@/config/release";
import { AudioPlayer } from "@/components/AudioPlayer";
import { VideoPlayer } from "@/components/VideoPlayer";

interface MediaSectionProps {
  config: ReleaseConfig;
  audioPlayTrigger: number;
  trailerActivateTrigger: number;
}

export function MediaSection({
  config,
  audioPlayTrigger,
  trailerActivateTrigger,
}: MediaSectionProps) {
  const { releaseType, media } = config;
  const isMusic = releaseType === "music";

  return (
    <section
      id="media"
      className="relative border-t border-white/[0.06] bg-[#060608] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Eyebrow & Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#D8B27A] uppercase">
              01 / Sound &amp; Motion
            </span>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-wide text-[#F4F2ED] sm:text-5xl">
              {isMusic ? "Listen & Watch the Film" : "Official Trailer & Score"}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A09B]">
            {isMusic
              ? "Stream the studio master in high resolution or screen the accompanying anamorphic visual short below."
              : "Screen the official 4K trailer and preview the original motion picture score directly in your browser."}
          </p>
        </div>

        {/* Media Stack — Ordered according to releaseType */}
        <div className="space-y-8 sm:space-y-10">
          {isMusic && (
            <div id="audio-player">
              <AudioPlayer
                audioUrl={media.audioUrl}
                title={media.audioTitle}
                artist={media.audioArtist}
                formatLabel={media.audioFormatLabel}
                artworkUrl={media.coverArtwork}
                artworkAlt={media.coverArtworkAlt}
                playTrigger={audioPlayTrigger}
              />
            </div>
          )}

          <div id="video-trailer">
            <VideoPlayer
              youtubeUrl={media.youtubeUrl}
              title={media.youtubeTitle}
              caption={media.youtubeCaption}
              posterUrl={media.editorialStill}
              posterAlt={media.editorialStillAlt}
              activateTrigger={trailerActivateTrigger}
            />
          </div>

          {!isMusic && (
            <div id="audio-player">
              <AudioPlayer
                audioUrl={media.audioUrl}
                title={media.audioTitle}
                artist={media.audioArtist}
                formatLabel={media.audioFormatLabel}
                artworkUrl={media.coverArtwork}
                artworkAlt={media.coverArtworkAlt}
                playTrigger={audioPlayTrigger}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

