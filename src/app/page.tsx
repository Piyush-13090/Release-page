import { releaseConfig } from "@/config/release";
import { ReleaseExperience } from "@/components/ReleaseExperience";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type":
      releaseConfig.releaseType === "music" ? "MusicRecording" : "Movie",
    name: releaseConfig.release.title,
    description: releaseConfig.seo.description,
    datePublished: releaseConfig.release.releaseDateISO,
    genre: releaseConfig.release.genre,
    inLanguage: releaseConfig.release.language,
    byArtist: {
      "@type": "MusicGroup",
      name: releaseConfig.studio.name,
    },
    productionCompany: {
      "@type": "Organization",
      name: releaseConfig.studio.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReleaseExperience config={releaseConfig} />
    </>
  );
}
