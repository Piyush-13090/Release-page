export type ReleaseType = "music" | "film";

export interface CreditItem {
  role: string;
  name: string;
  detail?: string;
}

export interface PlatformLink {
  id: "youtube" | "spotify" | "apple-music" | "instagram";
  name: string;
  handle: string;
  cta: string;
  url: string;
}

export interface ReleaseSpec {
  label: string;
  value: string;
}

export interface ReleaseConfig {
  releaseType: ReleaseType;
  studio: {
    name: string;
    tagline: string;
    location: string;
    email: string;
    copyrightYear: string;
  };
  release: {
    catalogId: string;
    badge: string;
    title: string;
    subtitle: string;
    releaseDate: string;
    releaseDateISO: string;
    genre: string;
    duration: string;
    language: string;
    format: string;
    synopsisLead: string;
    synopsisBody: string[];
    quote: {
      text: string;
      attribution: string;
    };
  };
  media: {
    heroImage: string;
    heroImageAlt: string;
    coverArtwork: string;
    coverArtworkAlt: string;
    editorialStill: string;
    editorialStillAlt: string;
    youtubeUrl: string;
    youtubeTitle: string;
    youtubeCaption: string;
    audioUrl: string;
    audioTitle: string;
    audioArtist: string;
    audioFormatLabel: string;
  };
  specs: ReleaseSpec[];
  credits: CreditItem[];
  platforms: PlatformLink[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
}

/**
 * Centralized release configuration.
 * Update any field below (or override media URLs via environment variables)
 * to publish a new music release or short film from the studio.
 */
export const releaseConfig: ReleaseConfig = {
  releaseType: "music",
  studio: {
    name: "NOCTURNE ATELIER",
    tagline: "AI Cinema & Sonic Architecture",
    location: "Los Angeles · Reykjavík · Tokyo",
    email: "press@nocturne-atelier.studio",
    copyrightYear: "2026",
  },
  release: {
    catalogId: "NA—014 / DOLBY ATMOS",
    badge: "NEW MUSIC RELEASE",
    title: "AFTER THE SILENCE",
    subtitle: "A story told through sound and visuals.",
    releaseDate: "DECEMBER 03, 2026",
    releaseDateISO: "2026-12-03",
    genre: "Ambient Electronic / Cinematic Score",
    duration: "02:48",
    language: "Instrumental / English Spoken Prelude",
    format: "Spatial Audio · 4K Anamorphic Short",
    synopsisLead:
      "Born in the quiet hours between memory and resonance, After the Silence traces a solitary passage across monolithic architecture, fading light, and analog synthesis.",
    synopsisBody: [
      "Composed on felt upright piano, modular tape loops, and generative spatial textures, the piece unfolds as both an intimate single and an accompanying 35mm-inspired visual short film.",
      "Every frame and harmonic swell was sculpted in tandem—treating silence not as an absence of sound, but as the canvas upon which emotion takes form.",
    ],
    quote: {
      text: "Before a note is heard, the room remembers.",
      attribution: "Liner Notes — Nocturne Atelier",
    },
  },
  media: {
    heroImage: "/images/hero-cover.png",
    heroImageAlt:
      "Lone silhouette standing between monolithic brutalist walls bathed in warm amber light and mist",
    coverArtwork: "/images/release-artwork.png",
    coverArtworkAlt:
      "Minimalist obsidian sphere illuminated by golden rim light for After the Silence",
    editorialStill: "/images/editorial-still.png",
    editorialStillAlt:
      "Warm tungsten light illuminating analog tape reels inside a dark concrete scoring stage",
    youtubeUrl:
      process.env.NEXT_PUBLIC_YOUTUBE_URL ||
      "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    youtubeTitle: "AFTER THE SILENCE — Official Visual Trailer (4K)",
    youtubeCaption:
      "Directed in 2.39:1 anamorphic aspect ratio · Mastered in Stereo & Spatial Audio",
    audioUrl:
      process.env.NEXT_PUBLIC_AUDIO_URL || "/audio/after-the-silence.m4a",
    audioTitle: "After the Silence (Original Master)",
    audioArtist: "Nocturne Atelier feat. Elena Vance",
    audioFormatLabel: "STUDIO MASTER · 44.1 KHZ",
  },
  specs: [
    { label: "Genre", value: "Ambient Electronic / Cinematic Score" },
    { label: "Duration", value: "02 min 48 sec" },
    { label: "Language", value: "Instrumental · English Prelude" },
    { label: "Release Date", value: "December 03, 2026" },
  ],
  credits: [
    {
      role: "Directed by",
      name: "Julian Mercer",
      detail: "Visual Direction & Frame Architecture",
    },
    {
      role: "Produced by",
      name: "Sora Takahashi",
      detail: "Executive & Creative Production",
    },
    {
      role: "Music by",
      name: "Elena Vance & Nocturne Ensemble",
      detail: "Composition, Felt Piano & Modular Synthesis",
    },
    {
      role: "Cinematography",
      name: "Marcus Lindqvist",
      detail: "Anamorphic Optics & Color Grading",
    },
    {
      role: "Written by",
      name: "Clara Okafor",
      detail: "Narrative Concept & Spoken Prelude",
    },
    {
      role: "Production Studio",
      name: "Nocturne Atelier",
      detail: "Sound Design, AI Film Lab & Mastering",
    },
  ],
  platforms: [
    {
      id: "youtube",
      name: "YouTube",
      handle: "4K Official Film & Visualizers",
      cta: "Watch on YouTube",
      url: "https://www.youtube.com/@NocturneAtelier",
    },
    {
      id: "spotify",
      name: "Spotify",
      handle: "Lossless & Canvas Edition",
      cta: "Stream on Spotify",
      url: "https://open.spotify.com/",
    },
    {
      id: "apple-music",
      name: "Apple Music",
      handle: "Spatial Audio · Dolby Atmos",
      cta: "Listen on Apple Music",
      url: "https://music.apple.com/",
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@nocturne.atelier",
      cta: "Follow on Instagram",
      url: "https://www.instagram.com/",
    },
  ],
  seo: {
    title: "AFTER THE SILENCE — Nocturne Atelier | Official Release",
    description:
      "A story told through sound and visuals. Stream the new ambient cinematic release and watch the official trailer from Nocturne Atelier.",
    keywords: [
      "After the Silence",
      "Nocturne Atelier",
      "AI Film Studio",
      "Cinematic Music Release",
      "Ambient Electronic",
      "Short Film",
    ],
    ogImage: "/images/hero-cover.png",
  },
};
