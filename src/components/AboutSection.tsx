import Image from "next/image";
import type { ReleaseConfig } from "@/config/release";

interface AboutSectionProps {
  release: ReleaseConfig["release"];
  media: ReleaseConfig["media"];
  specs: ReleaseConfig["specs"];
}

export function AboutSection({ release, media, specs }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#08090C] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Editorial Frame & Liner Quote */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#D8B27A] uppercase">
              02 / About the Release
            </span>

            <figure className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060608]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={media.editorialStill}
                  alt={media.editorialStillAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-white/[0.06] px-5 py-3.5 font-mono text-[10px] tracking-[0.18em] text-[#8E8D88] uppercase">
                Still Frame · {release.catalogId}
              </figcaption>
            </figure>

            <blockquote className="mt-8 border-l border-[#D8B27A]/60 pl-5">
              <p className="font-serif text-xl italic leading-relaxed text-[#E7E3DC] sm:text-2xl">
                &ldquo;{release.quote.text}&rdquo;
              </p>
              <footer className="mt-2 font-mono text-[11px] tracking-[0.18em] text-[#8E8D88] uppercase">
                {release.quote.attribution}
              </footer>
            </blockquote>
          </div>

          {/* Right Column — Editorial Narrative & Specs Ledger */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="font-serif text-3xl font-light leading-[1.2] tracking-wide text-[#F4F2ED] sm:text-4xl lg:text-[2.75rem]">
                {release.synopsisLead}
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#A1A09B] sm:text-[17px]">
                {release.synopsisBody.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Metadata Ledger */}
            <dl className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0">
              {specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`py-5 ${
                    index % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:border-white/[0.08] sm:pl-8"
                  } ${index >= 2 ? "sm:border-t sm:border-white/[0.08]" : ""}`}
                >
                  <dt className="font-mono text-[10px] tracking-[0.24em] text-[#6C6B68] uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium tracking-wide text-[#F4F2ED] sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

