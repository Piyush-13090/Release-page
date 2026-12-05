import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import { releaseConfig } from "@/config/release";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: releaseConfig.seo.title,
  description: releaseConfig.seo.description,
  keywords: releaseConfig.seo.keywords,
  authors: [{ name: releaseConfig.studio.name }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: releaseConfig.seo.title,
    description: releaseConfig.seo.description,
    siteName: releaseConfig.studio.name,
    images: [
      {
        url: releaseConfig.seo.ogImage,
        width: 1920,
        height: 1080,
        alt: releaseConfig.media.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: releaseConfig.seo.title,
    description: releaseConfig.seo.description,
    images: [releaseConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#060608] text-[#F4F2ED] antialiased">
        {children}
      </body>
    </html>
  );
}
