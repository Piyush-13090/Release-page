"use client";

import { useState } from "react";
import type { ReleaseConfig } from "@/config/release";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MediaSection } from "@/components/MediaSection";
import { AboutSection } from "@/components/AboutSection";
import { CreditsSection } from "@/components/CreditsSection";
import { PlatformsSection } from "@/components/PlatformsSection";
import { Footer } from "@/components/Footer";

interface ReleaseExperienceProps {
  config: ReleaseConfig;
}

export function ReleaseExperience({ config }: ReleaseExperienceProps) {
  const [audioPlayTrigger, setAudioPlayTrigger] = useState(0);
  const [trailerActivateTrigger, setTrailerActivateTrigger] = useState(0);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleListenNow = () => {
    scrollToElement("audio-player");
    setAudioPlayTrigger((prev) => prev + 1);
  };

  const handleWatchTrailer = () => {
    scrollToElement("video-trailer");
    setTrailerActivateTrigger((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#060608] text-[#F4F2ED]">
      <Navbar
        studioName={config.studio.name}
        catalogId={config.release.catalogId}
        onListenClick={handleListenNow}
      />

      <main className="flex-1">
        <HeroSection
          badge={config.release.badge}
          title={config.release.title}
          subtitle={config.release.subtitle}
          releaseDate={config.release.releaseDate}
          catalogId={config.release.catalogId}
          heroImage={config.media.heroImage}
          heroImageAlt={config.media.heroImageAlt}
          onListenNow={handleListenNow}
          onWatchTrailer={handleWatchTrailer}
        />

        <MediaSection
          config={config}
          audioPlayTrigger={audioPlayTrigger}
          trailerActivateTrigger={trailerActivateTrigger}
        />

        <AboutSection
          release={config.release}
          media={config.media}
          specs={config.specs}
        />

        <CreditsSection
          credits={config.credits}
          releaseTitle={config.release.title}
        />

        <PlatformsSection platforms={config.platforms} />
      </main>

      <Footer
        studio={config.studio}
        platforms={config.platforms}
        releaseTitle={config.release.title}
      />
    </div>
  );
}

