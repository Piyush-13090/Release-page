import type { CreditItem } from "@/config/release";

interface CreditsSectionProps {
  credits: CreditItem[];
  releaseTitle: string;
}

export function CreditsSection({ credits, releaseTitle }: CreditsSectionProps) {
  return (
    <section
      id="credits"
      className="relative border-t border-white/[0.06] bg-[#060608] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.26em] text-[#D8B27A] uppercase">
              03 / Production Credits
            </span>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-wide text-[#F4F2ED] sm:text-5xl">
              The Ensemble Behind {releaseTitle}
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#6C6B68] uppercase">
            Principal Personnel &amp; Atelier
          </p>
        </div>

        {/* Architectural Billing Block */}
        <div className="grid grid-cols-1 border-t border-white/[0.09] sm:grid-cols-2 lg:grid-cols-3">
          {credits.map((credit) => (
            <div
              key={credit.role}
              className="group border-b border-white/[0.09] py-7 transition-colors duration-300 sm:pr-8 lg:px-6 lg:first:pl-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0"
            >
              <p className="font-mono text-[10px] tracking-[0.26em] text-[#8E8D88] uppercase transition-colors duration-300 group-hover:text-[#D8B27A]">
                {credit.role}
              </p>
              <p className="mt-2.5 font-serif text-2xl font-normal tracking-wide text-[#F4F2ED] sm:text-[1.75rem]">
                {credit.name}
              </p>
              {credit.detail && (
                <p className="mt-1.5 text-xs tracking-wide text-[#6C6B68]">
                  {credit.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

