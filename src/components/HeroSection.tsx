import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, TRUST_PILLARS } from '../data/academyData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-labelledby="hero-heading" className="border-b border-[#1E1A18]/10 bg-[#FAF7F4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-18">
        {/* Architectural 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Authority Positioning, Display Headline & Primary Conversion */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
            <div className="space-y-6">
              {/* Official Brand Crest Lockup + Quiet Unboxed Eyebrow */}
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/brand/logo_crest_icon.png"
                  alt="The Center For Permanent and Corrective Cosmetics Official Crest"
                  className="h-12 w-auto object-contain shrink-0"
                />
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7F5F26]">
                    AAM Board Certified Institute
                  </p>
                  <p className="text-xs text-[#4A403B]">
                    Orlando, FL · Online Worldwide
                  </p>
                </div>
              </div>

              <h1
                id="hero-heading"
                className="font-serif font-semibold text-[#1E1A18] tracking-tight leading-[1.08] text-balance text-[clamp(2.25rem,3.8vw,3.35rem)]"
              >
                Master Permanent &amp; Corrective Cosmetics
              </h1>

              <p className="text-base sm:text-[17px] text-[#4A403B] leading-relaxed max-w-xl">
                Earn your accredited Certificate of Specialization online in 48 hours or in person in Orlando. Every starter kit ships free worldwide with clinical hardware, 1-year portal access, and Business-in-a-Box marketing assets.
              </p>

              {/* Primary CTA & Secondary Calculator Action */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore All 12 Courses
                  <ArrowUpRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </a>

                <a
                  href="#roi-estimator"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#1E1A18] border border-[#1E1A18]/20 rounded-md hover:border-[#C5A059] hover:bg-[#F3EDE6] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Procedure Payback Estimator
                </a>
              </div>
            </div>

            {/* Quiet Institute Metadata Footer (Zero Pills, Unboxed Typographic Separators) */}
            <div className="pt-6 border-t border-[#1E1A18]/10 space-y-1.5 text-xs sm:text-sm text-[#4A403B]">
              <div className="font-semibold text-[#1E1A18]">{BRAND_INFO.tagline}</div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a
                  href={BRAND_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1E1A18] transition-colors"
                >
                  6735 Conroy Windermere Rd Unit 213, Orlando, FL
                </a>
                <span aria-hidden="true" className="text-[#C5A059]">
                  ·
                </span>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-medium text-[#1E1A18] hover:text-[#7F5F26] transition-colors tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-[#C5A059]">
                  ·
                </span>
                <span>PayPal Financing &amp; Shop Pay Accepted</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Luxury Med-Spa Clinical Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[470px] w-full rounded-xl overflow-hidden bg-[#EFE7DE] border border-[#1E1A18]/10">
              {!imgError ? (
                <motion.img
                  initial={{ opacity: 0.92, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  src="/src/assets/images/hero_luxury_pmu_studio_1795837701154.jpg"
                  alt="Master permanent makeup specialist performing precision eyebrow micropigmentation in a warm luxury clinical studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#F3EDE6] to-[#E6DDD3]">
                  <img
                    src="/assets/brand/logo_full_transparent.png"
                    alt={BRAND_INFO.fullName}
                    className="h-24 w-auto object-contain mb-4"
                  />
                  <span className="font-serif text-2xl text-[#1E1A18]">{BRAND_INFO.fullName}</span>
                  <span className="mt-2 text-sm text-[#4A403B]">
                    Master Permanent &amp; Corrective Cosmetics with Clinical Hardware Included
                  </span>
                </div>
              )}

              {/* Measured Bottom Gradient Scrim Ensuring 4.5:1+ Caption Contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1E1A18]/85 via-[#1E1A18]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 text-[#FAF7F4]">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C5A059]">
                    Train · Practice · Excel
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#FAF7F4]">
                    Director Krista Thompson · AAM Clinical Standards
                  </div>
                </div>
                <div className="text-xs text-[#E6DDD3] tabular-nums">
                  Tuition from $500 · Hardware Included
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust Pillars Strip Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-[#1E1A18]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-lg font-medium text-[#7F5F26] tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="font-sans text-base font-semibold text-[#1E1A18] leading-snug">
                  {pillar.title}
                </h2>
              </div>
              <p className="text-sm text-[#4A403B] leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
